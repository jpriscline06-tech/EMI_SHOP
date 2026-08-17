import Link from 'next/link';
import { EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeAltIcon,
  PaperAirplaneIcon,
  HeartIcon } from '@heroicons/react/24/outline';
import { SITE_NAME, EMAIL, PHONE_NUMBER, NAV_LINKS, CATEGORIES, EMI_MAP_COORDS, SOCIAL_LINKS } from '@/lib/constants';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer >
      {/* Newsletter banner */}
      <div >
        <div >
          <div >
            <div >
              <HeartIcon   />
            </div>
            <h2 >Restez connecté</h2>
            <p >
              Recevez nos actualités, promotions et nouveaux produits directement dans votre boîte mail.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div >
        <div >
          {/* À propos */}
          <div>
            <div >
              <div >
                <span >E</span>
              </div>
              <span >{SITE_NAME}</span>
            </div>
            <p >
              Du champ du producteur à votre table. Des produits 100% bio, cultivés dans le respect des traditions.
            </p>
            {/* Réseaux sociaux */}
            <div >
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer Facebook"
              >
                <GlobeAltIcon   />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer Instagram"
              >
                <GlobeAltIcon   />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer WhatsApp"
              >
                <PaperAirplaneIcon   />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 >Navigation</h3>
            <ul >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h3 >Catégories</h3>
            <ul >
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/catalogue?categorie=${cat.slug}`}
                    
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 >Contact</h3>
            <ul >
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  
                >
                  <EnvelopeIcon   />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  
                >
                  <PhoneIcon   />
                  {PHONE_NUMBER}
                </a>
              </li>
              <li >
                <MapPinIcon   />
                <span>{EMI_MAP_COORDS.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Barre du bas */}
      <div >
        <div >
          <p >
            &copy; {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
          </p>
          <div >
            <Link href="/mentions-legales" >
              Mentions légales
            </Link>
            <Link href="/confidentialite" >
              Confidentialité
            </Link>
            <Link href="/cgv" className="hover:text-primary transition-colors duration-150">
              CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
