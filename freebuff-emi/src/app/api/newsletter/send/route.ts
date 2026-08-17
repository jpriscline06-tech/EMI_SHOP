import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { sendEmail, sendBulkEmails } from '@/lib/email';
import { newsletterTemplate, unsubscribeUrl } from '@/lib/email-templates';

// POST /api/newsletter/send — Envoyer une newsletter à tous les abonnés (admin uniquement)
export async function POST(request: NextRequest) {
  try {
    // Vérification admin
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const body = await request.json();
    const { title, content, ctaText, ctaUrl, imageUrl, testEmail } = body;

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Titre requis.' }, { status: 400 });
    }
    if (!content?.trim()) {
      return NextResponse.json({ error: 'Contenu requis.' }, { status: 400 });
    }

    // Si c'est un test, on n'envoie qu'à l'admin
    if (testEmail) {
      const tpl = newsletterTemplate({ title, content, ctaText, ctaUrl, imageUrl });
      const result = await sendEmail({
        to: user.email,
        subject: `[TEST] ${tpl.subject}`,
        html: tpl.html,
      });

      if (result.sent) {
        return NextResponse.json({ message: 'Email de test envoyé avec succès !', id: result.id });
      }
      return NextResponse.json({ error: result.error || 'Erreur envoi test.' }, { status: 500 });
    }

    // Récupérer les abonnés actifs
    const subscribers = await prisma.newsletter.findMany({
      where: { subscribed: true },
      select: { email: true, name: true, unsubscribeToken: true },
    });

    if (subscribers.length === 0) {
      return NextResponse.json({ error: 'Aucun abonné actif.' }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    // Préparer les payloads individuels (un par abonné, avec URL désabonnement personnalisée)
    const payloads = subscribers.map((sub) => {
      const tpl = newsletterTemplate({ title, content, ctaText, ctaUrl, imageUrl });
      const unsubscribeLink = sub.unsubscribeToken
        ? unsubscribeUrl(sub.unsubscribeToken, baseUrl)
        : `${baseUrl}/desabonnement?email=${encodeURIComponent(sub.email)}`;

      // Remplacer le placeholder de désabonnement
      const html = tpl.html.replace(/{{UNSUBSCRIBE_URL}}/g, unsubscribeLink);

      return {
        to: sub.email,
        subject: tpl.subject,
        html,
        headers: {
          'List-Unsubscribe': `<${unsubscribeLink}>`,
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
      };
    });

    // Envoyer en lots
    const result = await sendBulkEmails(payloads, (sent, total) => {
      console.log(`📧 Newsletter : ${sent}/${total} envoyés`);
    });

    // Journaliser l'envoi
    await prisma.accessLog.create({
      data: {
        userId: user.id,
        action: 'NEWSLETTER_SEND',
        resource: 'newsletter',
        success: result.failed === 0,
        ip: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || undefined,
      },
    });

    return NextResponse.json({
      message: `Newsletter envoyée à ${result.sent} abonné(s)${result.failed > 0 ? ` (${result.failed} échec(s))` : ''}.`,
      sent: result.sent,
      failed: result.failed,
      total: subscribers.length,
    });
  } catch (error) {
    console.error('Erreur envoi newsletter:', error);
    return NextResponse.json({ error: 'Erreur lors de l\'envoi.' }, { status: 500 });
  }
}
