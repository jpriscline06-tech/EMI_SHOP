import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

// Routes protégées par rôle
const protectedRoutes: Record<string, string[]> = {
  '/vendeur': ['VENDEUR', 'ADMIN'],
  '/vendeur/:path*': ['VENDEUR', 'ADMIN'],
  '/admin': ['ADMIN'],
  '/admin/:path*': ['ADMIN'],
  '/profil': ['CLIENT', 'VENDEUR', 'ADMIN'],
  '/commandes': ['CLIENT', 'VENDEUR', 'ADMIN'],
  '/compte': ['CLIENT', 'VENDEUR', 'ADMIN'],
  '/compte/:path*': ['CLIENT', 'VENDEUR', 'ADMIN'],
  '/panier': ['CLIENT'],
};

const authRoutes = ['/connexion', '/inscription'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('emi_token')?.value;

  // Vérifier si la route est protégée
  let requiredRoles: string[] | null = null;

  // Vérification exacte
  if (protectedRoutes[pathname]) {
    requiredRoles = protectedRoutes[pathname];
  }

  // Vérification par pattern (pour les routes dynamiques)
  for (const [pattern, roles] of Object.entries(protectedRoutes)) {
    if (pattern.includes(':path*')) {
      const basePath = pattern.replace('/:path*', '');
      if (pathname.startsWith(basePath)) {
        requiredRoles = roles;
        break;
      }
    }
  }

  // Route protégée sans token
  if (requiredRoles && !token) {
    const loginUrl = new URL('/connexion', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Route protégée avec token invalide
  if (requiredRoles && token) {
    const payload = verifyToken(token);
    if (!payload) {
      const loginUrl = new URL('/connexion', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete('emi_token');
      return response;
    }

    // Vérifier le rôle
    if (!requiredRoles.includes(payload.role)) {
      // Journaliser la tentative d'accès non autorisé
      console.warn(`[ACCÈS REFUSÉ] ${payload.email} (${payload.role}) → ${pathname}`);

      // Rediriger vers l'accueil avec un message
      const homeUrl = new URL('/', request.url);
      const response = NextResponse.redirect(homeUrl);
      return response;
    }
  }

  // Rediriger les utilisateurs connectés loin des pages d'auth
  if (authRoutes.includes(pathname) && token) {
    const payload = verifyToken(token);
    if (payload) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
};
