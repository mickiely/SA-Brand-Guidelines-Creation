import React from 'react';
import { FileText, Image as ImageIcon, Layout } from 'lucide-react';

export function Page09Applications() {
  const documents = [
    'One Pager',
    'Pricing Sheet',
    'Welcome Pack',
    'License / Terms',
    'Intake Form',
    'Pitch Deck'
  ];

  const marketing = [
    'Social tiles',
    'Posters',
    'Launch banners',
    'Project dashboards (Figma)'
  ];

  const osElements = [
    'Tab modules',
    'Outlined buttons',
    'Sticker navigation',
    'Colour-coded blocks'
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
            PAGE 09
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
            APPLICATIONS
          </h2>
        </div>

        {/* Documents Section */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'white',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <FileText size={40} style={{ color: 'var(--brand-blue)' }} />
            <div 
              className="text-3xl uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              DOCUMENTS (A4 / SCREENS)
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {documents.map((doc, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl text-center"
                style={{
                  backgroundColor: 'var(--brand-off-white)',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div 
                  className="text-lg uppercase"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {doc}
                </div>
              </div>
            ))}
          </div>

          <div 
            className="p-6 rounded-2xl"
            style={{
              backgroundColor: 'var(--brand-yellow)',
              border: '4px solid var(--brand-black)'
            }}
          >
            <div 
              className="text-base uppercase mb-3"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              ALL SHOULD FOLLOW:
            </div>
            <ul className="space-y-2">
              {[
                'Bold block headers',
                'Y2K accent corners',
                'Clear sectioned layouts',
                'Simple spacing'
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

        {/* Marketing Section */}
        <div 
          className="p-8 rounded-3xl mb-8"
          style={{
            backgroundColor: 'var(--brand-bubble-pink)',
            border: '6px solid var(--brand-black)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <ImageIcon size={40} style={{ color: 'var(--brand-black)' }} />
            <div 
              className="text-3xl uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              MARKETING
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {marketing.map((item, index) => (
              <div 
                key={index}
                className="p-5 rounded-2xl"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)',
                  boxShadow: '4px 4px 0px var(--brand-black)'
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
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OS Interface Elements */}
        <div 
          className="p-8 rounded-3xl"
          style={{
            backgroundColor: 'var(--brand-blue)',
            border: '6px solid var(--brand-black)',
            boxShadow: '12px 12px 0px var(--brand-black)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Layout size={40} style={{ color: 'white' }} />
            <div 
              className="text-3xl uppercase"
              style={{
                fontFamily: 'var(--font-bebas)',
                color: 'white',
                letterSpacing: '0.05em'
              }}
            >
              OS INTERFACE ELEMENTS
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {osElements.map((element, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl text-center"
                style={{
                  backgroundColor: 'white',
                  border: '4px solid var(--brand-black)'
                }}
              >
                <div 
                  className="text-base uppercase"
                  style={{
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--brand-black)',
                    letterSpacing: '0.05em',
                    fontSize: '0.9rem'
                  }}
                >
                  {element}
                </div>
              </div>
            ))}
          </div>

          {/* Example UI Module */}
          <div 
            className="mt-8 p-6 rounded-2xl"
            style={{
              backgroundColor: 'white',
              border: '5px solid var(--brand-black)'
            }}
          >
            <div 
              className="p-3 rounded-t-xl mb-4"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '3px solid var(--brand-black)',
                borderBottom: 'none',
                borderBottomLeftRadius: '0',
                borderBottomRightRadius: '0'
              }}
            >
              <div className="text-base uppercase" style={{ fontFamily: 'var(--font-bebas)', color: 'var(--brand-black)', letterSpacing: '0.05em' }}>
                OS MODULE EXAMPLE
              </div>
            </div>
            <div 
              className="p-4 rounded-b-xl space-y-2"
              style={{
                border: '3px solid var(--brand-black)',
                borderTop: 'none',
                borderTopLeftRadius: '0',
                borderTopRightRadius: '0'
              }}
            >
              <div className="h-2 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '100%' }}></div>
              <div className="h-2 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '80%' }}></div>
              <div className="h-2 rounded" style={{ backgroundColor: 'var(--brand-black)', opacity: 0.1, width: '60%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
