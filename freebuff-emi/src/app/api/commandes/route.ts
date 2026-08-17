import { NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { WHATSAPP_NUMBER } from '@/lib/constants';

import { sendOrderNotifications } from '@/lib/whatsapp-api';

export const dynamic = 'force-dynamic';

// GET /api/commandes
export async function GET(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const statut = searchParams.get('statut');
    const vueVendeur = searchParams.get('vendeur');

    const where: Record<string, unknown> = {};

    if (vueVendeur === 'true' && (user.role === 'VENDEUR' || user.role === 'ADMIN')) {
      // Voir toutes les commandes
    } else {
      where.userId = user.id;
    }

    if (statut) where.status = statut;

    const commandes = await prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        lines: {
          include: {
            product: { select: { id: true, name: true, images: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ commandes: parseJsonFields(commandes) });
  } catch (error) {
    console.error('Erreur commandes:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// POST /api/commandes — créer une commande
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Connectez-vous pour commander.' }, { status: 401 });
    }

    const body = await request.json();
    const { items, deliveryMode, latitude, longitude, manualAddress } = body;

    if (!items?.length) {
      return NextResponse.json({ error: 'Panier vide.' }, { status: 400 });
    }

    // Générer le numéro de commande EM-AAAAMMJJ-XXX
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const count = await prisma.order.count({
      where: { createdAt: { gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) } },
    });
    const orderNumber = `EM-${dateStr}-${String(count + 1).padStart(3, '0')}`;

    // Calculer le total et créer les lignes
    let total = 0;
    const linesData = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { id: true, stockStatus: true, salesCount: true },
      });

      if (!product || product.stockStatus === 'RUPTURE') {
        return NextResponse.json(
          { error: `${item.name} n'est plus disponible.` },
          { status: 400 }
        );
      }

      const subtotal = item.unitPrice * item.quantity;
      total += subtotal;

      linesData.push({
        productId: item.productId,
        unit: item.unit,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal,
      });

      // Incrémenter le compteur de ventes
      await prisma.product.update({
        where: { id: item.productId },
        data: { salesCount: { increment: item.quantity } },
      });
    }

    const commande = await prisma.order.create({
      data: {
        orderNumber,
        userId: user.id,
        total,
        deliveryMode: deliveryMode || 'BOUTIQUE',
        latitude: latitude || null,
        longitude: longitude || null,
        manualAddress: manualAddress || null,
        status: 'EN_ATTENTE',
        lines: { create: linesData },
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

    // ── Envoyer notifications WhatsApp automatiques ──
    let waResult: { client: { sent: boolean; waMeUrl?: string }; seller: { sent: boolean; waMeUrl?: string } } | null = null;
    try {
      const lines = linesData.map((l: any) => ({
        name: commande.lines.find((cl: any) => cl.productId === l.productId)?.product?.name || '',
        quantity: l.quantity,
        unit: l.unit,
        subtotal: l.subtotal,
      }));

      waResult = await sendOrderNotifications({
        clientPhone: user.phone || null,
        sellerPhone: process.env.VENDEUR_WHATSAPP || WHATSAPP_NUMBER,
        clientName: user.name,
        orderNumber,
        lines,
        total,
        deliveryMode: deliveryMode || 'BOUTIQUE',
        latitude: latitude || null,
        longitude: longitude || null,
        manualAddress: manualAddress || null,
      });

      console.log('[WHATSAPP OK] Client:', waResult.client.sent, '| Vendeur:', waResult.seller.sent);
    } catch (e) {
      console.error('[WHATSAPP ERROR]', e);
    }

    // Résultats WhatsApp dans la réponse
    const whatsappResult = {
      client: waResult?.client || null,
      seller: waResult?.seller || null,
    };

    return NextResponse.json({ commande: parseJsonFields(commande), whatsapp: whatsappResult }, { status: 201 });
  } catch (error) {
    console.error('Erreur création commande:', error);
    return NextResponse.json({ error: 'Erreur lors de la création de la commande.' }, { status: 500 });
  }
}
