import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCoverOverlay?: boolean; // If true (on home page cover), make header text white to blend with dark image overlay
}

export default function Header({ activeTab, setActiveTab, isCoverOverlay = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'STORIES', value: 'stories' },
    { label: 'JOURNAL', value: 'journal' },
    { label: 'ARCHIVE', value: 'archive' },
    { label: 'EDITIONS', value: 'editions' },
    { label: 'BOOK', value: 'book' },
  ];

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setIsOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 border-b ${
        isCoverOverlay
          ? 'bg-transparent border-transparent text-white'
          : 'bg-paper/95 border-linen text-ink backdrop-blur-xs'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="brand-logo"
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer focus:outline-hidden"
        >
          <span className="font-serif text-2xl font-light tracking-wide block leading-none transition-colors duration-300 group-hover:text-brass">
            C_OBA
          </span>
          <span className={`font-grotesk text-[8px] tracking-[0.2em] font-semibold block uppercase mt-1 ${
            isCoverOverlay ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Stories • Photographs • Editions
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <button
              key={item.value}
              id={`nav-${item.value}`}
              onClick={() => handleNavClick(item.value)}
              className={`font-grotesk text-xs tracking-[0.15em] font-medium transition-all duration-300 relative py-1 cursor-pointer focus:outline-hidden ${
                activeTab === item.value
                  ? 'text-brass'
                  : isCoverOverlay
                  ? 'text-white/80 hover:text-white'
                  : 'text-ink/70 hover:text-ink'
              }`}
            >
              {item.label}
              {activeTab === item.value && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brass animate-fade-in" />
              )}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger Menu */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 focus:outline-hidden cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer (Solid paper overlay, zero elevation, 1px boundary) */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-20 bg-paper z-40 flex flex-col px-6 py-12 space-y-8 animate-fade-in md:hidden border-t border-linen"
        >
          <div className="flex flex-col space-y-6">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`mobile-nav-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`font-serif text-3xl font-light text-left transition-colors cursor-pointer ${
                  activeTab === item.value ? 'text-brass' : 'text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto border-t border-linen pt-6">
            <p className="font-grotesk text-[10px] tracking-[0.15em] text-gray-500 uppercase">
              C_OBA Studio
            </p>
            <p className="font-sans text-xs text-gray-600 mt-1">
              Lagos Island • London • Berlin
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
