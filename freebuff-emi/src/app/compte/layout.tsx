'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserIcon,
  CubeIcon,
  HeartIcon,
  MapPinIcon,
  StarIcon,
  ArrowLeftStartOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronRightIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const SIDEBAR_LINKS = [
  { label: 'Mon profil', href: '/compte', icon: UserIcon },
  { label: 'Mes commandes', href: '/compte/commandes', icon: CubeIcon },
  { label: 'Mes favoris', href: '/compte/favoris', icon: HeartIcon },
  { label: 'Mes adresses', href: '/compte/adresses', icon: MapPinIcon },
  { label: 'Mes avis', href: '/compte/avis', icon: StarIcon },
];

export default function CompteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (!data?.user) {
          router.push('/connexion?redirect=/compte');
        } else {
          setUser(data.user);
        }
      })
      .catch(() => router.push('/connexion?redirect=/compte'));
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <div >
      <div >
        <div >
          <h1 >Mon compte</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            
            aria-label="Menu"
          >
            {sidebarOpen ? <XMarkIcon  /> : <Bars3Icon  />}
          </button>
        </div>

        <div >
          {/* Sidebar */}
          <aside className={`w-64 flex-shrink-0 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
            <div >
              {/* Infos utilisateur */}
              {user && (
                <div >
                  <div >
                    <span >
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <p >{user.name}</p>
                  <p >{user.email}</p>
                </div>
              )}

              {/* Navigation */}
              <nav >
                {SIDEBAR_LINKS.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-pill text-sm transition-colors duration-150 ${
                        isActive
                          ? 'bg-primary-soft text-primary font-medium'
                          : 'text-text/70 hover:text-text hover:bg-[rgba(30,81,40,0.04)]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span >{link.label}</span>
                      {isActive && <ChevronRightIcon   />}
                    </Link>
                  );
                })}
              </nav>

              {/* Déconnexion */}
              <button
                onClick={handleLogout}
                
              >
                <ArrowLeftStartOnRectangleIcon  />
                <span>Déconnexion</span>
              </button>
            </div>
          </aside>

          {/* Contenu */}
          <div >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
