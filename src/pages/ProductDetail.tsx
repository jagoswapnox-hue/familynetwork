import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, Heart, Share2, Plus, Minus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = React.useState<Product | null>(null);
  const [quantity, setQuantity] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    fetch(`/api/products/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setIsLoading(false);
      })
      .catch(() => {
        navigate('/shop');
      });
  }, [slug, navigate]);

  if (isLoading || !product) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-100">
            <img 
              src={product.image || `https://picsum.photos/seed/${product.slug}/800/800`} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-100 cursor-pointer hover:border-brand-green transition-colors">
                <img src={`https://picsum.photos/seed/${product.slug}-${i}/200/200`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            <p className="text-brand-green font-bold uppercase tracking-wider mb-2">{product.category_name || 'Rural Product'}</p>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 4 ? 'text-brand-gold fill-brand-gold' : 'text-slate-200'}`} />
                ))}
                <span className="text-sm text-slate-500 ml-2">(128 Reviews)</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-sm text-emerald-600 font-medium">In Stock ({product.stock})</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-4xl font-bold text-brand-green">৳{product.discount_price || product.price}</span>
            {product.discount_price && (
              <span className="text-xl text-slate-400 line-through">৳{product.price}</span>
            )}
            {product.discount_price && (
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">
                Save ৳{product.price - product.discount_price}
              </span>
            )}
          </div>

          <p className="text-slate-600 leading-relaxed text-lg">
            {product.description || 'This premium product is sourced directly from rural artisans and farmers of Bangladesh. We ensure 100% authenticity and quality for your family.'}
          </p>

          <div className="pt-6 border-t border-slate-100 space-y-6">
            <div className="flex items-center space-x-6">
              <div className="flex items-center border border-slate-200 rounded-full p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 btn-primary h-12 flex items-center justify-center space-x-2 shadow-xl shadow-brand-green/20"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
              <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
                <Heart className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <ShieldCheck className="w-6 h-6 text-brand-green" />
                <span className="text-xs font-medium text-slate-700">100% Authentic</span>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Truck className="w-6 h-6 text-brand-green" />
                <span className="text-xs font-medium text-slate-700">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <RotateCcw className="w-6 h-6 text-brand-green" />
                <span className="text-xs font-medium text-slate-700">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
