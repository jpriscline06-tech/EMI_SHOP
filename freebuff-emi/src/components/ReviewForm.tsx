'use client';

import { useState } from 'react';
import {
  StarIcon,
  PaperAirplaneIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface ReviewFormProps {
  orderId: string;
  productId: string;
  productName: string;
  existingRating?: number;
  existingComment?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ReviewForm({
  orderId,
  productId,
  productName,
  existingRating,
  existingComment,
  onSuccess,
  onCancel,
}: ReviewFormProps) {
  const [rating, setRating] = useState(existingRating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState(existingComment || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Veuillez sélectionner une note.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          productId,
          rating,
          comment: comment.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erreur lors de l\'envoi de l\'avis.');
        return;
      }

      onSuccess();
    } catch {
      setError('Erreur réseau. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const remainingChars = 500 - comment.length;

  return (
    <form onSubmit={handleSubmit} >
      <div>
        <p >
          Votre note pour <span >{productName}</span>
        </p>
        <div >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              
              aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
            >
              <StarIcon 
                className={`cursor-pointer transition-colors duration-150 ${
                  star <= (hoverRating || rating)
                    ? 'text-accent fill-accent'
                    : 'text-[rgba(244,180,26,0.2)]'
                }`}
              />
            </button>
          ))}
          <span >
            {rating > 0 ? `${rating}/5` : 'Sélectionnez'}
          </span>
        </div>
      </div>

      <div>
        <div >
          <label htmlFor="reviewComment" >
            Commentaire (optionnel)
          </label>
          <span className={`text-xs ${
            remainingChars < 50 ? 'text-danger' : 'text-text/40'
          }`}>
            {remainingChars} caractères restants
          </span>
        </div>
        <textarea
          id="reviewComment"
          rows={3}
          maxLength={500}
          placeholder="Partagez votre expérience avec ce produit..."
          
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <p >
          Votre avis sera publié sur la fiche produit.
        </p>
      </div>

      {error && (
        <div >
          {error}
        </div>
      )}

      <div >
        <button
          type="submit"
          disabled={loading || rating === 0}
          
        >
          {loading ? (
            <span >
              <ArrowPathIcon className="animate-spin"   />
              Envoi en cours...
            </span>
          ) : (
            <span >
              <PaperAirplaneIcon  />
              {existingRating ? 'Modifier mon avis' : 'Publier mon avis'}
            </span>
          )}
        </button>
        <button
          type="button px-6 py-2.5 rounded-pill border border-[rgba(15,34,18,0.1)] text-sm text-text/60 hover:text-text transition-colors duration-150"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
