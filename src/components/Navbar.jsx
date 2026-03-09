import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { Button } from './ui/Button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Programs', href: '#programs' },
    { name: 'Why Us', href: '#features' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Memberships', href: '#pricing' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-bg-main/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-header font-bold text-white tracking-widest uppercase">
          <Dumbbell className="text-brand-red w-8 h-8" />
          Iron<span className="text-brand-red">Pulse</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 text-sm font-semibold tracking-wide uppercase text-gray-300">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-brand-red transition-colors duration-300 link-hover">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="outline" size="sm">Free Trial</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white hover:text-brand-red transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-bg-surface border-t border-gray-800 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] py-6' : 'max-h-0 py-0 border-transparent'
        }`}
      >
        <ul className="flex flex-col items-center gap-6 text-lg font-header font-bold uppercase tracking-wide">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-gray-300 hover:text-brand-red transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <Button variant="primary" className="mt-4">Start Free Trial</Button>
          </li>
        </ul>
      </div>
    </nav>
  );
};
