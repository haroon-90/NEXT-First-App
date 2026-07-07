import SectionHeader from '@/components/ui/SectionHeader';
import ServicesGrid from '@/components/sections/ServicesGrid';

export const metadata = {
  title: 'ہماری خدمات | مکہ الیکٹرک سٹور',
  description: 'موٹر وائنڈنگ، پنکھے، واشنگ مشین، انورٹر، اور گھریلو وائرنگ کی خدمات۔',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-forest pt-32 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="ہماری خدمات" />
        </div>
      </section>
      <ServicesGrid />
    </>
  );
}
