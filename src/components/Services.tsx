import React, { useState } from 'react';
import { ArrowLeft, Scissors, User, Zap, Star, Clock, Award, Shield, ChevronRight } from 'lucide-react';

interface ServicesProps {
  onBackToHome: () => void;
}

const Services: React.FC<ServicesProps> = ({ onBackToHome }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cuts' | 'grooming' | 'premium'>('all');

  const services = [
    {
      id: '1',
      name: 'VIP Unlimited Haircuts',
      category: 'premium',
      price: 30,
      originalPrice: 60,
      duration: 'Monthly Access',
      description: 'Never worry about your style again! Unlimited premium cuts for an entire month. Perfect for busy professionals who demand consistent excellence.',
      features: ['Unlimited cuts', 'Priority booking', 'Premium products included', 'Style consultation'],
      popular: true,
      icon: Star
    },
    {
      id: '2',
      name: 'Signature Cut & Fade',
      category: 'cuts',
      price: 18,
      duration: '45 min',
      description: 'Sharp, modern cuts with precision fades that turn heads. Expert blending techniques create seamless transitions for that fresh, professional look.',
      features: ['Consultation', 'Precision cutting', 'Expert fade', 'Style finishing'],
      icon: Scissors
    },
    {
      id: '3',
      name: 'Beard Sculpting',
      category: 'grooming',
      price: 10,
      duration: '20 min',
      description: 'Transform your facial hair into a masterpiece. Expert sculpting that enhances your features and defines your masculine style.',
      features: ['Shape consultation', 'Precision trimming', 'Edge definition', 'Beard oil treatment'],
      icon: User
    },
    {
      id: '4',
      name: 'Hair Transformation',
      category: 'premium',
      price: 30,
      duration: '60 min',
      description: 'Professional bleaching and coloring service for a bold new look. Expert application with premium products for optimal results.',
      features: ['Color consultation', 'Professional bleaching', 'Toning service', 'Hair treatment'],
      icon: Zap
    },
    {
      id: '5',
      name: 'Classic Gentleman\'s Cut',
      category: 'cuts',
      price: 15,
      duration: '30 min',
      description: 'Timeless styles with modern precision. Perfect for the distinguished gentleman who appreciates classic elegance.',
      features: ['Traditional techniques', 'Classic styling', 'Hot towel finish', 'Pomade application'],
      icon: Award
    },
    {
      id: '6',
      name: 'Complete Grooming Package',
      category: 'premium',
      price: 35,
      duration: '75 min',
      description: 'The ultimate grooming experience. Haircut, beard trim, and styling - everything you need to look your absolute best.',
      features: ['Full haircut service', 'Beard trim & shape', 'Hot towel treatment', 'Premium styling products'],
      icon: Shield
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', count: services.length },
    { id: 'cuts', name: 'Haircuts', count: services.filter(s => s.category === 'cuts').length },
    { id: 'grooming', name: 'Grooming', count: services.filter(s => s.category === 'grooming').length },
    { id: 'premium', name: 'Premium', count: services.filter(s => s.category === 'premium').length }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Header */}
      <header className="bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBackToHome}
                className="flex items-center text-zinc-400 hover:text-amber-400 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline font-medium tracking-wide uppercase text-sm">Back</span>
              </button>
              <div className="text-2xl font-black tracking-tighter text-white">
                ZUPNE <span className="text-amber-400">CUTS</span>
              </div>
            </div>
            
            <nav className="flex items-center space-x-6">
              <button
                onClick={onBackToHome}
                className="text-zinc-300 hover:text-amber-400 transition-colors duration-200 font-medium tracking-wide uppercase text-sm"
              >
                Home
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <button
              onClick={onBackToHome}
              className="text-zinc-500 hover:text-amber-400 transition-colors font-medium tracking-wide uppercase"
            >
              Home
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-amber-400 font-medium tracking-wide uppercase">Services</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 tracking-tighter">
            OUR <span className="text-amber-400">SERVICES</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
            Premium barbering services designed to elevate your style and confidence. 
            Each service is crafted with precision and delivered with excellence.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`px-6 py-3 rounded-none font-black tracking-wider uppercase text-sm transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 shadow-lg'
                    : 'bg-zinc-800 text-zinc-300 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="group relative bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2"
                >
                  {service.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-4 py-2 rounded-none text-xs font-black tracking-wider uppercase shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-zinc-950" />
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase group-hover:text-amber-400 transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light min-h-[4rem]">
                      {service.description}
                    </p>
                    
                    {/* Features */}
                    <div className="mb-6">
                      <ul className="space-y-1 text-xs text-zinc-500">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center justify-center">
                            <span className="w-1 h-1 bg-amber-400 rounded-none mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <div className="flex items-center justify-center space-x-2 mb-1">
                        {service.originalPrice && (
                          <span className="text-sm text-zinc-500 line-through">€{service.originalPrice}</span>
                        )}
                        <span className="text-3xl font-black text-amber-400">€{service.price}</span>
                      </div>
                      <span className="text-xs text-zinc-500 tracking-wide uppercase">{service.duration}</span>
                    </div>
                    
                    <button className="w-full bg-zinc-800 text-amber-400 border-2 border-amber-400 py-3 px-4 rounded-none font-black text-sm tracking-wider uppercase hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105">
                      Book Service
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Barber Profiles */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              MEET THE <span className="text-amber-400">MASTERS</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              Our skilled barbers bring years of experience and passion to every cut
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Maks */}
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-48 h-48 mx-auto bg-zinc-800 border-4 border-zinc-700 group-hover:border-amber-400 transition-colors duration-300 overflow-hidden">
                  <img
                    src="/maks.png/image.png"
                    alt="Maks - Master Barber"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-4 py-2 rounded-none text-xs font-black tracking-wider uppercase">
                    Master Barber
                  </span>
                </div>
              </div>
              <h3 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">MAKS</h3>
              <p className="text-amber-400 font-medium tracking-wide uppercase text-sm mb-4">2 Years Experience</p>
              <p className="text-zinc-400 leading-relaxed font-light mb-6">
                Specializes in precision cuts and modern styles. Known for his attention to detail 
                and ability to create the perfect fade every time.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-zinc-800 text-amber-400 px-3 py-1 rounded-none text-xs font-medium tracking-wide uppercase">Precision Cuts</span>
                <span className="bg-zinc-800 text-amber-400 px-3 py-1 rounded-none text-xs font-medium tracking-wide uppercase">Modern Styles</span>
              </div>
            </div>

            {/* Urke */}
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-48 h-48 mx-auto bg-zinc-800 border-4 border-zinc-700 group-hover:border-amber-400 transition-colors duration-300 overflow-hidden">
                  <img
                    src="/urke.png"
                    alt="Urke - Senior Barber"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-4 py-2 rounded-none text-xs font-black tracking-wider uppercase">
                    Senior Barber
                  </span>
                </div>
              </div>
              <h3 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">URKE</h3>
              <p className="text-amber-400 font-medium tracking-wide uppercase text-sm mb-4">1 Year Experience</p>
              <p className="text-zinc-400 leading-relaxed font-light mb-6">
                Expert in classic cuts and beard styling. Brings traditional barbering techniques 
                with a contemporary edge to every service.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-zinc-800 text-amber-400 px-3 py-1 rounded-none text-xs font-medium tracking-wide uppercase">Classic Cuts</span>
                <span className="bg-zinc-800 text-amber-400 px-3 py-1 rounded-none text-xs font-medium tracking-wide uppercase">Beard Styling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Philosophy */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-white mb-8 tracking-tighter">
            TRANSPARENT <span className="text-amber-400">PRICING</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          
          <div className="bg-zinc-900 border-2 border-zinc-800 p-12">
            <p className="text-xl text-zinc-300 leading-relaxed font-light mb-8">
              "Quality should never be a luxury. We believe exceptional barbering should be accessible 
              to every gentleman who values precision and style."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center">
                <Scissors className="w-6 h-6 text-zinc-950" />
              </div>
              <div className="text-left">
                <p className="text-white font-black tracking-tight uppercase">Zupne Cuts Philosophy</p>
                <p className="text-zinc-400 text-sm font-light tracking-wide">Premium quality, honest pricing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 tracking-tighter">
            READY TO ELEVATE YOUR STYLE?
          </h2>
          <p className="text-xl mb-12 font-medium tracking-wide opacity-90">
            Book your appointment today and experience the Zupne Cuts difference
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="bg-zinc-950 text-amber-400 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:bg-zinc-900 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Book Now
            </button>
            <button
              onClick={onBackToHome}
              className="flex items-center space-x-2 text-zinc-950 hover:text-zinc-800 transition-colors font-medium tracking-wide uppercase"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;