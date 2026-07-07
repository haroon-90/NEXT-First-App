import connectDB from '@/lib/db';
import Work from '@/lib/models/Work';
import SectionHeader from '@/components/ui/SectionHeader';
import WorkGrid from '@/components/sections/WorkGrid';
import Pagination from '@/components/sections/Pagination';

const ITEMS_PER_PAGE = 6;

async function getWorks() {
  await connectDB();
  const works = await Work.find().sort({ date: -1 }).lean();
  return works;
}

export async function generateStaticParams() {
  const works = await getWorks();
  const totalPages = Math.ceil(works.length / ITEMS_PER_PAGE);
  
  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

export const metadata = {
  title: 'ہمارے کام | مکہ الیکٹرک سٹور',
  description: 'ہمارے مختلف پروجیکٹس اور مکمل شدہ کاموں کو دیکھیں۔',
};

export const revalidate = 3600; // Revalidate every hour

export default async function WorkPage({ params }) {
  const { page } = params;
  const pageNum = parseInt(page, 10) || 1;
  
  const works = await getWorks();
  const totalPages = Math.ceil(works.length / ITEMS_PER_PAGE);
  
  if (pageNum < 1 || pageNum > totalPages) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-crimson mb-4">صفحہ نہیں ملا</h1>
          <p className="text-cream/70">یہ صفحہ موجود نہیں ہے۔</p>
        </div>
      </div>
    );
  }

  const startIdx = (pageNum - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const pageWorks = works.slice(startIdx, endIdx);

  return (
    <>
      <section className="bg-forest pt-32 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="ہمارے کام" />
        </div>
      </section>
      <section className="bg-forest-dark py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <WorkGrid works={pageWorks} />
          <Pagination currentPage={pageNum} totalPages={totalPages} basePath="/work/page" />
        </div>
      </section>
    </>
  );
}
