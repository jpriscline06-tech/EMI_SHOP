import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

// POST /api/admin/cms/sections/[id]/publish — publier une section + versionner
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { content } = body;

    if (!content) {
      return NextResponse.json({ error: 'Contenu requis.' }, { status: 400 });
    }

    const section = await prisma.sectionCMS.findUnique({
      where: { id: params.id },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section introuvable.' }, { status: 404 });
    }

    // Comparer le contenu (section.content est une string JSON)
    const currentContent = typeof section.content === 'string' ? JSON.parse(section.content) : section.content;
    const isDifferent = JSON.stringify(currentContent) !== JSON.stringify(content);

    if (isDifferent) {
      // Sauvegarder l'ancienne version dans l'historique
      await prisma.sectionVersion.create({
        data: {
          sectionId: section.id,
          version: section.version,
          content: typeof section.content === 'string' ? section.content : JSON.stringify(section.content),
        },
      });

      // Mettre à jour la section avec le nouveau contenu
      const updated = await prisma.sectionCMS.update({
        where: { id: params.id },
        data: {
          content: JSON.stringify(content),
          published: true,
          version: section.version + 1,
        },
      });

      return NextResponse.json({
        section: parseJsonFields(updated),
        version: section.version + 1,
        message: 'Section publiée avec succès.',
      });
    }

    // Même contenu → juste marquer comme publié
    const updated = await prisma.sectionCMS.update({
      where: { id: params.id },
      data: { published: true },
    });

    return NextResponse.json({
      section: parseJsonFields(updated),
      message: 'Section publiée (contenu inchangé).',
    });
  } catch (error) {
    console.error('Erreur publication section:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// PUT /api/admin/cms/sections/[id] — mettre à jour section sans publier (brouillon)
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
    const { content, type } = body;

    const section = await prisma.sectionCMS.findUnique({
      where: { id: params.id },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section introuvable.' }, { status: 404 });
    }

    const updateData: Record<string, unknown> = {};
    if (content !== undefined) updateData.content = JSON.stringify(content);
    if (type !== undefined) updateData.type = type;

    const updated = await prisma.sectionCMS.update({
      where: { id: params.id },
      data: updateData as any,
    });

    return NextResponse.json({ section: parseJsonFields(updated) });
  } catch (error) {
    console.error('Erreur mise à jour section:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// DELETE /api/admin/cms/sections/[id] — rollback
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const versionToRestore = parseInt(searchParams.get('version') || '0');

    const section = await prisma.sectionCMS.findUnique({
      where: { id: params.id },
      include: {
        versions: {
          orderBy: { version: 'desc' },
          take: 1,
        },
      },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section introuvable.' }, { status: 404 });
    }

    if (action === 'rollback') {
      let targetVersion;

      if (versionToRestore > 0) {
        targetVersion = await prisma.sectionVersion.findUnique({
          where: {
            sectionId_version: {
              sectionId: section.id,
              version: versionToRestore,
            },
          },
        });
      } else {
        targetVersion = section.versions[0];
      }

      if (!targetVersion) {
        return NextResponse.json({ error: 'Aucune version précédente trouvée.' }, { status: 404 });
      }

      // Restaurer le contenu de la version cible
      const updated = await prisma.sectionCMS.update({
        where: { id: params.id },
        data: {
          content: typeof targetVersion.content === 'string' ? targetVersion.content : JSON.stringify(targetVersion.content),
          published: true,
          version: section.version + 1,
        },
      });

      return NextResponse.json({
        section: parseJsonFields(updated),
        message: `Restauré à la version ${targetVersion.version}.`,
      });
    }

    return NextResponse.json({ error: 'Action non reconnue.' }, { status: 400 });
  } catch (error) {
    console.error('Erreur rollback section:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
