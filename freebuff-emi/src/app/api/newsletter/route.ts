import { NextRequest, NextResponse } from 'next/server';
import prisma, { parseJsonFields } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import crypto from 'crypto';
import { sendEmail } from '@/lib/email';
import { welcomeEmail, unsubscribeUrl } from '@/lib/email-templates';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateToken(): string {
  return crypto.randomBytes(24).toString('hex');
}

// POST /api/newsletter — S'inscrire
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, preferences, source } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email requis.' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json({ error: 'Format d\'email invalide.' }, { status: 400 });
    }

    if (name && name.trim().length > 100) {
      return NextResponse.json({ error: 'Le nom est trop long (100 caractères max).' }, { status: 400 });
    }

    // Catégories valides
    const validCategories = ['cereales', 'legumineuses', 'huiles', 'miels', 'fruits-secs', 'farines'];
    const selectedPrefs = Array.isArray(preferences)
      ? preferences.filter((p: string) => validCategories.includes(p))
      : [];

    const existing = await prisma.newsletter.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      if (existing.subscribed) {
        return NextResponse.json(
          { message: 'Vous êtes déjà inscrit à notre newsletter !' },
          { status: 200 }
        );
      }

      // Réabonnement — mettre à jour les infos
      const updated = await prisma.newsletter.update({
        where: { id: existing.id },
        data: {
          subscribed: true,
          name: name?.trim() || existing.name,
          preferences: selectedPrefs.length > 0 ? JSON.stringify(selectedPrefs) : existing.preferences as string,
          unsubscribeToken: generateToken(),
        },
      });

      // Envoyer email de bienvenue (réabonnement)
      const tpl = welcomeEmail(name || existing.name);
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
      sendEmail({
        to: cleanEmail,
        subject: tpl.subject,
        html: tpl.html
          .replace(/{{UNSUBSCRIBE_URL}}/g, unsubscribeUrl(updated.unsubscribeToken!, baseUrl))
          .replace(/{{CATALOGUE_URL}}/g, `${baseUrl}/catalogue`)
          .replace(/{{SITE_URL}}/g, baseUrl),
      }).catch((err) => console.error('Erreur envoi bienvenue réabo:', err));

      return NextResponse.json(
        { message: 'Réabonnement confirmé ! Merci !' },
        { status: 200 }
      );
    }

    // Nouvel abonnement
    const newSub = await prisma.newsletter.create({
      data: {
        email: cleanEmail,
        name: name?.trim() || null,
        preferences: JSON.stringify(selectedPrefs),
        source: source || 'footer',
        unsubscribeToken: generateToken(),
      },
    });

    // Envoyer l'email de bienvenue (non bloquant)
    const tpl = welcomeEmail(name);
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    sendEmail({
      to: cleanEmail,
      subject: tpl.subject,
      html: tpl.html
        .replace(/{{UNSUBSCRIBE_URL}}/g, unsubscribeUrl(newSub.unsubscribeToken!, baseUrl))
        .replace(/{{CATALOGUE_URL}}/g, `${baseUrl}/catalogue`)
        .replace(/{{SITE_URL}}/g, baseUrl),
    }).catch((err) => console.error('Erreur envoi bienvenue:', err));

    return NextResponse.json(
      { message: 'Merci de votre inscription à notre newsletter !' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Erreur newsletter:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// PUT /api/newsletter — Se désabonner
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');
    const email = searchParams.get('email');

    if (token) {
      const sub = await prisma.newsletter.findUnique({
        where: { unsubscribeToken: token },
      });
      if (!sub) {
        return NextResponse.json({ error: 'Lien de désabonnement invalide.' }, { status: 404 });
      }
      await prisma.newsletter.update({
        where: { id: sub.id },
        data: { subscribed: false, unsubscribeToken: null },
      });
      return NextResponse.json({ message: 'Vous êtes bien désabonné. À bientôt !' });
    }

    if (email) {
      const cleanEmail = email.trim().toLowerCase();
      const sub = await prisma.newsletter.findUnique({
        where: { email: cleanEmail },
      });
      if (!sub) {
        return NextResponse.json({ error: 'Email non trouvé.' }, { status: 404 });
      }
      await prisma.newsletter.update({
        where: { id: sub.id },
        data: { subscribed: false, unsubscribeToken: null },
      });
      return NextResponse.json({ message: 'Vous êtes bien désabonné. À bientôt !' });
    }

    return NextResponse.json(
      { error: 'Token ou email requis pour se désabonner.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Erreur désabonnement:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}

// GET /api/newsletter — Liste des abonnés (admin uniquement)
export async function GET(request: NextRequest) {
  try {
    // Vérification admin
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé.' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const search = searchParams.get('search') || '';
    const filterSubscribed = searchParams.get('subscribed');

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { email: { contains: search } },
        { name: { contains: search } },
      ];
    }
    if (filterSubscribed === 'true') where.subscribed = true;
    else if (filterSubscribed === 'false') where.subscribed = false;

    const [subscribers, total] = await Promise.all([
      prisma.newsletter.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.newsletter.count({ where }),
    ]);

    return NextResponse.json({ subscribers: parseJsonFields(subscribers), total, page, totalPages: Math.ceil(total / limit) });
  } catch (error) {
    console.error('Erreur liste newsletter:', error);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
