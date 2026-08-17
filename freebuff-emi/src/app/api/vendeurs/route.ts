import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET /api/vendeurs — liste de tous les vendeurs (résumé pour l'annuaire)
export async function GET() {
  try {
    const profiles = await prisma.vendeurProfile.findMany({
      include: {
        user: { select: { name: true, image: true } },
        _count: { select: { products: true } },
      },
      orderBy: { totalSales: 'desc' },
    });

    const vendeurs = profiles.map((p) => ({
      id: p.id,
      slug: p.slug,
      shopName: p.shopName,
      location: p.location,
      bio: p.bio,
      rating: p.rating,
      totalSales: p.totalSales,
      yearsActive: p.yearsActive,
      certifications: p.certifications,
      productCount: p._count.products,
      userImage: p.user.image,
    }));

    return NextResponse.json({ vendeurs: parseJsonFields(vendeurs) });
  } catch (error) {
    console.error('Erreur liste vendeurs:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des vendeurs.' },
      { status: 500 }
    );
  }
}
