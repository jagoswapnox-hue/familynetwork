import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { Product, Category } from '../types';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Shop = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = React.useState(true);

  const activeCategory = searchParams.get('category');
  const sortBy = searchParams.get('sort') || 'newest';

  React.useEffect(() => {
    setIsLoading(true);
    Promise.all([
      fetch('/api/products').then(res => res.json()),
      fetch('/api/categories').then(res => res.json())
    ]).then(([productsData, categoriesData]) => {
      setProducts(productsData);
      setCategories(categoriesData);
      setIsLoading(false);
    });
  }, []);

  const filteredProducts = products
    .filter(p => !activeCategory || p.category_name === activeCategory)
    .sort((a, b) => {
      if (sortBy === 'price-low') return (a.discount_price || a.price) - (b.discount_price || b.price);
      if (sortBy === 'price-high') return (b.discount_price || b.price) - (a.discount_price || a.price);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2 text-brand-green" />
              Categories
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setSearchParams({})}
                className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${!activeCategory ? 'bg-brand-green text-white' : 'hover:bg-slate-100 text-slate-600'}`}
              >
                All Products
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSearchParams({ category: cat.name })}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${activeCategory === cat.name ? 'bg-brand-green text-white' : 'hover:bg-slate-100 text-slate-600'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Price Range</h3>
            <div className="space-y-4">
              <input type="range" className="w-full accent-brand-green" min="0" max="10000" />
              <div className="flex justify-between text-sm text-slate-500">
                <span>৳0</span>
                <span>৳10,000+</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <p className="text-slate-500">
              Showing <span className="font-bold text-slate-900">{filteredProducts.length}</span> products
            </p>
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <select 
                  value={sortBy}
                  onChange={(e) => setSearchParams({ ...Object.fromEntries(searchParams), sort: e.target.value })}
                  className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-green/20 w-full"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
              <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                <button className="p-2 bg-slate-100 text-brand-green"><LayoutGrid className="w-5 h-5" /></button>
                <button className="p-2 text-slate-400 hover:bg-slate-50"><List className="w-5 h-5" /></button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-square bg-slate-100 rounded-2xl" />
                  <div className="h-4 bg-slate-100 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No products found in this category.</p>
              <button onClick={() => setSearchParams({})} className="mt-4 text-brand-green font-bold hover:underline">
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
