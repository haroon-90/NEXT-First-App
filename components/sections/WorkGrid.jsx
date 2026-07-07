'use client';

import { useEffect, useRef } from 'react';
import PortfolioCard from '@/components/ui/PortfolioCard';

export default function WorkGrid({ works }) {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = grid.children;
            for (let i = 0; i < cards.length; i++) {
              const card = cards[i];
              card.style.opacity = '0';
              card.style.transform = 'translateY(30px)';
              card.style.animation = `fadeIn 0.6s ease ${i * 0.1}s forwards`;
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, [works]);

  if (works.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="font-serif text-cream/60 text-lg">کوئی کام موجود نہیں</p>
      </div>
    );
  }

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {works.map((work) => (
        <PortfolioCard
          key={work._id}
          imageUrl={work.imageUrl}
          title={work.title}
          description={work.description}
          date={work.date}
        />
      ))}
    </div>
  );
}
