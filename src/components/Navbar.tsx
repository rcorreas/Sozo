import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User as UserIcon, Menu, X, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';
import { useCart } from '../services/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { user, loginWithGoogle, logout } = useAuth();
  const { items } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const itemCount = items.reduce((acc, i) => acc + i.quantity, 0);

  const navLinks = [
    { name: 'Vasos', href: '/category/vasos' },
    { name: 'Luminárias', href: '/category/luminarias' },
    { name: 'Utensílios', href: '/category/utensilios' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-display font-bold tracking-tight text-brand-teal">
          ETEREA.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className={cn(
                "text-sm font-medium hover:text-brand-teal-light transition-colors",
                location.pathname === link.href ? "text-brand-teal" : "text-slate-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative p-2 text-slate-700 hover:text-brand-teal transition-colors">
            <ShoppingBag size={22} />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-teal text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
                {itemCount}
              </span>
            )}
          </Link>
          
          {user ? (
            <div className="flex items-center space-x-2">
              <Link to="/profile" className="hidden sm:block">
                <img 
                  src={user.photoURL || ''} 
                  alt={user.displayName || 'Profile'} 
                  className="w-8 h-8 rounded-full border-2 border-brand-teal/20"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <button 
                onClick={logout}
                className="p-2 text-slate-700 hover:text-red-500 transition-colors"
                title="Sair"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={loginWithGoogle}
              className="hidden sm:flex items-center space-x-2 text-sm font-medium text-slate-700 hover:text-brand-teal transition-colors"
            >
              <UserIcon size={20} />
              <span>Entrar</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t p-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="text-lg font-medium text-slate-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {!user && (
                <button 
                  onClick={() => { loginWithGoogle(); setIsMobileMenuOpen(false); }}
                  className="text-lg font-medium text-brand-teal text-left"
                >
                  Entrar
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
