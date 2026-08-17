/**
 * Service d'envoi WhatsApp via Meta Cloud API
 *
 * Utilise l'API WhatsApp Cloud (gratuite pour les 1 000 premières conversations)
 * Fallback console.log + wa.me en développement si non configuré.
 *
 * Variables d'environnement requises :
 *   - WHATSAPP_TOKEN  : Jeton d'accès (System User Access Token)
 *   - WHATSAPP_PHONE_NUMBER_ID : ID du numéro de téléphone Meta Business
 */

import { SITE_NAME, WHATSAPP_NUMBER } from './constants';
import { formatPrice } from './whatsapp';

const API_VERSION = 'v22.0';
const BASE_URL = `https://graph.facebook.com/${API_VERSION}`;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
const ACCESS_TOKEN = process.env.WHATSAPP_TOKEN || '';

// ── Types ─────────────────────────────────────

interface WhatsAppTextMessage {
  messaging_product: 'whatsapp';
  to: string;
  type: 'text';
  text: { body: string; preview_url?: boolean };
}

interface WhatsAppLocationMessage {
  messaging_product: 'whatsapp';
  to: string;
  type: 'location';
  location: {
    latitude: number;
    longitude: number;
    name?: string;
    address?: string;
  };
}

// ── Helpers ──────────────────────────────────

/**
 * Nettoie un numéro de téléphone au format international (ex: 22890123456)
 */
function cleanPhone(phone: string): string {
  return phone.replace(/[^0-9]/g, '').replace(/^0+/, '');
}

/**
 * Vérifie si le service WhatsApp API est configuré
 */
function isConfigured(): boolean {
  return !!(PHONE_NUMBER_ID && ACCESS_TOKEN);
}

/**
 * Génère l'URL wa.me de fallback
 */
function waMeLink(phone: string, message: string): string {
  const number = cleanPhone(phone || WHATSAPP_NUMBER);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// ── Envoi de message ─────────────────────────

/**
 * Envoie un message texte WhatsApp via l'API Cloud
 * Fallback : console.log + génération du lien wa.me
 */
export async function sendWhatsAppText(
  to: string,
  body: string
): Promise<{ sent: boolean; waMeUrl?: string; error?: string }> {
  const phone = cleanPhone(to);
  if (!phone) {
    return { sent: false, error: 'Numéro de téléphone invalide.' };
  }

  // Mode développement : log + wa.me
  if (!isConfigured()) {
    const url = waMeLink(phone, body);
    console.log('═══════════════════════════════════════════════════');
    console.log(`📱 [DEV WHATSAPP] À: +${phone}`);
    console.log(`📱 [DEV WHATSAPP] Lien: ${url}`);
    console.log(`📱 [DEV WHATSAPP] Message:\n${body}`);
    console.log('═══════════════════════════════════════════════════');
    return { sent: false, waMeUrl: url };
  }

  try {
    const payload: WhatsAppTextMessage = {
      messaging_product: 'whatsapp',
      to: phone,
      type: 'text',
      text: { body, preview_url: true },
    };

    const res = await fetch(
      `${BASE_URL}/${PHONE_NUMBER_ID}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error('❌ Erreur WhatsApp API:', res.status, errBody);
      return { sent: false, error: `Erreur ${res.status}`, waMeUrl: waMeLink(phone, body) };
    }

    const data = await res.json();
    return { sent: true, waMeUrl: waMeLink(phone, body) };
  } catch (error) {
    console.error('❌ Erreur envoi WhatsApp:', error);
    return { sent: false, error: 'Erreur réseau', waMeUrl: waMeLink(phone, body) };
  }
}

/**
 * Envoie une localisation géographique via WhatsApp
 * Fallback : envoi d'un message texte avec le lien Google Maps
 */
export async function sendWhatsAppLocation(
  to: string,
  latitude: number,
  longitude: number,
  name?: string,
  address?: string
): Promise<{ sent: boolean; waMeUrl?: string; error?: string }> {
  const phone = cleanPhone(to);
  if (!phone) {
    return { sent: false, error: 'Numéro de téléphone invalide.' };
  }

  const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
  const fallbackBody = `📍 ${name || 'Localisation'}\n${address || ''}\n${mapsLink}`.trim();

  // Mode développement
  if (!isConfigured()) {
    const url = waMeLink(phone, fallbackBody);
    console.log('═══════════════════════════════════════════════════');
    console.log(`📍 [DEV WHATSAPP LOCATION] À: +${phone}`);
    console.log(`📍 ${mapsLink}`);
    console.log('═══════════════════════════════════════════════════');
    return { sent: false, waMeUrl: url };
  }

  try {
    // Envoyer d'abord un message texte avec le lien (fallback si la localisation ne passe pas)
    const textPayload: WhatsAppTextMessage = {
      messaging_product: 'whatsapp',
      to: phone,
      type: 'text',
      text: { body: fallbackBody, preview_url: true },
    };

    const res = await fetch(
      `${BASE_URL}/${PHONE_NUMBER_ID}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(textPayload),
      }
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error('❌ Erreur WhatsApp location:', res.status, errBody);
      return { sent: false, error: `Erreur ${res.status}`, waMeUrl: waMeLink(phone, fallbackBody) };
    }

    return { sent: true, waMeUrl: waMeLink(phone, fallbackBody) };
  } catch (error) {
    console.error('❌ Erreur envoi localisation:', error);
    return { sent: false, error: 'Erreur réseau', waMeUrl: waMeLink(phone, fallbackBody) };
  }
}

