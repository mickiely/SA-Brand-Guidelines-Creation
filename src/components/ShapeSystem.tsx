import React from 'react';
import { Sparkles, Star, Circle, Zap } from 'lucide-react';

export function ShapeSystem() {
  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto max-w-6xl">
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-red)',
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
            SHAPE SYSTEM
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Neubrutal Shapes */}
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
              NEUBRUTAL SHAPES
            </div>

            <div className="space-y-6">
              {/* Thick Outlined Box */}
              <div 
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: 'var(--brand-blue)',
                  border: '8px solid var(--brand-black)'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                  THICK BLACK OUTLINES (6–10px)
                </div>
              </div>

              {/* Drop Shadow Box */}
              <div 
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: 'var(--brand-green)',
                  border: '6px solid var(--brand-black)',
                  boxShadow: '10px 10px 0px var(--brand-black)'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                  DROP-SHADOW OFFSET SHAPES
                </div>
              </div>

              {/* Sticker Style */}
              <div 
                className="p-6 rounded-3xl"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  border: '6px solid var(--brand-black)'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  STICKER-STYLE BOXES
                </div>
              </div>

              {/* Block Header */}
              <div 
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: 'var(--brand-red)',
                  border: '6px solid var(--brand-black)',
                  borderBottom: 'none',
                  borderBottomLeftRadius: '0',
                  borderBottomRightRadius: '0'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                  BRIGHT BLOCK HEADERS
                </div>
              </div>
              <div 
                className="p-6"
                style={{
                  backgroundColor: 'white',
                  border: '6px solid var(--brand-black)',
                  borderTop: 'none',
                  borderTopLeftRadius: '0',
                  borderTopRightRadius: '0',
                  borderBottomLeftRadius: '0.75rem',
                  borderBottomRightRadius: '0.75rem'
                }}
              >
                <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Content area with continuation
                </p>
              </div>
            </div>
          </div>

          {/* Y2K Accents */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl relative"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-retro-purple)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              Y2K RETRO ACCENTS ✨
              <Sparkles className="absolute -top-3 -right-3" size={20} style={{ color: 'var(--brand-bubble-pink)' }} />
            </div>

            <div className="space-y-6">
              {/* Sparkles */}
              <div 
                className="p-6 rounded-3xl relative"
                style={{
                  backgroundColor: 'var(--brand-bubble-pink)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <Sparkles className="absolute top-4 right-4" size={24} style={{ color: 'var(--brand-black)' }} />
                <div className="text-lg uppercase mb-2" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  SPARKLES ✦ ✧ ✩ ✨
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Used as decorative accents
                </p>
              </div>

              {/* Bubble Circles */}
              <div 
                className="p-6 rounded-3xl relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--brand-sky-glow)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-30" style={{ backgroundColor: 'white' }}></div>
                <div className="absolute top-8 right-12 w-16 h-16 rounded-full opacity-30" style={{ backgroundColor: 'white' }}></div>
                <Circle className="absolute bottom-4 left-4 opacity-50" size={32} style={{ color: 'var(--brand-black)' }} />
                <div className="text-lg uppercase mb-2 relative z-10" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  BUBBLE CIRCLES
                </div>
                <p className="text-sm relative z-10" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Soft, playful background elements
                </p>
              </div>

              {/* Star Shapes */}
              <div 
                className="p-6 rounded-3xl relative"
                style={{
                  backgroundColor: 'var(--brand-mint-pop)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <Star className="absolute top-4 right-4 fill-current" size={24} style={{ color: 'var(--brand-black)' }} />
                <Star className="absolute bottom-4 right-8 fill-current" size={16} style={{ color: 'var(--brand-black)', opacity: 0.6 }} />
                <div className="text-lg uppercase mb-2" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  SQUISHY STAR-SHAPES ⭐
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Fun retro icons
                </p>
              </div>

              {/* Wavy Divider */}
              <div 
                className="p-6 rounded-3xl"
                style={{
                  backgroundColor: 'var(--brand-neon-peach)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <Zap className="absolute" size={20} style={{ color: 'var(--brand-black)' }} />
                <div className="text-lg uppercase mb-2" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                  WAVY LINES & PLAYFUL DIVIDERS
                </div>
                <div className="my-3 h-1 rounded-full" style={{ backgroundColor: 'var(--brand-black)', width: '80%' }}></div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Section separators with personality
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Rule Box */}
        <div 
          className="mt-12 p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '6px solid var(--brand-black)',
            boxShadow: '8px 8px 0px var(--brand-yellow)'
          }}
        >
          <div className="text-3xl uppercase mb-4" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-yellow)' }}>
            THE GOLDEN RULE
          </div>
          <p className="text-lg" style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
            <strong>Neubrutal is the skeleton</strong> — it provides structure, clarity, and bold simplicity.
          </p>
          <p className="text-lg mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
            <strong>Y2K is the decoration</strong> — it adds personality, playfulness, and charm.
          </p>
        </div>
      </div>
    </div>
  );
}
