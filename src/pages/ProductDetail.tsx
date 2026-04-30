import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useCart } from '../services/CartContext';
import { ShoppingCart, Heart, Shield, Truck, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { motion } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center">Carregando...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Produto não encontrado.</div>;

  return (
    <div className="py-12 px-6">
      <SEO title={product.name} description={product.description} />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-xl"
          >
            <img 
              src={product.images[selectedImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-brand-teal' : 'border-transparent'}`}
              >
                <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <Link to={`/category/${product.category}`} className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 hover:text-brand-teal transition-colors">
            {product.category}
          </Link>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-teal mb-6 leading-tight">
            {product.name}
          </h1>
          <p className="text-3xl font-display font-medium text-brand-teal mb-8">
            {formatPrice(product.price)}
          </p>
          <p className="text-slate-600 mb-10 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="space-y-4 mb-12">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Sparkles className="text-brand-teal" size={18} />
              <span>Produção sob demanda: Despacho em até 5 dias úteis</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Shield className="text-brand-teal" size={18} />
              <span>Impressão 3D de alta precisão em PLA Sustentável</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Truck className="text-brand-teal" size={18} />
              <span>Frete fixo para todo o Brasil ou Grátis em compras acima de R$ 200</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-auto">
            <button 
              onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.images[0] })}
              className="flex-grow btn-premium flex items-center justify-center gap-2 text-lg shadow-2xl"
            >
              <ShoppingCart size={22} />
              Adicionar ao carrinho
            </button>
            <button className="p-4 rounded-full border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 transition-all">
              <Heart size={24} />
            </button>
          </div>

          <div className="mt-12 pt-8 border-t">
            <div className="bg-brand-teal/5 p-6 rounded-2xl border border-brand-teal/10">
              <h4 className="font-bold text-brand-teal mb-2">Compromisso Eterea</h4>
              <p className="text-sm text-slate-600">Nossas peças são fabricadas com tecnologia de ponta e materiais biodegradáveis, unindo o futuro com a preservação do agora.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Section */}
      {product.videoUrl && (
        <section className="mt-24 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-display font-bold text-brand-teal mb-8 italic">Assista ao Processo</h2>
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-white border-8 border-white">
            <video 
              src={product.videoUrl} 
              controls 
              className="w-full h-full object-cover"
              poster={product.images[0]}
            />
          </div>
        </section>
      )}
    </div>
  );
}
