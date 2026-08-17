import { IMPACT_STATS } from '@/lib/constants';

export default function Impact() {
  return (
    <section >
      <div >
        {/* En-tête */}
        <h2 >Notre impact social</h2>
        <p >
          Chaque achat contribue à construire un avenir meilleur pour les communautés rurales.
        </p>

        {/* Statistiques */}
        <div >
          {IMPACT_STATS.map((stat, i) => (
            <div key={i} >
              <span >
                {stat.value}
              </span>
              <span >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
