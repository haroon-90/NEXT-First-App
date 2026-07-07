export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-forest/60 border border-gold/25 rounded-card p-8 text-center transition-all duration-350 ease-out hover:border-gold hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 group">
      <div className="flex justify-center mb-4">
        <Icon className="w-12 h-12 text-gold transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-xl text-white mb-2 leading-relaxed">{title}</h3>
      <p className="font-serif text-cream/85 text-sm leading-7">{description}</p>
    </div>
  );
}
