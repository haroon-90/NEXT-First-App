import Link from 'next/link';

export default function CTAButton({
  variant = 'primary',
  href,
  onClick,
  children,
  type = 'button',
  className = '',
}) {
  const baseClasses =
    'inline-block font-serif text-lg px-8 py-3.5 rounded-md transition-all duration-300 ease-out cursor-pointer';
  const variantClasses =
    variant === 'primary'
      ? 'bg-crimson text-white hover:bg-crimson-light hover:-translate-y-0.5 hover:shadow-lg hover:shadow-crimson/30'
      : 'bg-transparent text-gold border-[1.5px] border-gold hover:bg-gold/10 hover:border-gold-light';

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
