import React from 'react';

const coreColors = [
  { name: 'Primary Yellow', var: 'var(--brand-yellow)', hex: '#FDE047' },
  { name: 'Primary Blue', var: 'var(--brand-blue)', hex: '#3B82F6' },
  { name: 'Primary Red', var: 'var(--brand-red)', hex: '#EF4444' },
  { name: 'Primary Green', var: 'var(--brand-green)', hex: '#22C55E' },
  { name: 'Black Outline', var: 'var(--brand-black)', hex: '#0A0A0A' },
  { name: 'Off White', var: 'var(--brand-off-white)', hex: '#FDFBF7' },
];

const y2kColors = [
  { name: 'Bubble Pink', var: 'var(--brand-bubble-pink)', hex: '#F9A8D4' },
  { name: 'Retro Purple', var: 'var(--brand-retro-purple)', hex: '#A78BFA' },
  { name: 'Mint Pop', var: 'var(--brand-mint-pop)', hex: '#86EFAC' },
  { name: 'Neon Peach', var: 'var(--brand-neon-peach)', hex: '#FFB98A' },
  { name: 'Sky Glow', var: 'var(--brand-sky-glow)', hex: '#A3E0FF' },
];

export function ColorPalette() {
  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto max-w-6xl">
        {/* Core Colors Section */}
        <div className="mb-16">
          <div 
            className="inline-block px-6 py-3 rounded-2xl mb-8"
            style={{
              backgroundColor: 'var(--brand-black)',
              border: '4px solid var(--brand-black)'
            }}
          >
            <h2 
              className="text-4xl uppercase"
              style={{ 
                fontFamily: 'var(--font-league-spartan)',
                fontWeight: '800',
                color: 'var(--brand-yellow)',
                letterSpacing: '0.02em'
              }}
            >
              ✦ CORE PALETTE — NEUBRUTAL
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {coreColors.map((color, index) => (
              <div 
                key={index}
                className="rounded-2xl p-6 relative overflow-hidden"
                style={{
                  backgroundColor: color.var,
                  border: '6px solid var(--brand-black)',
                  minHeight: '180px'
                }}
              >
                <div className="relative z-10">
                  <div 
                    className="text-lg uppercase mb-2"
                    style={{ 
                      fontFamily: 'var(--font-bebas)',
                      color: color.hex === '#0A0A0A' || color.hex === '#3B82F6' ? 'white' : 'var(--brand-black)',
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
                      color: color.hex === '#0A0A0A' || color.hex === '#3B82F6' ? 'white' : 'var(--brand-black)'
                    }}
                  >
                    {color.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Y2K Accent Colors Section */}
        <div>
          <div 
            className="inline-block px-6 py-3 rounded-2xl mb-8"
            style={{
              backgroundColor: 'var(--brand-retro-purple)',
              border: '4px solid var(--brand-black)',
              boxShadow: '4px 4px 0px var(--brand-black)'
            }}
          >
            <h2 
              className="text-4xl uppercase"
              style={{ 
                fontFamily: 'var(--font-league-spartan)',
                fontWeight: '800',
                color: 'var(--brand-black)',
                letterSpacing: '0.02em'
              }}
            >
              ✧ ACCENT PALETTE — Y2K
            </h2>
          </div>

          <p 
            className="text-base mb-8"
            style={{ 
              fontFamily: 'var(--font-inter)',
              color: 'var(--brand-black)'
            }}
          >
            Used for highlights, stickers, sparkles, buttons, badges, and playful accents.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {y2kColors.map((color, index) => (
              <div 
                key={index}
                className="rounded-2xl p-6 relative"
                style={{
                  backgroundColor: color.var,
                  border: '4px solid var(--brand-black)',
                  minHeight: '160px',
                  boxShadow: '4px 4px 0px rgba(0,0,0,0.1)'
                }}
              >
                <div className="absolute top-2 right-2 text-xl">✨</div>
                <div className="relative z-10 mt-auto pt-16">
                  <div 
                    className="text-base uppercase mb-1"
                    style={{ 
                      fontFamily: 'var(--font-bebas)',
                      color: 'var(--brand-black)',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {color.name}
                  </div>
                  <div 
                    className="text-xs"
                    style={{ 
                      fontFamily: 'var(--font-montserrat)',
                      fontWeight: '600',
                      color: 'var(--brand-black)'
                    }}
                  >
                    {color.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