/**
 * Envoie les notifications WhatsApp pour une commande :
 * - Au client : détails de la commande + facture + sa propre géolocalisation
 * - Au vendeur : détails + facture + géolocalisation du client
 */
export async function sendOrderNotifications(
  params: {
    clientPhone: string | null;
    sellerPhone: string;
    clientName: string;
    orderNumber: string;
    lines: { name: string; quantity: number; unit: string; subtotal: number }[];
    total: number;
    deliveryMode: 'DOMICILE' | 'BOUTIQUE';
    latitude?: number | null;
    longitude?: number | null;
    manualAddress?: string | null;
  }
): Promise<{
  client: { sent: boolean; waMeUrl?: string };
  seller: { sent: boolean; waMeUrl?: string };
}> {


  // ── Facture complète ──
  const lignes = params.lines
    .map((l) => `• ${l.name}\n  ${l.quantity} × ${l.unit.toLowerCase()} = ${formatPrice(l.subtotal)}`)
    .join('\n\n');

  const delivery =
    params.deliveryMode === 'DOMICILE' ? '🚚 À domicile' : '🏪 À la boutique Emi Market';

  // Lien Maps client
  let mapsLink = '';
  if (params.latitude && params.longitude) {
    mapsLink = `📍 Localisation client :\nhttps://maps.google.com/?q=${params.latitude},${params.longitude}`;
  } else if (params.manualAddress) {
    mapsLink = `📍 Adresse : ${params.manualAddress}`;
  } else if (params.deliveryMode === 'BOUTIQUE') {
    mapsLink = `📍 Retrait à la boutique`;
  }

  // ── Message client ──
  const clientMsg = [
    `✅ *CONFIRMATION COMMANDE*`,
    '',
    `📋 N° ${params.orderNumber}`,
    '',
    lignes,
    '',
    `━━━━━━━━━━━━━━━━`,
    `💰 *TOTAL : ${formatPrice(params.total)}*`,
    `━━━━━━━━━━━━━━━━`,
    '',
    delivery,
    mapsLink,
    '',
    `Merci pour votre commande ! 🎉`,
    `Nous vous contacterons dès que votre commande sera prête.`,
    ``,
    `🌾 ${SITE_NAME}`,
  ]
    .filter(Boolean)
    .join('\n');

  // ── Message vendeur ──
  const sellerMsg = [
    `🆕 *NOUVELLE COMMANDE*`,
    '',
    `📋 ${params.orderNumber}`,
    `👤 Client : ${params.clientName}${params.clientPhone ? ` (${params.clientPhone})` : ''}`,
    '',
    lignes,
    '',
    `━━━━━━━━━━━━━━━━`,
    `💰 *TOTAL : ${formatPrice(params.total)}*`,
    `━━━━━━━━━━━━━━━━`,
    '',
    delivery,
    mapsLink,
    '',
    `📱 ${params.clientPhone ? `Contacter : https://wa.me/${cleanPhone(params.clientPhone)}` : ''}`,
  ]
    .filter(Boolean)
    .join('\n');

  // Envoi parallèle
  const [clientResult, sellerResult] = await Promise.all([
    params.clientPhone
      ? sendWhatsAppText(params.clientPhone, clientMsg)
      : Promise.resolve({ sent: false } as any),
    sendWhatsAppText(params.sellerPhone, sellerMsg),
  ]);

  return {
    client: { sent: clientResult.sent, waMeUrl: clientResult.waMeUrl },
    seller: { sent: sellerResult.sent, waMeUrl: sellerResult.waMeUrl },
  };
}
