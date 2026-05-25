import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, PawPrint } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <PawPrint className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">Mania Animal SBC</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/551143357480"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary/90 transition-all"
          >
            Agende uma Consulta
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "fixed inset-0 top-20 z-50 grid h-[calc(100vh-5rem)] grid-flow-row auto-rows-max overflow-auto p-6 pb-32 shadow-md animate-in slide-in-from-bottom-80 md:hidden bg-background",
          !isOpen && "hidden"
        )}
      >
        <div className="relative z-20 grid gap-6 rounded-md p-4 text-popover-foreground">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center rounded-md p-2 text-lg font-semibold hover:underline"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/551143357480"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white text-center px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all"
          >
            Agende uma Consulta
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
