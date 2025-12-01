import React from 'react';
import { ArrowRight, Download, Heart, Settings, Zap } from 'lucide-react';
import { Badge } from './ui/badge';

export function ComponentLibrary() {
  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'var(--brand-off-white)' }}>
      <div className="container mx-auto max-w-6xl">
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-green)',
            border: '4px solid var(--brand-black)',
            boxShadow: '6px 6px 0px var(--brand-black)'
          }}
        >
          <h2 
            className="text-4xl uppercase"
            style={{ 
              fontFamily: 'var(--font-league-spartan)',
              fontWeight: '800',
              color: 'white',
              letterSpacing: '0.02em'
            }}
          >
            COMPONENT LIBRARY
          </h2>
        </div>

        <div className="space-y-12">
          {/* Buttons */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-yellow)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              BUTTONS ✦
            </div>

            <div className="flex flex-wrap gap-4">
              {/* Primary Button */}
              <button
                className="px-6 py-3 rounded-xl flex items-center gap-2 transition-transform hover:translate-x-1 hover:translate-y-1"
                style={{
                  backgroundColor: 'var(--brand-blue)',
                  color: 'white',
                  border: '4px solid var(--brand-black)',
                  boxShadow: '4px 4px 0px var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  fontSize: '1.125rem',
                  letterSpacing: '0.05em'
                }}
              >
                PRIMARY ACTION
                <ArrowRight size={20} />
              </button>

              {/* Secondary Button */}
              <button
                className="px-6 py-3 rounded-xl flex items-center gap-2 transition-transform hover:translate-x-1 hover:translate-y-1"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  color: 'var(--brand-black)',
                  border: '4px solid var(--brand-black)',
                  boxShadow: '4px 4px 0px var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  fontSize: '1.125rem',
                  letterSpacing: '0.05em'
                }}
              >
                SECONDARY
              </button>

              {/* Y2K Style Button */}
              <button
                className="px-6 py-3 rounded-full flex items-center gap-2 relative"
                style={{
                  backgroundColor: 'var(--brand-bubble-pink)',
                  color: 'var(--brand-black)',
                  border: '3px solid var(--brand-black)',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '600'
                }}
              >
                <Heart size={18} className="fill-current" />
                Y2K Button
              </button>

              {/* Icon Button */}
              <button
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
                style={{
                  backgroundColor: 'var(--brand-red)',
                  border: '4px solid var(--brand-black)',
                  boxShadow: '3px 3px 0px var(--brand-black)'
                }}
              >
                <Zap size={20} style={{ color: 'white' }} />
              </button>
            </div>
          </div>

          {/* Cards */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-bubble-pink)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              CARDS & MODULES
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Standard Card */}
              <div 
                className="rounded-2xl overflow-hidden"
                style={{
                  backgroundColor: 'white',
                  border: '6px solid var(--brand-black)'
                }}
              >
                <div 
                  className="p-4"
                  style={{
                    backgroundColor: 'var(--brand-blue)'
                  }}
                >
                  <div className="text-xl uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                    MODULE CARD
                  </div>
                </div>
                <div className="p-6">
                  <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    Standard content module with header block and body content area.
                  </p>
                  <button
                    className="mt-4 px-4 py-2 rounded-lg"
                    style={{
                      backgroundColor: 'var(--brand-yellow)',
                      color: 'var(--brand-black)',
                      border: '3px solid var(--brand-black)',
                      fontFamily: 'var(--font-montserrat)',
                      fontWeight: '600'
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Sticker Card */}
              <div 
                className="p-6 rounded-3xl relative"
                style={{
                  backgroundColor: 'var(--brand-mint-pop)',
                  border: '5px solid var(--brand-black)',
                  boxShadow: '6px 6px 0px var(--brand-black)'
                }}
              >
                <div className="absolute top-4 right-4 text-2xl">✨</div>
                <div className="text-xl uppercase mb-3" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  STICKER CARD
                </div>
                <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)', fontSize: '0.875rem' }}>
                  Fun, rounded card with Y2K playful styling and decorative elements.
                </p>
              </div>

              {/* Feature Card */}
              <div 
                className="rounded-2xl"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  border: '6px solid var(--brand-black)'
                }}
              >
                <div className="p-6">
                  <Settings size={32} style={{ color: 'var(--brand-black)', marginBottom: '0.75rem' }} />
                  <div className="text-xl uppercase mb-2" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                    FEATURE BLOCK
                  </div>
                  <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)', fontSize: '0.875rem' }}>
                    Icon-led feature card with bold color background.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Badges & Labels */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-sky-glow)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              BADGES & LABELS
            </div>

            <div className="flex flex-wrap gap-3">
              <span 
                className="px-4 py-2 rounded-xl"
                style={{
                  backgroundColor: 'var(--brand-red)',
                  color: 'white',
                  border: '3px solid var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.05em'
                }}
              >
                NEW
              </span>

              <span 
                className="px-4 py-2 rounded-full"
                style={{
                  backgroundColor: 'var(--brand-bubble-pink)',
                  color: 'var(--brand-black)',
                  border: '2px solid var(--brand-black)',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '600',
                  fontSize: '0.75rem'
                }}
              >
                ✦ Featured
              </span>

              <span 
                className="px-4 py-2 rounded-lg"
                style={{
                  backgroundColor: 'var(--brand-mint-pop)',
                  color: 'var(--brand-black)',
                  border: '2px solid var(--brand-black)',
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: '600',
                  fontSize: '0.75rem'
                }}
              >
                Popular
              </span>

              <span 
                className="px-4 py-2 rounded-xl"
                style={{
                  backgroundColor: 'var(--brand-neon-peach)',
                  color: 'var(--brand-black)',
                  border: '3px solid var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.05em'
                }}
              >
                BETA
              </span>

              <span 
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--brand-retro-purple)',
                  color: 'white',
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '600',
                  fontSize: '0.75rem'
                }}
              >
                Pro
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
