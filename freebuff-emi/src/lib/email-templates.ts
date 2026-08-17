/**
 * Templates d'emails HTML pour la newsletter Emi Market
 * Style inline pour compatibilité avec tous les clients email
 */

import { SITE_NAME, EMAIL, WHATSAPP_NUMBER, EMI_MAP_COORDS, SITE_TAGLINE } from '@/lib/constants';

// ── Styles partagés ──────────────────────────

const BASE_STYLES = {
  body: 'font-family: Inter, Arial, sans-serif; background: #FAF8F5; margin: 0; padding: 0;',
  container: 'max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 18px; overflow: hidden;',
  header: 'background: #1E5128; padding: 32px 24px; text-align: center;',
  headerTitle: 'color: #FFFFFF; font-family: "Playfair Display", Georgia, serif; font-size: 24px; font-weight: 600; margin: 0;',
  content: 'padding: 32px 24px;',
  footer: 'background: #1E5128; padding: 24px; text-align: center;',
  footerText: 'color: rgba(255,255,255,0.6); font-size: 12px; line-height: 1.6; margin: 0;',
  h2: 'color: #0F2212; font-family: "Playfair Display", Georgia, serif; font-size: 22px; font-weight: 600; margin: 0 0 12px 0;',
  p: 'color: #3D483E; font-size: 15px; line-height: 1.7; margin: 0 0 16px 0;',
  pSmall: 'color: #8A948B; font-size: 13px; line-height: 1.5; margin: 0 0 12px 0;',
  btn: 'display: inline-block; padding: 12px 28px; background: #1E5128; color: #FFFFFF; text-decoration: none; border-radius: 999px; font-size: 14px; font-weight: 500;',
  btnAccent: 'display: inline-block; padding: 12px 28px; background: #F4B41A; color: #0F2212; text-decoration: none; border-radius: 999px; font-size: 14px; font-weight: 500;',
  link: 'color: #1E5128; text-decoration: underline;',
  divider: 'border: none; border-top: 1px solid rgba(30,81,40,0.1); margin: 24px 0;',
};

