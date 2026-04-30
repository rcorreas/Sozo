import { ArrowRight, Box, Zap, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';

import { Product } from '../types';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const q = query(
          collection(db, 'products'), 
          where('featured', '==', true),
          limit(4)
        );
        const snapshot = await getDocs(q);
        const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setFeaturedProducts(products);
      } catch (err) {
        console.error('Error fetching featured products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div>
      <SEO 
        title="Home" 
        description="Descubra a coleção Eterea 3D de produtos minimalistas e modernos impressos em 3D." 
      />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-teal/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-emerald-200/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/5 text-brand-teal text-xs font-bold tracking-widest uppercase mb-6">
              A New Era of Design
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8 text-brand-teal">
              Transforme seu espaço com <span className="text-slate-400">Design 3D</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-md leading-relaxed text-balance">
              Vasos, luminárias e objetos que unem o conforto da sua casa com a precisão futurista da tecnologia de impressão 3D.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/category/vasos" className="btn-premium flex items-center gap-2 group">
                Explorar Coleção
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="px-8 py-3 rounded-full border border-brand-teal/20 text-brand-teal font-medium hover:bg-brand-teal/5 transition-all">
                Nossa História
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070" 
                alt="3D Printed Product Hero" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating details */}
            <div className="absolute -bottom-8 -left-8 bg-glass p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-teal text-white rounded-xl">
                  <Box size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Impressão</p>
                  <p className="font-bold text-brand-teal text-lg">Alta Resolução</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-teal mb-4">Escolhas de Hoje</h2>
              <p className="text-slate-500">Produtos que estão fazendo sucesso na Eterea.</p>
            </div>
            <Link to="/category/all" className="hidden sm:flex items-center gap-2 text-brand-teal font-bold hover:gap-3 transition-all">
              Ver todos <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] bg-slate-100 rounded-2xl mb-4" />
                  <div className="h-4 bg-slate-100 w-2/3 mb-2" />
                  <div className="h-4 bg-slate-100 w-1/3" />
                </div>
              ))
            ) : (
              featuredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-brand-pastel">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-teal">Por que Eterea?</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Zap />, title: "Sob Demanda", desc: "Produzimos apenas o que você pede, reduzindo desperdício e focando na exclusividade." },
            { icon: <Box />, title: "Precisão 3D", desc: "Cada camada é depositada com precisão micrométrica para garantir acabamento premium." },
            { icon: <Heart />, title: "Feito com Alma", desc: "Design autoral que traz história e personalidade para cada canto da sua casa." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-brand-teal/5 flex flex-col items-center text-center"
            >
              <div className="mb-6 p-4 bg-brand-teal/10 text-brand-teal rounded-2xl">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
