import React from 'react';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCollection from './components/ProductCollection';
import SoldOutCollection from './components/SoldOutCollection';
import CustomizeCoat from './components/CustomizeCoat';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import AdminDashboard from './components/AdminDashboard';
import ToastContainer from './components/ToastContainer';
import SEOHead from './components/SEOHead';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <StoreProvider>
      <SEOHead />
      <div className="zeeshan-app">
        <Navbar />
        <main>
          <Hero />
          <ProductCollection />
          <SoldOutCollection />
          <CustomizeCoat />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />

        <ProductDetailModal />
        <CartDrawer />
        <AdminDashboard />
        <WhatsAppButton />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
