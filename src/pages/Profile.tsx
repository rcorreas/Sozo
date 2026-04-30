import { useAuth } from '../services/AuthContext';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { formatPrice } from '../lib/utils';
import { ShoppingBag,Package, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import { Order } from '../types';

export default function Profile() {
  const { user, loginWithGoogle, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      try {
        const q = query(
          collection(db, 'orders'), 
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-2xl font-bold mb-6">Acesse sua conta para ver seus pedidos</h2>
        <button onClick={loginWithGoogle} className="btn-premium">Entrar com Google</button>
      </div>
    );
  }

  return (
    <div className="py-12 px-6">
      <SEO title="Meu Perfil" description="Gerencie seus pedidos e informações na Eterea 3D." />
      <div className="max-w-5xl mx-auto">
        <header className="flex flex-col md:flex-row items-center gap-8 mb-16 p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100">
          <img 
            src={user.photoURL || ''} 
            alt={user.displayName || 'Profile'} 
            className="w-32 h-32 rounded-3xl border-4 border-brand-teal/10 shadow-xl"
            referrerPolicy="no-referrer"
          />
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-4xl font-display font-bold text-brand-teal mb-2">{user.displayName}</h1>
            <p className="text-slate-500 mb-6">{user.email}</p>
            <button onClick={logout} className="text-sm font-bold text-red-500 uppercase tracking-widest hover:text-red-600 transition-colors">Sair da Conta</button>
          </div>
          <div className="flex gap-4">
             <div className="bg-brand-pastel px-6 py-4 rounded-2xl text-center">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pedidos</p>
               <p className="text-2xl font-display font-bold text-brand-teal">{orders.length}</p>
             </div>
          </div>
        </header>

        <section>
          <div className="flex items-center gap-3 mb-8">
            <Package className="text-brand-teal" size={24} />
            <h2 className="text-2xl font-display font-bold text-brand-teal">Meus Pedidos</h2>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2].map(i => <div key={i} className="h-32 bg-slate-100 rounded-3xl animate-pulse" />)}
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map(order => (
                <div key={order.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8 group hover:shadow-md transition-all">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-[10px] bg-slate-100 px-3 py-1 rounded-full font-bold uppercase tracking-widest text-slate-500">#{order.id.slice(-6)}</span>
                       <span className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-1">{order.items.length} {order.items.length === 1 ? 'item' : 'itens'}</h3>
                    <p className="font-display text-brand-teal font-medium">{formatPrice(order.total)}</p>
                  </div>
                  
                  <div className="flex items-center gap-8 w-full md:w-auto">
                    <div className="flex items-center gap-2">
                       {order.status === 'pending' ? <Clock size={16} className="text-orange-400" /> : <CheckCircle size={16} className="text-emerald-500" />}
                       <span className={`text-sm font-bold capitalize ${order.status === 'pending' ? 'text-orange-400' : 'text-emerald-500'}`}>{order.status}</span>
                    </div>
                    <button className="p-3 bg-slate-50 rounded-full text-slate-400 group-hover:bg-brand-teal group-hover:text-white transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
               <ShoppingBag size={48} className="mx-auto text-slate-200 mb-4" />
               <p className="text-slate-500">Você ainda não realizou nenhum pedido.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
