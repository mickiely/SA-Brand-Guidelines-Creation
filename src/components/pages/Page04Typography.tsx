import React from 'react';

export function Page04Typography() {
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
            PAGE 04
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-green)',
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
            TYPOGRAPHY
          </h2>
        </div>

        {/* Headings */}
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
              backgroundColor: 'var(--brand-yellow)',
              color: 'var(--brand-black)',
              fontSize: '1.25rem',
              letterSpacing: '0.05em'
            }}
          >
            HEADINGS (BOLD, IMPACTFUL)
          </div>

          <div className="space-y-6">
            <div>
              <div 
                className="text-6xl uppercase"
                style={{
                  fontFamily: 'var(--font-anton)',
                  color: 'var(--brand-black)',
                  lineHeight: '1'
                }}
              >
                ANTON
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: '#666' }}>
                Maximum impact, hero statements
              </p>
            </div>

            <div>
              <div 
                className="text-5xl uppercase"
                style={{
                  fontFamily: 'var(--font-league-spartan)',
                  fontWeight: '800',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.02em'
                }}
              >
                LEAGUE SPARTAN
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: '#666' }}>
                Section headers, bold titles
              </p>
            </div>

            <div>
              <div 
                className="text-5xl uppercase"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                BEBAS NEUE
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: '#666' }}>
                Labels, badges, compact headings
              </p>
            </div>
          </div>
        </div>

        {/* Subheadings */}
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
              fontSize: '1.25rem',
              letterSpacing: '0.05em'
            }}
          >
            SUBHEADINGS (CLEAN MODERN)
          </div>

          <div className="space-y-4">
            <div>
              <div 
                className="text-3xl"
                style={{
                  fontFamily: 'var(--font-sora)',
                  fontWeight: '700',
                  color: 'var(--brand-black)'
                }}
              >
                Sora
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                Secondary headings, feature titles
              </p>
            </div>

            <div>
              <div 
                className="text-3xl"
                style={{
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: '600',
                  color: 'var(--brand-black)'
                }}
              >
                Montserrat SemiBold
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                Subsections, card headers
              </p>
            </div>
          </div>
        </div>

        {/* Body Copy */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-sky-glow)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="inline-block px-4 py-2 rounded-xl mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'white',
              color: 'var(--brand-black)',
              fontSize: '1.25rem',
              letterSpacing: '0.05em'
            }}
          >
            BODY COPY (READABLE)
          </div>

          <div className="space-y-4">
            <div>
              <div 
                className="text-lg mb-2"
                style={{
                  fontFamily: 'var(--font-inter)',
                  fontWeight: '600',
                  color: 'var(--brand-black)'
                }}
              >
                Inter
              </div>
              <p 
                style={{
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--brand-black)',
                  lineHeight: '1.7'
                }}
              >
                The go-to for all body copy. Clean, modern, and highly legible. Perfect for paragraphs, 
                descriptions, and longer content. Simple tools, smart workflow.
              </p>
            </div>

            <div>
              <div 
                className="text-lg mb-2"
                style={{
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: '600',
                  color: 'var(--brand-black)'
                }}
              >
                Montserrat Regular
              </div>
              <p 
                style={{
                  fontFamily: 'var(--font-montserrat)',
                  color: 'var(--brand-black)',
                  lineHeight: '1.7'
                }}
              >
                Alternative body text with a geometric feel. Works for UI labels, buttons, and shorter blocks.
              </p>
            </div>
          </div>
        </div>

        {/* Rules */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '6px solid var(--brand-black)',
            boxShadow: '10px 10px 0px var(--brand-yellow)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-4"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-yellow)',
              letterSpacing: '0.05em'
            }}
          >
            RULES
          </div>
          <ul className="space-y-2">
            {[
              'Headings = All caps, big, thick, strong',
              'Body text = Calm, readable, simple',
              'Use spacing, blocks and outlines to separate sections'
            ].map((rule, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-yellow)' }}></span>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
                  {rule}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
