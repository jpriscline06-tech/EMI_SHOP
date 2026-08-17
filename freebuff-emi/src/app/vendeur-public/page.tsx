'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BuildingStorefrontIcon,
  StarIcon,
  MapPinIcon,
  CubeIcon,
  ShoppingCartIcon,
  CheckBadgeIcon,
  PaperAirplaneIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  UsersIcon,
  MagnifyingGlassIcon,
  XMarkIcon } from '@heroicons/react/24/outline';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { SkeletonProductGrid } from '@/components/Skeleton';

interface SellerSummary {
  id: string;
  slug: string;
  shopName: string;
  location: string | null;
  bio: string | null;
  rating: number;
  totalSales: number;
  yearsActive: number;
  certifications: string[];
  productCount: number;
  userImage: string | null;
}

const CERT_FILTERS = [
  'Agriculture Biologique',
  'Commerce Équitable',
  'Produit Local',
  '100% Bio',
  'Sans OGM',
  'Sans additifs',
  'Artisanal',
];

export default function VendeurPublicPage() {
  const [sellers, setSellers] = useState<SellerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [certFilter, setCertFilter] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        // On fetch tous les produits et on extrait les vendeurs uniques
        const res = await fetch('/api/vendeurs');
        const data = await res.json();
        setSellers(data.vendeurs || []);
      } catch {} finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Filtrer
  const filtered = sellers.filter((s) => {
    if (recherche.length >= 2) {
      const q = recherche.toLowerCase();
      if (
        !s.shopName.toLowerCase().includes(q) &&
        !(s.location || '').toLowerCase().includes(q) &&
        !(s.bio || '').toLowerCase().includes(q)
      ) return false;
    }
    if (certFilter.length > 0) {
      if (!certFilter.some((c) => s.certifications.includes(c))) return false;
    }
    return true;
  });

  const toggleCert = (cert: string) => {
    setCertFilter((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  if (loading) {
    return (
      <div >
        <div >
          <div  />
          <div  />
          <div >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} >
                <div >
                  <div  />
                  <div >
                    <div  />
                    <div  />
                  </div>
                </div>
                <div  />
                <div  />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div >
      <div >
        {/* Hero */}
        <div >
          <div >
            <UsersIcon  />
            Producteurs partenaires
          </div>
          <h1 >Nos producteurs</h1>
          <p >
            Découvrez les agriculteurs et artisans locaux qui cultivent et préparent
            les produits que vous achetez. Transparence et traçabilité.
          </p>
        </div>

        {/* Recherche + Filtres */}
        <div >
          <div >
            <MagnifyingGlassIcon   />
            <input
              type="text"
              placeholder="Rechercher un vendeur, un lieu..."
              
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
            {recherche && (
              <button onClick={() => setRecherche('')} >
                <XMarkIcon  />
              </button>
            )}
          </div>
        </div>

        {/* Filtres certifications */}
        <div >
          {CERT_FILTERS.map((cert) => (
            <button
              key={cert}
              onClick={() => toggleCert(cert)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-medium border transition-all duration-150 ${
                certFilter.includes(cert)
                  ? 'bg-primary text-white border-primary'
                  : 'bg-surface text-text/60 border-[rgba(30,81,40,0.1)] hover:border-primary hover:text-primary'
              }`}
            >
              <CheckCircleIcon  />
              {cert}
            </button>
          ))}
        </div>

        {/* Résultat count */}
        {filtered.length > 0 && (
          <p >
            {filtered.length} vendeur(s) trouvé(s)
            {certFilter.length > 0 && ` · ${certFilter.length} filtre(s) actif(s)`}
          </p>
        )}

        {/* Grille vendeurs */}
        {filtered.length === 0 ? (
          <div >
            <BuildingStorefrontIcon   />
            <p >
              {recherche.length >= 2
                ? `Aucun vendeur trouvé pour « ${recherche} ».`
                : 'Aucun vendeur ne correspond à ces critères.'}
            </p>
            <button onClick={() => { setRecherche(''); setCertFilter([]); }}
              >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div >
            {filtered.map((s) => (
              <Link
                key={s.id}
                href={`/vendeur/${s.slug}`}
                
              >
                <div >
                  <div >
                    <div >
                      <span >
                        {s.shopName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div >
                      <div >
                        <h3 >
                          {s.shopName}
                        </h3>
                        {s.rating > 0 && (
                          <div >
                            <StarIcon   />
                            <span >{s.rating.toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                      {s.location && (
                        <p >
                          <MapPinIcon  />
                          {s.location}
                        </p>
                      )}
                    </div>
                    <ChevronRightIcon   />
                  </div>

                  {s.bio && (
                    <p >
                      {s.bio}
                    </p>
                  )}

                  <div >
                    <span >
                      <CubeIcon  />
                      {s.productCount} produit(s)
                    </span>
                    <span >
                      <ShoppingCartIcon  />
                      {s.totalSales} vente(s)
                    </span>
                    <span >
                      <CheckBadgeIcon className="h-4 w-4" />
                      {s.yearsActive} ans d&apos;expérience
                    </span>
                  </div>

                  {s.certifications.length > 0 && (
                    <div >
                      {s.certifications.slice(0, 3).map((cert) => (
                        <span key={cert} >
                          {cert}
                        </span>
                      ))}
                      {s.certifications.length > 3 && (
                        <span >+{s.certifications.length - 3}</span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* CTA */}
        <div >
          <div  aria-hidden="true" />
          <div  aria-hidden="true" />
          <div >
            <h2 >
              Vous êtes producteur local ?
            </h2>
            <p >
              Rejoignez notre réseau de producteurs locaux et vendez vos produits
              bio directement aux consommateurs.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Bonjour%2C%20je%20souhaite%20devenir%20producteur%20partenaire%20sur%20Emi%20Market`}
              target="_blank" rel="noopener noreferrer"
              
            >
              <PaperAirplaneIcon className="h-4 w-4" />
              Devenir partenaire
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
