import React from 'react';
import { MessageCircle, CheckCircle, XCircle } from 'lucide-react';

export function BrandVoice() {
  const sampleLines = [
    "Your ideas, organised.",
    "Creative systems for busy humans.",
    "This is your internal OS.",
    "Simple tools, smart workflow.",
    "Design meets utility."
  ];

  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto max-w-6xl">
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-retro-purple)',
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
            BRAND VOICE
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Tone Characteristics */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'var(--brand-off-white)',
              border: '6px solid var(--brand-black)'
            }}
          >
            <MessageCircle size={32} style={{ color: 'var(--brand-blue)', marginBottom: '1rem' }} />
            <div className="text-2xl uppercase mb-6" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
              TONE CHARACTERISTICS
            </div>
            <ul className="space-y-3">
              {[
                'Clever',
                'Clear',
                'Direct',
                'Lightly playful',
                'Friendly, warm, human',
                'Not corporate',
                'Not formal',
                'Not salesy'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--brand-blue)' }}></span>
                  <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Lines */}
          <div 
            className="p-8 rounded-3xl"
            style={{
              backgroundColor: 'var(--brand-yellow)',
              border: '6px solid var(--brand-black)',
              boxShadow: '8px 8px 0px var(--brand-black)'
            }}
          >
            <div className="text-2xl uppercase mb-6" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
              ✦ SAMPLE LINES
            </div>
            <div className="space-y-4">
              {sampleLines.map((line, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-xl"
                  style={{
                    backgroundColor: 'white',
                    border: '3px solid var(--brand-black)'
                  }}
                >
                  <p className="text-lg" style={{ fontFamily: 'var(--font-sora)', fontWeight: '600', color: 'var(--brand-black)' }}>
                    "{line}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Do's and Don'ts */}
        <div className="grid md:grid-cols-2 gap-8">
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
              <div className="text-2xl uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                DO THIS ✓
              </div>
            </div>
            <ul className="space-y-3">
              {[
                'Be direct and helpful',
                'Use simple, clear language',
                'Add subtle personality',
                'Sound like a helpful creative mate',
                'Keep it human and honest',
                'Be slightly cheeky when appropriate'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-black)' }}></span>
                  <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    {item}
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
              <div className="text-2xl uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                AVOID THIS ✗
              </div>
            </div>
            <ul className="space-y-3">
              {[
                'Corporate jargon',
                'Overly formal language',
                'Sales-heavy messaging',
                'Trying too hard to be cool',
                'Complicated explanations',
                'Being condescending'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--brand-black)' }}></span>
                  <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Summary Quote */}
        <div 
          className="mt-12 p-8 rounded-3xl text-center"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '6px solid var(--brand-black)',
            boxShadow: '10px 10px 0px var(--brand-bubble-pink)'
          }}
        >
          <p className="text-2xl mb-2" style={{ fontFamily: 'var(--font-sora)', fontWeight: '700', color: 'var(--brand-yellow)' }}>
            "The voice should feel like a helpful creative mate."
          </p>
          <p style={{ fontFamily: 'var(--font-inter)', color: 'white' }}>
            Always human, honest, and slightly cheeky.
          </p>
        </div>
      </div>
    </div>
  );
}
