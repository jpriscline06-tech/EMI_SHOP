import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

// GET /api/admin/cms/pages/[id] — page détaillée avec sections + historique versions
export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const page = await prisma.pageCMS.findUnique({
      where: { id: params.id },
      include: {
        sections: {
          include: {
            versions: {
              orderBy: { version: 'desc' },
              take: 10,
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!page) {
      return NextResponse.json({ error: 'Page introuvable.' }, { status: 404 });
    }

    return NextResponse.json({ page: parseJsonFields(page) });
  } catch (error) {
    console.error('Erreur récupération page CMS:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// PUT /api/admin/cms/pages/[id] — modifier une page
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { title, published } = body;

    const page = await prisma.pageCMS.findUnique({ where: { id: params.id } });
    if (!page) {
      return NextResponse.json({ error: 'Page introuvable.' }, { status: 404 });
    }

    if (body.slug && body.slug !== page.slug) {
      const existing = await prisma.pageCMS.findUnique({ where: { slug: body.slug } });
      if (existing) {
        return NextResponse.json({ error: 'Ce slug existe déjà.' }, { status: 409 });
      }
    }

    const updated = await prisma.pageCMS.update({
      where: { id: params.id },
      data: {
        ...(title !== undefined && { title }),
        ...(body.slug !== undefined && { slug: body.slug }),
        ...(published !== undefined && { published }),
      },
      include: {
        sections: {
          select: { id: true, type: true, published: true, version: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    return NextResponse.json({ page: updated });
  } catch (error) {
    console.error('Erreur mise à jour page CMS:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// DELETE /api/admin/cms/pages/[id] — supprimer une page (cascade sur sections + versions)
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const page = await prisma.pageCMS.findUnique({ where: { id: params.id } });
    if (!page) {
      return NextResponse.json({ error: 'Page introuvable.' }, { status: 404 });
    }

    await prisma.pageCMS.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erreur suppression page CMS:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
