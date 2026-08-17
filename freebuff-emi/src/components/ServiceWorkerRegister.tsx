'use client';

import { useEffect } from 'react';

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('✅ Service Worker enregistré avec scope:', registration.scope);
        })
        .catch((error) => {
          console.warn('❌ Échec enregistrement Service Worker:', error);
        });
    }
  }, []);

  // Composant invisible — ne rend rien
  return null;
}
