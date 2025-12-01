import React from 'react';
import { CheckCircle, XCircle, Sparkles } from 'lucide-react';

export function Page02LogoUsage() {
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
            PAGE 02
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
            LOGO USAGE
          </h2>
        </div>

        {/* Primary Logo Examples */}
        <div 
          className="p-10 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-off-white)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-8"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-black)',
              letterSpacing: '0.05em'
            }}
          >
            PRIMARY LOGO STYLE
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Black Version */}
            <div 
              className="p-8 rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: 'white',
                border: '6px solid var(--brand-black)',
                minHeight: '200px'
              }}
            >
              <div 
                className="text-5xl uppercase"
                style={{
                  fontFamily: 'var(--font-anton)',
                  color: 'var(--brand-black)'
                }}
              >
                SMART ARTSE
              </div>
            </div>

            {/* Color Version with Sparkle */}
            <div 
              className="p-8 rounded-2xl flex items-center justify-center relative"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '6px solid var(--brand-black)',
                minHeight: '200px'
              }}
            >
              <Sparkles 
                className="absolute top-4 right-4"
                size={24}
                style={{ color: 'var(--brand-retro-purple)' }}
              />
              <div 
                className="text-5xl uppercase"
                style={{
                  fontFamily: 'var(--font-anton)',
                  color: 'var(--brand-black)'
                }}
              >
                SMART ARTSE
              </div>
            </div>
          </div>
        </div>

        {/* Logo Rules */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Do's */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'var(--brand-mint-pop)',
              border: '6px solid var(--brand-black)'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle size={32} style={{ color: 'var(--brand-black)' }} />
              <div 
                className="text-2xl uppercase"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                LOGO RULES ✓
              </div>
            </div>
            <ul className="space-y-3">
              {[
                'Use solid black or brand colours only',
                'Keep clear space around logo',
                'Works inside thick-outlined shapes',
                'Avoid gradients on logo',
                'Optional: One small Y2K sparkle accent'
              ].map((rule, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-black)' }}></span>
                  <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    {rule}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Don'ts */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'var(--brand-neon-peach)',
              border: '6px solid var(--brand-black)'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <XCircle size={32} style={{ color: 'var(--brand-black)' }} />
              <div 
                className="text-2xl uppercase"
                style={{
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  letterSpacing: '0.05em'
                }}
              >
                INCORRECT USAGE ✗
              </div>
            </div>
            <ul className="space-y-3">
              {[
                'Do not distort, stretch, or warp',
                'No drop shadows',
                'No neon glow effects',
                'No photographs behind logo',
                'No cluttered backgrounds'
              ].map((rule, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-black)' }}></span>
                  <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    {rule}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clear Space Example */}
        <div 
          className="p-10 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-off-white)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="text-xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-black)',
              letterSpacing: '0.05em'
            }}
          >
            CLEAR SPACE EXAMPLE
          </div>
          <div 
            className="relative inline-block p-12"
            style={{
              border: '2px dashed var(--brand-black)',
              borderRadius: '1rem'
            }}
          >
            <div 
              className="text-4xl uppercase"
              style={{
                fontFamily: 'var(--font-anton)',
                color: 'var(--brand-black)'
              }}
            >
              SMART ARTSE
            </div>
          </div>
          <p className="mt-4 text-sm" style={{ fontFamily: 'var(--font-inter)', color: '#666' }}>
            Maintain minimum clear space around logo equal to the height of the "S"
          </p>
        </div>
      </div>
    </div>
  );
}
