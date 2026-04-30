/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './services/AuthContext';
import { CartProvider } from './services/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import { motion, AnimatePresence } from 'motion/react';

const PageTransition = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow pt-20">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                    <Route path="/category/:id" element={<PageTransition><Category /></PageTransition>} />
                    <Route path="/product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
                    <Route path="/cart" element={<PageTransition><Cart /></PageTransition>} />
                    <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
                    <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
                  </Routes>
                </AnimatePresence>
              </main>
              <footer className="bg-white py-12 border-t px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                    <h3 className="text-xl font-display font-bold text-brand-teal mb-4">ETEREA.</h3>
                    <p className="text-sm text-slate-500 max-w-xs">
                      Transformamos design em realidade através da tecnologia de impressão 3D. Produtos exclusivos para a sua casa.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-4">Categorias</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                      <li><Link to="/category/vasos">Vasos</Link></li>
                      <li><Link to="/category/luminarias">Luminárias</Link></li>
                      <li><Link to="/category/utensilios">Utensílios</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-4">Suporte</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                      <li><a href="#">Frete & Entregas</a></li>
                      <li><a href="#">Trocas e Devoluções</a></li>
                      <li><a href="#">Fale Conosco</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-4">Newsletter</h4>
                    <div className="flex">
                      <input 
                        type="email" 
                        placeholder="Seu melhor e-mail" 
                        className="bg-brand-pastel border border-brand-teal/10 px-4 py-2 rounded-l-lg text-sm w-full focus:outline-none focus:ring-1 focus:ring-brand-teal"
                      />
                      <button className="bg-brand-teal text-white px-4 py-2 rounded-r-lg text-sm font-medium">Join</button>
                    </div>
                  </div>
                </div>
                <div className="max-w-7xl mx-auto mt-12 pt-8 border-t text-center text-[10px] text-slate-400 uppercase tracking-widest">
                  © 2026 Eterea 3D. Crafted with precise technology.
                </div>
              </footer>
            </div>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}
