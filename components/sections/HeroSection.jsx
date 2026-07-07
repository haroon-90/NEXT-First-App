'use client';

import { useEffect, useRef } from 'react';
import CTAButton from '@/components/ui/CTAButton';
import siteConfig from '@/site-config.json';

export default function HeroSection() {
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const children = el.children;
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      child.style.opacity = '0';
      child.style.transform = 'translateY(30px)';
      child.style.animation = `slideUp 0.8s ease ${0.3 + i * 0.2}s forwards`;
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'linear-gradient(135deg, var(--color-bg-primary) 0%, var(--color-bg-dark) 100%)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-[1] bg-forest/40" />

      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-crimson text-4xl sm:text-5xl md:text-6xl leading-tight drop-shadow-[0_2px_30px_rgba(200,16,46,0.3)]">
          {siteConfig.shopName}
        </h1>
        <p className="font-serif text-gold text-lg sm:text-xl mt-4">{siteConfig.owner}</p>
        <div className="mt-8 bg-forest/85 backdrop-blur-md border border-gold rounded-card p-6 sm:p-8 max-w-xl mx-auto">
          <p className="font-serif text-cream text-base sm:text-lg leading-8">{siteConfig.cardMainText}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <CTAButton href="/contact" variant="primary">
            رابطہ کریں
          </CTAButton>
          <CTAButton href="/work/1" variant="secondary">
            ہمارے کام دیکھیں
          </CTAButton>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-gold to-transparent opacity-60" style={{ animation: 'fadeIn 1s ease 2s forwards' }} />
    </section>
  );
}
