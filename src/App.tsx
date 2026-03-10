import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { DatabaseProvider } from './context/DatabaseContext';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { HowItWorks } from './pages/HowItWorks';
import { IncomeSystem } from './pages/IncomeSystem';
import { ActionPlan } from './pages/ActionPlan';
import { Training } from './pages/Training';
import { SuccessStories } from './pages/SuccessStories';
import { FAQ } from './pages/FAQ';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <DatabaseProvider>
          <AuthProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/how-it-works" element={<HowItWorks />} />
                  <Route path="/income-system" element={<IncomeSystem />} />
                  <Route path="/action-plan" element={<ActionPlan />} />
                  <Route path="/training" element={<Training />} />
                  <Route path="/success-stories" element={<SuccessStories />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </main>
              <Footer />
              <Toaster position="bottom-right" />
            </div>
          </CartProvider>
        </AuthProvider>
      </DatabaseProvider>
    </LanguageProvider>
  </BrowserRouter>
  );
}
