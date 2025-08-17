import React from 'react';
import { Instagram, Clock, Phone, User, Scissors, X, MapPin, Star, Calendar, ChevronRight, Menu, Award, Shield, Zap } from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import AllReviews from './components/AllReviews';
import ContactUs from './components/ContactUs';
import ReviewManager from './components/ReviewManager';
import BookingFlow from './components/BookingFlow';
import AuthModal from './components/AuthModal';
import UserDashboard from './components/UserDashboard';
import Gallery from './components/Gallery';
import About from './components/About';
import Services from './components/Services';

function App() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = React.useState<'home' | 'services' | 'gallery' | 'about' | 'reviews' | 'contact'>('home');
  const [showBookingFlow, setShowBookingFlow] = React.useState(false);
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [showUserDashboard, setShowUserDashboard] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Legal modal state
  const [activeModal, setActiveModal] = React.useState<'privacy' | 'terms' | null>(null);

  // Load Calendly widget script
  React.useEffect(() => {
    // Add structured data for reviews
    const addReviewStructuredData = () => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Review",
        "itemReviewed": {
          "@type": "HairSalon",
          "name": "Zupne Cuts"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4.9",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Verified Customer"
        },
        "reviewBody": "Excellent service and professional barbers. Highly recommended!"
      });
      document.head.appendChild(script);
    };

    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.head.appendChild(script);

    addReviewStructuredData();

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Listen for navigation to reviews page
  React.useEffect(() => {
    const handleNavigateToReviews = () => {
      setCurrentPage('reviews');
    };

    window.addEventListener('navigateToReviews', handleNavigateToReviews);

    return () => {
      window.removeEventListener('navigateToReviews', handleNavigateToReviews);
    };
  }, []);

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Page routing
  if (currentPage === 'contact') {
    return (
      <>
        <ContactUs onBackToHome={() => setCurrentPage('home')} />
        {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
      </>
    );
  }

  if (currentPage === 'services') {
    return (
      <>
        <Services onBackToHome={() => setCurrentPage('home')} />
        {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
      </>
    );
  }

  if (currentPage === 'gallery') {
    return (
      <>
        <Gallery onBackToHome={() => setCurrentPage('home')} />
        {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
      </>
    );
  }

  if (currentPage === 'about') {
    return (
      <>
        <About onBackToHome={() => setCurrentPage('home')} />
        {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
      </>
    );
  }

  if (currentPage === 'reviews') {
    return (
      <>
        <AllReviews onBackToHome={() => setCurrentPage('home')} />
        {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Header */}
      <header className="bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="text-2xl sm:text-3xl font-black tracking-tighter text-white">
                ZUPNE <span className="text-amber-400">CUTS</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="flex items-center">
              <button 
                onClick={() => setShowBookingFlow(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-4 py-2 sm:px-6 sm:py-3 rounded-none font-black tracking-wider uppercase text-xs sm:text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-200 shadow-lg hover:shadow-amber-400/25 transform hover:scale-105 min-h-[44px] flex items-center"
              >
                Book Now
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-32 flex items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 2px,
                rgba(245, 158, 11, 0.1) 2px,
                rgba(245, 158, 11, 0.1) 4px
              )`
            }}></div>
          </div>

          <div className="text-center px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Main Heading */}
            <div className="mb-16">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-8 leading-none tracking-tighter">
                ZUPNE
                <span className="block text-amber-400 mt-2">CUTS</span>
              </h1>
              <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
            </div>

            {/* Call to Action */}
            <div className="space-y-8">
              <button 
                onClick={() => setShowBookingFlow(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-amber-400/25"
              >
                Book Now
              </button>
              <div className="flex items-center justify-center space-x-8 text-zinc-400">
                <div className="flex items-center space-x-2">
                  <Phone className="w-5 h-5 text-amber-400" />
                  <span className="font-medium tracking-wide">070 777 990</span>
                </div>
                <div className="w-px h-6 bg-zinc-700"></div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  <span className="font-medium tracking-wide">Medvode</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-24 bg-zinc-950 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
                OUR <span className="text-amber-400">SERVICES</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
              <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
                Premium barbering services crafted with precision and passion
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* VIP Unlimited */}
              <div className="group relative bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-4 py-2 rounded-none text-xs font-black tracking-wider uppercase shadow-lg">
                    Most Popular
                  </span>
                </div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Star className="w-8 h-8 text-zinc-950" />
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">
                    VIP Unlimited
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                    Unlimited premium cuts for an entire month. Perfect for professionals who demand consistency.
                  </p>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-center space-x-2 mb-1">
                      <span className="text-sm text-zinc-500 line-through">€60+</span>
                      <span className="text-3xl font-black text-amber-400">€30</span>
                    </div>
                    <span className="text-xs text-amber-400 font-medium tracking-wider uppercase">Monthly Access</span>
                  </div>
                  
                  <button 
                    onClick={() => setShowBookingFlow(true)}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 py-3 px-4 rounded-none font-black text-sm tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Get VIP Access
                  </button>
                </div>
              </div>

              {/* Haircut & Fade */}
              <div className="group bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 bg-zinc-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/haircut & fade icon.png" alt="Haircut & Fade" className="w-full h-full object-cover rounded-full" />
                </div>
                
                <div className="text-center flex flex-col flex-grow">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">
                    Haircut & Fade
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                    Sharp, modern cuts with precision fades that turn heads. Expert blending for lasting style.
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-black text-amber-400">€18</span>
                    <span className="text-xs text-zinc-500 block mt-1 tracking-wide">45 minutes</span>
                  </div>
                  
                  <div className="mt-auto">
                    <button
                    onClick={() => setShowBookingFlow(true)}
                    className="w-full bg-zinc-800 text-amber-400 border-2 border-amber-400 py-3 px-4 rounded-none font-black text-sm tracking-wider uppercase hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105"
                    >
                    Book Cut
                    </button>
                  </div>
                </div>
              </div>

              {/* Beard Trim */}
              <div className="group bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 bg-zinc-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/Beard Trim.webp" alt="Beard Trim" className="w-full h-full object-cover rounded-full" />
                </div>
                
                <div className="text-center flex flex-col flex-grow">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">
                    Beard Trim
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                    Expert sculpting that enhances your features and defines your style.
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-black text-amber-400">€10</span>
                    <span className="text-xs text-zinc-500 block mt-1 tracking-wide">20 minutes</span>
                  </div>
                  
                  <div className="mt-auto">
                    <button
                    onClick={() => setShowBookingFlow(true)}
                    className="w-full bg-zinc-800 text-amber-400 border-2 border-amber-400 py-3 px-4 rounded-none font-black text-sm tracking-wider uppercase hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105"
                    >
                    Perfect Beard
                    </button>
                  </div>
                </div>
              </div>

              {/* Bleaching */}
              <div className="group bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 bg-zinc-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/bleached hair.png" alt="Hair Bleaching" className="w-full h-full object-cover rounded-full" />
                </div>
                
                <div className="text-center flex flex-col flex-grow">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">
                    Hair Bleaching
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                    Professional bleaching service for a bold new look with premium products.
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-black text-amber-400">€30</span>
                    <span className="text-xs text-zinc-500 block mt-1 tracking-wide">60 minutes</span>
                  </div>
                  
                  <div className="mt-auto">
                    <button
                    onClick={() => setShowBookingFlow(true)}
                    className="w-full bg-zinc-800 text-amber-400 border-2 border-amber-400 py-3 px-4 rounded-none font-black text-sm tracking-wider uppercase hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105"
                    >
                    Transform Look
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={() => setShowBookingFlow(true)}
                className="inline-flex items-center bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-8 py-4 rounded-none font-black tracking-wider uppercase text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg group"
              >
                Book Your Service
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
                CLIENT <span className="text-amber-400">TESTIMONIALS</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            </div>

            <div className="mb-12">
              <ReviewManager />
            </div>
          </div>
        </section>

        {/* Location & Contact Section */}
        <section className="py-24 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
                VISIT <span className="text-amber-400">US</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-zinc-950 border-2 border-zinc-800 p-8">
                  <h3 className="text-2xl font-black text-white mb-8 tracking-tight uppercase">Contact Details</h3>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center">
                        <Phone className="w-6 h-6 text-zinc-950" />
                      </div>
                      <div>
                        <p className="font-black text-white tracking-tight uppercase">Call Us</p>
                        <a href="tel:070777990" className="text-2xl font-black text-amber-400 hover:text-amber-300 transition-colors">
                          070 777 990
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-zinc-700 to-zinc-600 rounded-none flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <p className="font-black text-white tracking-tight uppercase">Address</p>
                        <p className="text-xl text-zinc-300 font-medium">Sora 33a, 1215 Medvode</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-zinc-950 border-2 border-zinc-800 p-2 hover:border-amber-400 transition-colors duration-300">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d691.1218368189104!2d14.373029586308427!3d46.14104082764579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477acecfd439aa2f%3A0xc89a19f885d5f4f1!2sSora%2033a%2C%201215%20Medvode!5e0!3m2!1sen!2ssi!4v1755191951407!5m2!1sen!2ssi" 
                  width="100%" 
                  height="400" 
                  style={{border: 0}} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zupne Cuts Location - Sora 33a, 1215 Medvode"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Flow Modal */}
      {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => setShowAuthModal(false)}
        />
      )}

      {/* User Dashboard */}
      {showUserDashboard && user && (
        <UserDashboard
          onClose={() => setShowUserDashboard(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="text-3xl font-black tracking-tighter text-white mb-4">
                ZUPNE <span className="text-amber-400">CUTS</span>
              </div>
              <div className="flex items-center space-x-4 mt-6">
                <a 
                  href="https://www.instagram.com/zupnecuts?igsh=MWRqanVpdzZvZzllYQ%3D%3D&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-zinc-800 border-2 border-zinc-700 rounded-none flex items-center justify-center text-amber-400 hover:bg-amber-400 hover:text-zinc-950 hover:border-amber-400 transition-all duration-200"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="https://www.tiktok.com/@byzupnecuts?_t=ZN-8xNAbW87AE2&_r=1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-zinc-800 border-2 border-zinc-700 rounded-none flex items-center justify-center text-amber-400 hover:bg-amber-400 hover:text-zinc-950 hover:border-amber-400 transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div>
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-amber-400 mr-3" />
                <h3 className="text-lg font-black tracking-tight uppercase text-white">Hours</h3>
              </div>
              <div className="space-y-2 text-zinc-400 font-light">
                <p className="text-zinc-400 font-light tracking-wide">Mon - Wed: 12:00 PM - 5:00 PM</p>
                <p>Thu - Fri: Closed</p>
                <p>Sat: 9:15 AM - 6:00 PM</p>
                <p>Sun: 9:30 AM - 6:00 PM</p>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <div className="flex items-center mb-4">
                <Phone className="w-6 h-6 text-amber-400 mr-3" />
                <h3 className="text-lg font-black tracking-tight uppercase text-white">Contact</h3>
              </div>
              <div className="space-y-2">
                <a 
                  href="tel:070777990"
                  className="text-2xl font-black text-amber-400 hover:text-amber-300 transition-colors block"
                >
                  070 777 990
                </a>
                <p className="text-zinc-400 font-light">Sora 33a, 1215 Medvode</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-zinc-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <p className="text-zinc-500 font-light tracking-wide">
                © 2025 ZUPNE CUTS. ALL RIGHTS RESERVED.
              </p>
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => setActiveModal('privacy')}
                  className="text-zinc-500 hover:text-amber-400 transition-colors text-sm font-medium tracking-wide uppercase"
                >
                  Privacy
                </button>
                <span className="text-zinc-700">|</span>
                <button 
                  onClick={() => setActiveModal('terms')}
                  className="text-zinc-500 hover:text-amber-400 transition-colors text-sm font-medium tracking-wide uppercase"
                >
                  Terms
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modals */}
      {activeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border-2 border-zinc-800 rounded-none max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-amber-400 rounded-none flex items-center justify-center">
                  <span className="text-zinc-950 text-xs font-black">
                    {activeModal === 'privacy' ? 'P' : 'T'}
                  </span>
                </div>
                <h2 className="text-xl font-black text-white tracking-tight uppercase">
                  {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-zinc-400 hover:text-amber-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {activeModal === 'privacy' ? (
                <div className="space-y-6">
                  <div className="text-center border-b border-zinc-800 pb-4">
                    <p className="text-zinc-400">Last Updated: January 2025</p>
                  </div>

                  <div className="prose max-w-none">
                    <p className="text-zinc-300 leading-relaxed mb-6 font-light">
                      At Zupne Cuts, we are committed to protecting your privacy and ensuring the security of your personal information. 
                      This Privacy Policy explains how we collect, use, store, and protect your data when you use our services.
                    </p>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-black text-white mb-3 tracking-tight uppercase">1. Information We Collect</h3>
                        <ul className="space-y-2 text-zinc-300 font-light">
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span><strong className="text-amber-400">Personal Information:</strong> Name, email address, phone number, and appointment preferences</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span><strong className="text-amber-400">Appointment Data:</strong> Service history, preferred barbers, and scheduling information</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span><strong className="text-amber-400">Payment Information:</strong> Billing details and transaction history (processed securely through third-party providers)</span>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-white mb-3 tracking-tight uppercase">2. How We Use Your Information</h3>
                        <ul className="space-y-2 text-zinc-300 font-light">
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Provide and manage our barbershop services</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Process appointments and manage your booking history</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Send appointment confirmations, reminders, and updates</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-zinc-800 border border-zinc-700 rounded-none p-6">
                        <h3 className="text-lg font-black text-white mb-3 tracking-tight uppercase">Contact Us</h3>
                        <div className="space-y-2 text-zinc-300 font-light">
                          <p><strong className="text-amber-400">Phone:</strong> 070 777 990</p>
                          <p><strong className="text-amber-400">Address:</strong> Sora 33a, 1215 Medvode</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center border-b border-zinc-800 pb-4">
                    <p className="text-zinc-400">Last Updated: January 2025</p>
                  </div>

                  <div className="prose max-w-none">
                    <p className="text-zinc-300 leading-relaxed mb-6 font-light">
                      Welcome to Zupne Cuts. These Terms of Service govern your use of our barbershop services and website. 
                      By booking an appointment or using our services, you agree to these terms.
                    </p>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-black text-white mb-3 tracking-tight uppercase">1. Service Description</h3>
                        <p className="text-zinc-300 mb-3 font-light">Zupne Cuts provides professional barbershop services including:</p>
                        <ul className="space-y-2 text-zinc-300 font-light">
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Haircuts and styling services</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Beard trimming and grooming</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 mr-3 flex-shrink-0"></span>
                            <span>Hair bleaching and coloring</span>
                          </li>
                        </ul>
                      </div>

                      <div className="border-2 border-amber-400 rounded-none overflow-hidden bg-amber-400/5">
                        <div className="px-6 py-4 bg-amber-400/10 border-b border-amber-400">
                          <h3 className="text-lg font-black text-white tracking-tight uppercase">Cancellation Policy</h3>
                        </div>
                        <div className="px-6 py-4">
                          <div className="bg-amber-400/10 border border-amber-400 rounded-none p-4 mb-4">
                            <p className="text-amber-400 font-medium">
                              <strong>24-Hour Notice Required:</strong> Clients may cancel or reschedule appointments with 24 hours advance notice.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-zinc-800 border border-zinc-700 rounded-none p-6">
                        <h3 className="text-lg font-black text-white mb-3 tracking-tight uppercase">Questions?</h3>
                        <div className="space-y-2 text-zinc-300 font-light">
                          <p><strong className="text-amber-400">Phone:</strong> 070 777 990</p>
                          <p><strong className="text-amber-400">Address:</strong> Sora 33a, 1215 Medvode</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-zinc-900 border-t border-zinc-800 p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <button
                  onClick={() => setActiveModal(activeModal === 'privacy' ? 'terms' : 'privacy')}
                  className="text-amber-400 hover:text-amber-300 font-medium transition-colors tracking-wide uppercase text-sm"
                >
                  View {activeModal === 'privacy' ? 'Terms' : 'Privacy Policy'}
                </button>
                <button
                  onClick={() => setActiveModal(null)}
                  className="bg-amber-400 text-zinc-950 px-6 py-2 rounded-none font-black tracking-wider uppercase text-sm hover:bg-amber-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;