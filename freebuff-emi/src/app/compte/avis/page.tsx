'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  StarIcon,
  ChatBubbleLeftEllipsisIcon,
  ClockIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';
import ReviewForm from '@/components/ReviewForm';

interface ReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  product: { id: string; name: string; slug: string };
  order: { id: string; orderNumber: string };
}

interface CommandeAvis {
  id: string;
  orderNumber: string;
  createdAt: string;
  total: number;
  lines: { id: string; productId: string; product: { name: string }; quantity: number; unit: string }[];
  status: string;
  review?: { id: string; rating: number; comment: string | null } | null;
}

export default function CompteAvisPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [commandesLivees, setCommandesLivees] = useState<CommandeAvis[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState<{ orderId: string; productId: string; productName: string; existingRating?: number; existingComment?: string } | null>(null);
  const [notif, setNotif] = useState('');
  const [tab, setTab] = useState<'avis' | 'ecrire'>('avis');

  const chargerAvis = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data?.reviews) setReviews(data.reviews);
    } catch {}
  };

  const chargerCommandesLivees = async () => {
    try {
      const res = await fetch('/api/commandes?statut=LIVREE');
      const data = await res.json();
      if (data?.commandes) {
        // Filtrer les commandes sans avis
        const sansAvis = data.commandes.filter((c: any) => !c.review);
        setCommandesLivees(sansAvis);
      }
    } catch {}
  };

  useEffect(() => {
    Promise.all([chargerAvis(), chargerCommandesLivees()])
      .finally(() => setLoading(false));
  }, []);

  const renderStars = (rating: number, size: number = 16) => {
    return (
      <div >
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star} 
            className={star <= rating ? 'text-accent fill-accent' : 'text-[rgba(244,180,26,0.2)]'}
          />
        ))}
      </div>
    );
  };

  const handleReviewSuccess = async () => {
    setShowForm(null);
    setNotif('Avis publié avec succès !');
    setTimeout(() => setNotif(''), 3000);
    await chargerAvis();
    await chargerCommandesLivees();
  };

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      {notif && (
        <div >
          {notif}
        </div>
      )}

      {/* Onglets */}
      <div >
        <button
          onClick={() => setTab('avis')}
          className={`px-4 py-1.5 rounded-pill text-sm font-medium transition-colors duration-150 ${
            tab === 'avis' ? 'bg-primary text-white' : 'text-text/60 hover:text-text'
          }`}
        >
          Mes avis ({reviews.length})
        </button>
        <button
          onClick={() => setTab('ecrire')}
          className={`px-4 py-1.5 rounded-pill text-sm font-medium transition-colors duration-150 ${
            tab === 'ecrire' ? 'bg-primary text-white' : 'text-text/60 hover:text-text'
          }`}
        >
          À noter ({commandesLivees.length})
        </button>
      </div>

      {/* Modal formulaire avis */}
      {showForm && (
        <div >
          <div >
            <h3 >
              {showForm.existingRating ? 'Modifier mon avis' : 'Laisser un avis'}
            </h3>
            <ReviewForm
              orderId={showForm.orderId}
              productId={showForm.productId}
              productName={showForm.productName}
              existingRating={showForm.existingRating}
              existingComment={showForm.existingComment}
              onSuccess={handleReviewSuccess}
              onCancel={() => setShowForm(null)}
            />
          </div>
        </div>
      )}

      {/* Mes avis */}
      {tab === 'avis' && (
        <>
          {reviews.length === 0 ? (
            <div >
              <StarIcon   />
              <p >Aucun avis pour le moment.</p>
              <p >
                Les avis peuvent être laissés sur les commandes livrées.
              </p>
              <button onClick={() => setTab('ecrire')} >
                Noter mes achats
              </button>
            </div>
          ) : (
            <div >
              {reviews.map((review) => (
                <div key={review.id} >
                  <div >
                    <div >
                      <ChatBubbleLeftEllipsisIcon />
                    </div>
                    <div >
                      <div >
                        <h3 >{review.product.name}</h3>
                        {renderStars(review.rating)}
                      </div>
                      <p >
                        Commande <span >{review.order.orderNumber}</span>
                      </p>
                      {review.comment && (
                        <p >{review.comment}</p>
                      )}
                      <div >
                        <div >
                          <ClockIcon  />
                          <span>
                            Publié le {new Date(review.createdAt).toLocaleDateString('fr-FR', {
                              year: 'numeric', month: 'long', day: 'numeric',
                            })}
                          </span>
                        </div>
                        <button
                          onClick={() => setShowForm({
                            orderId: review.order.id,
                            productId: review.product.id,
                            productName: review.product.name,
                            existingRating: review.rating,
                            existingComment: review.comment || '',
                          })}
                          
                        >
                          Modifier
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Écrire un avis */}
      {tab === 'ecrire' && (
        <>
          {commandesLivees.length === 0 ? (
            <div >
              <PaperAirplaneIcon   />
              <p >Toutes vos commandes ont été notées.</p>
              <p >
                Revenez après avoir reçu une nouvelle commande livrée.
              </p>
              <Link href="/catalogue" >
                Commander à nouveau
              </Link>
            </div>
          ) : (
            <div >
              {commandesLivees.map((cmd) => {
                const premierProduit = cmd.lines?.[0];
                return (
                  <div key={cmd.id} >
                    <div >
                      <div>
                        <p >{cmd.orderNumber}</p>
                        <p >
                          {new Date(cmd.createdAt).toLocaleDateString('fr-FR', {
                            year: 'numeric', month: 'long', day: 'numeric',
                          })}
                        </p>
                        <div >
                          {cmd.lines?.map((line) => (
                            <span key={line.id} >
                              {line.product.name} ({line.quantity} × {line.unit.toLowerCase()})
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => setShowForm({
                          orderId: cmd.id,
                          productId: premierProduit?.productId,
                          productName: premierProduit?.product?.name || '',
                        })}
                        
                      >
                        <StarIcon  />
                        Noter
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
