'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';

function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erreur de connexion.');
        return;
      }

      setSuccess('Connexion réussie ! Redirection...');
      setTimeout(() => {
        router.push(redirect);
        router.refresh();
      }, 1000);
    } catch {
      setError('Erreur r&eacute;seau. Veuillez r&eacute;essayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <h1 >Connexion</h1>
          <p >
            Connectez-vous pour acc&eacute;der &agrave; votre compte
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} >
          {error && (
            <div >
              {error}
            </div>
          )}

          {success && (
            <div >
              {success}
            </div>
          )}

          <div >
            {/* Email */}
            <div>
              <label htmlFor="email" >
                Email
              </label>
              <div >
                <EnvelopeIcon   />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="vous@exemple.com"
                  
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" >
                Mot de passe
              </label>
              <div >
                <LockClosedIcon   />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Votre mot de passe"
                  
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  
                  aria-label={showPassword ? 'Cacher' : 'Afficher'}
                >
                  {showPassword ? <EyeSlashIcon  /> : <EyeIcon  />}
                </button>
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={loading}
              
            >
              {loading ? (
                <span >
                  <span  />
                  Connexion...
                </span>
              ) : (
                <span >
                  <ArrowRightEndOnRectangleIcon  />
                  Se connecter
                </span>
              )}
            </button>
          </div>

          {/* Lien inscription */}
          <p >
            Pas encore de compte ?{' '}
            <Link href="/inscription" >
              Cr&eacute;er un compte
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={
      <div >
        <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    }>
      <ConnexionForm />
    </Suspense>
  );
}
