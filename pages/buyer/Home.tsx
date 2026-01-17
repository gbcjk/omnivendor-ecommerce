
import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';

const Home: React.FC = () => {
  const { products, settings } = useData();
  const featured = products.filter(p => p.isApproved && p.isActive).slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-transparent to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          alt="Banner"
        />
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-20">
          <div className="max-w-2xl">
            <span className="bg-indigo-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
              New Season Arrival
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Elevate Your <br /> Shopping Experience
            </h1>
            <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
              Explore thousands of products from verified sellers across the globe. Quality, variety, and security combined.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center">
                Shop Collection <ArrowRight className="ml-2" size={20} />
              </button>
              <Link to="/register" className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition flex items-center justify-center">
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold">Fast & Free Shipping</h4>
              <p className="text-sm text-gray-500">On all orders over $100</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold">Secure Payments</h4>
              <p className="text-sm text-gray-500">100% safe payment processing</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
              <Star size={24} />
            </div>
            <div>
              <h4 className="font-bold">Top Quality Brands</h4>
              <p className="text-sm text-gray-500">Only verified sellers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-500">Handpicked items our customers love</p>
          </div>
          <a href="#" className="text-indigo-600 font-semibold hover:underline flex items-center">
            View All <ArrowRight className="ml-1" size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="group">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-4 shadow-sm group-hover:shadow-md transition">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.discountPrice && (
                  <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase">
                    Sale
                  </span>
                )}
              </div>
              <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider mb-1">{product.category}</p>
              <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition mb-1">{product.name}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">
                  ${product.discountPrice || product.basePrice}
                </span>
                {product.discountPrice && (
                  <span className="text-sm text-gray-400 line-through">${product.basePrice}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Spotlight */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Electronics', 'Fashion', 'Home', 'Beauty'].map((cat, i) => (
              <div key={cat} className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  src={`https://picsum.photos/seed/${cat}/800/800`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  alt={cat}
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">{cat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
