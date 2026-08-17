import Link from 'next/link';
import { CircleStackIcon,
  BoltIcon,
  BeakerIcon,
  SparklesIcon,
  ArrowRightIcon } from '@heroicons/react/24/outline';
import { CATEGORIES } from '@/lib/constants';

const ICON_MAP: Record<string, React.ReactNode> = {
  Wheat: <CircleStackIcon  />,
  Bean: <CircleStackIcon  />,
  Droplets: <BoltIcon  />,
  Beaker: <BeakerIcon  />,
  Apple: <CircleStackIcon  />,
  Flour: <SparklesIcon  />,
};

export default function Categories() {
  return (
    <section >
      <div >
        {/* En-tête */}
        <div >
          <h2 >Nos catégories</h2>
          <p >
            Des produits soigneusement sélectionnés auprès de producteurs locaux pour vous offrir le meilleur de nos terroirs.
          </p>
        </div>

        {/* Grille des catégories */}
        <div >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalogue?categorie=${cat.slug}`}
              
            >
              <div >
                <div >
                  {ICON_MAP[cat.icon] || <CircleStackIcon  />}
                </div>
                <h3 >
                  {cat.name}
                </h3>
                <p >
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div >
          <Link
            href="/catalogue"
            
          >
            Voir tous les produits
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
