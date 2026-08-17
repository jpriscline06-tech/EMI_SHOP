import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/favoris — liste des favoris de l'utilisateur connecté
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const favoris = await prisma.favorite.findMany({
      where: { userId: user.id },
      include: {
        product: {
          include: {
            unitPrices: true,
            promotions: {
              where: {
                startDate: { lte: new Date() },
                endDate: { gte: new Date() },
              },
              orderBy: { startDate: 'desc' },
              take: 1,
            },
            category: { select: { id: true, name: true, slug: true } },
            _count: { select: { reviews: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ favoris: parseJsonFields(favoris) });
  } catch (error) {
    console.error('Erreur favoris:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// POST /api/favoris — ajouter un favori
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json({ error: 'ID produit requis.' }, { status: 400 });
    }

    // Vérifier que le produit existe
    const produit = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!produit) {
      return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
    }

    // Vérifier si déjà en favori (éviter les doublons)
    const existing = await prisma.favorite.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (existing) {
      return NextResponse.json({ message: 'Déjà dans vos favoris.', favori: existing });
    }

    const favori = await prisma.favorite.create({
      data: {
        userId: user.id,
        productId,
      },
      include: {
        product: {
          include: {
            unitPrices: true,
            promotions: {
              where: {
                startDate: { lte: new Date() },
                endDate: { gte: new Date() },
              },
              orderBy: { startDate: 'desc' },
              take: 1,
            },
          },
        },
      },
    });

    return NextResponse.json({ favori }, { status: 201 });
  } catch (error) {
    console.error('Erreur ajout favori:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// DELETE /api/favoris — retirer un favori
export async function DELETE(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('produit');

    if (!productId) {
      return NextResponse.json({ error: 'ID produit requis.' }, { status: 400 });
    }

    const existing = await prisma.favorite.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Favori introuvable.' }, { status: 404 });
    }

    await prisma.favorite.delete({
      where: { userId_productId: { userId: user.id, productId } },
    });

    return NextResponse.json({ message: 'Produit retiré des favoris.' });
  } catch (error) {
    console.error('Erreur suppression favori:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
