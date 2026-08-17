import { GlobeAltIcon,
  CurrencyDollarIcon,
  TruckIcon,
  ArrowsRightLeftIcon,
  HeartIcon } from '@heroicons/react/24/outline';
import { WHY_US } from '@/lib/constants';

const ICON_MAP: Record<string, React.ReactNode> = {
  Leaf: <GlobeAltIcon  />,
  Farm: <GlobeAltIcon  />,
  HandCoins: <CurrencyDollarIcon  />,
  Truck: <TruckIcon  />,
  Recycle: <ArrowsRightLeftIcon  />,
  Heart: <HeartIcon  />,
};

export default function WhyUs() {
  return (
    <section >
      <div >
        {/* En-tête */}
        <div >
          <h2 >Pourquoi nous choisir ?</h2>
          <p >
            Nous mettons un point d&apos;honneur à vous offrir une expérience d&apos;achat authentique et responsable.
          </p>
        </div>

        {/* Grille des avantages */}
        <div >
          {WHY_US.map((item, i) => (
            <div
              key={i}
              
            >
              <div >
                <div >
                  {ICON_MAP[item.icon] || <HeartIcon  />}
                </div>
                <h3 >
                  {item.title}
                </h3>
                <p >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
