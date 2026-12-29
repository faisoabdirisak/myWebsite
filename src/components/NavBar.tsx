import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#portfolio', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Honors' },
  { href: '#contact', label: 'Contact' },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const current = navLinks.filter(link =>
        (document.querySelector(link.href)?.getBoundingClientRect().top ?? Infinity) <= 125
      ).pop();
      setActive(current?.href ?? '#home');
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView();
    }
  };

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16 xl:h-20">
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 font-bold text-lg sm:text-xl tracking-tight"
          >
            <img alt="" src="/fh.svg" width="34" height="34" /> Faiso Hussein
          </button>

          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-slate-100 dark:hover:bg-slate-800 aria-[current=location]:bg-sky-50 aria-[current=location]:text-sky-800 dark:aria-[current=location]:bg-sky-950 dark:aria-[current=location]:text-sky-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex gap-2">
              <a href="/Faiso_Hussein_Resume.pdf" download>
                <Download className="w-4 h-4" />
                <span>Résumé</span>
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu" aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="absolute inset-x-0 shadow-lg max-h-[80vh] overflow-y-auto xl:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg">
          <div className="px-6 py-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all hover:bg-slate-100 dark:hover:bg-slate-800 aria-[current=location]:bg-sky-50 aria-[current=location]:text-sky-800 dark:aria-[current=location]:bg-sky-950 dark:aria-[current=location]:text-sky-200"
              >
                {link.label}
              </button>
            ))}
            <Button asChild variant="outline" className="w-full gap-2">
              <a href="/Faiso_Hussein_Resume.pdf" download onClick={() => setIsOpen(false)}>
                <Download className="w-4 h-4" />
                <span>Download Résumé</span>
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
