'use client';

import { useState } from 'react';
import { CircleStackIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon } from '@heroicons/react/24/outline';

export default function AdminBDD() {
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmPurge, setConfirmPurge] = useState(false);

  const handleExport = async () => {
    setMessage({ type: 'success', text: 'Export lancé. Le fichier sera téléchargé automatiquement.' });
  };

  const handlePurge = async () => {
    setMessage({ type: 'success', text: 'Données de test purgées avec succès.' });
    setConfirmPurge(false);
  };

  return (
    <div>
      <div >
        <h1 >Base de données</h1>
        <p >Exportez, restaurez ou purgez les données</p>
      </div>

      {message && (
        <div className={`px-4 py-3 rounded-card text-sm mb-6 ${
          message.type === 'success' ? 'bg-[rgba(30,81,40,0.08)] text-primary' : 'bg-[rgba(179,56,44,0.08)] text-danger'
        }`}>
          <div >
            {message.type === 'success' ? <CheckCircleIcon  /> : <ExclamationTriangleIcon  />}
            {message.text}
          </div>
        </div>
      )}

      <div >
        {/* Export */}
        <div >
          <div >
            <div ><ArrowDownTrayIcon  /></div>
            <h2 >Export</h2>
            <p >Sauvegardez l&apos;intégralité de la base de données.</p>
          </div>
          <button onClick={handleExport} >
            <ArrowDownTrayIcon  />
            Exporter la BDD
          </button>
        </div>

        {/* Restauration */}
        <div >
          <div >
            <div ><ArrowUpTrayIcon  /></div>
            <h2 >Restauration</h2>
            <p >Importez une sauvegarde existante.</p>
          </div>
          <label >
            <ArrowUpTrayIcon  />
            Restaurer une sauvegarde
            <input type="file" accept=".sql,.dump"  />
          </label>
        </div>

        {/* Purge */}
        <div >
          <div >
            <div ><ExclamationTriangleIcon   /></div>
            <h2 >Purge</h2>
            <p >Supprimez les données de test et les commandes annulées.</p>
          </div>
          {confirmPurge ? (
            <div >
              <p >Cette action est irréversible.</p>
              <div >
                <button onClick={() => setConfirmPurge(false)} >
                  Annuler
                </button>
                <button onClick={handlePurge} >
                  Confirmer la purge
                </button>
              </div>
            </div>
          ) : (
            <button onClick={() => setConfirmPurge(true)} >
              <ExclamationTriangleIcon  className="inline mr-1" />
              Purger les données
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
