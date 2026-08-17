'use client';

import { useState } from 'react';
import { EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  ChatBubbleLeftEllipsisIcon,
  ClockIcon } from '@heroicons/react/24/outline';
import { SITE_NAME, EMAIL, PHONE_NUMBER, WHATSAPP_NUMBER, EMI_MAP_COORDS } from '@/lib/constants';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simuler l'envoi du formulaire
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div >
      <div >
        {/* En-tête */}
        <div >
          <h1 >Contactez-nous</h1>
          <p >
            Une question, une suggestion ou une commande spéciale ? Nous sommes à votre écoute.
          </p>
        </div>

        <div >
          {/* Coordonnées */}
          <div >
            {/* Téléphone */}
            <div >
              <div >
                <div >
                  <PhoneIcon />
                </div>
                <h2 >Par téléphone</h2>
              </div>
              <a
                href={`tel:${PHONE_NUMBER}`}
                
              >
                {PHONE_NUMBER}
              </a>
              <p >Lun–Sam : 8h–18h</p>
            </div>

            {/* WhatsApp */}
            <div >
              <div >
                <div >
                  <ChatBubbleLeftEllipsisIcon />
                </div>
                <h2 >Par WhatsApp</h2>
              </div>
              <p >
                Le moyen le plus rapide de nous joindre. Réponse sous 1h ouvrée.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                
              >
                <PaperAirplaneIcon  />
                Nous écrire sur WhatsApp
              </a>
            </div>

            {/* Email */}
            <div >
              <div >
                <div >
                  <EnvelopeIcon />
                </div>
                <h2 >Par email</h2>
              </div>
              <a
                href={`mailto:${EMAIL}`}
                
              >
                {EMAIL}
              </a>
              <p >Réponse sous 24h ouvrées</p>
            </div>

            {/* Adresse */}
            <div >
              <div >
                <div >
                  <MapPinIcon />
                </div>
                <h2 >Adresse</h2>
              </div>
              <p >{EMI_MAP_COORDS.address}</p>
              <div >
                <ClockIcon  />
                <span>Lun–Sam : 8h–18h</span>
              </div>
              <a
                href={`https://maps.google.com/?q=${EMI_MAP_COORDS.lat},${EMI_MAP_COORDS.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                
              >
                Voir sur Google Maps →
              </a>

              {/* Carte interactive */}
              <div >
                <iframe
                  src={`https://maps.google.com/maps?q=${EMI_MAP_COORDS.lat},${EMI_MAP_COORDS.lng}&z=15&output=embed`}
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation d'Emi Market"
                  
                />
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div >
            <div >
              <h2 >
                Envoyez-nous un message
              </h2>

              {sent ? (
                <div >
                  <div >
                    <PaperAirplaneIcon   />
                  </div>
                  <p >Message envoyé !</p>
                  <p >
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} >
                  <div >
                    <div>
                      <label htmlFor="name" >
                        Nom complet *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Votre nom"
                        
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" >
                        Email *
                      </label>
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
                  <div>
                    <label htmlFor="subject" >
                      Sujet *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      placeholder="Objet de votre message"
                      
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Votre message..."
                      
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    
                  >
                    {loading ? (
                      <span >
                        <span  />
                        Envoi en cours...
                      </span>
                    ) : (
                      <span >
                        <PaperAirplaneIcon  />
                        Envoyer le message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
