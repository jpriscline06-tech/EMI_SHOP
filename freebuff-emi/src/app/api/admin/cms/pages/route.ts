import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/admin/cms/pages — lister toutes les pages CMS
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const pages = await prisma.pageCMS.findMany({
      include: {
        sections: {
          select: {
            id: true,
            type: true,
            published: true,
            version: true,
            createdAt: true,
            _count: { select: { versions: true } },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json({ pages });
  } catch (error) {
    console.error('Erreur CMS pages:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// POST /api/admin/cms/pages — créer une nouvelle page CMS
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { title, slug } = body;

    if (!title || !slug) {
      return NextResponse.json({ error: 'Titre et slug requis.' }, { status: 400 });
    }

    const existing = await prisma.pageCMS.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: 'Ce slug existe déjà.' }, { status: 409 });
    }

    const page = await prisma.pageCMS.create({
      data: { title, slug },
      include: {
        sections: {
          select: { id: true, type: true, published: true, version: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    return NextResponse.json({ page }, { status: 201 });
  } catch (error) {
    console.error('Erreur création page CMS:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
