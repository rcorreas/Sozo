import { useState } from 'react';
import { useCart } from '../services/CartContext';
import { useAuth } from '../services/AuthContext';
import { formatPrice } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CreditCard, AtSign, CheckCircle2, ShieldCheck, MapPin, Zap } from 'lucide-react';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const { items, total, subtotal, clearCart } = useCart();
  const { user, loginWithGoogle } = useAuth();
  const [step, setStep] = useState(1); // 1: Auth/Info, 2: Payment, 3: Success
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        items: items,
        total: total,
        subtotal: subtotal,
        shipping: total - subtotal,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      clearCart();
      setStep(3);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && step !== 3) {
    return <div className="h-screen flex items-center justify-center">Seu carrinho está vazio.</div>;
  }

  return (
    <div className="py-12 px-6">
      <SEO title="Finalizar Compra" description="Complete seu pedido de forma segura." />
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100"
            >
              <header className="mb-10 text-center">
                <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MapPin size={32} className="text-brand-teal" />
                </div>
                <h1 className="text-3xl font-display font-bold text-brand-teal mb-2">Informações de Entrega</h1>
                <p className="text-slate-500">Onde seus novos tesouros devem chegar?</p>
              </header>

              {!user ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-3xl">
                  <p className="mb-6 text-slate-600">Você precisa estar logado para continuar.</p>
                  <button onClick={loginWithGoogle} className="btn-premium">Entrar com Google</button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Nome Completo</label>
                       <input type="text" defaultValue={user.displayName || ''} className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-teal" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">E-mail</label>
                       <input type="email" defaultValue={user.email || ''} className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-teal" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Endereço</label>
                    <input type="text" placeholder="Rua, Número, Bairro" className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-teal" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Cidade</label>
                      <input type="text" className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-teal" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">CEP</label>
                      <input type="text" placeholder="00000-000" className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-teal" />
                    </div>
                  </div>
                  <button onClick={() => setStep(2)} className="btn-premium w-full mt-8 py-5 text-lg">
                    Ir para o Pagamento
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100"
            >
               <header className="mb-10 text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CreditCard size={32} className="text-blue-600" />
                </div>
                <h1 className="text-3xl font-display font-bold text-brand-teal mb-2">Método de Pagamento</h1>
                <p className="text-slate-500">Escolha como deseja pagar seus produtos premium.</p>
              </header>

              <div className="space-y-4 mb-10">
                <label className="flex items-center gap-4 p-6 border-2 border-brand-teal rounded-3xl bg-brand-teal/5 cursor-pointer">
                  <input type="radio" name="payment" defaultChecked className="text-brand-teal focus:ring-brand-teal" />
                  <div className="flex-grow">
                    <p className="font-bold">Cartão de Crédito</p>
                    <p className="text-xs text-slate-500">Até 12x sem juros</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                  </div>
                </label>
                <label className="flex items-center gap-4 p-6 border-2 border-slate-100 rounded-3xl hover:border-brand-teal/20 transition-all cursor-pointer">
                  <input type="radio" name="payment" className="text-brand-teal focus:ring-brand-teal" />
                  <div className="flex-grow">
                    <p className="font-bold">Pix</p>
                    <p className="text-xs text-slate-500">Aprovação imediata com 5% de desconto</p>
                  </div>
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center p-1">
                    <Zap size={14} className="text-slate-400" />
                  </div>
                </label>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl mb-10">
                 <div className="flex justify-between text-sm mb-2">
                   <span className="text-slate-500">Subtotal</span>
                   <span className="font-bold">{formatPrice(subtotal)}</span>
                 </div>
                 <div className="flex justify-between text-lg pt-4 border-t border-slate-200">
                   <span className="font-display font-bold text-brand-teal">Total a Pagar</span>
                   <span className="font-display font-bold text-brand-teal">{formatPrice(total)}</span>
                 </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-8">
                <ShieldCheck size={16} />
                Pagamento Totalmente Seguro
              </div>

              <button 
                onClick={handleCheckout} 
                disabled={loading}
                className="btn-premium w-full py-5 text-lg"
              >
                {loading ? 'Processando...' : `Pagar ${formatPrice(total)}`}
              </button>
              <button onClick={() => setStep(1)} className="w-full mt-4 text-sm text-slate-400 hover:text-brand-teal transition-colors underline underline-offset-4">
                Voltar para entrega
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 px-6"
            >
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={48} />
              </div>
              <h1 className="text-4xl font-display font-bold text-brand-teal mb-4">Pedido Realizado!</h1>
              <p className="text-slate-500 mb-10 max-w-md mx-auto">
                Sua encomenda já entrou na nossa fila de produção inteligente. Você receberá atualizações em cada camada do processo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/profile" className="btn-premium">Ver meus Pedidos</Link>
                <Link to="/" className="px-8 py-3 rounded-full border border-slate-200 text-slate-800 font-medium hover:bg-slate-50">Voltar para Home</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
