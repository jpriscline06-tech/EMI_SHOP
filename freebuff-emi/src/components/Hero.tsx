import Link from 'next/link';
import {
  ArrowRightIcon
} from '@heroicons/react/24/outline';

export default function Hero() {
  return (
    <section >
      {/* Background décoratif — cercles flous */}
      <div >
        <div  />
        <div  />
      </div>

      <div >
        <div >
          {/* Badge */}
          <div >
            <span  />
            ️ Produits 100% Bio
          </div>

          {/* Titre */}
          <h1 >
            Du champ du producteur{' '}
            <span >à votre table</span>
          </h1>

          {/* Sous-titre */}
          <p >
            L&apos;authenticité des céréales locales, sans compromis sur la qualité — 100% Bio
          </p>

          {/* CTA */}
          <div >
            <Link href="/catalogue" >
              Découvrir nos produits
              <ArrowRightIcon  />
            </Link>
            <Link href="/histoire" className="btn-secondary text-base">
              Notre histoire
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
