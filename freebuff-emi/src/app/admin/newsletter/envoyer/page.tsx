'use client';

import { useState, useEffect, FormEvent } from 'react';
import {  PaperAirplaneIcon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  UsersIcon,
  ChartBarSquareIcon,
  ChartPieIcon,
  ClockIcon } from '@heroicons/react/24/outline';
import { SITE_NAME } from '@/lib/constants';

export default function EnvoyerNewsletterPage() {
  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [ctaUrl, setCtaUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [preview, setPreview] = useState(false);
  const [sending, setSending] = useState(false);
  const [testSending, setTestSending] = useState(false);

  // Stats state
  const [stats, setStats] = useState<{
    total: number;
    subscribed: number;
    unsubscribed: number;
    avecNom: number;
  } | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  // Result state
  const [result, setResult] = useState<{
    type: 'success' | 'error';
    message: string;
    details?: { sent?: number; failed?: number; total?: number };
  } | null>(null);

  // Charger les stats au montage
  useEffect(() => {
    async function loadStats() {
      try {
        // Un seul appel API avec limit=1 pour obtenir le total exact
        const res = await fetch('/api/newsletter?limit=1');
        if (res.ok) {
          const data = await res.json();
          setStats({
            total: data.total || 0,
            subscribed: data.total || 0,
            unsubscribed: 0,
            avecNom: 0,
          });
        }
      } catch {} finally {
        setStatsLoading(false);
      }
    }
    loadStats();
  }, []);

  const reset = () => {
    setTitle('');
    setContent('');
    setCtaText('');
    setCtaUrl('');
    setImageUrl('');
    setResult(null);
  };

  const handleSend = async (e: FormEvent, isTest: boolean) => {
    e.preventDefault();
    setResult(null);

    if (!title.trim() || !content.trim()) {
      setResult({ type: 'error', message: 'Titre et contenu requis.' });
      return;
    }

    if (isTest) {
      setTestSending(true);
    } else {
      setSending(true);
    }

    try {
      const res = await fetch('/api/newsletter/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          ctaText: ctaText.trim() || undefined,
          ctaUrl: ctaUrl.trim() || undefined,
          imageUrl: imageUrl.trim() || undefined,
          testEmail: isTest,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult({
          type: 'success',
          message: data.message || 'Newsletter envoyée !',
          details: data,
        });
        if (!isTest) {
          reset();
          // Rafraîchir les stats après envoi
          const refreshRes = await fetch('/api/newsletter?limit=1');
          if (refreshRes.ok) {
            const refreshData = await refreshRes.json();
            if (refreshData.total !== undefined) {
              setStats((prev) => prev ? { ...prev, total: refreshData.total } : null);
            }
          }
        }
      } else {
        setResult({ type: 'error', message: data.error || 'Erreur lors de l\'envoi.' });
      }
    } catch {
      setResult({ type: 'error', message: 'Erreur réseau.' });
    } finally {
      setSending(false);
      setTestSending(false);
    }
  };

  // Stats pour l'affichage
  const totalAbonnes = stats?.total || 0;
  // Temps estimé : lots de 50, ~200ms par email + 1s entre lots
  // Pour N abonnés : lots = ceil(N/50), chaque lot prend ~10s (50 * 200ms)
  // pause entre lots : (lots - 1) * 1s
  const lots = Math.ceil(totalAbonnes / 50);
  const tempsEstime = totalAbonnes > 0
    ? Math.ceil((lots * 10 + (lots - 1)) / 60)
    : 0;

  return (
    <div >
      <div >
        <h1 >Envoyer une newsletter</h1>
        <p >
          Créez et envoyez une newsletter à tous vos abonnés.
        </p>
      </div>

      {/* Stats banner */}
      {statsLoading ? (
        <div >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} >
              <div  />
              <div  />
            </div>
          ))}
        </div>
      ) : stats ? (
        <div >
          <div >
            <div >
              <UsersIcon   />
              <span >Total abonnés</span>
            </div>
            <p >
              {stats.total}
            </p>
          </div>
          <div >
            <div >
              <ChartBarSquareIcon   />
              <span >Abonnés actifs</span>
            </div>
            <p >
              {stats.subscribed}
            </p>
          </div>
          <div >
            <div >
              <ChartPieIcon   />
              <span >Avec nom</span>
            </div>
            <p >
              {stats.avecNom}
            </p>
          </div>
          <div >
            <div >
              <ClockIcon   />
              <span >Temps estimé</span>
            </div>
            <p >
              {tempsEstime > 0
                ? `${tempsEstime} min`
                : '—'}
            </p>
          </div>
        </div>
      ) : null}

      <div >
        {/* Formulaire */}
        <div >
          <form onSubmit={(e) => handleSend(e, false)} >
            {/* Titre */}
            <div>
              <label >
                Titre de la newsletter <span >*</span>
              </label>
              <input
                type="text"
                placeholder="Ex: Nouveautés de la semaine"
                
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
                required
              />
              <div >
                <p >{title.length}/120 caractères</p>
                {stats && (
                  <p >
                    Envoyé à <strong >{stats.subscribed}</strong> abonné(s) actif(s)
                  </p>
                )}
              </div>
            </div>

            {/* Contenu */}
            <div>
              <label >
                Contenu <span >*</span>
              </label>
              <textarea
                placeholder="Rédigez le contenu de votre newsletter ici..."
                
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <div >
                <ExclamationCircleIcon   />
                <p >Les sauts de ligne sont conservés. Le HTML n&apos;est pas supporté.</p>
              </div>
            </div>

            {/* CTA */}
            <div >
              <div>
                <label >
                  Texte du bouton <span >(opt.)</span>
                </label>
                <input
                  type="text"
                  placeholder="Ex: Voir les offres"
                  
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  maxLength={40}
                />
              </div>
              <div>
                <label >
                  Lien du bouton <span >(opt.)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  
                  value={ctaUrl}
                  onChange={(e) => setCtaUrl(e.target.value)}
                />
              </div>
            </div>

            {/* Image */}
            <div>
              <label >
                URL de l&apos;image <span >(opt.)</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>

            {/* Résultat */}
            {result && (
              <div className={`flex items-start gap-3 p-4 rounded-card ${
                result.type === 'success' ? 'bg-green-50' : 'bg-red-50'
              }`}>
                {result.type === 'success' ? (
                  <CheckCircleIcon   />
                ) : (
                  <ExclamationCircleIcon   />
                )}
                <div>
                  <p className={`text-sm font-medium ${
                    result.type === 'success' ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {result.message}
                  </p>
                  {result.details && (
                    <div >
                      <span>✅ {result.details.sent} envoyé(s)</span>
                      {result.details.failed && result.details.failed > 0 && (
                        <span>❌ {result.details.failed} échec(s)</span>
                      )}
                      <span>👥 {result.details.total} destinataire(s)</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div >
              <button
                type="button"
                onClick={(e) => handleSend(e, true)}
                disabled={testSending || !title.trim() || !content.trim()}
                
              >
                {testSending ? (
                  <ArrowPathIcon className="animate-spin"   />
                ) : (
                  <EnvelopeIcon  />
                )}
                Envoyer un test
              </button>

              <button
                type="submit"
                disabled={sending || !title.trim() || !content.trim()}
                
              >
                {sending ? (
                  <>
                    <ArrowPathIcon className="animate-spin"   />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <PaperAirplaneIcon  />
                    {totalAbonnes > 0
                      ? `Envoyer à ${totalAbonnes} abonné(s)`
                      : 'Envoyer à tous les abonnés'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Preview panel */}
        <div >
          <div >
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className={`flex items-center gap-2 text-sm mb-3 transition-colors duration-150 ${
                preview ? 'text-primary' : 'text-text/60 hover:text-primary'
              }`}
            >
              {preview ? <EyeSlashIcon  /> : <EyeIcon  />}
              {preview ? 'Masquer l\'aperçu' : 'Aperçu de l\'email'}
            </button>

            {preview && (
              <div >
                {/* Header */}
                <div >
                  <p >{SITE_NAME}</p>
                  <p >Du champ à votre table</p>
                </div>

                {/* Content */}
                <div >
                  <h2 >
                    {title || 'Titre de la newsletter'}
                  </h2>

                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt=""
                      
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}

                  <div >
                    {content || 'Contenu de la newsletter...'}
                  </div>

                  {ctaText && ctaUrl && (
                    <div >
                      <a
                        href={ctaUrl}
                        
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {ctaText}
                      </a>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div >
                  <p >
                    Vous recevez cet email car vous êtes abonné à {SITE_NAME}.
                  </p>
                  <p >
                    Se désabonner
                  </p>
                </div>

                {/* Stats de l'aperçu */}
                <div >
                  <span>📐 ~{400 + content.length} caractères</span>
                  {ctaText && <span>🔗 1 lien</span>}
                  {stats && <span>👥 {stats.total} destinataire(s)</span>}
                </div>
              </div>
            )}

            {/* Infos utiles */}
            {!preview && (
              <div >
                <h3 >Conseils</h3>
                <ul >
                  <li >
                    <span >•</span>
                    <span>Utilisez un titre accrocheur pour maximiser l&apos;ouverture</span>
                  </li>
                  <li >
                    <span >•</span>
                    <span>Ajoutez un bouton CTA pour augmenter les clics</span>
                  </li>
                  <li >
                    <span >•</span>
                    <span>Privilégiez le texte court et les listes à puces</span>
                  </li>
                  <li >
                    <span >•</span>
                    <span>Faites un test avant l&apos;envoi groupé</span>
                  </li>
                </ul>
                {totalAbonnes > 0 && (
                  <div >
                    <span >{totalAbonnes} abonné(s)</span> recevront cet email
                    {tempsEstime > 0 && ` (envoi estimé ~${tempsEstime} min)`}.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
