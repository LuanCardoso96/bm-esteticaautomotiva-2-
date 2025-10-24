import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';

export default function PublicHeader({ onLoginClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Portfólio', path: '/portfolio' },
    { name: 'Projetos', path: '/projetos' },
    { name: 'Depoimentos', path: '/depoimentos' },
  ];

  // Fecha o menu quando a rota muda (segurança extra)
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Evita scroll do body quando o menu está aberto
  useEffect(() => {
    const original = document.body.style.overflow;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = original || '';
    }
    return () => {
      document.body.style.overflow = original || '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        <div className="flex justify-between items-center h-16">
          {/* Logo e Parceiros */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f51afc1323bf402418319c/ec62377ec_logo.png"
                alt="BM Estética - Logomarca"
                className="h-10 w-10 object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="text-xl font-bold text-blue-600 hidden sm:block">
                BM Estética
              </span>
            </Link>

            {/* Logos Parceiros - Desktop */}
            <div className="hidden lg:flex items-center gap-3 ml-4 pl-4 border-l border-gray-300">
              <img
                src="/img/logo2.png"
                alt="Parceiro 1"
                className="h-8 object-contain opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
                decoding="async"
              />
              <img
                src="/img/logo3.png"
                alt="Parceiro 2"
                className="h-8 object-contain opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors relative ${
                    isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                  }`
                }
                end
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-3 left-0 right-0 h-0.5 bg-blue-600"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <Button
              onClick={onLoginClick}
              className="bg-blue-600 text-white hover:bg-blue-700 font-semibold"
            >
              Faça Login
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors relative z-[60]"
            aria-controls="mobile-nav"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden relative z-50"
            >
              <div className="py-4 space-y-3">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`
                    }
                    end
                  >
                    {link.name}
                  </NavLink>
                ))}

                {/* Logos Parceiros - Mobile */}
                <div className="flex items-center justify-center gap-4 py-3 border-t border-gray-200">
                  <img
                    src="/img/logo2.png"
                    alt="Parceiro 1"
                    className="h-8 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src="/img/logo3.png"
                    alt="Parceiro 2"
                    className="h-8 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLoginClick();
                  }}
                  className="w-full bg-blue-600 text-white hover:bg-blue-700 font-semibold"
                >
                  Faça Login
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

PublicHeader.propTypes = {
  onLoginClick: PropTypes.func.isRequired,
};
