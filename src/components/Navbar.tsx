import { useState } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { Button } from './ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[var(--bg-base)] border-b border-[var(--border)]">
      <div className="max-w-[1100px] mx-auto px-4 md:px-5">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[var(--primary)] rounded flex items-center justify-center text-white">
              <Dumbbell size={24} />
            </div>
            <span className="font-bold text-[20px] text-white">FitZone Gym</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {links.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-white hover:text-[var(--primary)] transition-colors font-medium text-[15px]"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a href="#contact">
              <Button className="!py-2.5 !px-5">Join Now</Button>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[var(--border)] flex flex-col gap-4">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-white hover:text-[var(--primary)] font-medium text-[16px] px-2 block"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="px-2 pt-2">
              <a href="#contact" onClick={() => setIsOpen(false)}>
                <Button className="w-full">Join Now</Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
