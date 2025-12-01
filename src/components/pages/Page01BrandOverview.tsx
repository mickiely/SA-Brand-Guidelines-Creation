import React from 'react';
import { Sparkles } from 'lucide-react';

export function Page01BrandOverview() {
  const personality = [
    'Bold', 'Clever', 'Playful', 'Honest', 'Indie', 'Fast', 'Friendly', 'Zero-corporate'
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
            PAGE 01
          </span>
        </div>

        {/* Main Title Block */}
        <div 
          className="p-10 rounded-3xl mb-12 relative overflow-hidden"
          style={{
            backgroundColor: 'var(--brand-yellow)',
            border: '8px solid var(--brand-black)',
            boxShadow: '16px 16px 0px var(--brand-black)'
          }}
        >
          <Sparkles 
            className="absolute -top-6 -right-6" 
            size={60}
            style={{ color: 'var(--brand-retro-purple)', opacity: 0.3 }}
          />
          <div 
            className="text-7xl uppercase mb-4"
            style={{
              fontFamily: 'var(--font-anton)',
              color: 'var(--brand-black)',
              lineHeight: '1'
            }}
          >
            SMART ARTSE
          </div>
          <div 
            className="text-3xl"
            style={{
              fontFamily: 'var(--font-sora)',
              fontWeight: '700',
              color: 'var(--brand-black)'
            }}
          >
            Creative Systems for Busy Humans
          </div>
        </div>

        {/* Brand Essence */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-4 inline-block px-4 py-2 rounded-xl"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-blue)',
              color: 'white',
              letterSpacing: '0.05em'
            }}
          >
            BRAND ESSENCE
          </div>
          <p 
            className="text-lg"
            style={{
              fontFamily: 'var(--font-inter)',
              color: 'var(--brand-black)',
              lineHeight: '1.7'
            }}
          >
            Smart Artse OS is a bold, simple, creative operating system for founders, makers, creators, and small teams. 
            It blends neubrutal structure with Y2K playful accents, giving the brand a modern-but-nostalgic feel.
          </p>
        </div>

        {/* Brand Personality */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
            style={{
              fontFamily: 'var(--font-bebas)',
              backgroundColor: 'var(--brand-bubble-pink)',
              color: 'var(--brand-black)',
              letterSpacing: '0.05em'
            }}
          >
            BRAND PERSONALITY ✦
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {personality.map((trait, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl text-center"
                style={{
                  backgroundColor: 'var(--brand-off-white)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div 
                  className="text-xl uppercase"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {trait}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What We Do */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-green)',
            border: '6px solid var(--brand-black)',
            boxShadow: '10px 10px 0px var(--brand-black)'
          }}
        >
          <div 
            className="text-2xl uppercase mb-4"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'white',
              letterSpacing: '0.05em'
            }}
          >
            WHAT WE DO
          </div>
          <p 
            className="text-lg"
            style={{
              fontFamily: 'var(--font-inter)',
              color: 'white',
              lineHeight: '1.7'
            }}
          >
            We design creative operating systems that help people organise their projects, ideas, brands, 
            and workflows without chaos.
          </p>
        </div>
      </div>
    </div>
  );
}
