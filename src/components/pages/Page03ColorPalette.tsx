import React from 'react';

export function Page03ColorPalette() {
  const coreColors = [
    { name: 'Yellow', hex: '#FDE047', var: 'var(--brand-yellow)' },
    { name: 'Blue', hex: '#3B82F6', var: 'var(--brand-blue)' },
    { name: 'Red', hex: '#EF4444', var: 'var(--brand-red)' },
    { name: 'Green', hex: '#22C55E', var: 'var(--brand-green)' },
    { name: 'Black (Outline)', hex: '#0A0A0A', var: 'var(--brand-black)' },
    { name: 'Off-White', hex: '#FDFBF7', var: 'var(--brand-off-white)' }
  ];

  const accentColors = [
    { name: 'Bubble Pink', hex: '#F9A8D4', var: 'var(--brand-bubble-pink)' },
    { name: 'Retro Purple', hex: '#A78BFA', var: 'var(--brand-retro-purple)' },
    { name: 'Mint Pop', hex: '#86EFAC', var: 'var(--brand-mint-pop)' },
    { name: 'Neon Peach', hex: '#FFB98A', var: 'var(--brand-neon-peach)' },
    { name: 'Sky Glow', hex: '#A3E0FF', var: 'var(--brand-sky-glow)' }
  ];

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
            PAGE 03
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-blue)',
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
            COLOUR PALETTE
          </h2>
        </div>

        {/* Core Colors */}
        <div className="mb-12">
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-black)',
              color: 'var(--brand-yellow)',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            CORE COLOURS (NEUBRUTAL)
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {coreColors.map((color, index) => (
              <div key={index}>
                <div 
                  className="rounded-3xl mb-3 relative"
                  style={{
                    backgroundColor: color.var,
                    border: '6px solid var(--brand-black)',
                    height: '160px',
                    boxShadow: '6px 6px 0px rgba(0,0,0,0.2)'
                  }}
                >
                  {/* Color swatch - no text inside */}
                </div>
                <div 
                  className="text-xl uppercase mb-1"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {color.name}
                </div>
                <div 
                  className="text-sm"
                  style={{
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: '600',
                    color: '#666'
                  }}
                >
                  {color.hex}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accent Colors */}
        <div className="mb-12">
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-retro-purple)',
              color: 'var(--brand-black)',
              fontSize: '1.5rem',
              letterSpacing: '0.05em'
            }}
          >
            ACCENT COLOURS (Y2K) ✨
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {accentColors.map((color, index) => (
              <div key={index}>
                <div 
                  className="rounded-3xl mb-3 relative"
                  style={{
                    backgroundColor: color.var,
                    border: '4px solid var(--brand-black)',
                    height: '140px'
                  }}
                >
                  <div className="absolute top-3 right-3 text-lg">✦</div>
                </div>
                <div 
                  className="text-base uppercase mb-1"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em',
                    fontSize: '0.9rem'
                  }}
                >
                  {color.name}
                </div>
                <div 
                  className="text-xs"
                  style={{
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: '600',
                    color: '#666'
                  }}
                >
                  {color.hex}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Guide */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)',
            boxShadow: '10px 10px 0px var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-black)',
              letterSpacing: '0.05em'
            }}
          >
            USAGE
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div 
                className="inline-block px-3 py-1 rounded-lg mb-3"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                CORE COLOURS
              </div>
              <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)', lineHeight: '1.7' }}>
                Structure (headers, blocks, outlines)
              </p>
            </div>
            <div>
              <div 
                className="inline-block px-3 py-1 rounded-lg mb-3"
                style={{
                  backgroundColor: 'var(--brand-bubble-pink)',
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                ACCENT COLOURS
              </div>
              <p style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)', lineHeight: '1.7' }}>
                Stickers, sparkles, labels, icons
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
