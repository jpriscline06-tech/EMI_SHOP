import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

// GET /api/produits/[id]
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const produit = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        unitPrices: true,
        promotions: { orderBy: { startDate: 'desc' } },
        _count: { select: { reviews: true, orderLines: true } },
      },
    });

    if (!produit) {
      return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
    }

    return NextResponse.json({ produit: parseJsonFields(produit) });
  } catch (error) {
    console.error('Erreur produit:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// PUT /api/produits/[id]
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'VENDEUR' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();

    // Vérifier que le produit existe
    const existing = await prisma.product.findUnique({ where: { id: params.id } });
    if (!existing) {
      return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
    }

    // Mettre à jour le produit
    const produit = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        description: body.description,
        categoryId: body.categoryId,
        images: body.images && Array.isArray(body.images) ? JSON.stringify(body.images) : body.images,
        origin: body.origin,
        benefits: body.benefits,
        stockStatus: body.stockStatus,
      },
    });

    // Mettre à jour les prix unitaires si fournis
    if (body.unitPrices?.length) {
      // Supprimer les anciens prix
      await prisma.unitPrice.deleteMany({ where: { productId: params.id } });
      // Créer les nouveaux
      await prisma.unitPrice.createMany({
        data: body.unitPrices.map((up: { unit: string; price: number }) => ({
          productId: params.id,
          unit: up.unit,
          price: up.price,
        })),
      });
    }

    const updated = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        category: { select: { id: true, name: true } },
        unitPrices: true,
        promotions: { orderBy: { startDate: 'desc' } },
      },
    });

    return NextResponse.json({ produit: updated });
  } catch (error) {
    console.error('Erreur mise à jour produit:', error);
    return NextResponse.json({ error: 'Erreur lors de la mise à jour.' }, { status: 500 });
  }
}

// DELETE /api/produits/[id]
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'VENDEUR' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    // Vérifier si des commandes en attente utilisent ce produit
    const pendingOrders = await prisma.orderLine.count({
      where: {
        productId: params.id,
        order: { status: 'EN_ATTENTE' },
      },
    });

    if (pendingOrders > 0) {
      // Proposer l'archivage (mettre en rupture)
      await prisma.product.update({
        where: { id: params.id },
        data: { stockStatus: 'RUPTURE' },
      });
      return NextResponse.json({
        archived: true,
        message: `Produit archivé (${pendingOrders} commande(s) en attente).`,
      });
    }

    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Produit supprimé.' });
  } catch (error) {
    console.error('Erreur suppression produit:', error);
    return NextResponse.json({ error: 'Erreur lors de la suppression.' }, { status: 500 });
  }
}
