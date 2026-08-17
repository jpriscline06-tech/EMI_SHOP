'use client';

import { useState, useEffect } from 'react';
import { UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  ShieldCheckIcon,
  CalendarDaysIcon,
  CubeIcon,
  HeartIcon,
  StarIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

export default function CompteProfilPage() {
  const [user, setUser] = useState<{
    name: string; email: string; role: string; phone?: string; createdAt: string;
  } | null>(null);
  const [stats, setStats] = useState({ orders: 0, favorites: 0, reviews: 0 });

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  const roleLabels: Record<string, string> = {
    CLIENT: 'Client',
    VENDEUR: 'Vendeur',
    ADMIN: 'Administrateur',
  };

  if (!user) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      {/* En-tête du profil */}
      <div >
        <div >
          <div >
            <span >
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 >{user.name}</h2>
            <span >{roleLabels[user.role] || user.role}</span>
          </div>
        </div>

        <div >
          <div >
            <EnvelopeIcon   />
            <div>
              <p >Email</p>
              <p >{user.email}</p>
            </div>
          </div>
          <div >
            <PhoneIcon   />
            <div>
              <p >Téléphone</p>
              <p >{user.phone || 'Non renseigné'}</p>
            </div>
          </div>
          <div >
            <ShieldCheckIcon   />
            <div>
              <p >Rôle</p>
              <p >{roleLabels[user.role] || user.role}</p>
            </div>
          </div>
          <div >
            <CalendarDaysIcon   />
            <div>
              <p >Membre depuis</p>
              <p >
                {new Date(user.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div >
        <div >
          <div >
            <CubeIcon   />
          </div>
          <p >--</p>
          <p >Commandes</p>
        </div>
        <div >
          <div >
            <HeartIcon   />
          </div>
          <p >--</p>
          <p >Favoris</p>
        </div>
        <div >
          <div >
            <StarIcon   />
          </div>
          <p >--</p>
          <p className="text-xs text-text/50 mt-1">Avis</p>
        </div>
      </div>
    </div>
  );
}
