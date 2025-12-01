import React from 'react';

export function TypographyShowcase() {
  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'var(--brand-off-white)' }}>
      <div className="container mx-auto max-w-6xl">
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-blue)',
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
            TYPOGRAPHY SYSTEM
          </h2>
        </div>

        <div className="space-y-12">
          {/* Headings Section */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'white',
              border: '6px solid var(--brand-black)'
            }}
          >
            <div 
              className="text-xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-yellow)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              HEADINGS — Bold, chunky, loud
            </div>

            <div className="space-y-6">
              <div>
                <div 
                  className="text-6xl uppercase mb-2"
                  style={{ 
                    fontFamily: 'var(--font-anton)',
                    color: 'var(--brand-black)',
                    lineHeight: '1.1'
                  }}
                >
                  ANTON — MAXIMUM IMPACT
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-montserrat)', color: '#666' }}>
                  Main hero headings, oversized statements
                </p>
              </div>

              <div>
                <div 
                  className="text-5xl uppercase mb-2"
                  style={{ 
                    fontFamily: 'var(--font-league-spartan)',
                    fontWeight: '800',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.02em'
                  }}
                >
                  LEAGUE SPARTAN — BOLD TITLES
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-montserrat)', color: '#666' }}>
                  Section headers, prominent displays
                </p>
              </div>

              <div>
                <div 
                  className="text-5xl uppercase mb-2"
                  style={{ 
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  BEBAS NEUE — CLEAN POWER
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-montserrat)', color: '#666' }}>
                  Labels, badges, compact headings
                </p>
              </div>
            </div>
          </div>

          {/* Subheadings Section */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'white',
              border: '6px solid var(--brand-black)'
            }}
          >
            <div 
              className="text-xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-bubble-pink)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              SUBHEADINGS — Fun, clean, slightly quirky ✦
            </div>

            <div className="space-y-6">
              <div>
                <div 
                  className="text-3xl mb-2"
                  style={{ 
                    fontFamily: 'var(--font-sora)',
                    fontWeight: '700',
                    color: 'var(--brand-black)'
                  }}
                >
                  Sora Bold — Modern & Friendly
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-montserrat)', color: '#666' }}>
                  Secondary headings, feature titles
                </p>
              </div>

              <div>
                <div 
                  className="text-3xl mb-2"
                  style={{ 
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: '600',
                    color: 'var(--brand-black)'
                  }}
                >
                  Montserrat SemiBold — Professional Touch
                </div>
                <p className="text-sm" style={{ fontFamily: 'var(--font-montserrat)', color: '#666' }}>
                  Subsections, card headers
                </p>
              </div>
            </div>
          </div>

          {/* Body Text Section */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'white',
              border: '6px solid var(--brand-black)'
            }}
          >
            <div 
              className="text-xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-mint-pop)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              BODY TEXT — Clean, readable, modern
            </div>

            <div className="space-y-6">
              <div>
                <div 
                  className="text-base mb-3"
                  style={{ 
                    fontFamily: 'var(--font-inter)',
                    color: 'var(--brand-black)',
                    lineHeight: '1.7'
                  }}
                >
                  <strong>Inter Regular</strong> — The go-to for all body copy. Clean, modern, and highly legible. 
                  Perfect for paragraphs, descriptions, and longer content. Simple tools, smart workflow. 
                  Your ideas, organised. Creative systems for busy humans.
                </div>
              </div>

              <div>
                <div 
                  className="text-base mb-3"
                  style={{ 
                    fontFamily: 'var(--font-montserrat)',
                    color: 'var(--brand-black)',
                    lineHeight: '1.7'
                  }}
                >
                  <strong>Montserrat Regular</strong> — Alternative body text with a slightly geometric feel. 
                  Works well for UI labels, buttons, and shorter blocks of text. This is your internal OS.
                </div>
              </div>
            </div>
          </div>

          {/* Typography Rules */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'var(--brand-black)',
              border: '6px solid var(--brand-black)',
              boxShadow: '8px 8px 0px var(--brand-yellow)'
            }}
          >
            <div className="text-xl uppercase mb-4" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-yellow)', letterSpacing: '0.05em' }}>
              ⚡ RULES
            </div>
            <ul className="space-y-2" style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
              <li>• Headings = uppercase, bold, oversized</li>
              <li>• Body = simple, neutral, legible</li>
              <li>• Subheadings can have a slight playful feel</li>
              <li>• Never compromise readability for style</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
