'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { EnvelopeIcon,
  LockClosedIcon,
  UserIcon,
  PhoneIcon,
  EyeIcon,
  EyeSlashIcon,
  UserPlusIcon } from '@heroicons/react/24/outline';

export default function InscriptionPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    if (form.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erreur lors de l\'inscription.');
        return;
      }

      setSuccess('Inscription réussie ! Redirection...');
      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 1000);
    } catch {
      setError('Erreur réseau. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <h1 >Cr&eacute;er un compte</h1>
          <p >
            Rejoignez Emi Market et d&eacute;couvrez nos produits locaux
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
            {/* Nom */}
            <div>
              <label htmlFor="name" >
                Nom complet *
              </label>
              <div >
                <UserIcon   />
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Votre nom"
                  
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" >
                Email *
              </label>
              <div >
                <EnvelopeIcon   />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="vous@exemple.com"
                  
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
              </div>
            </div>

            {/* Téléphone */}
            <div>
              <label htmlFor="phone" >
                Téléphone
              </label>
              <div >
                <PhoneIcon   />
                <input
                  id="phone"
                  type="tel"
                  placeholder="+228 XX XX XX XX"
                  
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" >
                Mot de passe *
              </label>
              <div >
                <LockClosedIcon   />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="Au moins 6 caractères"
                  
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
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

            {/* Confirmation mot de passe */}
            <div>
              <label htmlFor="confirmPassword" >
                Confirmer le mot de passe *
              </label>
              <div >
                <LockClosedIcon   />
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  placeholder="Ressaisissez votre mot de passe"
                  
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                />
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
                  Inscription...
                </span>
              ) : (
                <span >
                  <UserPlusIcon  />
                  Créer mon compte
                </span>
              )}
            </button>
          </div>

          {/* Lien connexion */}
          <p >
            D&eacute;j&agrave; un compte ?{' '}
            <Link href="/connexion" className="text-primary font-medium hover:opacity-85">
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
