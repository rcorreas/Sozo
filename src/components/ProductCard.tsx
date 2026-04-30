import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useCart } from '../services/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-4 bg-slate-50 border border-slate-100 shadow-sm">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <button 
          onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.images[0] })}
          className="absolute bottom-4 right-4 p-4 bg-white text-brand-teal rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-brand-teal hover:text-white"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
      <Link to={`/product/${product.id}`} className="block">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="font-bold text-slate-800 text-lg group-hover:text-brand-teal transition-colors">{product.name}</h3>
        <p className="font-display font-medium text-brand-teal">{formatPrice(product.price)}</p>
      </Link>
    </motion.div>
  );
}
