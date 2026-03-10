import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CreditCard, Truck, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(11, 'Valid phone number is required'),
  address: z.string().min(10, 'Full shipping address is required'),
  paymentMethod: z.enum(['bkash', 'nagad', 'rocket', 'cod']),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      paymentMethod: 'cod'
    }
  });

  const onSubmit = async (data: CheckoutForm) => {
    setIsLoading(true);
    try {
      // In a real app, we would call the API here
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/user/dashboard');
    } catch (err: any) {
      toast.error('Failed to place order');
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Shipping Info */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center">
              <Truck className="w-6 h-6 mr-2 text-brand-green" />
              Shipping Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input {...register('name')} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-green/20 outline-none" />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input {...register('email')} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-green/20 outline-none" />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input {...register('phone')} placeholder="017XXXXXXXX" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-green/20 outline-none" />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Address</label>
                <textarea {...register('address')} rows={3} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-green/20 outline-none" />
                {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center">
              <CreditCard className="w-6 h-6 mr-2 text-brand-green" />
              Payment Method
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'bkash', name: 'bKash', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Bkash_logo.png/1200px-Bkash_logo.png' },
                { id: 'nagad', name: 'Nagad', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Nagad_logo.png/1200px-Nagad_logo.png' },
                { id: 'rocket', name: 'Rocket', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Rocket_logo.png/1200px-Rocket_logo.png' },
                { id: 'cod', name: 'Cash on Delivery', img: 'https://cdn-icons-png.flaticon.com/512/1554/1554401.png' },
              ].map((method) => (
                <label key={method.id} className="relative flex flex-col items-center p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-brand-green has-[:checked]:bg-brand-green/5">
                  <input {...register('paymentMethod')} type="radio" value={method.id} className="hidden" />
                  <img src={method.img} alt={method.name} className="h-8 mb-2 object-contain" referrerPolicy="no-referrer" />
                  <span className="text-xs font-bold text-slate-700">{method.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Order Summary</h3>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded-lg">{item.quantity}x</span>
                    <span className="text-sm font-medium text-slate-700 line-clamp-1">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">৳{(item.discount_price || item.price) * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>৳{totalPrice}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-slate-900">
                <span>Total</span>
                <span>৳{totalPrice}</span>
              </div>
            </div>
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary h-14 flex items-center justify-center space-x-2 shadow-xl shadow-brand-green/20 text-lg"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  <span>Place Order</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
            <div className="flex items-center justify-center space-x-2 text-slate-400 text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure SSL Encrypted Payment</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
