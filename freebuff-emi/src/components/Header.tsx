'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bars3Icon,
  XMarkIcon,
  ShoppingCartIcon,
  UserIcon,
  ArrowLeftStartOnRectangleIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  StarIcon,
  ArrowPathIcon } from '@heroicons/react/24/outline';
import { SITE_NAME, NAV_LINKS, formatPrice } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/lib/toast-context';

export default function Header() {
  const router = useRouter();
  const { itemCount } = useCart();
  const toast = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // État de la recherche rapide
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Synchroniser l'état utilisateur au montage
  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  // Recherche avec debounce
  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    setSearchLoading(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/produits?recherche=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        const results = (data.produits || []).slice(0, 6);
        setSearchResults(results);
        setSearchOpen(results.length > 0);
        setSelectedIndex(-1);
      } catch {} finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [searchQuery]);

  // Fermer la recherche au clic en dehors
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!searchOpen || searchResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : 0));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : searchResults.length - 1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && searchResults[selectedIndex]) {
          router.push(`/produits/${searchResults[selectedIndex].slug}`);
          setSearchOpen(false);
          setSearchQuery('');
        } else if (searchQuery.length >= 2) {
          router.push(`/catalogue?recherche=${encodeURIComponent(searchQuery)}`);
          setSearchOpen(false);
        }
        break;
      case 'Escape':
        setSearchOpen(false);
        searchInputRef.current?.blur();
        break;
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    setUser(null);
    setUserMenuOpen(false);
    toast.success('Déconnexion réussie.');
    router.push('/');
    router.refresh();
  };

  return (
    <header >
      <div >
        <div >
          {/* Logo */}
          <Link href="/" >
            <div >
              <span >E</span>
            </div>
            <span >
              {SITE_NAME}
            </span>
          </Link>

          {/* Barre de recherche rapide (desktop) */}
          <div ref={searchRef} >
            <MagnifyingGlassIcon   />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Rechercher un produit..."
              
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => { if (searchResults.length > 0) setSearchOpen(true); }}
              onKeyDown={handleKeyDown}
              aria-label="Rechercher"
              autoComplete="off"
            />
            {searchLoading && (
              <ArrowPathIcon className="animate-spin"   />
            )}
            {searchQuery && !searchLoading && (
              <button
                onClick={() => { setSearchQuery(''); setSearchOpen(false); }}
                
              >
                <XMarkIcon  />
              </button>
            )}

            {/* Dropdown résultats */}
            {searchOpen && searchResults.length > 0 && (
              <div >
                {searchResults.map((p, i) => {
                  const prixMin = Math.min(...(p.unitPrices?.map((u: any) => u.price) || [0]));
                  return (
                    <Link
                      key={p.id}
                      href={`/produits/${p.slug}`}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className={`flex items-center gap-3 px-4 py-3 transition-colors duration-150 ${
                        i === selectedIndex ? 'bg-primary-soft' : 'hover:bg-[rgba(30,81,40,0.04)]'
                      }`}
                    >
                      <div >
                        <span >{p.name[0]}</span>
                      </div>
                      <div >
                        <p >{p.name}</p>
                        <p >
                          {p.origin ? `${p.origin} — ` : ''}
                          {formatPrice(prixMin)}
                        </p>
                      </div>
                      {p._count?.reviews > 0 && (
                        <div >
                          <StarIcon   />
                          <span>{p._count.reviews}</span>
                        </div>
                      )}
                    </Link>
                  );
                })}
                <Link
                  href={`/catalogue?recherche=${encodeURIComponent(searchQuery)}`}
                  onClick={() => { setSearchOpen(false); }}
                  
                >
                  Voir tous les résultats →
                </Link>
              </div>
            )}
          </div>

          {/* Navigation desktop */}
          <nav >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div >
            {/* Recherche mobile */}
            <button
              onClick={() => { setMobileOpen(false); router.push('/catalogue'); }}
              
              aria-label="Rechercher"
            >
              <MagnifyingGlassIcon  />
            </button>

            {/* Panier avec compteur temps réel */}
            <Link
              href="/panier"
              
              aria-label="Panier"
            >
              <ShoppingCartIcon  />
              {itemCount > 0 && (
                <span >
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* Utilisateur connecté */}
            {user ? (
              <div >
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  
                  aria-label="Menu utilisateur"
                >
                  <UserIcon  />
                  <span >{user.name}</span>
                  <ChevronDownIcon  className={`transition-transform duration-150 ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {userMenuOpen && (
                  <div >
                    <Link
                      href="/compte"
                      
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Mon profil
                    </Link>
                    <Link
                      href="/compte/commandes"
                      
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Mes commandes
                    </Link>
                    {user.role === 'VENDEUR' && (
                      <Link
                        href="/vendeur"
                        
                        onClick={() => setUserMenuOpen(false)}
                      >
                        Tableau de bord vendeur
                      </Link>
                    )}
                    {user.role === 'ADMIN' && (
                      <Link
                        href="/admin"
                        
                        onClick={() => setUserMenuOpen(false)}
                      >
                        Administration
                      </Link>
                    )}
                    <hr  />
                    <button
                      onClick={handleLogout}
                      
                    >
                      <ArrowLeftStartOnRectangleIcon  />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/connexion"
                
              >
                Connexion
              </Link>
            )}

            {/* Menu mobile */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              
              aria-label="Menu"
            >
              {mobileOpen ? <XMarkIcon  /> : <Bars3Icon  />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation mobile */}
      {mobileOpen && (
        <nav >
          <div >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
