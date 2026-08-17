'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCartIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
  ArrowLeftIcon,
  ShoppingBagIcon,
  ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/constants';

export default function PanierPage() {
  const router = useRouter();
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleDecrease = (item: any) => {
    if (item.quantity <= 1) {
      setConfirmDelete(`${item.productId}-${item.unit}`);
    } else {
      updateQuantity(item.productId, item.unit, item.quantity - 1);
    }
  };

  const confirmRemove = (productId: string, unit: string) => {
    removeItem(productId, unit);
    setConfirmDelete(null);
  };

  if (items.length === 0) {
    return (
      <div >
        <div >
          <ShoppingCartIcon   />
          <h2 >Votre panier est vide</h2>
          <p >
            Découvrez nos produits locaux et authentiques.
          </p>
          <Link href="/catalogue" >
            <ShoppingBagIcon  />
            Découvrir la boutique
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div >
      <div >
        <div >
          <div>
            <h1 >Votre panier</h1>
            <p >{items.length} article(s)</p>
          </div>
          <div >
            <button
              onClick={() => setShowClearConfirm(true)}
              
            >
              Vider le panier
            </button>
            <Link
              href="/catalogue"
              
            >
              <ArrowLeftIcon  />
              Retour à la boutique
            </Link>
          </div>
        </div>

        {showClearConfirm && (
          <div >
            <div >
              <h3 >Vider le panier ?</h3>
              <p >Cette action est irréversible.</p>
              <div >
                <button onClick={() => setShowClearConfirm(false)} >
                  Annuler
                </button>
                <button onClick={() => { clearCart(); setShowClearConfirm(false); }} >
                  Vider
                </button>
              </div>
            </div>
          </div>
        )}

        <div >
          {/* Liste articles */}
          <div >
            {items.map((item) => (
              <div key={`${item.productId}-${item.unit}`} >
                <div >
                  <div >
                    {/* Image placeholder */}
                    <div >
                      <span >{item.name[0]}</span>
                    </div>

                    {/* Infos */}
                    <div >
                      <h3 >{item.name}</h3>
                      <p >
                        {formatPrice(item.unitPrice)} / {item.unit.toLowerCase()}
                      </p>
                    </div>

                    {/* Quantité */}
                    <div >
                      <button
                        onClick={() => handleDecrease(item)}
                        
                        aria-label="Diminuer"
                      >
                        <MinusIcon  />
                      </button>
                      <span >{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.unit, item.quantity + 1)}
                        
                        aria-label="Augmenter"
                      >
                        <PlusIcon  />
                      </button>
                    </div>

                    {/* Sous-total */}
                    <div >
                      <p >{formatPrice(item.unitPrice * item.quantity)}</p>
                    </div>

                    {/* Supprimer */}
                    <button
                      onClick={() => setConfirmDelete(`${item.productId}-${item.unit}`)}
                      
                      aria-label="Supprimer"
                    >
                      <TrashIcon  />
                    </button>
                  </div>

                  {/* Confirmation suppression */}
                  {confirmDelete === `${item.productId}-${item.unit}` && (
                    <div >
                      <ExclamationTriangleIcon   />
                      <span >Supprimer cet article ?</span>
                      <button
                        onClick={() => { removeItem(item.productId, item.unit); setConfirmDelete(null); }}
                        
                      >
                        Supprimer
                      </button>
                      <button
                        onClick={() => setConfirmDelete(null)}
                        
                      >
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Récapitulatif */}
          <div >
            <div >
              <h2 >Récapitulatif</h2>

              <div >
                {items.map((item) => (
                  <div key={`${item.productId}-${item.unit}`} >
                    <span >
                      {item.name} × {item.quantity}
                    </span>
                    <span >{formatPrice(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <hr  />

              <div >
                <span >Total</span>
                <span >{formatPrice(total)}</span>
              </div>

              <button
                onClick={() => router.push('/commande')}
                
              >
                Commander
              </button>

              <Link
                href="/catalogue"
                
              >
                <ArrowLeftIcon  />
                Continuer mes achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
