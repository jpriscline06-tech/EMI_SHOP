'use client';

import { useState, useEffect, useCallback } from 'react';
import {  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  UsersIcon,
  EnvelopeIcon,
  CheckIcon,
  XMarkIcon,
  ArrowPathIcon,
  TrashIcon } from '@heroicons/react/24/outline';
import { SITE_NAME } from '@/lib/constants';

interface Subscriber {
  id: string;
  email: string;
  name: string | null;
  preferences: string[];
  source: string | null;
  subscribed: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterSubscribed, setFilterSubscribed] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState('');

  const loadSubscribers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (filterSubscribed !== 'all') params.set('subscribed', filterSubscribed);
      params.set('page', String(page));
      params.set('limit', '50');

      const res = await fetch(`/api/newsletter?${params}`);
      const data = await res.json();
      if (res.ok) {
        setSubscribers(data.subscribers || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 0);
      } else {
        setError(data.error || 'Erreur de chargement');
      }
    } catch {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  }, [search, filterSubscribed, page]);

  useEffect(() => {
    loadSubscribers();
  }, [loadSubscribers]);

  const exportCSV = () => {
    const headers = ['Email', 'Nom', 'Préférences', 'Source', 'Abonné', 'Date'];
    const rows = subscribers.map((s) => [
      s.email,
      s.name || '',
      s.preferences.join('; '),
      s.source || '',
      s.subscribed ? 'Oui' : 'Non',
      new Date(s.createdAt).toLocaleDateString('fr-FR'),
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `newsletter-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeCount = subscribers.filter((s) => s.subscribed).length;
  const totalCount = subscribers.length;

  return (
    <div >
      <div >
        <div>
          <h1 >Newsletter</h1>
          <p >Gestion des abonnés à la newsletter</p>
        </div>
        <div >
          <button onClick={exportCSV} >
            <ArrowDownTrayIcon  />
            Exporter CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      {!loading && (
        <div >
          <div >
            <div >
              <UsersIcon   />
              <span >Total</span>
            </div>
            <p >{total}</p>
          </div>
          <div >
            <div >
              <EnvelopeIcon   />
              <span >Abonnés</span>
            </div>
            <p >{total - subscribers.filter(s => !s.subscribed).length}</p>
          </div>
          <div >
            <div >
              <XMarkIcon   />
              <span >Désabonnés</span>
            </div>
            <p >{subscribers.filter(s => !s.subscribed).length}</p>
          </div>
          <div >
            <div >
              <EnvelopeIcon   />
              <span >Avec nom</span>
            </div>
            <p >{subscribers.filter(s => s.name).length}</p>
          </div>
        </div>
      )}

      {/* Filtres */}
      <div >
        <div >
          <MagnifyingGlassIcon   />
          <input
            type="text"
            placeholder="Rechercher par email ou nom..."
            
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select
          value={filterSubscribed}
          onChange={(e) => { setFilterSubscribed(e.target.value); setPage(1); }}
          
        >
          <option value="all">Tous</option>
          <option value="true">Abonnés</option>
          <option value="false">Désabonnés</option>
        </select>
      </div>

      {/* Tableau */}
      {loading ? (
        <div >
          <ArrowPathIcon className="animate-spin"   />
        </div>
      ) : error ? (
        <div >
          <p >{error}</p>
        </div>
      ) : subscribers.length === 0 ? (
        <div >
          <EnvelopeIcon   />
          <p >Aucun abonné trouvé.</p>
        </div>
      ) : (
        <div >
          <table >
            <thead>
              <tr >
                <th >Email</th>
                <th >Nom</th>
                <th >Préférences</th>
                <th >Source</th>
                <th >Abonné</th>
                <th >Date</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr key={sub.id} >
                  <td >
                    <span >{sub.email}</span>
                  </td>
                  <td >{sub.name || '—'}</td>
                  <td >
                    <div >
                      {sub.preferences.length > 0
                        ? sub.preferences.map((p) => (
                            <span key={p} >
                              {p}
                            </span>
                          ))
                        : <span >—</span>}
                    </div>
                  </td>
                  <td >{sub.source || '—'}</td>
                  <td >
                    {sub.subscribed ? (
                      <span >
                        <CheckIcon  /> Oui
                      </span>
                    ) : (
                      <span >
                        <XMarkIcon  /> Non
                      </span>
                    )}
                  </td>
                  <td >
                    {new Date(sub.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit', month: 'short', year: 'numeric',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div >
              <p >{total} abonné(s) — Page {page}/{totalPages}</p>
              <div >
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  
                >
                  Précédent
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="btn-primary !py-1.5 !px-3 text-xs disabled:opacity-30"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
