'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Squares2X2Icon,
  CubeIcon,
  UsersIcon,
  CircleStackIcon,
  DocumentTextIcon,
  ChevronLeftIcon,
  Bars3Icon,
  ArrowLeftStartOnRectangleIcon,
  ShieldCheckIcon,
  CheckIcon,
  EnvelopeIcon,
  PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { SITE_NAME } from '@/lib/constants';

const NAV_ITEMS = [
  { label: 'Tableau de bord', href: '/admin', icon: Squares2X2Icon },
  { label: 'Produits', href: '/admin/produits', icon: CubeIcon },
  { label: 'Utilisateurs', href: '/admin/utilisateurs', icon: UsersIcon },
  { label: 'Abonnés', href: '/admin/newsletter', icon: EnvelopeIcon },
  { label: 'Envoyer', href: '/admin/newsletter/envoyer', icon: PaperAirplaneIcon },
  { label: 'CMS', href: '/admin/cms', icon: DocumentTextIcon },
  { label: 'Base de données', href: '/admin/bdd', icon: CircleStackIcon },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.user || data.user.role !== 'ADMIN') {
          router.push('/connexion');
          return;
        }
        setUser(data.user);
      })
      .catch(() => router.push('/connexion'));
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (!user) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div >
      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen bg-surface border-r border-[rgba(15,34,18,0.06)] z-40 transition-all duration-200 ${
          sidebarOpen ? 'w-64' : 'w-16'
        } md:block ${sidebarOpen ? 'block' : 'hidden'}`}
      >
        <div >
          <div >
            <Link href="/admin" >
              <div >
                <CheckIcon   />
              </div>
              {sidebarOpen && (
                <span >Admin</span>
              )}
            </Link>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              
            >
              <ChevronLeftIcon  className={`text-muted transition-transform duration-200 ${!sidebarOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <nav >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-card transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary-soft text-primary font-medium'
                      : 'text-text/70 hover:text-text hover:bg-primary-soft'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {sidebarOpen && <span >{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          <div >
            <Link href="/vendeur" >
              <CubeIcon  />
              {sidebarOpen && <span>Vue vendeur</span>}
            </Link>
            <Link href="/" >
              <ChevronLeftIcon  />
              {sidebarOpen && <span>Retour boutique</span>}
            </Link>
            <button onClick={handleLogout} >
              <ArrowLeftStartOnRectangleIcon  />
              {sidebarOpen && <span>Déconnexion</span>}
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div  onClick={() => setSidebarOpen(false)} />
      )}

      <div >
        <div >
          <div >
            <button onClick={() => setSidebarOpen(!sidebarOpen)} >
              <Bars3Icon  />
            </button>
            <div >
              <CheckIcon   />
              <span >Admin</span>
            </div>
            <div  />
          </div>
        </div>
        <div >{children}</div>
      </div>
    </div>
  );
}
