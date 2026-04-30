import { Link } from 'react-router-dom';
import { useCart } from '../services/CartContext';
import { formatPrice } from '../lib/utils';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { motion } from 'motion/react';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <SEO title="Carrinho Vazio" description="Seu carrinho ainda está vazio." />
        <div className="p-8 bg-brand-teal/5 rounded-full mb-8">
          <ShoppingBag size={64} className="text-brand-teal/20" />
        </div>
        <h2 className="text-3xl font-display font-bold text-brand-teal mb-4">Sua sacola está vazia</h2>
        <p className="text-slate-500 mb-8 max-w-xs">Parece que você ainda não adicionou nenhum de nossos tesouros 3D ao seu carrinho.</p>
        <Link to="/category/all" className="btn-premium">
          Começar a Comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 px-6">
      <SEO title="Meu Carrinho" description="Confira os itens na sua sacola inteligente." />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        {/* List */}
        <div className="flex-grow space-y-6">
          <h1 className="text-3xl font-display font-bold text-brand-teal mb-8">Minha Sacola</h1>
          {items.map((item) => (
            <motion.div 
              layout
              key={item.id} 
              className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-slate-800">{item.name}</h3>
                <p className="text-sm font-medium text-brand-teal mb-4">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-full px-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-slate-400 hover:text-brand-teal"><Minus size={16} /></button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-slate-400 hover:text-brand-teal"><Plus size={16} /></button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="p-1 text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <p className="font-bold text-brand-teal hidden sm:block">
                {formatPrice(item.price * item.quantity)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:w-96">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl sticky top-24">
            <h2 className="text-xl font-bold mb-6">Resumo</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Frete</span>
                <span>{subtotal > 200 ? 'Grátis' : formatPrice(25)}</span>
              </div>
              <div className="pt-4 border-t flex justify-between font-bold text-lg text-brand-teal">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-premium w-full flex items-center justify-center gap-2">
              Finalizar Compra
              <ArrowRight size={18} />
            </Link>
            <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest mt-6">
              Pagamento Seguro • Satisfação Garantida
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
