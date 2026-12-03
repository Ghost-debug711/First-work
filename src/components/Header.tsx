import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCoverOverlay?: boolean; // If true (on home page cover), make header text white to blend with dark image overlay
}

export default function Header({ activeTab, setActiveTab, isCoverOverlay = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pastCover, setPastCover] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const showCoverStyle = isCoverOverlay && !pastCover && !isOpen;

  useEffect(() => {
    if (!isCoverOverlay) return;

    const updateCoverStyle = () => setPastCover(window.scrollY >= window.innerHeight - 80);
    updateCoverStyle();
    window.addEventListener('scroll', updateCoverStyle, { passive: true });
    window.addEventListener('resize', updateCoverStyle);
    return () => {
      window.removeEventListener('scroll', updateCoverStyle);
      window.removeEventListener('resize', updateCoverStyle);
    };
  }, [isCoverOverlay]);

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
      onKeyDown={(event) => {
        if (isOpen && event.key === 'Escape') {
          setIsOpen(false);
          menuButton.current?.focus();
        }
      }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 border-b ${
        showCoverStyle
          ? 'bg-transparent border-transparent text-white'
          : 'bg-paper/95 border-linen text-ink backdrop-blur-xs'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="brand-logo"
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="font-serif text-2xl font-light tracking-wide block leading-none transition-colors duration-300 group-hover:text-brass">
            C_OBA
          </span>
          <span className={`font-grotesk text-editorial-label tracking-[0.1em] font-semibold block uppercase mt-1 ${
            showCoverStyle ? 'text-gray-300' : 'text-gray-600'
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
              aria-current={activeTab === item.value ? 'page' : undefined}
              className={`font-grotesk text-editorial-label tracking-[0.15em] font-medium transition-all duration-300 relative py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                activeTab === item.value
                  ? 'text-ink'
                  : showCoverStyle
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
          ref={menuButton}
          onClick={() => setIsOpen(!isOpen)}
          className="grid size-11 place-items-center md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer (Solid paper overlay, zero elevation, 1px boundary) */}
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          hidden={!isOpen}
          className="fixed inset-0 top-20 bg-paper z-40 flex flex-col overflow-y-auto px-6 py-12 space-y-8 animate-fade-in md:hidden border-t border-linen"
        >
          <div className="flex flex-col space-y-6">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`mobile-nav-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                aria-current={activeTab === item.value ? 'page' : undefined}
                className={`font-serif text-editorial-subtitle font-light text-left transition-colors cursor-pointer ${
                  activeTab === item.value ? 'text-ink underline decoration-brass underline-offset-8' : 'text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto border-t border-linen pt-6">
            <p className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-500 uppercase">
              C_OBA Studio
            </p>
            <p className="font-sans text-editorial-caption text-gray-600 mt-1">
              Lagos Island • London • Berlin
            </p>
          </div>
        </nav>
    </header>
  );
}
