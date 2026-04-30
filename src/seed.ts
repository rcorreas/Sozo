import { db } from './lib/firebase';
import { collection, getDocs, addDoc, query, limit } from 'firebase/firestore';

const mockProducts = [
  {
    name: "Vaso Corinto Teal",
    price: 189.90,
    category: "vasos",
    description: "Inspirado na arquitetura clássica grega, este vaso possui linhas fluídas e acabamento acetinado. Perfeito para arranjos minimalistas.",
    images: ["https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1974"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    name: "Luminária Eclipse 3D",
    price: 349.90,
    category: "luminarias",
    description: "Uma peça de iluminação escultórica que projeta sombras orgânicas em suas paredes. Impressa em PLA sustentável translúcido.",
    images: ["https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1974"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    name: "Fruteira Fractal",
    price: 220.00,
    category: "utensilios",
    description: "Design baseado em algoritmos geométricos. Leve, resistente e uma verdadeira obra de arte para sua cozinha.",
    images: ["https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1964"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    name: "Vaso Origami Minimal",
    price: 145.00,
    category: "vasos",
    description: "Geometria pura inspirada na arte do papel dobrado. Acabamento matte premium que se destaca em qualquer estante.",
    images: ["https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=1974"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    featured: true,
    createdAt: new Date().toISOString()
  }
];

export async function seedProducts() {
  const productsRef = collection(db, 'products');
  const snapshot = await getDocs(query(productsRef, limit(1)));
  
  if (snapshot.empty) {
    console.log('Seeding initial products...');
    for (const prod of mockProducts) {
      await addDoc(productsRef, prod);
    }
    console.log('Seeding complete.');
  }
}
