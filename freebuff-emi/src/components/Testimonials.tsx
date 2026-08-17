import {
  StarIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { TESTIMONIALS } from '@/lib/constants';

export default function Testimonials() {
  return (
    <section >
      <div >
        {/* En-tête */}
        <div >
          <h2 >Ce que disent nos clients</h2>
          <p >
            La satisfaction de nos clients est notre plus belle récompense.
          </p>
        </div>

        {/* Grille témoignages */}
        <div >
          {TESTIMONIALS.map((testimonial, i) => (
            <div key={i} >
              <div >
                {/* Étoiles */}
                <div >
                  {Array.from({ length: 5 }).map((_, j) => (
                    <StarIcon
                      key={j} 
                      className={j < testimonial.rating ? 'text-accent fill-accent' : 'text-text/10'}
                    />
                  ))}
                </div>

                {/* Citation */}
                <div >
                  <ChatBubbleLeftRightIcon   />
                  <p >
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </div>

                {/* Auteur */}
                <div >
                  <div >
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <span >{testimonial.name}</span>
                    <span className="text-xs text-text/50 block">{testimonial.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
