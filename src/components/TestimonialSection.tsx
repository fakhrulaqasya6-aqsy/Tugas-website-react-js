import type { TestimonialItem } from '../types/cafe';
import { SectionHeader } from './SectionHeader';
import { TestimonialCard } from './TestimonialCard';

export interface TestimonialSectionProps {
  reviews: TestimonialItem[];
}

export function TestimonialSection({ reviews }: TestimonialSectionProps) {
  return (
    <section id="ulasan" className="section section-oat">
      <div className="container">
        <SectionHeader
          eyebrow="Kata Mereka"
          title="Cerita Hangat dari Teman Kenangan"
          subtitle="Ribuan gelas dinikmati setiap hari oleh mahasiswa, pekerja kreatif, hingga penikmat kopi Nusantara."
          align="center"
        />

        <div className="testimonial-grid">
          {reviews.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
