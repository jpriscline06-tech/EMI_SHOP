'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BuildingStorefrontIcon,
  StarIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  CheckBadgeIcon,
  ShoppingCartIcon,
  ChevronRightIcon,
  CubeIcon,
  ClockIcon,
  CheckCircleIcon,
  CalendarDaysIcon,
  ArrowLeftIcon,
  PaperAirplaneIcon,
  ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { formatPrice, WHATSAPP_NUMBER } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/lib/toast-context';
import FavoriBtn from '@/components/FavoriBtn';
import { SkeletonProductGrid } from '@/components/Skeleton';

interface VendeurData {
  id: string;
  slug: string;
  shopName: string;
  bio: string | null;
  coverImage: string | null;
  avatarUrl: string | null;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  email: string | null;
  yearsActive: number;
  rating: number;
  totalSales: number;
  certifications: string[];
  createdAt: string;
  userName: string;
  userImage: string | null;
  stats: {
    produits: number;
    commandes: number;
    avis: number;
  };
}

export default function VendeurPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addItem } = useCart();
  const toast = useToast();
  const [vendeur, setVendeur] = useState<VendeurData | null>(null);
  const [produits, setProduits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/vendeurs/${slug}`);
        if (!res.ok) {
          if (res.status === 404) setError('Vendeur introuvable.');
          else setError('Erreur lors du chargement.');
          return;
        }
        const data = await res.json();
        setVendeur(data.vendeur);
        setProduits(data.produits || []);
      } catch {
        setError('Erreur de connexion.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const promoActive = (produit: any) => {
    const promo = produit.promotions?.[0];
    if (!promo) return null;
    const now = new Date();
    return new Date(promo.startDate) <= now && new Date(promo.endDate) >= now ? promo : null;
  };

  const ajouterPanier = (produit: any, unitPrice: any) => {
    if (produit.stockStatus === 'RUPTURE') return;
    addItem({
      productId: produit.id,
      name: produit.name,
      unit: unitPrice.unit,
      unitPrice: unitPrice.price,
      stockStatus: produit.stockStatus,
    });
    toast.success(`${produit.name} ajouté au panier !`);
  };

  // --- Loading ---
  if (loading) {
    return (
      <div >
        <div >
          <div  />
          <div >
            <div  />
            <div >
              <div  />
              <div  />
              <div  />
            </div>
          </div>
          <div >
            <SkeletonProductGrid count={4} />
          </div>
        </div>
      </div>
    );
  }

  // --- Error ---
  if (error || !vendeur) {
    return (
      <div >
        <div >
          <ExclamationCircleIcon   />
          <p >{error || 'Vendeur introuvable.'}</p>
          <Link href="/vendeur-public" >
            Voir tous les vendeurs
          </Link>
        </div>
      </div>
    );
  }

  const initiale = vendeur.shopName.charAt(0).toUpperCase();
  const hasCoordinates = vendeur.latitude && vendeur.longitude;
  const displayPhone = vendeur.phone || null;
  const displayEmail = vendeur.email || null;

  return (
    <div >
      <div >
        {/* Retour */}
        <Link
          href="/vendeur-public"
          
        >
          <ArrowLeftIcon  /> Tous les vendeurs
        </Link>

        {/* ===== COVER ===== */}
        <div >
          <div >
            {vendeur.coverImage ? (
              <img src={vendeur.coverImage} alt=""  />
            ) : (
              <BuildingStorefrontIcon   />
            )}
          </div>

          {/* Avatar */}
          <div >
            <div >
              {vendeur.avatarUrl ? (
                <img src={vendeur.avatarUrl} alt=""  />
              ) : (
                <span >
                  {initiale}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ===== INFO HEADER ===== */}
        <div >
          <div >
            <div>
              <div >
                <h1 >{vendeur.shopName}</h1>
                {vendeur.rating > 0 && (
                  <div >
                    <StarIcon   />
                    {vendeur.rating.toFixed(1)}
                  </div>
                )}
              </div>
              <div >
                {vendeur.location && (
                  <span >
                    <MapPinIcon   />
                    {vendeur.location}
                  </span>
                )}
                <span >
                  <CalendarDaysIcon   />
                  Actif depuis {vendeur.yearsActive} ans
                </span>
                <span >
                  <CubeIcon   />
                  {vendeur.stats.produits} produit(s)
                </span>
                <span >
                  <ShoppingCartIcon   />
                  {vendeur.totalSales} vente(s)
                </span>
              </div>

              {/* Certifications */}
              {vendeur.certifications.length > 0 && (
                <div >
                  {vendeur.certifications.map((cert) => (
                    <span key={cert} >
                      <CheckCircleIcon  />
                      {cert}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* CTA WhatsApp */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Bonjour%20${encodeURIComponent(vendeur.shopName)}%2C%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20produits`}
              target="_blank"
              rel="noopener noreferrer"
              
            >
              <PaperAirplaneIcon  />
              Contacter sur WhatsApp
            </a>
          </div>

          {/* Bio */}
          {vendeur.bio && (
            <p >
              {vendeur.bio}
            </p>
          )}
        </div>

        {/* ===== STATS BANNER ===== */}
        <div >
          {[
            { icon: CubeIcon, label: 'Produits', value: vendeur.stats.produits },
            { icon: StarIcon, label: 'Avis clients', value: vendeur.stats.avis },
            { icon: ShoppingCartIcon, label: 'Commandes', value: vendeur.stats.commandes },
            { icon: CheckBadgeIcon, label: 'Ventes totales', value: vendeur.totalSales },
          ].map((stat) => (
            <div key={stat.label} >
              <stat.icon className="h-5 w-5" />
              <p >{stat.value}</p>
              <p >{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ===== PRODUITS ===== */}
        <section >
          <div >
            <div>
              <h2 >Produits du vendeur</h2>
              <p >{produits.length} produit(s) dans le catalogue</p>
            </div>
            <Link href="/catalogue" >
              Voir tout le catalogue <ChevronRightIcon  />
            </Link>
          </div>

          {produits.length === 0 ? (
            <div >
              <CubeIcon   />
              <p >Ce vendeur n&apos;a pas encore de produits dans le catalogue.</p>
            </div>
          ) : (
            <div >
              {produits.map((p) => {
                const promo = promoActive(p);
                const prixMin = Math.min(...(p.unitPrices?.map((u: any) => u.price) || [0]));
                return (
                  <div key={p.id} >
                    <Link href={`/produits/${p.slug}`}>
                      <div className={`relative aspect-[4/3] bg-[rgba(30,81,40,0.04)] overflow-hidden ${p.stockStatus === 'RUPTURE' ? 'opacity-60 grayscale' : ''}`}>
                        <div >
                          <span >{p.name[0]}</span>
                        </div>
                        <div >
                          {promo && <span >Promo</span>}
                          {p.stockStatus === 'RUPTURE' && <span >Rupture</span>}
                        </div>
                        <div ><FavoriBtn productId={p.id} size={15} /></div>
                        {p._count?.reviews > 0 && (
                          <div >
                            <StarIcon   />
                            <span >{p._count.reviews} avis</span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div >
                      <Link href={`/produits/${p.slug}`}>
                        <h3 >{p.name}</h3>
                      </Link>
                      {p.origin && <p >{p.origin}</p>}
                      <div >
                        {promo ? (
                          <><span >{formatPrice(promo.promoPrice)}</span><span >{formatPrice(prixMin)}</span></>
                        ) : (
                          <span >À partir de {formatPrice(prixMin)}</span>
                        )}
                      </div>
                      <div >
                        {p.unitPrices?.slice(0, 3).map((up: any) => (
                          <button key={up.id} onClick={(e) => { e.preventDefault(); ajouterPanier(p, up); }}
                            disabled={p.stockStatus === 'RUPTURE'}
                            >
                            {up.unit.toLowerCase()} {formatPrice(up.price)}
                          </button>
                        ))}
                        {p.unitPrices?.length > 3 && <span >+{p.unitPrices.length - 3}</span>}
                      </div>
                      <button onClick={() => ajouterPanier(p, p.unitPrices?.[0])} disabled={p.stockStatus === 'RUPTURE'}
                        >
                        <ShoppingCartIcon  />
                        {p.stockStatus === 'RUPTURE' ? 'Indisponible' : 'Ajouter au panier'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div >
            <Link href="/catalogue" >
              Voir tout le catalogue <ChevronRightIcon  />
            </Link>
          </div>
        </section>

        {/* ===== CONTACT & MAP ===== */}
        <div >
          <div >
            <div >
              <BuildingStorefrontIcon  />
              Informations
            </div>
            <h2 >Contact & horaires</h2>
            <div >
              {displayPhone && (
                <a href={`tel:${displayPhone}`} >
                  <div ><PhoneIcon  /></div>
                  <span>{displayPhone}</span>
                </a>
              )}
              {displayEmail && (
                <a href={`mailto:${displayEmail}`} >
                  <div ><EnvelopeIcon  /></div>
                  <span>{displayEmail}</span>
                </a>
              )}
              {vendeur.location && (
                <div >
                  <div ><MapPinIcon  /></div>
                  <span>{vendeur.location}</span>
                </div>
              )}
              <div >
                <div ><ClockIcon  /></div>
                <div>
                  <p>Lun–Ven : 8h–18h</p>
                  <p>Sam : 9h–16h</p>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Bonjour%20${encodeURIComponent(vendeur.shopName)}`}
              target="_blank" rel="noopener noreferrer"
              
            >
              <PaperAirplaneIcon  />
              Contacter sur WhatsApp
            </a>
          </div>

          {/* Map */}
          <div >
            <div >
              {hasCoordinates ? (
                <iframe
                  title={vendeur.shopName}
                  src={`https://maps.google.com/maps?q=${vendeur.latitude},${vendeur.longitude}&z=14&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div >
                  <MapPinIcon   />
                </div>
              )}
            </div>

            {/* Carte récap */}
            <div >
              <h3 >Récapitulatif</h3>
              <div >
                <div ><span>Produits</span><span >{vendeur.stats.produits}</span></div>
                <div ><span>Ventes</span><span >{vendeur.totalSales}</span></div>
                <div ><span>Note</span><span >{vendeur.rating > 0 ? `${vendeur.rating}/5` : '—'}</span></div>
                <div ><span>Actif depuis</span><span className="font-medium text-heading">{vendeur.yearsActive} ans</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
