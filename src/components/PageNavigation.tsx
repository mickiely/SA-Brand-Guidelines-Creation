import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PageNavigation({ currentPage, totalPages, onPageChange }: PageNavigationProps) {
  return (
    <div 
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
      style={{
        backgroundColor: 'var(--brand-black)',
        border: '4px solid var(--brand-black)',
        borderRadius: '2rem',
        boxShadow: '8px 8px 0px var(--brand-yellow)',
        padding: '1rem 1.5rem'
      }}
    >
      <div className="flex items-center gap-4">
        {/* Previous Button */}
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="transition-all hover:scale-110 disabled:opacity-30 disabled:hover:scale-100"
          style={{
            backgroundColor: currentPage === 1 ? 'transparent' : 'var(--brand-yellow)',
            border: '3px solid var(--brand-yellow)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ChevronLeft size={20} style={{ color: currentPage === 1 ? 'var(--brand-yellow)' : 'var(--brand-black)' }} />
        </button>

        {/* Page Indicator */}
        <div className="flex items-center gap-2">
          <span 
            className="text-2xl"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-yellow)',
              letterSpacing: '0.05em'
            }}
          >
            {String(currentPage).padStart(2, '0')}
          </span>
          <span style={{ color: 'var(--brand-yellow)', opacity: 0.5 }}>/</span>
          <span 
            className="text-lg"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-yellow)',
              opacity: 0.7,
              letterSpacing: '0.05em'
            }}
          >
            {String(totalPages).padStart(2, '0')}
          </span>
        </div>

        {/* Next Button */}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="transition-all hover:scale-110 disabled:opacity-30 disabled:hover:scale-100"
          style={{
            backgroundColor: currentPage === totalPages ? 'transparent' : 'var(--brand-yellow)',
            border: '3px solid var(--brand-yellow)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ChevronRight size={20} style={{ color: currentPage === totalPages ? 'var(--brand-yellow)' : 'var(--brand-black)' }} />
        </button>
      </div>

      {/* Page Dots */}
      <div className="flex justify-center gap-2 mt-3">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => onPageChange(index + 1)}
            className="transition-all hover:scale-125"
            style={{
              width: currentPage === index + 1 ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: currentPage === index + 1 ? 'var(--brand-yellow)' : 'rgba(253, 224, 71, 0.3)',
              border: 'none',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </div>
  );
}
