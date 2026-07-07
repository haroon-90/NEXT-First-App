'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, basePath = '/work' }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-12 mb-16">
      {currentPage > 1 ? (
        <Link
          href={`${basePath}/${currentPage - 1}`}
          className="w-10 h-10 flex items-center justify-center border border-gold/25 rounded-lg text-cream hover:bg-gold/10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      ) : (
        <span className="w-10 h-10 flex items-center justify-center border border-gold/10 rounded-lg text-cream/30 cursor-not-allowed">
          <ChevronRight className="w-5 h-5" />
        </span>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={`${basePath}/${page}`}
          className={`w-10 h-10 flex items-center justify-center border rounded-lg font-serif text-sm transition-colors ${
            page === currentPage
              ? 'bg-gold text-forest-dark border-gold'
              : 'border-gold/25 text-cream hover:bg-gold/10'
          }`}
        >
          {page}
        </Link>
      ))}
      {currentPage < totalPages ? (
        <Link
          href={`${basePath}/${currentPage + 1}`}
          className="w-10 h-10 flex items-center justify-center border border-gold/25 rounded-lg text-cream hover:bg-gold/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
      ) : (
        <span className="w-10 h-10 flex items-center justify-center border border-gold/10 rounded-lg text-cream/30 cursor-not-allowed">
          <ChevronLeft className="w-5 h-5" />
        </span>
      )}
    </div>
  );
}
