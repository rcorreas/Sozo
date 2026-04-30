import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';

export default function Category() {
  const { id } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategoryProducts() {
      setLoading(true);
      try {
        const productsRef = collection(db, 'products');
        let q;
        if (id === 'all') {
          q = query(productsRef);
        } else {
          q = query(productsRef, where('category', '==', id));
        }
        const snapshot = await getDocs(q);
        setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCategoryProducts();
  }, [id]);

  const categoryName = id === 'all' ? 'Todos os Produtos' : (id || '').charAt(0).toUpperCase() + (id || '').slice(1);

  return (
    <div className="py-12 px-6">
      <SEO title={categoryName} description={`Confira nossa coleção de ${categoryName} impressos em 3D.`} />
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-display font-bold text-brand-teal mb-4 capitalize">{categoryName}</h1>
          <p className="text-slate-500">Design moderno e sustentável para iluminar seu ambiente.</p>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-slate-100 rounded-2xl mb-4" />
                <div className="h-4 bg-slate-100 w-2/3 mb-2" />
                <div className="h-4 bg-slate-100 w-1/3" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-500">Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
