import Image from 'next/image';

export default function PortfolioCard({ imageUrl, title, description, date }) {
  return (
    <div className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-card">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 bg-forest/50 border border-t-0 border-gold/15 rounded-b-card">
        <h3 className="font-serif text-lg text-white leading-relaxed">{title}</h3>
        <p className="font-serif text-cream/75 text-sm mt-2 leading-7">{description}</p>
        <p className="text-gold text-xs mt-3">
          {new Date(date).toLocaleDateString('ur-PK')}
        </p>
      </div>
    </div>
  );
}
