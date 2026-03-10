import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Package, Upload, Loader2, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Category } from '../types';
import toast from 'react-hot-toast';

const productSchema = z.object({
  name: z.string().min(3, 'Product name is required'),
  slug: z.string().min(3, 'Slug is required'),
  category_id: z.string().min(1, 'Category is required'),
  description: z.string().min(10, 'Description is required'),
  price: z.string().min(1, 'Price is required'),
  discount_price: z.string().optional(),
  stock: z.string().min(1, 'Stock is required'),
  image: z.string().url('Invalid image URL'),
});

type ProductForm = z.infer<typeof productSchema>;

export const SellerAddProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<ProductForm>();

  React.useEffect(() => {
    fetch('/api/categories').then(res => res.json()).then(setCategories);
  }, []);

  const onSubmit = async (data: ProductForm) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('fn_token') || '';
      await api.postWithAuth('/seller/products', {
        ...data,
        category_id: parseInt(data.category_id),
        price: parseFloat(data.price),
        discount_price: data.discount_price ? parseFloat(data.discount_price) : null,
        stock: parseInt(data.stock)
      }, token);
      toast.success('Product submitted for approval!');
      navigate('/seller/dashboard');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/seller/dashboard" className="flex items-center text-slate-500 hover:text-brand-green mb-8 group">
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Dashboard</span>
      </Link>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl p-8 md:p-12">
        <div className="flex items-center space-x-4 mb-10">
          <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Add New Product</h1>
            <p className="text-slate-500">Fill in the details to list your rural product.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Name</label>
              <input {...register('name')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="e.g. Pure Wild Honey" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Slug (URL Friendly)</label>
              <input {...register('slug')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="pure-wild-honey" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <select {...register('category_id')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none">
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price (৳)</label>
              <input {...register('price')} type="number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Discount Price (৳) - Optional</label>
              <input {...register('discount_price')} type="number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Stock Quantity</label>
              <input {...register('stock')} type="number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Main Image URL</label>
              <input {...register('image')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="https://..." />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Description</label>
              <textarea {...register('description')} rows={5} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="Describe your product in detail..."></textarea>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary h-14 flex items-center justify-center space-x-2 text-lg shadow-xl shadow-brand-green/20"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  <Upload className="w-5 h-5" />
                  <span>Submit Product for Approval</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
