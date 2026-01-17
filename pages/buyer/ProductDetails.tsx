
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Check, ShieldCheck, Truck, RefreshCw, AlertTriangle } from 'lucide-react';
import { ProductVariant } from '../../types';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useData();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(product?.variants[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <div className="p-12 text-center">Product not found.</div>;

  const handleAddToCart = () => {
    if (selectedVariant) {
      addToCart(product, selectedVariant, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 shadow-inner">
            <img 
              src={product.images[0]} 
              className="w-full h-full object-cover"
              alt={product.name}
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-indigo-600 transition">
                <img src={img} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-indigo-600 font-semibold uppercase tracking-widest text-xs block mb-2">{product.category}</span>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
            <div className="flex items-center space-x-2 text-sm mb-4">
              <span className="text-gray-500">Sold by</span>
              <span className="text-indigo-600 font-bold hover:underline cursor-pointer">{product.sellerName}</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                ${selectedVariant ? selectedVariant.price : product.basePrice}
              </span>
              {(product.discountPrice && !selectedVariant) && (
                <span className="text-xl text-gray-400 line-through">${product.basePrice}</span>
              )}
            </div>
          </div>

          <div className="border-t border-b py-6 my-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Choose Variant</h3>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                    selectedVariant?.id === variant.id 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="mt-auto space-y-6">
            <div className="flex items-center space-x-6">
              <div className="flex items-center border rounded-xl overflow-hidden h-12">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-2 hover:bg-gray-100 border-r"
                >-</button>
                <span className="px-6 font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-2 hover:bg-gray-100 border-l"
                >+</button>
              </div>
              
              <div className="flex-grow">
                {selectedVariant && selectedVariant.stock <= 5 && selectedVariant.stock > 0 && (
                  <p className="text-xs text-amber-600 flex items-center mb-1">
                    <AlertTriangle size={12} className="mr-1" /> Only {selectedVariant.stock} left in stock!
                  </p>
                )}
                {selectedVariant && selectedVariant.stock === 0 ? (
                  <button disabled className="w-full bg-gray-200 text-gray-500 py-4 rounded-xl font-bold cursor-not-allowed">
                    Out of Stock
                  </button>
                ) : (
                  <button 
                    onClick={handleAddToCart}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center transition-all ${
                      added ? 'bg-green-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {added ? <><Check className="mr-2" size={20} /> Added to Cart</> : <><ShoppingCart className="mr-2" size={20} /> Add to Cart</>}
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <Truck size={18} className="text-indigo-600" />
                <span>Express Delivery Available</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <RefreshCw size={18} className="text-indigo-600" />
                <span>30-Day Easy Return</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <ShieldCheck size={18} className="text-indigo-600" />
                <span>Secure Payment Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
