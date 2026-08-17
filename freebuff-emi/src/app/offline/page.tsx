import Link from 'next/link';
import {
  WifiIcon,
  ArrowLeftIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';
import { SITE_NAME } from '@/lib/constants';

export default function OfflinePage() {
  return (
    <div >
      <div >
        <div >
          <WifiIcon   />
        </div>

        <h1 >Vous êtes hors ligne</h1>
        <p >
          Il semble que vous ayez perdu votre connexion Internet.
          Certaines fonctionnalités de {SITE_NAME} peuvent ne pas être disponibles.
          Réessayez dès que votre connexion sera rétablie.
        </p>

        <div >
          <Link href="/" >
            <ArrowLeftIcon  />
            Page d&apos;accueil
          </Link>
          <Link href="/catalogue" >
            <ShoppingBagIcon  />
            Catalogue
          </Link>
        </div>

        <p >
          Une fois connecté, les pages visitées seront à nouveau disponibles hors ligne.
        </p>
      </div>
    </div>
  );
}
