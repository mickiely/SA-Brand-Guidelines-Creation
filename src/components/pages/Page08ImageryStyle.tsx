import React from 'react';
import { Image, CheckCircle, XCircle } from 'lucide-react';

export function Page08ImageryStyle() {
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
            PAGE 08
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-bubble-pink)',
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
            IMAGERY STYLE
          </h2>
        </div>

        {/* Use Section */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-mint-pop)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <CheckCircle size={40} style={{ color: 'var(--brand-black)' }} />
            <div 
              className="text-3xl uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              USE ✓
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Flat illustrations',
              'Playful vector stickers',
              'Y2K micro-icons',
              'Minimalist mockups',
              'High-contrast product visuals',
              'Bold graphic elements'
            ].map((item, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl flex items-start gap-3"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: 'var(--brand-black)'
                  }}
                >
                  <span className="text-xs" style={{ color: 'white' }}>✓</span>
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Avoid Section */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-neon-peach)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <XCircle size={40} style={{ color: 'var(--brand-black)' }} />
            <div 
              className="text-3xl uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              AVOID ✗
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Stock photos without stylisation',
              'Heavy realism',
              'Muted, washed-out colours',
              'Complex textures',
              'Cluttered compositions',
              'Overly detailed photography'
            ].map((item, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl flex items-start gap-3"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: 'var(--brand-black)'
                  }}
                >
                  <span className="text-xs" style={{ color: 'white' }}>✗</span>
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* If Using Photos */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-blue)',
            border: '6px solid var(--brand-black)',
            boxShadow: '12px 12px 0px var(--brand-black)'
          }}
        >
          <Image size={48} style={{ color: 'white', marginBottom: '1.5rem' }} />
          <div 
            className="text-3xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-anton)',
              color: 'white'
            }}
          >
            IF USING PHOTOS
          </div>
          <p className="text-lg mb-6" style={{ fontFamily: 'var(--font-inter)', color: 'white', lineHeight: '1.7' }}>
            Add outline, sticker effect, or bright frame to match the brand system.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Outlined Photo Example */}
            <div 
              className="aspect-square rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '6px solid var(--brand-black)'
              }}
            >
              <div 
                className="text-center"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                OUTLINED<br/>PHOTO
              </div>
            </div>

            {/* Sticker Effect Example */}
            <div 
              className="aspect-square rounded-3xl flex items-center justify-center"
              style={{
                backgroundColor: 'var(--brand-bubble-pink)',
                border: '5px solid var(--brand-black)',
                boxShadow: '6px 6px 0px var(--brand-black)'
              }}
            >
              <div 
                className="text-center"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                STICKER<br/>EFFECT
              </div>
            </div>

            {/* Bright Frame Example */}
            <div 
              className="aspect-square rounded-2xl p-3"
              style={{
                backgroundColor: 'var(--brand-green)',
                border: '6px solid var(--brand-black)'
              }}
            >
              <div 
                className="w-full h-full rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: 'white',
                  border: '3px solid var(--brand-black)'
                }}
              >
                <div 
                  className="text-center text-sm"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  BRIGHT<br/>FRAME
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
