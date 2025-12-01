import React from 'react';
import { MessageCircle } from 'lucide-react';

export function Page05BrandVoice() {
  const tone = ['Bold', 'Smart', 'Cheeky', 'Direct', 'Encouraging'];
  const principles = [
    'Say it simply',
    'Use active voice',
    'Be conversational, never stiff',
    'Use clever phrasing when appropriate',
    'Friendly but confident'
  ];
  const examples = [
    "Your ideas, organised.",
    "Creative systems for busy humans.",
    "Let's simplify your chaos.",
    "This is your internal OS."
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
            PAGE 05
          </span>
        </div>

        {/* Title */}
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-12"
          style={{
            backgroundColor: 'var(--brand-retro-purple)',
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
            BRAND VOICE
          </h2>
        </div>

        {/* Tone */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
          }}
        >
          <MessageCircle size={40} style={{ color: 'var(--brand-blue)', marginBottom: '1rem' }} />
          <div 
            className="text-2xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-black)',
              letterSpacing: '0.05em'
            }}
          >
            TONE
          </div>
          <div className="flex flex-wrap gap-3 mb-4">
            {tone.map((item, index) => (
              <span 
                key={index}
                className="px-5 py-2 rounded-xl"
                style={{
                  backgroundColor: 'var(--brand-yellow)',
                  border: '3px solid var(--brand-black)',
                  fontFamily: 'var(--font-bebas)',
                  color: 'var(--brand-black)',
                  fontSize: '1.125rem',
                  letterSpacing: '0.05em'
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <p className="text-lg" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)', lineHeight: '1.7' }}>
            Never corporate, dry, or overly formal.
          </p>
        </div>

        {/* Voice Principles */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-mint-pop)',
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
            VOICE PRINCIPLES
          </div>
          <div className="space-y-3">
            {principles.map((principle, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{
                  backgroundColor: 'white',
                  border: '3px solid var(--brand-black)'
                }}
              >
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: 'var(--brand-black)',
                    color: 'white',
                    fontFamily: 'var(--font-bebas)',
                    fontSize: '1rem'
                  }}
                >
                  {index + 1}
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                  {principle}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Examples */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-blue)',
            border: '6px solid var(--brand-black)',
            boxShadow: '12px 12px 0px var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-6"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'white',
              letterSpacing: '0.05em'
            }}
          >
            ✦ EXAMPLES
          </div>
          <div className="space-y-4">
            {examples.map((example, index) => (
              <div 
                key={index}
                className="p-5 rounded-2xl"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <p 
                  className="text-xl"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontWeight: '700',
                    color: 'var(--brand-black)'
                  }}
                >
                  "{example}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
