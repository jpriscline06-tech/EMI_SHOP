'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  HeartIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface FavoriBtnProps {
  productId: string;
  size?: number;
  className?: string;
  onToggle?: (isFav: boolean) => void;
}

export default function FavoriBtn({ productId, size = 18, className, onToggle }: FavoriBtnProps) {
  const router = useRouter();
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Vérifier l'état au montage
  useEffect(() => {
    async function check() {
      try {
        const res = await fetch('/api/favoris');
        if (!res.ok) {
          setInitialLoading(false);
          return;
        }
        const data = await res.json();
        const favoris: any[] = data.favoris || [];
        setIsFav(favoris.some((f: any) => f.productId === productId));
      } catch {} finally {
        setInitialLoading(false);
      }
    }
    check();
  }, [productId]);

  const toggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Vérifier l'authentification d'abord
    const meRes = await fetch('/api/auth/me');
    if (!meRes.ok) {
      router.push('/connexion?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }

    setLoading(true);
    try {
      if (isFav) {
        const res = await fetch(`/api/favoris?produit=${productId}`, { method: 'DELETE' });
        if (res.ok) {
          setIsFav(false);
          onToggle?.(false);
        }
      } else {
        const res = await fetch('/api/favoris', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId }),
        });
        if (res.ok) {
          setIsFav(true);
          onToggle?.(true);
        }
      }
    } catch {} finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <button
        className={`p-1.5 rounded-full bg-surface/80 shadow-soft ${className}`}
        disabled
        aria-label="Chargement..."
      >
        <ArrowPathIcon className="animate-spin"   />
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`p-1.5 rounded-full bg-surface/80 shadow-soft transition-all duration-150 hover:scale-110 ${
        isFav ? 'text-danger' : 'text-text/30 hover:text-danger/60'
      } ${loading ? 'opacity-60' : ''} ${className}`}
      aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
    >
      {loading ? (
        <ArrowPathIcon className="animate-spin"   />
      ) : (
        <HeartIcon className={`h-6 w-6 ${isFav ? 'fill-danger' : ''}`} />
      )}
    </button>
  );
}
