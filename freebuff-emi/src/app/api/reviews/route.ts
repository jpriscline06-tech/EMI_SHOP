import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/reviews — liste des avis
// Paramètres :
//   - produit=SLUG ou produit=ID : avis publics sur un produit (pas d'auth requise)
//   - commande=ID : avis sur une commande (auth requise)
//   - (aucun) : avis de l'utilisateur connecté (auth requise)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const commandeId = searchParams.get('commande');
    const productSlug = searchParams.get('produit');

    // Filtrer par produit (public — pas d'auth nécessaire)
    if (productSlug) {
      // Chercher par slug ou par ID
      const produit = await prisma.product.findFirst({
        where: {
          OR: [
            { slug: productSlug },
            { id: productSlug },
          ],
        },
        select: { id: true },
      });

      if (!produit) {
        return NextResponse.json({ reviews: [] });
      }

      const reviews = await prisma.review.findMany({
        where: { productId: produit.id },
        include: {
          user: { select: { id: true, name: true } },
          order: { select: { id: true, orderNumber: true } },
        },
        orderBy: { createdAt: 'desc' },
      });

      return NextResponse.json({ reviews });
    }

    // Sinon, auth requise
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const where: Record<string, unknown> = {};

    if (commandeId) {
      where.orderId = commandeId;
      where.userId = user.id;
    } else {
      where.userId = user.id;
    }

    const reviews = await prisma.review.findMany({
      where,
      include: {
        product: { select: { id: true, name: true, slug: true } },
        order: { select: { id: true, orderNumber: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ reviews });
  } catch (error) {
    console.error('Erreur reviews:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// POST /api/reviews — créer ou remplacer un avis
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const body = await request.json();
    const { orderId, productId, rating, comment } = body;

    // Validation
    if (!orderId || !productId || !rating) {
      return NextResponse.json(
        { error: 'Commande, produit et note requis.' },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'La note doit être comprise entre 1 et 5.' },
        { status: 400 }
      );
    }

    if (comment && comment.length > 500) {
      return NextResponse.json(
        { error: 'Le commentaire ne peut pas dépasser 500 caractères.' },
        { status: 400 }
      );
    }

    // Vérifier que la commande appartient à l'utilisateur et est livrée
    const commande = await prisma.order.findUnique({
      where: { id: orderId },
      select: { userId: true, status: true },
    });

    if (!commande) {
      return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 });
    }

    if (commande.userId !== user.id) {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    if (commande.status !== 'LIVREE') {
      return NextResponse.json(
        { error: 'Vous ne pouvez laisser un avis que sur une commande livrée.' },
        { status: 400 }
      );
    }

    // Vérifier que le produit existe
    const produit = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!produit) {
      return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
    }

    // Vérifier si un avis existe déjà (pour le champ `replaced`)
    const existing = await prisma.review.findUnique({ where: { orderId } });

    // Upsert : si un avis existe déjà sur cette commande, le remplacer (req #23)
    const review = await prisma.review.upsert({
      where: { orderId },
      update: {
        rating,
        comment: comment || null,
        productId,
      },
      create: {
        userId: user.id,
        productId,
        orderId,
        rating,
        comment: comment || null,
      },
      include: {
        product: { select: { id: true, name: true, slug: true } },
        order: { select: { id: true, orderNumber: true } },
      },
    });

    return NextResponse.json({
      review,
      replaced: !!existing,
    }, { status: 201 });
  } catch (error) {
    console.error('Erreur création review:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
