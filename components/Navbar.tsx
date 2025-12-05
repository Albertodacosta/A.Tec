import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu, ChevronRight, ArrowUpRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
      role="navigation"
      aria-label="Navegação Principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu} aria-label="A.Tec Home">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white shadow-lg group-hover:shadow-brand-primary/50 transition-all">
              <Cpu size={18} strokeWidth={2.5} aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              A<span className="text-brand-primary">.</span>Tec
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-brand-primary'
                      : 'text-slate-300 hover:text-white'
                  }`}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-primary rounded-full transform scale-x-100 transition-transform duration-300" />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Division Links */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 border-r border-slate-800 mr-2">
              <a 
                href="http://localhost:3000/" 
                className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
                aria-label="Ir para Aponto"
              >
                Aponto
                <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href="http://localhost:3001/" 
                className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
                aria-label="Ir para A.Dev"
              >
                A.Dev
                <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* CTA Button */}
            <Link
              to="/contato"
              className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all border border-white/10 hover:border-brand-primary/50"
            >
              Solicitar Atendimento
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Abrir menu principal"
            >
              <span className="sr-only">Abrir menu principal</span>
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900 border-b border-slate-800 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive(link.path)
                  ? 'text-white bg-brand-primary/20 border-l-4 border-brand-primary'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobile Division Links */}
          <div className="pt-4 pb-2 border-t border-slate-800 mt-2">
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Grupo Aponto</p>
            <a 
              href="http://localhost:3000/" 
              className="flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white hover:bg-slate-800"
            >
              Aponto
              <ArrowUpRight size={16} />
            </a>
            <a 
              href="http://localhost:3001/" 
              className="flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white hover:bg-slate-800"
            >
              A.Dev
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="pt-2 pb-4">
            <Link
              to="/contato"
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-cyan-400 text-slate-900 px-4 py-3 rounded-lg text-base font-bold transition-colors shadow-lg shadow-brand-primary/10"
            >
              Solicitar Atendimento
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;