import Link from 'next/link';
import {
  ShoppingCartIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

const TOP_PRODUCTS = [
  {
    id: '1',
    name: 'Maïs blanc',
    origin: 'Région des Savanes, Togo',
    image: '/images/mais-blanc.jpg',
    unit: 'kilo',
    price: 350,
    promoPrice: null,
    rating: 4.8,
    reviews: 24,
    salesCount: 156,
    stockStatus: 'DISPONIBLE',
  },
  {
    id: '2',
    name: 'Miel pur 1L',
    origin: 'Plateau, Togo',
    image: '/images/miel.jpg',
    unit: 'litre',
    price: 5000,
    promoPrice: 4200,
    rating: 4.9,
    reviews: 31,
    salesCount: 142,
    stockStatus: 'DISPONIBLE',
  },
  {
    id: '3',
    name: 'Haricot niébé',
    origin: 'Centrale, Togo',
    image: '/images/haricot.jpg',
    unit: 'kilo',
    price: 800,
    promoPrice: null,
    rating: 4.7,
    reviews: 18,
    salesCount: 98,
    stockStatus: 'DISPONIBLE',
  },
  {
    id: '4',
    name: 'Huile rouge pure',
    origin: 'Maritime, Togo',
    image: '/images/huile-rouge.jpg',
    unit: 'litre',
    price: 1500,
    promoPrice: null,
    rating: 4.6,
    reviews: 22,
    salesCount: 87,
    stockStatus: 'DISPONIBLE',
  },
];

export default function TopVentes() {
  return (
    <section >
      <div >
        {/* En-tête */}
        <div >
          <div>
            <h2 >Top ventes</h2>
            <p >Les produits préférés de nos clients</p>
          </div>
          <Link
            href="/catalogue"
            
          >
            Voir tout
          </Link>
        </div>

        {/* Grille produits */}
        <div >
          {TOP_PRODUCTS.map((product) => (
            <div key={product.id} >
              {/* Image */}
              <div >
                <div >
                  <span >{product.name[0]}</span>
                </div>

                {/* Badges */}
                <div >
                  {product.promoPrice && (
                    <span >Promo</span>
                  )}
                  {product.stockStatus === 'RUPTURE' && (
                    <span >Rupture</span>
                  )}
                </div>

                {/* Rating */}
                <div >
                  <StarIcon   />
                  <span >{product.rating}</span>
                </div>
              </div>

              {/* Infos */}
              <div >
                <h3 >
                  {product.name}
                </h3>
                <p >{product.origin}</p>

                {/* Prix */}
                <div >
                  {product.promoPrice ? (
                    <>
                      <span >{formatPrice(product.promoPrice)}</span>
                      <span >{formatPrice(product.price)}</span>
                    </>
                  ) : (
                    <span >{formatPrice(product.price)}</span>
                  )}
                  <span >/ {product.unit}</span>
                </div>

                {/* Bouton */}
                {product.stockStatus === 'DISPONIBLE' ? (
                  <button >
                    <ShoppingCartIcon  />
                    Ajouter au panier
                  </button>
                ) : (
                  <button  disabled>
                    Indisponible
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA mobile */}
        <div >
          <Link
            href="/catalogue"
            
          >
            Voir tous les produits
          </Link>
        </div>
      </div>
    </section>
  );
}
