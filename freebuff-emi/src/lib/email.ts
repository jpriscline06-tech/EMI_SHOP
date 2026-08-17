/**
 * Service d'envoi d'emails
 *
 * Utilise Plunk (https://useplunk.com) en production, fallback console.log en dev.
 * Configuration : ajouter PLUNK_API_KEY dans .env.local
 */

import { SITE_NAME, EMAIL } from '@/lib/constants';

const PLUNK_API_KEY = process.env.PLUNK_API_KEY || '';
const FROM_EMAIL = process.env.FROM_EMAIL || EMAIL || 'noreply@emi-market.com';
const FROM_NAME = process.env.FROM_NAME || SITE_NAME;

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  headers?: Record<string, string>;
}

/**
 * Envoie un email via Plunk ou affiche dans la console en mode dev
 */
export async function sendEmail(payload: EmailPayload): Promise<{ sent: boolean; id?: string; error?: string }> {
  const { to, subject, html, headers } = payload;

  // Mode développement : log dans la console
  if (!PLUNK_API_KEY || PLUNK_API_KEY === 'sk_placeholder') {
    console.log('═══════════════════════════════════════════════════');
    console.log(`📧 [DEV EMAIL] À: ${to}`);
    console.log(`📧 [DEV EMAIL] Sujet: ${subject}`);
    console.log(`📧 [DEV EMAIL] Taille HTML: ${html.length} caractères`);
    console.log('═══════════════════════════════════════════════════');
    return { sent: true, id: `dev_${Date.now()}` };
  }

  try {
    const response = await fetch('https://api.useplunk.com/v1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${PLUNK_API_KEY}`,
      },
      body: JSON.stringify({
        to,
        from: FROM_EMAIL,
        fromName: FROM_NAME,
        subject,
        html,
        ...(headers ? { headers } : {}),
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error('❌ Erreur Plunk:', response.status, errBody);
      return { sent: false, error: `Erreur ${response.status}: ${errBody}` };
    }

    const data = await response.json();
    return { sent: true, id: data.id };
  } catch (error) {
    console.error('❌ Erreur envoi email:', error);
    return { sent: false, error: 'Erreur réseau lors de l\'envoi' };
  }
}

/**
 * Envoie un email à plusieurs destinataires (un par un pour éviter le spam)
 */
export async function sendBulkEmails(
  payloads: EmailPayload[],
  onProgress?: (sent: number, total: number) => void
): Promise<{ sent: number; failed: number; errors: string[] }> {
  let sent = 0;
  let failed = 0;
  const errors: string[] = [];

  const BATCH_SIZE = 50; // Envoi par lots de 50 pour éviter les rate limits
  const DELAY_MS = 200; // 200ms entre chaque envoi

  for (let i = 0; i < payloads.length; i += BATCH_SIZE) {
    const batch = payloads.slice(i, i + BATCH_SIZE);

    const results = await Promise.allSettled(
      batch.map(async (payload, index) => {
        // Délai progressif entre chaque email du batch
        await new Promise((r) => setTimeout(r, index * DELAY_MS));
        return sendEmail(payload);
      })
    );

    for (const result of results) {
      if (result.status === 'fulfilled' && result.value.sent) {
        sent++;
      } else {
        failed++;
        const err = result.status === 'rejected'
          ? result.reason?.message || 'Erreur inconnue'
          : result.value.error || 'Échec envoi';
        errors.push(err);
      }
    }

    if (onProgress) onProgress(sent, payloads.length);

    // Pause entre les lots
    if (i + BATCH_SIZE < payloads.length) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  return { sent, failed, errors };
}
