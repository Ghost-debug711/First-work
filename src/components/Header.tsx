import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog';

const navigation = [
  { label: 'Stories', route: 'stories' },
  { label: 'Journal', route: 'journal' },
  { label: 'Archive', route: 'archive' },
  { label: 'Editions', route: 'editions' },
  { label: 'Experience', route: 'experience' },
  { label: 'Book', route: 'book' },
];

export default function Header({ activeTab }: { activeTab: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overCover, setOverCover] = useState(false);

  useEffect(() => {
    if (activeTab !== 'home') {
      setOverCover(false);
      return;
    }

    const updateCover = () => {
      const cover = document.getElementById('cover-hero');
      setOverCover(Boolean(cover && cover.getBoundingClientRect().bottom > 80));
    };
    const observer = new ResizeObserver(updateCover);
    const main = document.getElementById('main-content');
    if (main) observer.observe(main);
    updateCover();
    window.addEventListener('scroll', updateCover, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateCover);
    };
  }, [activeTab]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header
      id="main-header"
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors motion-reduce:transition-none ${
        activeTab === 'home' && overCover
          ? 'border-white/20 bg-ink/45 text-white'
          : 'border-linen bg-paper text-ink'
      }`}
    >
      <div className="editorial-container flex h-20 items-center justify-between gap-5">
        <a id="brand-logo" href="#/" aria-current={activeTab === 'home' ? 'page' : undefined} className="shrink-0">
          <span className="block font-serif text-2xl font-light leading-none tracking-wide">C_OBA</span>
          <span className="mt-1 block font-grotesk text-editorial-label font-semibold uppercase tracking-[0.1em]">
            Stories • Photographs • Editions
          </span>
        </a>

        <nav id="desktop-nav" aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map(({ label, route }) => (
            <a
              key={route}
              id={`nav-${route}`}
              href={`#/${route}`}
              aria-current={activeTab === route ? 'page' : undefined}
              className="flex min-h-11 items-center font-grotesk text-editorial-label font-semibold uppercase tracking-[0.12em] underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </a>
          ))}
        </nav>

        <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
          <DialogTrigger asChild>
            <Button id="mobile-menu-toggle" variant="editorial-outline" size="editorial-icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent placement="right" className="gap-6 overflow-y-auto px-6 py-8">
            <DialogTitle className="text-editorial-label font-grotesk uppercase tracking-[0.12em]">C_OBA Studio</DialogTitle>
            <DialogDescription className="sr-only">Browse the C_OBA website.</DialogDescription>
            <nav aria-label="Mobile navigation" className="flex flex-col border-y border-linen">
              {navigation.map(({ label, route }) => (
                <DialogClose asChild key={route}>
                  <a
                    id={`mobile-nav-${route}`}
                    href={`#/${route}`}
                    aria-current={activeTab === route ? 'page' : undefined}
                    className="flex min-h-14 items-center border-b border-linen px-2 font-serif text-editorial-subtitle last:border-b-0 hover:bg-linen/50 aria-[current=page]:bg-linen"
                  >
                    {label}
                  </a>
                </DialogClose>
              ))}
            </nav>
            <p className="font-sans text-editorial-caption text-muted-foreground">Lagos Island • London • Berlin</p>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
