'use client';

import { useEffect, useRef } from 'react';
import { RefreshCw, Wind, Droplets, Zap, Home } from 'lucide-react';
import ServiceCard from '@/components/ui/ServiceCard';
import SectionHeader from '@/components/ui/SectionHeader';
import CTAButton from '@/components/ui/CTAButton';
import siteConfig from '@/site-config.json';

const iconMap = {
  motor: RefreshCw,
  fans: Wind,
  washing: Droplets,
  inverter: Zap,
  wiring: Home,
};

export default function ServicesPreview() {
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
              cards[i].style.animation = `fadeIn 0.6s ease ${i * 0.1}s forwards`;
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-forest-dark py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="ہماری خدمات" />
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-12">
          {siteConfig.services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={iconMap[service.id] || Zap}
              title={service.title}
              description={service.desc}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <CTAButton href="/services" variant="secondary">
            تمام خدمات دیکھیں
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
