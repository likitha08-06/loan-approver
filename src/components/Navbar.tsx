import { useState } from 'react';
import { Menu, X, Landmark, Lock } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onOpenAbout: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenAbout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Loan Products', id: 'products' as Page },
    { label: 'Resources', id: 'resources' as Page },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <Landmark className="w-7 h-7 text-sky-700 transition-transform group-hover:scale-105" />
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
              Loan Mate
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-10">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-sm font-semibold tracking-wide transition-colors cursor-pointer rounded-sm hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/25 ${
                    isActive ? 'text-sky-700 font-bold' : 'text-slate-500'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-700 rounded-full" />
                  )}
                </button>
              );
            })}
            <button
              onClick={onOpenAbout}
              className="py-1 text-sm font-semibold tracking-wide text-slate-500 hover:text-sky-600 transition-colors cursor-pointer rounded-sm focus:outline-none"
            >
              About Us
            </button>
          </nav>

          {/* Nav Actions */}
          <div className="hidden md:flex items-center gap-4">
            {currentPage === 'apply' ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full border border-emerald-100">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secure Session</span>
              </div>
            ) : (
              <>
                <button
                  onClick={() => handleNavClick('resources')}
                  className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  onClick={() => handleNavClick('apply')}
                  className="bg-sky-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-xs hover:bg-sky-800 active:scale-97 transition-all cursor-pointer"
                >
                  Apply Now
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="md:hidden flex items-center gap-2">
            {currentPage === 'apply' && (
              <div className="flex items-center gap-1 px-2.5 py-1 text-2xs font-semibold text-emerald-700 bg-emerald-50 rounded-full border border-emerald-100 mr-2">
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>Secure</span>
              </div>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer/Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-50 border-b border-slate-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100"
            >
              Home
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onOpenAbout();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100"
            >
              About Us
            </button>

            {currentPage !== 'apply' && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <button
                  onClick={() => handleNavClick('resources')}
                  className="block w-full text-center py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Log In
                </button>
                <button
                  onClick={() => handleNavClick('apply')}
                  className="block w-full text-center bg-sky-700 text-white py-3 rounded-lg text-base font-bold shadow-xs hover:bg-sky-800"
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
