'use client';

import { useEffect, useRef } from 'react';
import { RefreshCw, Wind, Droplets, Zap, Home } from 'lucide-react';
import ServiceCard from '@/components/ui/ServiceCard';

const iconMap = {
  motor: RefreshCw,
  fans: Wind,
  washing: Droplets,
  inverter: Zap,
  wiring: Home,
};

const detailedDescriptions = {
  motor: 'ہر قسم کی موٹروں کی تسلی بخش وائنڈنگ کا کام کیا جاتا ہے۔ چھوٹی اور بڑی دونوں قسم کی موٹروں کی مرمت اور ری وائنڈنگ کی جاتی ہے۔',
  fans: 'پنکھوں کی مکمل مرمت، تاروں کی تبدیلی، بلیڈز کی سیٹنگ، اور نئے پنکھوں کی فٹنگ کا کام دستیاب ہے۔',
  washing: 'واشنگ مشینوں کی مکمل مرمت شامل ہے۔ موٹر کی تبدیلی، باڈی کی مرمت، اور تمام الیکٹرک کام کیا جاتا ہے۔',
  inverter: 'سولر انورٹرز کی مکمل سیٹنگ، ریپیرنگ، اور ٹیسٹنگ کام کیا جاتا ہے۔ ہر قسم کے انورٹرز کی سروس دستیاب ہے۔',
  wiring: 'گھروں کی نئی وائرنگ، پرانی وائرنگ کی تبدیلی، اور الیکٹرک فالٹس کی تلاش اور مرمت کا کام۔',
};

const services = [
  { id: 'motor', title: 'موٹر وائنڈنگ', desc: detailedDescriptions.motor },
  { id: 'fans', title: 'پنکھے', desc: detailedDescriptions.fans },
  { id: 'washing', title: 'واشنگ مشین', desc: detailedDescriptions.washing },
  { id: 'inverter', title: 'انورٹر / سولر انورٹر', desc: detailedDescriptions.inverter },
  { id: 'wiring', title: 'گھریلو وائرنگ', desc: detailedDescriptions.wiring },
];

export default function ServicesGrid() {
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
      { threshold: 0.1 }
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-forest-dark py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={iconMap[service.id]}
              title={service.title}
              description={service.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
