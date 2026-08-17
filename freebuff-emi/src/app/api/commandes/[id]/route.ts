import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { generateStatusMessage, getWhatsAppUrl } from '@/lib/whatsapp';

export const dynamic = 'force-dynamic';

// GET /api/commandes/[id]
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const commande = await prisma.order.findUnique({
      where: { id: params.id },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        lines: {
          include: {
            product: { select: { id: true, name: true, images: true } },
          },
        },
        review: true,
      },
    });

    if (!commande) {
      return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 });
    }

    // Vérifier les droits : client voit ses commandes, vendeur/admin voit tout
    if (commande.userId !== user.id && user.role === 'CLIENT') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    return NextResponse.json({ commande: parseJsonFields(commande) });
  } catch (error) {
    console.error('Erreur commande:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// PUT /api/commandes/[id] — mise à jour du statut
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const body = await request.json();
    const { status: newStatus, notes } = body;

    const commande = await prisma.order.findUnique({
      where: { id: params.id },
      include: { lines: true },
    });

    if (!commande) {
      return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 });
    }

    // Client : peut annuler/modifier seulement si EN_ATTENTE
    if (user.role === 'CLIENT') {
      if (commande.userId !== user.id) {
        return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
      }
      if (commande.status !== 'EN_ATTENTE') {
        return NextResponse.json(
          { error: 'Cette commande ne peut plus être modifiée.' },
          { status: 400 }
        );
      }
      if (newStatus === 'ANNULEE') {
        // Restituer le stock
        for (const line of commande.lines) {
          await prisma.product.update({
            where: { id: line.productId },
            data: { salesCount: { decrement: line.quantity } },
          });
        }
      }
    }

    // Vendeur/Admin : peut confirmer ou refuser
    if (user.role === 'VENDEUR' || user.role === 'ADMIN') {
      if (!['CONFIRMEE', 'REFUSEE', 'LIVREE'].includes(newStatus)) {
        return NextResponse.json({ error: 'Statut invalide.' }, { status: 400 });
      }
      if (newStatus === 'REFUSEE' && commande.status !== 'EN_ATTENTE') {
        return NextResponse.json(
          { error: 'Seules les commandes en attente peuvent être refusées.' },
          { status: 400 }
        );
      }
    }

    const updated = await prisma.order.update({
      where: { id: params.id },
      data: {
        status: newStatus,
        notes: notes || undefined,
      },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        lines: {
          include: {
            product: { select: { id: true, name: true, images: true } },
          },
        },
      },
    });

    // Envoyer notification WhatsApp au client
    try {
      const msg = generateStatusMessage({
        orderNumber: updated.orderNumber,
        lines: updated.lines.map((l) => ({
          name: l.product.name,
          quantity: l.quantity,
          unit: l.unit,
          subtotal: l.subtotal,
        })),
        total: updated.total,
        deliveryMode: updated.deliveryMode,
        latitude: updated.latitude,
        longitude: updated.longitude,
        manualAddress: updated.manualAddress,
        status: updated.status,
        motif: notes || undefined,
      });
      const clientUrl = getWhatsAppUrl(msg, updated.user.phone || undefined);
      console.log('[WHATSAPP CLIENT]', clientUrl);
    } catch (e) {
      console.error('[WHATSAPP ERROR]', e);
    }

    return NextResponse.json({ commande: updated });
  } catch (error) {
    console.error('Erreur mise à jour commande:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
