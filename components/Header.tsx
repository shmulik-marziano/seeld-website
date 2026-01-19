'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'בית' },
    { href: '/services', label: 'שירותים' },
    { href: '/about', label: 'אודות' },
    { href: '/contact', label: 'צור קשר' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-bold text-primary">SEELD</span>
            <span className="text-sm text-muted hidden sm:block">פיננסים</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:0523097444" className="flex items-center gap-2 text-muted hover:text-primary">
              <Phone size={18} />
              <span>052-309-7444</span>
            </a>
            <Link href="/personal-area">
              <Button className="bg-primary hover:bg-primary-dark text-white">
                אזור אישי
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="תפריט"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground hover:text-primary font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/personal-area" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-primary hover:bg-primary-dark text-white">
                  אזור אישי
                </Button>
              </Link>
              <a href="tel:0523097444" className="flex items-center gap-2 text-primary py-2">
                <Phone size={18} />
                <span>052-309-7444</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
