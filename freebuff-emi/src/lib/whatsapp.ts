import { SITE_NAME, WHATSAPP_NUMBER, EMI_MAP_COORDS } from './constants';

export interface OrderInfo {
  orderNumber: string;
  lines: { name: string; quantity: number; unit: string; subtotal: number }[];
  total: number;
  deliveryMode: string;
  latitude?: number | null;
  longitude?: number | null;
  manualAddress?: string | null;
  status?: string;
  motif?: string;
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString('fr-FR')} FCFA`;
}

/**
 * Génère le message WhatsApp pour une nouvelle commande (client + vendeur)
 */
export function generateOrderMessage(order: OrderInfo): string {
  const lines = order.lines
    .map((l) => `• ${l.name} — ${l.quantity} ${l.unit.toLowerCase()} — ${formatPrice(l.subtotal)}`)
    .join('\n');

  const delivery = order.deliveryMode === 'DOMICILE' ? 'à domicile' : 'à la boutique Emi Market';

  let location: string;
  if (order.latitude && order.longitude) {
    location = `📍 Localisation : https://maps.google.com/?q=${order.latitude},${order.longitude}`;
  } else if (order.manualAddress) {
    location = `📍 Adresse : ${order.manualAddress}`;
  } else if (order.deliveryMode === 'BOUTIQUE') {
    location = `📍 ${EMI_MAP_COORDS.address} (https://maps.google.com/?q=${EMI_MAP_COORDS.lat},${EMI_MAP_COORDS.lng})`;
  } else {
    location = '📍 Adresse non spécifiée';
  }

  return [
    `🌾 ${SITE_NAME} — Commande ${order.orderNumber}`,
    '',
    lines,
    '',
    `TOTAL : ${formatPrice(order.total)}`,
    `Livraison : ${delivery}`,
    location,
  ].join('\n');
}

/**
 * Génère le message WhatsApp pour un changement de statut de commande
 */
export function generateStatusMessage(order: OrderInfo): string {
  const statusLabels: Record<string, string> = {
    CONFIRMEE: '✅ Confirmée',
    REFUSEE: '❌ Refusée',
    LIVREE: '📦 Livrée',
    ANNULEE: '🗑️ Annulée',
    EN_ATTENTE: '⏳ En attente',
  };

  const label = statusLabels[order.status || ''] || order.status || 'Inconnu';
  const motif = order.motif ? `\nMotif : ${order.motif}` : '';

  return [
    `🌾 ${SITE_NAME} — Mise à jour commande ${order.orderNumber}`,
    '',
    `Statut : ${label}${motif}`,
    '',
    `Total : ${formatPrice(order.total)}`,
  ].join('\n');
}

/**
 * Génère l'URL wa.me pour une commande
 */
export function getWhatsAppUrl(message: string, phone?: string): string {
  const number = (phone || WHATSAPP_NUMBER).replace(/[^0-9]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Envoie un message WhatsApp au client et au vendeur
 * Retourne les URLs wa.me générées
 */
export function getOrderWhatsAppUrls(
  order: OrderInfo,
  clientPhone?: string | null,
  vendeurPhone: string = WHATSAPP_NUMBER
): { clientUrl: string; vendeurUrl: string } {
  const orderMsg = generateOrderMessage(order);

  return {
    clientUrl: clientPhone
      ? `https://wa.me/${clientPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(orderMsg)}`
      : getWhatsAppUrl(orderMsg, WHATSAPP_NUMBER),
    vendeurUrl: getWhatsAppUrl(orderMsg, vendeurPhone),
  };
}

/**
 * Génère un message WhatsApp pour le vendeur (notification de nouvelle commande)
 */
export function generateVendeurNotification(order: OrderInfo, clientName: string, clientPhone?: string): string {
  const lines = order.lines
    .map((l) => `• ${l.name} — ${l.quantity} ${l.unit.toLowerCase()} — ${formatPrice(l.subtotal)}`)
    .join('\n');

  return [
    `🆕 NOUVELLE COMMANDE ${order.orderNumber}`,
    '',
    `Client : ${clientName}${clientPhone ? ` (${clientPhone})` : ''}`,
    '',
    lines,
    '',
    `TOTAL : ${formatPrice(order.total)}`,
    `Livraison : ${order.deliveryMode === 'DOMICILE' ? 'À domicile' : 'À la boutique'}`,
  ].join('\n');
}
