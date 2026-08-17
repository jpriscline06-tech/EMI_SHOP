import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

// POST /api/admin/cms/sections — créer une nouvelle section dans une page
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { pageId, type, content } = body;

    if (!pageId || !type) {
      return NextResponse.json({ error: 'Page et type requis.' }, { status: 400 });
    }

    const page = await prisma.pageCMS.findUnique({ where: { id: pageId } });
    if (!page) {
      return NextResponse.json({ error: 'Page introuvable.' }, { status: 404 });
    }

    const section = await prisma.sectionCMS.create({
      data: {
        pageId,
        type,
        content: content ? JSON.stringify(content) : JSON.stringify({ text: 'Nouvelle section' }),
        version: 1,
        published: false,
      },
    });

    return NextResponse.json({ section }, { status: 201 });
  } catch (error) {
    console.error('Erreur création section:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
