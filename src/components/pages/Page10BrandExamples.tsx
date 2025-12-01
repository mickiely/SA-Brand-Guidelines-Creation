import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export function Page10BrandExamples() {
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
            PAGE 10
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-4 relative"
          style={{
            backgroundColor: 'var(--brand-yellow)',
            border: '4px solid var(--brand-black)',
            boxShadow: '8px 8px 0px var(--brand-black)'
          }}
        >
          <Sparkles 
            className="absolute -top-4 -right-4" 
            size={32}
            style={{ color: 'var(--brand-retro-purple)' }}
          />
          <h2 
            className="text-5xl uppercase"
            style={{
              fontFamily: 'var(--font-league-spartan)',
              fontWeight: '800',
              color: 'var(--brand-black)',
              letterSpacing: '0.02em'
            }}
          >
            BRAND EXAMPLES
          </h2>
        </div>

        <p className="text-lg mb-12" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
          Upload examples of styled documents, mockups, and brand assets here.
        </p>

        {/* Mockup Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* One Pager Example */}
          <div>
            <div 
              className="aspect-[3/4] rounded-3xl p-8 mb-4 relative overflow-hidden"
              style={{
                backgroundColor: 'var(--brand-blue)',
                border: '6px solid var(--brand-black)',
                boxShadow: '10px 10px 0px var(--brand-black)'
              }}
            >
              <div className="absolute top-4 right-4 opacity-10">
                <Star size={120} style={{ color: 'white' }} />
              </div>
              <div 
                className="p-4 rounded-2xl mb-4"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div className="text-2xl uppercase" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-black)' }}>
                  ONE PAGER
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-3 rounded" style={{ backgroundColor: 'white', opacity: 0.7 }}></div>
                <div className="h-3 rounded" style={{ backgroundColor: 'white', opacity: 0.7, width: '80%' }}></div>
                <div className="h-3 rounded" style={{ backgroundColor: 'white', opacity: 0.7, width: '60%' }}></div>
              </div>
            </div>
            <div 
              className="text-center text-lg uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              ONE PAGER EXAMPLE
            </div>
          </div>

          {/* Pricing Sheet Example */}
          <div>
            <div 
              className="aspect-[3/4] rounded-3xl p-8 mb-4 relative overflow-hidden"
              style={{
                backgroundColor: 'var(--brand-green)',
                border: '6px solid var(--brand-black)',
                boxShadow: '10px 10px 0px var(--brand-black)'
              }}
            >
              <div className="absolute bottom-4 left-4 opacity-10">
                <Sparkles size={120} style={{ color: 'white' }} />
              </div>
              <div 
                className="p-4 rounded-2xl mb-4"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div className="text-2xl uppercase" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-black)' }}>
                  PRICING
                </div>
              </div>
              <div className="space-y-4">
                <div 
                  className="p-3 rounded-xl"
                  style={{
                    backgroundColor: 'white',
                    border: '3px solid var(--brand-black)'
                  }}
                >
                  <div className="h-2 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.2 }}></div>
                </div>
                <div 
                  className="p-3 rounded-xl"
                  style={{
                    backgroundColor: 'white',
                    border: '3px solid var(--brand-black)'
                  }}
                >
                  <div className="h-2 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.2 }}></div>
                </div>
              </div>
            </div>
            <div 
              className="text-center text-lg uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              PRICING SHEET EXAMPLE
            </div>
          </div>
        </div>

        {/* Logo Variations */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-off-white)',
            border: '6px solid var(--brand-black)'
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
            LOGO VARIATIONS
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div 
              className="aspect-square rounded-2xl flex items-center justify-center p-6"
              style={{
                backgroundColor: 'white',
                border: '6px solid var(--brand-black)'
              }}
            >
              <div className="text-2xl uppercase text-center" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-black)' }}>
                SMART<br/>ARTSE
              </div>
            </div>
            <div 
              className="aspect-square rounded-2xl flex items-center justify-center p-6 relative"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '6px solid var(--brand-black)'
              }}
            >
              <Sparkles className="absolute top-2 right-2" size={20} style={{ color: 'var(--brand-retro-purple)' }} />
              <div className="text-2xl uppercase text-center" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-black)' }}>
                SMART<br/>ARTSE
              </div>
            </div>
            <div 
              className="aspect-square rounded-2xl flex items-center justify-center p-6"
              style={{
                backgroundColor: 'var(--brand-black)',
                border: '6px solid var(--brand-black)'
              }}
            >
              <div className="text-2xl uppercase text-center" style={{ fontFamily: 'var(--font-anton)', color: 'var(--brand-yellow)' }}>
                SMART<br/>ARTSE
              </div>
            </div>
          </div>
        </div>

        {/* Color Blocks Reference */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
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
            COLOR BLOCKS
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              'var(--brand-yellow)',
              'var(--brand-blue)',
              'var(--brand-red)',
              'var(--brand-green)',
              'var(--brand-bubble-pink)',
              'var(--brand-retro-purple)',
              'var(--brand-mint-pop)',
              'var(--brand-neon-peach)'
            ].map((color, index) => (
              <div 
                key={index}
                className="aspect-square rounded-2xl"
                style={{
                  backgroundColor: color,
                  border: '4px solid var(--brand-black)'
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Sticker Set */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-bubble-pink)',
            border: '6px solid var(--brand-black)',
            boxShadow: '12px 12px 0px var(--brand-black)'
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
            STICKER SET ✨
          </div>
          <div className="flex flex-wrap gap-4">
            {['NEW', 'PRO', 'BETA', 'LIVE'].map((label, index) => (
              <span 
                key={index}
                className="px-5 py-2 rounded-xl"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  fontSize: '1.25rem',
                  letterSpacing: '0.05em'
                }}
              >
                {label}
              </span>
            ))}
            <span 
              className="px-5 py-2 rounded-full"
              style={{
                backgroundColor: 'var(--brand-mint-pop)',
                border: '3px solid var(--brand-black)',
                fontFamily: 'var(--font-sora)',
                fontWeight: '600',
                color: 'var(--brand-black)'
              }}
            >
              ✦ Featured
            </span>
            <span 
              className="px-5 py-2 rounded-full"
              style={{
                backgroundColor: 'var(--brand-sky-glow)',
                border: '3px solid var(--brand-black)',
                fontFamily: 'var(--font-sora)',
                fontWeight: '600',
                color: 'var(--brand-black)'
              }}
            >
              ✧ Popular
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
