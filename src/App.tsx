import React, { useState } from 'react';
import { Page01BrandOverview } from './components/pages/Page01BrandOverview';
import { Page02LogoUsage } from './components/pages/Page02LogoUsage';
import { Page03ColorPalette } from './components/pages/Page03ColorPalette';
import { Page04Typography } from './components/pages/Page04Typography';
import { Page05BrandVoice } from './components/pages/Page05BrandVoice';
import { Page06LayoutSystem } from './components/pages/Page06LayoutSystem';
import { Page07ShapeSystem } from './components/pages/Page07ShapeSystem';
import { Page08ImageryStyle } from './components/pages/Page08ImageryStyle';
import { Page09Applications } from './components/pages/Page09Applications';
import { Page10BrandExamples } from './components/pages/Page10BrandExamples';
import { PageNavigation } from './components/PageNavigation';
import { Menu, X } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  const pages = [
    { id: 1, title: 'Brand Overview', component: Page01BrandOverview },
    { id: 2, title: 'Logo Usage', component: Page02LogoUsage },
    { id: 3, title: 'Color Palette', component: Page03ColorPalette },
    { id: 4, title: 'Typography', component: Page04Typography },
    { id: 5, title: 'Brand Voice', component: Page05BrandVoice },
    { id: 6, title: 'Layout System', component: Page06LayoutSystem },
    { id: 7, title: 'Shape System', component: Page07ShapeSystem },
    { id: 8, title: 'Imagery Style', component: Page08ImageryStyle },
    { id: 9, title: 'Applications', component: Page09Applications },
    { id: 10, title: 'Brand Examples', component: Page10BrandExamples }
  ];

  const CurrentPageComponent = pages[currentPage - 1].component;

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--brand-off-white)' }}>
      {/* Header */}
      <header 
        className="sticky top-0 z-40 py-4 px-6 backdrop-blur-sm"
        style={{
          backgroundColor: 'rgba(253, 251, 247, 0.95)',
          borderBottom: '4px solid var(--brand-black)'
        }}
      >
        <div className="container mx-auto max-w-6xl flex justify-between items-center">
          <div 
            className="text-3xl uppercase"
            style={{
              fontFamily: 'var(--font-anton)',
              color: 'var(--brand-black)'
            }}
          >
            SMART ARTSE
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            <span 
              className="text-sm mr-2"
              style={{
                fontFamily: 'var(--font-montserrat)',
                fontWeight: '600',
                color: '#666'
              }}
            >
              Brand Guidelines v1.0
            </span>
            <div 
              className="px-3 py-1 rounded-full"
              style={{
                backgroundColor: 'var(--brand-yellow)',
                border: '2px solid var(--brand-black)',
                fontFamily: 'var(--font-bebas)',
                fontSize: '0.875rem',
                color: 'var(--brand-black)',
                letterSpacing: '0.05em'
              }}
            >
              {pages[currentPage - 1].title}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{
              backgroundColor: 'var(--brand-yellow)',
              border: '3px solid var(--brand-black)'
            }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div 
          className="md:hidden fixed inset-0 z-50"
          style={{
            backgroundColor: 'rgba(10, 10, 10, 0.95)',
            paddingTop: '80px'
          }}
        >
          <div className="container mx-auto px-6">
            <div 
              className="p-6 rounded-3xl"
              style={{
                backgroundColor: 'var(--brand-yellow)',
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
                PAGES
              </div>
              <div className="space-y-2">
                {pages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => {
                      setCurrentPage(page.id);
                      setMenuOpen(false);
                    }}
                    className="w-full text-left p-4 rounded-xl transition-all"
                    style={{
                      backgroundColor: currentPage === page.id ? 'var(--brand-black)' : 'white',
                      border: '3px solid var(--brand-black)',
                      fontFamily: 'var(--font-montserrat)',
                      fontWeight: '600',
                      color: currentPage === page.id ? 'var(--brand-yellow)' : 'var(--brand-black)'
                    }}
                  >
                    {String(page.id).padStart(2, '0')} — {page.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page Content */}
      <main>
        <CurrentPageComponent />
      </main>

      {/* Page Navigation */}
      <PageNavigation 
        currentPage={currentPage}
        totalPages={pages.length}
        onPageChange={setCurrentPage}
      />

      {/* Quick Jump (Desktop) */}
      <div 
        className="hidden lg:block fixed left-6 top-1/2 transform -translate-y-1/2 z-40"
      >
        <div 
          className="p-4 rounded-2xl"
          style={{
            backgroundColor: 'var(--brand-black)',
            border: '4px solid var(--brand-black)',
            boxShadow: '6px 6px 0px var(--brand-yellow)'
          }}
        >
          <div 
            className="text-xs uppercase mb-3 text-center"
            style={{
              fontFamily: 'var(--font-bebas)',
              color: 'var(--brand-yellow)',
              letterSpacing: '0.05em'
            }}
          >
            JUMP TO
          </div>
          <div className="space-y-2">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                className="w-full transition-all hover:scale-110"
                style={{
                  width: currentPage === page.id ? '40px' : '32px',
                  height: currentPage === page.id ? '40px' : '32px',
                  borderRadius: '50%',
                  backgroundColor: currentPage === page.id ? 'var(--brand-yellow)' : 'rgba(253, 224, 71, 0.2)',
                  border: currentPage === page.id ? '3px solid var(--brand-yellow)' : '2px solid rgba(253, 224, 71, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-bebas)',
                  fontSize: currentPage === page.id ? '0.875rem' : '0.75rem',
                  color: currentPage === page.id ? 'var(--brand-black)' : 'var(--brand-yellow)',
                  letterSpacing: '0.05em',
                  cursor: 'pointer'
                }}
                title={page.title}
              >
                {page.id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
