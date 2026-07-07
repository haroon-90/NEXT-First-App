import SectionHeader from '@/components/ui/SectionHeader';
import ContactGrid from '@/components/sections/ContactGrid';

export const metadata = {
  title: 'رابطہ کریں | مکہ الیکٹرک سٹور',
  description: 'ہمارے ساتھ رابطہ کریں اور اپنے مسائل کا حل حاصل کریں۔',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest pt-32 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="رابطہ کریں" />
        </div>
      </section>
      <div className="bg-forest-dark min-h-[60vh]">
        <ContactGrid />
      </div>
    </>
  );
}
