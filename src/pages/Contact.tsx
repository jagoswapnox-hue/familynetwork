import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
        <p className="text-lg text-slate-500">Have questions about our products or want to join as a seller? We're here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0 text-brand-green">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Our Office</h3>
                <p className="text-slate-500 text-sm mt-1">House 12, Road 5, Dhanmondi, Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0 text-brand-green">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Phone</h3>
                <p className="text-slate-500 text-sm mt-1">01407361122</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0 text-brand-green">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Email</h3>
                <p className="text-slate-500 text-sm mt-1">carefamilynetwork@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-green p-8 rounded-3xl text-white space-y-6">
            <h3 className="text-xl font-bold">Live Support</h3>
            <p className="text-brand-gold-light/80 text-sm">Need immediate help? Chat with our support team now.</p>
            <button className="w-full bg-white text-brand-green py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-100 transition-all">
              <MessageCircle className="w-5 h-5" />
              <span>Start Live Chat</span>
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <form className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Your Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
              <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="How can we help?" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none" placeholder="Write your message here..."></textarea>
            </div>
            <button type="submit" className="btn-primary w-full h-14 flex items-center justify-center space-x-2 text-lg shadow-xl shadow-brand-green/20">
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
