'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  XMarkIcon,
  StarIcon,
  ShoppingCartIcon,
  ArrowsUpDownIcon,
  FunnelIcon,
  ArrowUturnLeftIcon,
  BuildingStorefrontIcon } from '@heroicons/react/24/outline';
import { formatPrice, CATEGORIES } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/lib/toast-context';
import FavoriBtn from '@/components/FavoriBtn';
import { SkeletonProductGrid } from '@/components/Skeleton';

type SortMode = 'popularite' | 'prix-asc' | 'prix-desc';

interface FiltresAvances {
  origine: string;
  noteMin: number;
  prixMax: string;
  prixMin: string;
  seulementPromo: boolean;
  seulementDisponible: boolean;
}

function CatalogueContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [produits, setProduits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState(searchParams.get('recherche') || '');
  const [categorie, setCategorie] = useState(searchParams.get('categorie') || '');
  const [tri, setTri] = useState<SortMode>((searchParams.get('tri') as SortMode) || 'popularite');
  const [filtresOuverts, setFiltresOuverts] = useState(false);
  const [avanceOuvert, setAvanceOuvert] = useState(false);
  const [filtres, setFiltres] = useState<FiltresAvances>(() => ({
    origine: searchParams.get('origine') || '',
    noteMin: parseInt(searchParams.get('noteMin') || '0'),
    prixMax: searchParams.get('prixMax') || '',
    prixMin: searchParams.get('prixMin') || '',
    seulementPromo: searchParams.get('promo') === 'true',
    seulementDisponible: searchParams.get('disponible') === 'true',
  }));
  const { addItem } = useCart();
  const toast = useToast();

  // Synchroniser l'URL avec l'état
  const syncUrl = useCallback((params: {
    recherche?: string; categorie?: string; tri?: string;
    origine?: string; noteMin?: string; prixMin?: string; prixMax?: string;
    promo?: string; disponible?: string;
  }) => {
    const sp = new URLSearchParams();
    if (params.recherche || recherche) sp.set('recherche', params.recherche ?? recherche);
    if (params.categorie || categorie) sp.set('categorie', params.categorie ?? categorie);
    if (params.tri || tri !== 'popularite') sp.set('tri', params.tri ?? tri);
    if (params.origine || filtres.origine) sp.set('origine', params.origine ?? filtres.origine);
    if (params.noteMin || filtres.noteMin > 0) sp.set('noteMin', params.noteMin ?? String(filtres.noteMin));
    if (params.prixMin || filtres.prixMin) sp.set('prixMin', params.prixMin ?? filtres.prixMin);
    if (params.prixMax || filtres.prixMax) sp.set('prixMax', params.prixMax ?? filtres.prixMax);
    if (params.promo || filtres.seulementPromo) sp.set('promo', params.promo ?? 'true');
    if (params.disponible || filtres.seulementDisponible) sp.set('disponible', params.disponible ?? 'true');

    // Nettoyer les valeurs vides
    Array.from(sp.keys()).forEach((k) => { if (!sp.get(k)) sp.delete(k); });

    const qs = sp.toString();
    router.replace(qs ? `/catalogue?${qs}` : '/catalogue', { scroll: false });
  }, [recherche, categorie, tri, filtres, router]);

  const chargerProduits = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categorie) params.set('categorie', categorie);
      if (recherche.length >= 2) params.set('recherche', recherche);
      if (filtres.origine) params.set('origine', filtres.origine);
      if (filtres.noteMin > 0) params.set('noteMin', String(filtres.noteMin));
      if (filtres.prixMin) params.set('prixMin', filtres.prixMin);
      if (filtres.prixMax) params.set('prixMax', filtres.prixMax);

      const res = await fetch(`/api/produits?${params.toString()}`);
      const data = await res.json();
      let liste = data.produits || [];

      if (filtres.seulementPromo) {
        liste = liste.filter((p: any) => {
          const promo = p.promotions?.[0];
          if (!promo) return false;
          const now = new Date();
          return new Date(promo.startDate) <= now && new Date(promo.endDate) >= now;
        });
      }
      if (filtres.seulementDisponible) {
        liste = liste.filter((p: any) => p.stockStatus === 'DISPONIBLE');
      }

      if (tri === 'popularite') {
        liste.sort((a: any, b: any) => b.salesCount - a.salesCount);
      } else if (tri === 'prix-asc') {
        liste.sort((a: any, b: any) => {
          const pa = Math.min(...(a.unitPrices?.map((u: any) => u.price) || [0]));
          const pb = Math.min(...(b.unitPrices?.map((u: any) => u.price) || [0]));
          return pa - pb;
        });
      } else if (tri === 'prix-desc') {
        liste.sort((a: any, b: any) => {
          const pa = Math.min(...(a.unitPrices?.map((u: any) => u.price) || [0]));
          const pb = Math.min(...(b.unitPrices?.map((u: any) => u.price) || [0]));
          return pb - pa;
        });
      }

      setProduits(liste);
    } catch {} finally {
      setLoading(false);
    }
  }, [categorie, recherche, tri, filtres]);

  useEffect(() => { chargerProduits(); }, [chargerProduits]);

  // Synchroniser l'URL après le chargement initial
  useEffect(() => {
    syncUrl({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateRecherche = (val: string) => {
    setRecherche(val);
    syncUrl({ recherche: val || '' });
  };

  const updateCategorie = (val: string) => {
    setCategorie(val);
    syncUrl({ categorie: val || '' });
  };

  const updateTri = (val: SortMode) => {
    setTri(val);
    syncUrl({ tri: val === 'popularite' ? '' : val });
  };

  const updateFiltres = (val: FiltresAvances) => {
    setFiltres(val);
    syncUrl({
      origine: val.origine || '',
      noteMin: val.noteMin > 0 ? String(val.noteMin) : '',
      prixMin: val.prixMin || '',
      prixMax: val.prixMax || '',
      promo: val.seulementPromo ? 'true' : '',
      disponible: val.seulementDisponible ? 'true' : '',
    });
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

  const promoActive = (produit: any) => {
    const promo = produit.promotions?.[0];
    if (!promo) return null;
    const now = new Date();
    if (new Date(promo.startDate) <= now && new Date(promo.endDate) >= now) return promo;
    return null;
  };

  const minPrice = (produit: any) => {
    if (!produit.unitPrices?.length) return 0;
    return Math.min(...produit.unitPrices.map((u: any) => u.price));
  };

  const nbFiltresActifs = Object.values(filtres).filter((v) => v !== '' && v !== 0 && v !== false).length;

  const reinitialiserFiltres = () => {
    const reset: FiltresAvances = { origine: '', noteMin: 0, prixMax: '', prixMin: '', seulementPromo: false, seulementDisponible: false };
    setFiltres(reset);
    setRecherche('');
    setCategorie('');
    setTri('popularite');
    router.replace('/catalogue', { scroll: false });
  };

  const origines = Array.from(new Set(produits.map((p) => p.origin).filter(Boolean))) as string[];

  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <div>
            <h1 >Notre catalogue</h1>
            <p >{produits.length} produit(s) disponibles</p>
          </div>
          <div >
            <button
              onClick={() => setAvanceOuvert(!avanceOuvert)}
              className={`flex items-center gap-2 px-4 py-2 rounded-pill shadow-soft text-sm transition-colors duration-150 ${
                nbFiltresActifs > 0
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text/70 hover:text-text'
              }`}
            >
              <FunnelIcon  />
              Filtres
              {nbFiltresActifs > 0 && (
                <span >
                  {nbFiltresActifs}
                </span>
              )}
            </button>
            <button
              onClick={() => setFiltresOuverts(!filtresOuverts)}
              
            >
              <AdjustmentsHorizontalIcon  />
              Catégories
            </button>
          </div>
        </div>

        {/* Barre recherche + tri */}
        <div >
          <div >
            <MagnifyingGlassIcon   />
            <input
              type="text"
              placeholder="Rechercher un produit (2 caractères min.)"
              
              value={recherche}
              onChange={(e) => updateRecherche(e.target.value)}
            />
            {recherche && (
              <button
                onClick={() => updateRecherche('')}
                
              >
                <XMarkIcon  />
              </button>
            )}
          </div>
          <div >
            <ArrowsUpDownIcon   />
            <select
              
              value={tri}
              onChange={(e) => updateTri(e.target.value as SortMode)}
            >
              <option value="popularite">Popularité</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Filtres avancés */}
        {avanceOuvert && (
          <div >
            <div >
              <h3 >Filtres avancés</h3>
              <button
                onClick={reinitialiserFiltres}
                
              >
                <ArrowUturnLeftIcon  />
                Réinitialiser
              </button>
            </div>
            <div >
              <div>
                <label >Prix min (FCFA)</label>
                <input type="number" min="0" step="100" placeholder="Ex: 500"
                  
                  value={filtres.prixMin}
                  onChange={(e) => updateFiltres({ ...filtres, prixMin: e.target.value })} />
              </div>
              <div>
                <label >Prix max (FCFA)</label>
                <input type="number" min="0" step="100" placeholder="Ex: 10000"
                  
                  value={filtres.prixMax}
                  onChange={(e) => updateFiltres({ ...filtres, prixMax: e.target.value })} />
              </div>
              {origines.length > 0 && (
                <div>
                  <label >Origine</label>
                  <select  value={filtres.origine}
                    onChange={(e) => updateFiltres({ ...filtres, origine: e.target.value })}>
                    <option value="">Toutes les origines</option>
                    {origines.map((o) => (<option key={o} value={o}>{o}</option>))}
                  </select>
                </div>
              )}
              <div>
                <label >Note minimum</label>
                <div >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => updateFiltres({ ...filtres, noteMin: filtres.noteMin === star ? 0 : star })}
                      >
                      <StarIcon  className={star <= filtres.noteMin ? 'text-accent fill-accent' : 'text-[rgba(244,180,26,0.2)]'} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div >
              <label >
                <input type="checkbox" checked={filtres.seulementPromo}
                  onChange={(e) => updateFiltres({ ...filtres, seulementPromo: e.target.checked })}
                   />
                En promotion uniquement
              </label>
              <label >
                <input type="checkbox" checked={filtres.seulementDisponible}
                  onChange={(e) => updateFiltres({ ...filtres, seulementDisponible: e.target.checked })}
                   />
                Disponibles uniquement
              </label>
            </div>
          </div>
        )}

        <div >
          <aside className={`w-56 flex-shrink-0 ${filtresOuverts ? 'block' : 'hidden'} md:block`}>
            <div >
              <h3 >Catégories</h3>
              <div >
                <button onClick={() => { updateCategorie(''); setFiltresOuverts(false); }}
                  className={`w-full text-left px-3 py-2 rounded-pill text-sm transition-colors duration-150 ${
                    !categorie ? 'bg-primary-soft text-primary font-medium' : 'text-text/70 hover:text-text hover:bg-primary-soft'
                  }`}>Toutes</button>
                {CATEGORIES.map((cat) => (
                  <button key={cat.slug} onClick={() => { updateCategorie(cat.slug === categorie ? '' : cat.slug); setFiltresOuverts(false); }}
                    className={`w-full text-left px-3 py-2 rounded-pill text-sm transition-colors duration-150 ${
                      categorie === cat.slug ? 'bg-primary-soft text-primary font-medium' : 'text-text/70 hover:text-text hover:bg-primary-soft'
                    }`}>{cat.name}</button>
                ))}
              </div>
            </div>
          </aside>

          <div >
            {loading ? (
              <SkeletonProductGrid count={6} />
            ) : produits.length === 0 ? (
              <div >
                <MagnifyingGlassIcon   />
                <p >
                  {recherche.length >= 2 ? `Aucun produit trouvé pour « ${recherche} ».` : 'Aucun produit dans cette catégorie.'}
                </p>
                {(recherche || categorie || nbFiltresActifs > 0) && (
                  <button onClick={reinitialiserFiltres} >Réinitialiser les filtres</button>
                )}
              </div>
            ) : (
              <div >
                {produits.map((p) => {
                  const promo = promoActive(p);
                  const prixMin = minPrice(p);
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
                          <div ><FavoriBtn productId={p.id} size={16} /></div>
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
                        {p.vendeur && (
                          <Link href={`/vendeur/${p.vendeur.slug}`} onClick={(e) => e.stopPropagation()}
                            >
                            <BuildingStorefrontIcon  />
                            {p.vendeur.shopName}
                          </Link>
                        )}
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={
      <div >
        <div  />
      </div>
    }>
      <CatalogueContent />
    </Suspense>
  );
}
