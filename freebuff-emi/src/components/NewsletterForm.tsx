'use client';

import { useState, FormEvent } from 'react';
import { PaperAirplaneIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  EnvelopeIcon,
  UserIcon,
  ChevronDownIcon,
  ChevronUpIcon } from '@heroicons/react/24/outline';
import { CATEGORIES } from '@/lib/constants';

export default function NewsletterForm({ source = 'footer' }: { source?: string }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [preferences, setPreferences] = useState<string[]>([]);
  const [showPrefs, setShowPrefs] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const togglePref = (slug: string) => {
    setPreferences((prev) =>
      prev.includes(slug) ? prev.filter((p) => p !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Veuillez entrer votre email.' });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim() || undefined,
          preferences: preferences.length > 0 ? preferences : undefined,
          source,
        }),
      });

      const data = await res.json();
      setMessage({
        type: res.ok ? 'success' : 'error',
        text: data.message || data.error || "Erreur lors de l'inscription.",
      });

      if (res.ok) {
        setEmail('');
        setName('');
        setPreferences([]);
        setShowPrefs(false);
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur réseau. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} >
      <div >
        {/* Champ Nom (optionnel) */}
        <div >
          <UserIcon   />
          <input
            type="text"
            placeholder="Votre prénom (optionnel)"
            
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            aria-label="Prénom pour la newsletter"
            autoComplete="given-name"
          />
        </div>

        {/* Champ Email */}
        <div >
          <EnvelopeIcon   />
          <input
            type="email"
            placeholder="Votre adresse email"
            
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (message) setMessage(null);
            }}
            disabled={loading}
            required
            aria-label="Email pour la newsletter"
            autoComplete="email"
          />
        </div>

        {/* Préférences de catégories (toggle) */}
        <button
          type="button"
          onClick={() => setShowPrefs(!showPrefs)}
          
        >
          {showPrefs ? <ChevronUpIcon  /> : <ChevronDownIcon  />}
          {showPrefs ? 'Masquer les préférences' : 'Choisir mes catégories préférées (optionnel)'}
        </button>

        {showPrefs && (
          <div >
            {CATEGORIES.map((cat) => {
              const active = preferences.includes(cat.slug);
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => togglePref(cat.slug)}
                  className={`text-xs px-3 py-1.5 rounded-pill border transition-all duration-150 ${
                    active
                      ? 'bg-accent/80 text-heading border-accent/80'
                      : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Bouton submit */}
        <button
          type="submit"
          disabled={loading}
          
        >
          {loading ? (
            <span  />
          ) : (
            <PaperAirplaneIcon  />
          )}
          S&apos;inscrire
        </button>
      </div>

      {/* Message de retour */}
      {message && (
        <div
          className={`flex items-center gap-1.5 mt-3 text-xs animate-slideUp ${
            message.type === 'success' ? 'text-green-300' : 'text-red-300'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircleIcon  />
          ) : (
            <ExclamationCircleIcon className="h-4 w-4" />
          )}
          <span>{message.text}</span>
        </div>
      )}
    </form>
  );
}
