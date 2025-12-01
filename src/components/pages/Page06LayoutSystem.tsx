import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export function Page06LayoutSystem() {
  return (
    <div className="min-h-screen py-20 px-4" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto max-w-5xl">
        {/* Page Number */}
        <div className="mb-8">
          <span 
            className="inline-block px-4 py-2 rounded-full"
            style={{
              backgroundColor: 'var(--brand-black)',
              color: 'var(--brand-yellow)',
              fontFamily: 'var(--font-bebas)',
              fontSize: '1rem',
              letterSpacing: '0.05em'
            }}
          >
            PAGE 06
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-yellow)',
            border: '4px solid var(--brand-black)',
            boxShadow: '8px 8px 0px var(--brand-black)'
          }}
        >
          <h2 
            className="text-5xl uppercase"
            style={{
              fontFamily: 'var(--font-league-spartan)',
              fontWeight: '800',
              color: 'var(--brand-black)',
              letterSpacing: '0.02em'
            }}
          >
            LAYOUT SYSTEM
          </h2>
        </div>

        {/* Neubrutal Structure */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-off-white)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-blue)',
              color: 'white',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            NEUBRUTAL STRUCTURE
          </div>

          <div className="space-y-6">
            {/* Example: Thick Outlines */}
            <div 
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: 'var(--brand-green)',
                border: '8px solid var(--brand-black)'
              }}
            >
              <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                THICK OUTLINES (6–10px)
              </div>
            </div>

            {/* Example: Block Headers */}
            <div>
              <div 
                className="p-4 rounded-t-2xl"
                style={{
                  backgroundColor: 'var(--brand-red)',
                  border: '6px solid var(--brand-black)',
                  borderBottom: 'none'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                  BOLD HEADER BARS
                </div>
              </div>
              <div 
                className="p-6 rounded-b-2xl"
                style={{
                  backgroundColor: 'white',
                  border: '6px solid var(--brand-black)',
                  borderTop: 'none'
                }}
              >
                <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Content area with clean spacing
                </p>
              </div>
            </div>

            {/* Example: Large Blocks */}
            <div 
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '6px solid var(--brand-black)',
                boxShadow: '8px 8px 0px var(--brand-black)'
              }}
            >
              <div className="text-lg uppercase mb-2" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                LARGE BLOCKS + HIGH CONTRAST
              </div>
              <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                Clean grids with minimal clutter
              </p>
            </div>
          </div>
        </div>

        {/* Y2K Accents */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-bubble-pink)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6 relative"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'white',
              color: 'var(--brand-black)',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            Y2K ACCENTS ✨
            <Sparkles className="absolute -top-3 -right-3" size={24} style={{ color: 'var(--brand-retro-purple)' }} />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '✦', label: 'Sparkles' },
              { icon: '○', label: 'Bubble stickers' },
              { icon: '✧', label: 'Rounded neon labels' },
              { icon: '◉', label: 'Soft gradient circles' },
              { icon: '~', label: 'Playful dividers' }
            ].map((item, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl flex items-center gap-3"
                style={{
                  backgroundColor: 'white',
                  border: '3px solid var(--brand-black)'
                }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--brand-sky-glow)',
                    fontSize: '1.25rem'
                  }}
                >
                  {item.icon}
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rules */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '6px solid var(--brand-black)',
            boxShadow: '12px 12px 0px var(--brand-yellow)'
          }}
        >
          <div 
            className="text-3xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-anton)',
              color: 'var(--brand-yellow)'
            }}
          >
            THE GOLDEN RULE
          </div>
          <div className="space-y-4">
            <div 
              className="p-5 rounded-2xl"
              style={{
                backgroundColor: 'rgba(253, 224, 71, 0.1)',
                border: '3px solid var(--brand-yellow)'
              }}
            >
              <p className="text-lg" style={{ fontFamily: 'var(--font-sora)', fontWeight: '700', color: 'white' }}>
                Neubrutal = Skeleton
              </p>
              <p style={{ fontFamily: 'var(--font-inter)', color: 'white', opacity: 0.9 }}>
                Structure, clarity, bold simplicity
              </p>
            </div>
            <div 
              className="p-5 rounded-2xl"
              style={{
                backgroundColor: 'rgba(249, 168, 212, 0.1)',
                border: '3px solid var(--brand-bubble-pink)'
              }}
            >
              <p className="text-lg" style={{ fontFamily: 'var(--font-sora)', fontWeight: '700', color: 'white' }}>
                Y2K = Decoration
              </p>
              <p style={{ fontFamily: 'var(--font-inter)', color: 'white', opacity: 0.9 }}>
                Personality, playfulness, charm
              </p>
            </div>
          </div>
          <p className="mt-6 text-center" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-yellow)' }}>
            Use accents sparingly.
          </p>
        </div>
      </div>
    </div>
  );
}
