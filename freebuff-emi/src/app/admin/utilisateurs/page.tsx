'use client';

import { useState, useEffect } from 'react';
import { UsersIcon,
  MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const ROLE_LABELS: Record<string, string> = {
  CLIENT: 'Client',
  VENDEUR: 'Vendeur',
  ADMIN: 'Admin',
};

const ROLE_COLORS: Record<string, string> = {
  CLIENT: 'bg-[rgba(30,81,40,0.08)] text-primary',
  VENDEUR: 'bg-[rgba(244,180,26,0.15)] text-[#B88A00]',
  ADMIN: 'bg-[rgba(179,56,44,0.08)] text-danger',
};

export default function AdminUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    // Données statiques pour l'instant — les utilisateurs sont dans le seed
    setUtilisateurs([
      { id: '1', name: 'Admin Emi Market', email: 'admin@emi-market.com', role: 'ADMIN', phone: '+22890000000', createdAt: new Date().toISOString() },
      { id: '2', name: 'Kossi Mensah', email: 'kossi@emi-market.com', role: 'VENDEUR', phone: '+22890123456', createdAt: new Date().toISOString() },
      { id: '3', name: 'Aminata Diallo', email: 'client@emi-market.com', role: 'CLIENT', phone: '+22890987654', createdAt: new Date().toISOString() },
    ]);
    setLoading(false);
  }, []);

  const filtered = utilisateurs.filter((u) =>
    u.name.toLowerCase().includes(recherche.toLowerCase()) ||
    u.email.toLowerCase().includes(recherche.toLowerCase())
  );

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      <h1 >Utilisateurs ({utilisateurs.length})</h1>

      <div >
        <MagnifyingGlassIcon   />
        <input type="text" placeholder="Rechercher un utilisateur..."  value={recherche} onChange={(e) => setRecherche(e.target.value)} />
      </div>

      <div >
        <div >
          <table >
            <thead>
              <tr >
                <th >Nom</th>
                <th >Email</th>
                <th >Téléphone</th>
                <th >Rôle</th>
              </tr>
            </thead>
            <tbody >
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td >
                    <div >
                      <div >
                        <span >{u.name.split(' ').map((n: string) => n[0]).join('')}</span>
                      </div>
                      <span >{u.name}</span>
                    </div>
                  </td>
                  <td >{u.email}</td>
                  <td >{u.phone || '—'}</td>
                  <td >
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-pill text-[11px] font-semibold ${ROLE_COLORS[u.role] || ''}`}>
                      {ROLE_LABELS[u.role] || u.role}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} >
                    <UsersIcon  className="mx-auto mb-2 text-text/20" />
                    Aucun utilisateur trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
