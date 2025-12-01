import React from 'react';
import { Sparkles } from 'lucide-react';

export function BrandHero() {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: 'var(--brand-off-white)' }}>
      {/* Y2K Background Elements */}
      <div className="absolute top-10 right-20 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: 'var(--brand-bubble-pink)' }}></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full opacity-20" style={{ backgroundColor: 'var(--brand-sky-glow)' }}></div>
      <div className="absolute top-1/2 right-1/3 w-16 h-16 rounded-full opacity-20" style={{ backgroundColor: 'var(--brand-mint-pop)' }}></div>
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Logo/Title Block */}
          <div 
            className="inline-block p-8 rounded-3xl mb-8 relative"
            style={{ 
              backgroundColor: 'var(--brand-yellow)',
              border: '8px solid var(--brand-black)',
              boxShadow: '12px 12px 0px var(--brand-black)'
            }}
          >
            <Sparkles 
              className="absolute -top-4 -right-4" 
              style={{ color: 'var(--brand-retro-purple)' }}
              size={32}
            />
            <h1 
              className="text-7xl uppercase tracking-tight"
              style={{ 
                fontFamily: 'var(--font-anton)',
                color: 'var(--brand-black)',
                lineHeight: '1.1'
              }}
            >
              SMART ARTSE
            </h1>
            <div className="flex gap-2 mt-2">
              <span 
                className="text-sm px-3 py-1 rounded-full"
                style={{ 
                  backgroundColor: 'var(--brand-bubble-pink)',
                  color: 'var(--brand-black)',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '600'
                }}
              >
                ✦ Neubrutal
              </span>
              <span 
                className="text-sm px-3 py-1 rounded-full"
                style={{ 
                  backgroundColor: 'var(--brand-sky-glow)',
                  color: 'var(--brand-black)',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '600'
                }}
              >
                ✧ Y2K
              </span>
            </div>
          </div>

          {/* Tagline */}
          <div className="mb-12">
            <p 
              className="text-3xl mb-4"
              style={{ 
                fontFamily: 'var(--font-league-spartan)',
                fontWeight: '700',
                color: 'var(--brand-black)'
              }}
            >
              Creative Operating System
            </p>
            <p 
              className="text-lg max-w-2xl"
              style={{ 
                fontFamily: 'var(--font-inter)',
                color: 'var(--brand-black)'
              }}
            >
              Bold, bright, indie, and clever. A hybrid brand system combining modern Neubrutal structure with playful Y2K retro accents.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { color: 'var(--brand-blue)', label: 'BOLD', desc: 'But simple' },
              { color: 'var(--brand-red)', label: 'FUN', desc: 'But not childish' },
              { color: 'var(--brand-green)', label: 'SMART', desc: 'But not corporate' }
            ].map((item, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: item.color,
                  border: '6px solid var(--brand-black)',
                  boxShadow: '6px 6px 0px var(--brand-black)'
                }}
              >
                <div 
                  className="text-2xl uppercase mb-1"
                  style={{ 
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {item.label}
                </div>
                <div 
                  className="text-sm"
                  style={{ 
                    fontFamily: 'var(--font-montserrat)',
                    color: 'var(--brand-black)'
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
