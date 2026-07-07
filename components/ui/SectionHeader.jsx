export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="font-serif text-gold text-3xl md:text-4xl leading-relaxed">{title}</h2>
      <div className="w-20 h-0.5 bg-gold mx-auto mt-3" />
      {subtitle && <p className="font-serif text-cream/70 mt-4 text-base leading-7">{subtitle}</p>}
    </div>
  );
}
