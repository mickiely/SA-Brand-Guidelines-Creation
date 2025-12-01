import React from 'react';
import { Circle, Star, Sparkles, Zap } from 'lucide-react';

export function Page07ShapeSystem() {
  return (
    <div className="min-h-screen py-20 px-4" style={{ backgroundColor: 'var(--brand-off-white)' }}>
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
            PAGE 07
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-red)',
            border: '4px solid var(--brand-black)',
            boxShadow: '8px 8px 0px var(--brand-black)'
          }}
        >
          <h2 
            className="text-5xl uppercase"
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

        {/* Core Shapes */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-yellow)',
              color: 'var(--brand-black)',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            CORE SHAPES
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Rounded Rectangles */}
            <div 
              className="p-6 rounded-3xl"
              style={{
                backgroundColor: 'var(--brand-blue)',
                border: '8px solid var(--brand-black)'
              }}
            >
              <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                ROUNDED RECTANGLES
              </div>
              <div className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'white', opacity: 0.9 }}>
                With thick black outlines
              </div>
            </div>

            {/* Sticker Modules */}
            <div 
              className="p-6 rounded-3xl"
              style={{
                backgroundColor: 'var(--brand-mint-pop)',
                border: '6px solid var(--brand-black)',
                boxShadow: '6px 6px 0px var(--brand-black)'
              }}
            >
              <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                STICKER-LIKE MODULES
              </div>
              <div className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                Offset drop shadows
              </div>
            </div>

            {/* Block Headers */}
            <div>
              <div 
                className="p-4 rounded-t-2xl"
                style={{
                  backgroundColor: 'var(--brand-green)',
                  border: '6px solid var(--brand-black)',
                  borderBottom: 'none'
                }}
              >
                <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                  BLOCK HEADERS
                </div>
              </div>
              <div 
                className="p-4 rounded-b-2xl"
                style={{
                  backgroundColor: 'var(--brand-off-white)',
                  border: '6px solid var(--brand-black)',
                  borderTop: 'none'
                }}
              >
                <div className="text-sm" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  Content section
                </div>
              </div>
            </div>

            {/* Speech Bubbles */}
            <div 
              className="p-6 rounded-3xl relative"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '6px solid var(--brand-black)'
              }}
            >
              <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                SPEECH-BUBBLE SHAPES
              </div>
              <div className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                For callouts and quotes
              </div>
            </div>
          </div>
        </div>

        {/* Accent Shapes */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-bubble-pink)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'white',
              color: 'var(--brand-black)',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            ACCENT SHAPES ✨
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* Sparkles */}
            <div 
              className="aspect-square rounded-2xl flex flex-col items-center justify-center p-4"
              style={{
                backgroundColor: 'white',
                border: '4px solid var(--brand-black)'
              }}
            >
              <Sparkles size={32} style={{ color: 'var(--brand-retro-purple)' }} />
              <div className="text-xs mt-2 text-center uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                Sparkle Icons
              </div>
            </div>

            {/* Circles */}
            <div 
              className="aspect-square rounded-2xl flex flex-col items-center justify-center p-4"
              style={{
                backgroundColor: 'white',
                border: '4px solid var(--brand-black)'
              }}
            >
              <Circle size={32} style={{ color: 'var(--brand-sky-glow)' }} />
              <div className="text-xs mt-2 text-center uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                Retro Circles
              </div>
            </div>

            {/* Wavy Lines */}
            <div 
              className="aspect-square rounded-2xl flex flex-col items-center justify-center p-4"
              style={{
                backgroundColor: 'white',
                border: '4px solid var(--brand-black)'
              }}
            >
              <div className="text-3xl">~</div>
              <div className="text-xs mt-2 text-center uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                Wavy Lines
              </div>
            </div>

            {/* Bubbles */}
            <div 
              className="aspect-square rounded-2xl flex flex-col items-center justify-center p-4 relative overflow-hidden"
              style={{
                backgroundColor: 'white',
                border: '4px solid var(--brand-black)'
              }}
            >
              <div className="absolute top-2 right-2 w-6 h-6 rounded-full opacity-30" style={{ backgroundColor: 'var(--brand-mint-pop)' }}></div>
              <div className="absolute bottom-3 left-3 w-4 h-4 rounded-full opacity-30" style={{ backgroundColor: 'var(--brand-neon-peach)' }}></div>
              <div className="text-xs text-center uppercase relative z-10" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                Soft Bubbles
              </div>
            </div>

            {/* Stars */}
            <div 
              className="aspect-square rounded-2xl flex flex-col items-center justify-center p-4"
              style={{
                backgroundColor: 'white',
                border: '4px solid var(--brand-black)'
              }}
            >
              <Star size={32} className="fill-current" style={{ color: 'var(--brand-neon-peach)' }} />
              <div className="text-xs mt-2 text-center uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                Pixel Shapes
              </div>
            </div>
          </div>
        </div>

        {/* Avoid */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '6px solid var(--brand-black)',
            boxShadow: '10px 10px 0px var(--brand-red)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-4"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-red)',
              letterSpacing: '0.05em'
            }}
          >
            ⚠️ AVOID
          </div>
          <ul className="space-y-2">
            {[
              'Highly realistic shadows',
              '3D renders',
              'Complex illustrations',
              'Heavy gradients',
              'Overly detailed shapes'
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-red)' }}></span>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
