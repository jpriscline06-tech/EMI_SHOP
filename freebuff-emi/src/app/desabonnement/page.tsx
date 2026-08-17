'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircleIcon,
  XCircleIcon,
  EnvelopeIcon,
  ArrowLeftIcon,
  ArrowPathIcon } from '@heroicons/react/24/outline';

function DesabonnementContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const emailParam = searchParams.get('email');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState(emailParam || '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (token) {
      fetch(`/api/newsletter?token=${token}`, { method: 'PUT' })
        .then((res) => res.json())
        .then((data) => {
          if (data.message) {
            setStatus('success');
            setMessage(data.message);
          } else {
            setStatus('error');
            setMessage(data.error || 'Erreur lors du désabonnement.');
          }
        })
        .catch(() => {
          setStatus('error');
          setMessage('Erreur réseau. Veuillez réessayer.');
        });
    } else {
      setStatus('error');
      setMessage('Lien de désabonnement invalide.');
    }
  }, [token]);

  const handleEmailUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/newsletter?email=${encodeURIComponent(email.trim())}`, {
        method: 'PUT',
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMessage(data.message);
      } else {
        setMessage(data.error || 'Email non trouvé.');
      }
    } catch {
      setMessage('Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div >
        <ArrowPathIcon className="animate-spin"   />
      </div>
    );
  }

  return (
    <div >
      <div >
        <div >
          {status === 'success' ? (
            <>
              <div >
                <CheckCircleIcon   />
              </div>
              <h1 >Désabonnement réussi</h1>
              <p >{message}</p>
              <div >
                <Link href="/catalogue" >
                  <ArrowLeftIcon  />
                  Découvrir nos produits
                </Link>
              </div>
            </>
          ) : (
            <>
              <div >
                <XCircleIcon   />
              </div>
              <h1 >Se désabonner</h1>
              <p >
                Entrez votre email pour vous désabonner de la newsletter.
              </p>
              <form onSubmit={handleEmailUnsubscribe} >
                <div >
                  <EnvelopeIcon   />
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" disabled={submitting} >
                  {submitting ? 'Désabonnement...' : 'Se désabonner'}
                </button>
              </form>
              {message && (
                <p >{message}</p>
              )}
              <p >
                Vous pouvez aussi vous désabonner à tout moment via le lien en bas de nos emails.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DesabonnementPage() {
  return (
    <Suspense fallback={
      <div >
        <ArrowPathIcon  className="text-primary animate-spin" />
      </div>
    }>
      <DesabonnementContent />
    </Suspense>
  );
}
