import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const discount = product.discount_price 
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="card-premium group overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.image || `https://picsum.photos/seed/${product.slug}/400/400`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
            -{discount}%
          </div>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
          <Heart className="w-5 h-5" />
        </button>
        
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={() => addToCart(product)}
            className="w-full btn-primary flex items-center justify-center space-x-2 shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      <div className="p-4">
        <Link to={`/product/${product.slug}`}>
          <p className="text-xs text-brand-green font-semibold uppercase tracking-wider mb-1">
            {product.category_name || 'Rural Product'}
          </p>
          <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-brand-green transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center space-x-1 my-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < 4 ? 'text-brand-gold fill-brand-gold' : 'text-slate-200'}`} />
          ))}
          <span className="text-xs text-slate-400 ml-1">(4.0)</span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-brand-green">
            ৳{product.discount_price || product.price}
          </span>
          {product.discount_price && (
            <span className="text-sm text-slate-400 line-through">
              ৳{product.price}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