function wrapHtml(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="${BASE_STYLES.body}">
  <table width="100%" cellpadding="0" style="padding: 24px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" style="${BASE_STYLES.container}">
          <!-- HEADER -->
          <tr>
            <td style="${BASE_STYLES.header}">
              <h1 style="${BASE_STYLES.headerTitle}">${SITE_NAME}</h1>
              <p style="color: rgba(255,255,255,0.7); font-size: 13px; margin: 8px 0 0 0;">
                ${SITE_TAGLINE}
              </p>
            </td>
          </tr>

          <!-- CONTENT -->
          <tr>
            <td style="${BASE_STYLES.content}">
              ${bodyHtml}
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="${BASE_STYLES.footer}">
              <p style="${BASE_STYLES.footerText}">
                ${SITE_NAME} &mdash; ${EMI_MAP_COORDS.address}<br/>
                <a href="mailto:${EMAIL}" style="color: rgba(255,255,255,0.7);">${EMAIL}</a>
                ${WHATSAPP_NUMBER ? `&bull; <a href="https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}" style="color: rgba(255,255,255,0.7);">WhatsApp</a>` : ''}
              </p>
              <p style="${BASE_STYLES.footerText}; margin-top: 12px;">
                Vous recevez cet email car vous êtes abonné à la newsletter ${SITE_NAME}.
                <br/>
                <a href="{{UNSUBSCRIBE_URL}}" style="color: rgba(255,255,255,0.7); text-decoration: underline;">
                  Se désabonner
                </a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ── Templates ────────────────────────────────

/**
 * Email de bienvenue après inscription à la newsletter
 */
export function welcomeEmail(name?: string | null): { subject: string; html: string } {
  const greeting = name ? `Bonjour ${name.trim()} !` : 'Bienvenue sur Emi Market !';
  const subject = `Bienvenue dans la newsletter ${SITE_NAME} ! 🎉`;

  const body = `
    <h2 style="${BASE_STYLES.h2}">${greeting}</h2>
    <p style="${BASE_STYLES.p}">
      Merci de vous être abonné à notre newsletter ! Vous recevrez désormais :
    </p>
    <table width="100%" cellpadding="0">
      <tr>
        <td style="padding: 8px 0;">
          <table cellpadding="0">
            <tr>
              <td width="24" style="vertical-align: top; color: #1E5128; font-size: 18px;">✓</td>
              <td style="padding-left: 8px;">
                <p style="${BASE_STYLES.pSmall}"><strong>Nos nouveaux produits</strong> — Les dernières récoltes de nos producteurs partenaires</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <table cellpadding="0">
            <tr>
              <td width="24" style="vertical-align: top; color: #1E5128; font-size: 18px;">✓</td>
              <td style="padding-left: 8px;">
                <p style="${BASE_STYLES.pSmall}"><strong>Promotions exclusives</strong> — Des offres spéciales réservées aux abonnés</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <table cellpadding="0">
            <tr>
              <td width="24" style="vertical-align: top; color: #1E5128; font-size: 18px;">✓</td>
              <td style="padding-left: 8px;">
                <p style="${BASE_STYLES.pSmall}"><strong>Recettes et astuces</strong> — Découvrez comment cuisiner nos produits locaux</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <hr style="${BASE_STYLES.divider}" />
    <p style="${BASE_STYLES.p}">
      En attendant, découvrez notre catalogue de produits 100% bio issus de producteurs locaux.
    </p>
    <table width="100%" cellpadding="0">
      <tr>
        <td align="center" style="padding: 8px 0 16px 0;">
          <a href="{{CATALOGUE_URL}}" style="${BASE_STYLES.btnAccent}">
            Découvrir le catalogue
          </a>
        </td>
      </tr>
    </table>
    <p style="${BASE_STYLES.pSmall}">
      À très bientôt sur ${SITE_NAME} !<br/>
      — L&apos;équipe ${SITE_NAME}
    </p>
  `;

  return { subject, html: wrapHtml(subject, body) };
}

/**
 * Email de désabonnement confirmé
 */
export function unsubscribeEmail(name?: string | null): { subject: string; html: string } {
  const greeting = name ? `${name.trim()}, vous êtes bien désabonné.` : 'Vous êtes bien désabonné.';
  const subject = `Vous êtes désabonné de ${SITE_NAME}`;

  const body = `
    <h2 style="${BASE_STYLES.h2}">😢 ${greeting}</h2>
    <p style="${BASE_STYLES.p}">
      Nous sommes tristes de vous voir partir. Vous ne recevrez plus nos emails.
    </p>
    <p style="${BASE_STYLES.p}">
      Si vous le souhaitez, vous pouvez vous réabonner à tout moment depuis notre site.
    </p>
    <table width="100%" cellpadding="0">
      <tr>
        <td align="center" style="padding: 8px 0;">
          <a href="{{SITE_URL}}" style="${BASE_STYLES.btn}">
            Retour sur ${SITE_NAME}
          </a>
        </td>
      </tr>
    </table>
    <hr style="${BASE_STYLES.divider}" />
    <p style="${BASE_STYLES.pSmall}">
      Merci pour votre confiance passée.<br/>
      — L&apos;équipe ${SITE_NAME}
    </p>
  `;

  return { subject, html: wrapHtml(subject, body) };
}

/**
 * Template de newsletter générique (pour envoi groupé)
 */
export function newsletterTemplate(payload: {
  title: string;
  content: string;
  ctaText?: string;
  ctaUrl?: string;
  imageUrl?: string;
}): { subject: string; html: string } {
  const { title, content, ctaText, ctaUrl, imageUrl } = payload;

  let body = `
    <h2 style="${BASE_STYLES.h2}">${title}</h2>
    ${imageUrl ? `<img src="${imageUrl}" alt="" style="width: 100%; height: auto; border-radius: 14px; margin-bottom: 20px;" />` : ''}
    <div style="${BASE_STYLES.p}">${content.replace(/\n/g, '<br/>')}</div>
  `;

  if (ctaText && ctaUrl) {
    body += `
      <table width="100%" cellpadding="0">
        <tr>
          <td align="center" style="padding: 16px 0;">
            <a href="${ctaUrl}" style="${BASE_STYLES.btnAccent}">
              ${ctaText}
            </a>
          </td>
        </tr>
      </table>
    `;
  }

  body += `
    <hr style="${BASE_STYLES.divider}" />
    <p style="${BASE_STYLES.pSmall}">
      Merci de votre fidélité !<br/>
      — L&apos;équipe ${SITE_NAME}
    </p>
  `;

  return { subject: title, html: wrapHtml(title, body) };
}

/**
 * Email de test (vérifier que la configuration fonctionne)
 */
export function testEmail(): { subject: string; html: string } {
  const subject = `🔧 Test de configuration email — ${SITE_NAME}`;

  const body = `
    <h2 style="${BASE_STYLES.h2}">✅ Test réussi !</h2>
    <p style="${BASE_STYLES.p}">
      Cet email confirme que votre configuration d&apos;envoi d&apos;emails fonctionne correctement.
    </p>
    <table width="100%" cellpadding="0" style="background: #F0F4F0; border-radius: 14px; padding: 20px; margin-bottom: 20px;">
      <tr>
        <td>
          <p style="${BASE_STYLES.pSmall}; margin: 0;">
            <strong>Service :</strong> Plunk<br/>
            <strong>Date :</strong> ${new Date().toLocaleDateString('fr-FR', { dateStyle: 'full' })}<br/>
            <strong>Délivrabilité :</strong> OK
          </p>
        </td>
      </tr>
    </table>
    <p style="${BASE_STYLES.pSmall}">
      Vous pouvez maintenant envoyer des newsletters à vos abonnés depuis l&apos;interface d&apos;administration.
    </p>
  `;

  return { subject, html: wrapHtml(subject, body) };
}

/**
 * Génère l'URL de désabonnement à injecter dans les templates
 */
export function unsubscribeUrl(token: string, baseUrl?: string): string {
  const siteUrl = baseUrl || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return `${siteUrl}/desabonnement?token=${token}`;
}
