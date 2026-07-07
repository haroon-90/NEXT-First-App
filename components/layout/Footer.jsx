import siteConfig from '@/site-config.json';

export default function Footer() {
  return (
    <footer className="bg-forest-dark border-t border-gold/20 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="font-serif text-crimson text-xl leading-relaxed">{siteConfig.shopName}</h3>
        <p className="text-gold mt-2 text-sm">{siteConfig.phone}</p>
        <p className="text-cream/50 text-xs mt-6">
          &copy; {new Date().getFullYear()} | Owner: {siteConfig.owner}
        </p>
      </div>
    </footer>
  );
}
