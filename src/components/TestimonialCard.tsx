import { Star } from 'lucide-react';
import type { TestimonialItem } from '../types/cafe';

export interface TestimonialCardProps {
  review: TestimonialItem;
}

export function TestimonialCard({ review }: TestimonialCardProps) {
  return (
    <article className="testimonial-card">
      <div>
        <div className="stars" aria-label={`Rating ${review.rating} dari 5`}>
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star key={idx} size={16} fill="currentColor" />
          ))}
        </div>

        <p className="testimonial-quote">"{review.quote}"</p>
      </div>

      <div>
        <div className="testimonial-drink">Favorit: {review.favoriteDrink}</div>
        <div className="testimonial-author">
          <strong>{review.customerName}</strong>
          <span>{review.role}</span>
        </div>
      </div>
    </article>
  );
}
