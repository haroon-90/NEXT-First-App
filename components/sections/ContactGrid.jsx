'use client';

import { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import InputField from '@/components/ui/InputField';
import TextArea from '@/components/ui/TextArea';
import CTAButton from '@/components/ui/CTAButton';
import siteConfig from '@/site-config.json';

export default function ContactGrid() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', phone: '', message: '' });
  };

  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('سلام، میں آپ سے رابطہ کرنا چاہتا ہوں۔')}`;

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-12 px-4">
      <div className="space-y-6">
        <div className="pb-6 border-b border-gold/20">
          <span className="text-gold text-xs uppercase tracking-wider">مالک</span>
          <p className="font-serif text-white text-xl mt-1">{siteConfig.owner}</p>
        </div>
        <div className="pb-6 border-b border-gold/20">
          <span className="text-gold text-xs uppercase tracking-wider">فون</span>
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-2 text-white text-lg mt-1 hover:text-gold transition-colors"
          >
            <Phone className="w-5 h-5 text-gold" />
            {siteConfig.phone}
          </a>
        </div>
        <div>
          <span className="text-gold text-xs uppercase tracking-wider">واٹس ایپ</span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-serif text-[#25D366] text-lg mt-1 hover:underline"
          >
            <MessageCircle className="w-5 h-5" />
            میسج بھیجیں
          </a>
        </div>
      </div>

      <div className="bg-forest/50 border border-gold/25 rounded-card p-6">
        {submitted ? (
          <div className="text-center py-8">
            <p className="font-serif text-gold text-xl">آپ کا پیغام موصول ہو گیا!</p>
            <p className="font-serif text-cream/70 mt-2">ہم جلد ہی آپ سے رابطہ کریں گے۔</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <InputField
              label="آپ کا نام"
              value={formData.name}
              onChange={(v) => setFormData({ ...formData, name: v })}
              required
            />
            <InputField
              label="فون نمبر"
              type="tel"
              value={formData.phone}
              onChange={(v) => setFormData({ ...formData, phone: v })}
              required
            />
            <TextArea
              label="پیغام"
              value={formData.message}
              onChange={(v) => setFormData({ ...formData, message: v })}
              required
            />
            <CTAButton type="submit" variant="primary" className="w-full text-center">
              بھیجیں
            </CTAButton>
          </form>
        )}
      </div>
    </div>
  );
}
