import React, { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCoverOverlay?: boolean; // If true (on home page cover), make header text white to blend with dark image overlay
}

export default function Header({ activeTab, setActiveTab, isCoverOverlay = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuToggle = useRef<HTMLButtonElement>(null);
  const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4";
  const navItems = [
    { label: 'STORIES', value: 'stories' },
    { label: 'JOURNAL', value: 'journal' },
    { label: 'ARCHIVE', value: 'archive' },
    { label: 'EDITIONS', value: 'editions' },
    { label: 'BOOK', value: 'book' },
  ];

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, tab: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (isOpen && tab === activeTab) menuToggle.current?.focus();
    setActiveTab(tab);
    setIsOpen(false);
  };

  function handleEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !isOpen) return;
    event.preventDefault();
    setIsOpen(false);
    menuToggle.current?.focus();
  }

  return (
    <header
      id="main-header"
      onKeyDown={handleEscape}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 border-b ${
        isCoverOverlay
          ? 'bg-transparent border-transparent text-white'
          : 'bg-paper/95 border-linen text-ink backdrop-blur-xs'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          id="brand-logo"
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={focusRing + ' text-left group cursor-pointer'}
        >
          <span className="font-serif text-2xl font-light tracking-wide block leading-none transition-colors duration-300 group-hover:text-brass">
            C_OBA
          </span>
          <span className={`font-grotesk text-[8px] tracking-[0.2em] font-semibold block uppercase mt-1 ${
            isCoverOverlay ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Stories • Photographs • Editions
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" aria-label="Primary" className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <a
              key={item.value}
              id={`nav-${item.value}`}
                href={'#' + item.value}
                aria-current={activeTab === item.value ? 'page' : undefined}
                onClick={(event) => handleNavClick(event, item.value)}
              className={`font-grotesk text-xs tracking-[0.15em] font-medium transition-all duration-300 relative py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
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
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Menu */}
        <button
          id="mobile-menu-toggle"
          ref={menuToggle}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer (Solid paper overlay, zero elevation, 1px boundary) */}
      <nav
          id="mobile-nav-drawer"
          aria-label="Mobile primary"
          className={`fixed inset-0 top-20 bg-paper z-40 overflow-y-auto flex-col px-6 py-12 space-y-8 animate-fade-in md:hidden border-t border-linen ${isOpen ? 'flex' : 'hidden'}`}
        >
          <div className="flex flex-col space-y-6">
            {navItems.map((item) => (
              <a
                key={item.value}
                id={`mobile-nav-${item.value}`}
                href={'#' + item.value}
                aria-current={activeTab === item.value ? 'page' : undefined}
                onClick={(event) => handleNavClick(event, item.value)}
                className={`font-serif text-3xl font-light text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  activeTab === item.value ? 'text-brass' : 'text-ink'
                }`}
              >
                {item.label}
              </a>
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
      </nav>
    </header>
  );
}
