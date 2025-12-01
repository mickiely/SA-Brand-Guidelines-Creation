import React from 'react';
import { FileText, Presentation, Users, Image, DollarSign, Sparkles } from 'lucide-react';

export function ApplicationExamples() {
  const documents = [
    { icon: Presentation, title: 'Pitch Decks', color: 'var(--brand-blue)' },
    { icon: DollarSign, title: 'Pricing Sheets', color: 'var(--brand-green)' },
    { icon: Users, title: 'Welcome Packs', color: 'var(--brand-yellow)' },
    { icon: FileText, title: 'Onboarding Docs', color: 'var(--brand-red)' }
  ];

  const marketing = [
    { title: 'Social Tiles', color: 'var(--brand-bubble-pink)' },
    { title: 'Launch Graphics', color: 'var(--brand-retro-purple)' },
    { title: 'Event Posters', color: 'var(--brand-sky-glow)' }
  ];

  return (
    <div className="py-20 px-4" style={{ backgroundColor: 'var(--brand-off-white)' }}>
      <div className="container mx-auto max-w-6xl">
        <div 
          className="inline-block px-6 py-3 rounded-2xl mb-4"
          style={{
            backgroundColor: 'var(--brand-yellow)',
            border: '4px solid var(--brand-black)',
            boxShadow: '6px 6px 0px var(--brand-black)'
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
            APPLICATION EXAMPLES
          </h2>
        </div>

        <p className="mb-12 text-lg" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
          This brand system works across multiple formats and use cases.
        </p>

        <div className="space-y-12">
          {/* Documents Section */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl relative"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-blue)',
                color: 'white',
                letterSpacing: '0.05em'
              }}
            >
              <FileText className="inline mr-2" size={24} />
              DOCUMENTS (A4)
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {documents.map((doc, index) => {
                const Icon = doc.icon;
                return (
                  <div 
                    key={index}
                    className="aspect-[3/4] rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
                    style={{
                      backgroundColor: doc.color,
                      border: '6px solid var(--brand-black)',
                      boxShadow: '6px 6px 0px rgba(0,0,0,0.2)'
                    }}
                  >
                    <div className="absolute top-4 right-4 opacity-10">
                      <Icon size={80} style={{ color: 'var(--brand-black)' }} />
                    </div>
                    <div className="relative z-10">
                      <Icon size={32} style={{ color: doc.color === 'var(--brand-yellow)' ? 'var(--brand-black)' : 'white' }} />
                    </div>
                    <div className="relative z-10">
                      <div 
                        className="text-xl uppercase"
                        style={{ 
                          fontFamily: 'var(--font-bebas)',
                          color: doc.color === 'var(--brand-yellow)' ? 'var(--brand-black)' : 'white',
                          letterSpacing: '0.05em'
                        }}
                      >
                        {doc.title}
                      </div>
                      <div className="mt-2 h-1 w-12 rounded-full" style={{ backgroundColor: doc.color === 'var(--brand-yellow)' ? 'var(--brand-black)' : 'white', opacity: 0.5 }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Marketing Section */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl relative"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-bubble-pink)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              <Sparkles className="inline mr-2" size={24} />
              MARKETING
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {marketing.map((item, index) => (
                <div 
                  key={index}
                  className="aspect-square rounded-3xl p-8 flex items-center justify-center relative overflow-hidden"
                  style={{
                    backgroundColor: item.color,
                    border: '6px solid var(--brand-black)',
                    boxShadow: '8px 8px 0px var(--brand-black)'
                  }}
                >
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: 'white' }}></div>
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: 'var(--brand-black)' }}></div>
                  <div 
                    className="text-3xl uppercase text-center relative z-10"
                    style={{ 
                      fontFamily: 'var(--font-anton)',
                      color: 'var(--brand-black)',
                      lineHeight: '1.1'
                    }}
                  >
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* OS UI Preview */}
          <div>
            <div 
              className="text-2xl uppercase mb-6 inline-block px-4 py-2 rounded-xl"
              style={{ 
                fontFamily: 'var(--font-bebas)',
                backgroundColor: 'var(--brand-green)',
                color: 'white',
                letterSpacing: '0.05em'
              }}
            >
              OS UI MODULES
            </div>

            <div 
              className="p-8 rounded-3xl"
              style={{
                backgroundColor: 'white',
                border: '8px solid var(--brand-black)',
                boxShadow: '10px 10px 0px var(--brand-black)'
              }}
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Dashboard Module */}
                <div 
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: '4px solid var(--brand-black)'
                  }}
                >
                  <div 
                    className="p-4"
                    style={{
                      backgroundColor: 'var(--brand-yellow)'
                    }}
                  >
                    <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                      DASHBOARD
                    </div>
                  </div>
                  <div className="p-4 space-y-2" style={{ backgroundColor: 'var(--brand-off-white)' }}>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '100%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '80%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '60%' }}></div>
                  </div>
                </div>

                {/* Navigation Module */}
                <div 
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: '4px solid var(--brand-black)'
                  }}
                >
                  <div 
                    className="p-4"
                    style={{
                      backgroundColor: 'var(--brand-blue)'
                    }}
                  >
                    <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                      NAVIGATION
                    </div>
                  </div>
                  <div className="p-4 space-y-2" style={{ backgroundColor: 'var(--brand-off-white)' }}>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '100%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '100%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '100%' }}></div>
                  </div>
                </div>

                {/* Content Module */}
                <div 
                  className="rounded-2xl overflow-hidden"
                  style={{
                    border: '4px solid var(--brand-black)'
                  }}
                >
                  <div 
                    className="p-4"
                    style={{
                      backgroundColor: 'var(--brand-red)'
                    }}
                  >
                    <div className="text-lg uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'white', letterSpacing: '0.05em' }}>
                      CONTENT
                    </div>
                  </div>
                  <div className="p-4 space-y-2" style={{ backgroundColor: 'var(--brand-off-white)' }}>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '90%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '75%' }}></div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '85%' }}></div>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-center" style={{ fontFamily: 'var(--font-inter)', color: 'var(--brand-black)' }}>
                Sticker-like modules with bold colour navigation and thick-outlined blocks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
