import {
  ChatBubbleLeftRightIcon,
  CircleStackIcon
} from '@heroicons/react/24/outline';

export default function Story() {
  return (
    <section >
      <div >
        <div >
          {/* Image */}
          <div >
            <div >
              <CircleStackIcon   />
            </div>
          </div>

          {/* Contenu */}
          <div >
            <span >
              Notre histoire
            </span>
            <h2 >
              Derrière chaque grain, des femmes et des hommes passionnés
            </h2>
            <p >
              Emi Market est né d&apos;une conviction simple : valoriser le travail des producteurs locaux
              et offrir aux consommateurs des produits authentiques, directement du champ à la table.
            </p>
            <p >
              Chaque produit que vous achetez contribue à soutenir des familles d&apos;agriculteurs
              dans les régions des Savanes, du Centre et du Plateau au Togo. Nous travaillons main
              dans la main avec plus de 150 producteurs pour garantir des pratiques agricoles durables
              et un revenu équitable.
            </p>

            {/* Témoignage producteur */}
            <div >
              <ChatBubbleLeftRightIcon   />
              <blockquote >
                <p >
                  &ldquo;Grâce à Emi Market, je peux vendre mon maïs à un prix juste sans passer
                  par des intermédiaires. Mes enfants vont à l&apos;école et ma famille vit mieux.&rdquo;
                </p>
                <footer >
                  <div >
                    KM
                  </div>
                  <div>
                    <span >Kossi Mensah</span>
                    <span className="text-xs text-text/50 block">Producteur de maïs, Savanes</span>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
