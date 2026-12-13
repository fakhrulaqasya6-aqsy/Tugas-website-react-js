import { Coffee, Droplets, Sparkles } from 'lucide-react';
import type { StoryHighlight } from '../types/cafe';
import { SectionHeader } from './SectionHeader';

export interface StorySectionProps {
  highlights: StoryHighlight[];
}

function renderStoryIcon(icon: StoryHighlight['icon']) {
  switch (icon) {
    case 'bean':
      return <Coffee size={22} />;
    case 'droplet':
      return <Droplets size={22} />;
    case 'sparkles':
      return <Sparkles size={22} />;
  }
}

export function StorySection({ highlights }: StorySectionProps) {
  return (
    <section id="cerita" className="section section-dark">
      <div className="container">
        <SectionHeader
          eyebrow="Filosofi Kami"
          title="Meracik Rasa Lokal Menjadi Kenangan Sehari-hari"
          subtitle="Berawal dari keinginan menghadirkan kopi berkualitas tinggi dengan harga bersahabat, setiap cangkir kami bawa kekayaan panen Nusantara."
          align="center"
        />

        <div className="story-grid">
          {highlights.map((item) => (
            <article key={item.id} className="story-card">
              <div className="story-icon">{renderStoryIcon(item.icon)}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
