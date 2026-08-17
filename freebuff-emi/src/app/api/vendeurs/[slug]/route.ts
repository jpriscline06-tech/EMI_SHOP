import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET /api/vendeurs/[slug] — profil d'un vendeur avec ses produits
export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const vendeur = await prisma.vendeurProfile.findUnique({
      where: { slug: params.slug },
      include: {
        user: { select: { id: true, name: true, image: true } },
        products: {
          include: {
            category: { select: { id: true, name: true, slug: true } },
            unitPrices: true,
            promotions: {
              where: { endDate: { gte: new Date() } },
              orderBy: { startDate: 'desc' },
              take: 1,
            },
            _count: { select: { reviews: true, orderLines: true } },
          },
          orderBy: { salesCount: 'desc' },
        },
        _count: { select: { products: true } },
      },
    });

    if (!vendeur) {
      return NextResponse.json(
        { error: 'Vendeur introuvable.' },
        { status: 404 }
      );
    }

    const totalProduits = vendeur._count.products;
    const totalCommandes = vendeur.products.reduce(
      (sum, p) => sum + p._count.orderLines,
      0
    );
    const totalAvis = vendeur.products.reduce(
      (sum, p) => sum + p._count.reviews,
      0
    );

    const vendeurData = {
      id: vendeur.id,
      userId: vendeur.userId,
      slug: vendeur.slug,
      shopName: vendeur.shopName,
      bio: vendeur.bio,
      coverImage: vendeur.coverImage,
      avatarUrl: vendeur.avatarUrl,
      location: vendeur.location,
      latitude: vendeur.latitude,
      longitude: vendeur.longitude,
      phone: vendeur.phone,
      email: vendeur.email,
      yearsActive: vendeur.yearsActive,
      rating: vendeur.rating,
      totalSales: vendeur.totalSales,
      certifications: vendeur.certifications,
      createdAt: vendeur.createdAt,
      userName: vendeur.user.name,
      userImage: vendeur.user.image,
      stats: {
        produits: totalProduits,
        commandes: totalCommandes,
        avis: totalAvis,
      },
    };

    const produitsData = vendeur.products.map((p) => ({
      ...p,
      _count: undefined,
      vendeurId: undefined,
      vendeur: undefined,
    }));

    return NextResponse.json({
      vendeur: parseJsonFields(vendeurData),
      produits: parseJsonFields(produitsData),
    });
  } catch (error) {
    console.error('Erreur vendeur:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération du vendeur.' },
      { status: 500 }
    );
  }
}
