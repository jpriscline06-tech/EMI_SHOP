import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/produits — liste des produits (filtrés par vendeur ou tout)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorie = searchParams.get('categorie');
    const recherche = searchParams.get('recherche');
    const vendeurOnly = searchParams.get('vendeur');
    const origine = searchParams.get('origine');
    const prixMin = searchParams.get('prixMin');
    const prixMax = searchParams.get('prixMax');

    const where: Record<string, unknown> = {};

    if (categorie) {
      where.categoryId = categorie;
    }

    if (recherche && recherche.length >= 2) {
      where.OR = [
        { name: { contains: recherche } },
        { description: { contains: recherche } },
      ];
    }

    if (origine) {
      where.origin = { contains: origine };
    }

    if (prixMin || prixMax) {
      const prixFilter: Record<string, number> = {};
      if (prixMin) prixFilter.gte = parseFloat(prixMin);
      if (prixMax) prixFilter.lte = parseFloat(prixMax);
      where.unitPrices = {
        some: { price: prixFilter },
      };
    }

    // Si mode vendeur, filtrer par vendeur connecté
    if (vendeurOnly === 'true') {
      const user = await getCurrentUser();
      if (!user || (user.role !== 'VENDEUR' && user.role !== 'ADMIN')) {
        return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
      }
      // Note: dans notre modèle, les produits ne sont pas liés à un vendeur spécifique
      // Pour un MVP, on montre tous les produits au vendeur
    }

    const produits = await prisma.product.findMany({
      where,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        vendeur: {
          select: { id: true, slug: true, shopName: true, location: true },
        },
        unitPrices: true,
        promotions: {
          where: { endDate: { gte: new Date() } },
          orderBy: { startDate: 'desc' },
          take: 1,
        },
        _count: { select: { reviews: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ produits: parseJsonFields(produits) });
  } catch (error) {
    console.error('Erreur produits:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des produits.' },
      { status: 500 }
    );
  }
}

// POST /api/produits — créer un produit
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'VENDEUR' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { name, slug, description, categoryId, images, origin, benefits, unitPrices } = body;

    if (!name || !description || !categoryId || !unitPrices?.length) {
      return NextResponse.json(
        { error: 'Nom, description, catégorie et au moins un prix requis.' },
        { status: 400 }
      );
    }

    const produit = await prisma.product.create({
      data: {
        name,
        slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
        description,
        categoryId,
        images: images && Array.isArray(images) ? JSON.stringify(images) : '[]',
        origin,
        benefits,
        unitPrices: {
          create: unitPrices.map((up: { unit: string; price: number }) => ({
            unit: up.unit,
            price: up.price,
          })),
        },
      },
      include: {
        category: { select: { id: true, name: true } },
        unitPrices: true,
      },
    });

    return NextResponse.json({ produit: parseJsonFields(produit) }, { status: 201 });
  } catch (error) {
    console.error('Erreur création produit:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création du produit.' },
      { status: 500 }
    );
  }
}
