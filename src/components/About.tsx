import React from 'react';
import { ArrowLeft, Scissors, Award, Users, Target, Heart, Zap, Star } from 'lucide-react';

interface AboutProps {
  onBackToHome: () => void;
}

// Timezone configuration
const TIMEZONE = 'Europe/Belgrade'; // GMT+2 Belgrade timezone

const About: React.FC<AboutProps> = ({ onBackToHome }) => {
  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Every cut is executed with surgical precision. We believe in perfection down to the smallest detail.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Barbering is not just our profession - it\'s our art. We pour passion into every service we provide.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We never settle for good enough. Excellence is our standard, and we deliver it consistently.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our clients. You\'re not just a customer - you\'re family.'
    }
  ];

  const milestones = [
    { year: '2023', event: 'Zupne Cuts Founded', description: 'Started with a vision to revolutionize barbering in Medvode' },
    { year: '2024', event: 'Team Expansion', description: 'Welcomed skilled barbers Maks and Urke to our growing family' },
    { year: '2024', event: 'VIP Program Launch', description: 'Introduced unlimited monthly cuts for our loyal clients' },
    { year: '2025', event: 'Digital Innovation', description: 'Launched online booking system for seamless appointments' }
  ];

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
            <span className="text-amber-400 font-medium tracking-wide uppercase">About</span>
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
            OUR <span className="text-amber-400">STORY</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
            Where traditional craftsmanship meets modern innovation. 
            Discover the passion and precision behind every cut.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-white mb-8 tracking-tighter">
                OUR <span className="text-amber-400">MISSION</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mb-8"></div>
              <p className="text-xl text-zinc-300 leading-relaxed font-light mb-8">
                To redefine the barbering experience by combining time-honored techniques with modern innovation, 
                creating not just haircuts, but confidence-building transformations.
              </p>
              <p className="text-zinc-400 leading-relaxed font-light mb-8">
                Every gentleman deserves to look and feel his absolute best. We're here to make that happen 
                with precision, passion, and uncompromising attention to detail.
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-zinc-950" />
                </div>
                <div>
                  <p className="text-white font-black tracking-tight uppercase">Excellence in Every Cut</p>
                  <p className="text-zinc-400 text-sm font-light tracking-wide">Since 2023</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-zinc-800 border-4 border-zinc-700 flex items-center justify-center">
                <div className="text-center">
                  <Scissors className="w-24 h-24 text-amber-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-black text-white tracking-tight uppercase mb-2">Craftsmanship</h3>
                  <p className="text-zinc-400 font-light">Where art meets precision</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center">
                <Star className="w-12 h-12 text-zinc-950" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              OUR <span className="text-amber-400">VALUES</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="group text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-10 h-10 text-zinc-950" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-4 tracking-tight uppercase group-hover:text-amber-400 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed font-light">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              OUR <span className="text-amber-400">JOURNEY</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              From humble beginnings to becoming Medvode's premier barbershop
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-400 to-amber-500"></div>

            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-zinc-800 border-2 border-zinc-700 p-6 hover:border-amber-400 transition-colors duration-300">
                      <div className="text-3xl font-black text-amber-400 mb-2 tracking-tighter">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">
                        {milestone.event}
                      </h3>
                      <p className="text-zinc-400 font-light leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none border-4 border-zinc-950"></div>
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              MEET THE <span className="text-amber-400">TEAM</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              The skilled artisans behind every perfect cut
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto">
            {/* Maks */}
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-64 h-64 mx-auto bg-zinc-800 border-4 border-zinc-700 group-hover:border-amber-400 transition-colors duration-300 overflow-hidden">
                  <img
                    src="/maks.png/image.png"
                    alt="Maks - Master Barber"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-6 py-2 rounded-none text-sm font-black tracking-wider uppercase">
                    Master Barber
                  </span>
                </div>
              </div>
              <h3 className="text-4xl font-black text-white mb-2 tracking-tight uppercase">MAKS</h3>
              <p className="text-amber-400 font-medium tracking-wide uppercase text-sm mb-6">2 Years Experience</p>
              <p className="text-zinc-400 leading-relaxed font-light mb-8 max-w-md mx-auto">
                A master of precision cutting and modern styling techniques. Maks brings an artistic eye 
                and technical expertise to every service, ensuring each client leaves feeling confident and sharp.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Precision Cuts</span>
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Modern Styles</span>
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Fade Expert</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Star className="w-5 h-5 text-amber-400 fill-current" />
                <span className="text-white font-black">4.9</span>
                <span className="text-zinc-400 text-sm font-light">Client Rating</span>
              </div>
            </div>

            {/* Urke */}
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-64 h-64 mx-auto bg-zinc-800 border-4 border-zinc-700 group-hover:border-amber-400 transition-colors duration-300 overflow-hidden">
                  <img
                    src="/urke.png"
                    alt="Urke - Senior Barber"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-6 py-2 rounded-none text-sm font-black tracking-wider uppercase">
                    Senior Barber
                  </span>
                </div>
              </div>
              <h3 className="text-4xl font-black text-white mb-2 tracking-tight uppercase">URKE</h3>
              <p className="text-amber-400 font-medium tracking-wide uppercase text-sm mb-6">1 Year Experience</p>
              <p className="text-zinc-400 leading-relaxed font-light mb-8 max-w-md mx-auto">
                Expert in classic barbering techniques with a contemporary edge. Urke's passion for 
                traditional craftsmanship combined with modern trends creates timeless results.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Classic Cuts</span>
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Beard Styling</span>
                <span className="bg-zinc-800 text-amber-400 border border-zinc-700 px-4 py-2 rounded-none text-xs font-medium tracking-wide uppercase">Traditional</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Star className="w-5 h-5 text-amber-400 fill-current" />
                <span className="text-white font-black">4.8</span>
                <span className="text-zinc-400 text-sm font-light">Client Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              WHAT DRIVES <span className="text-amber-400">US</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              The core values that shape every interaction and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="group">
                  <div className="bg-zinc-900 border-2 border-zinc-800 p-8 h-full hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-zinc-950" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-4 tracking-tight uppercase group-hover:text-amber-400 transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed font-light">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tighter">
              OUR <span className="text-amber-400">EVOLUTION</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide">
              Key milestones in our journey to excellence
            </p>
          </div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-center group">
                <div className="flex-1">
                  <div className="bg-zinc-800 border-2 border-zinc-700 p-8 group-hover:border-amber-400 transition-colors duration-300">
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-4xl font-black text-amber-400 mb-2 tracking-tighter">
                          {milestone.year}
                        </div>
                        <div className="w-12 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto"></div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-black text-white mb-3 tracking-tight uppercase group-hover:text-amber-400 transition-colors duration-300">
                          {milestone.event}
                        </h3>
                        <p className="text-zinc-400 leading-relaxed font-light">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 tracking-tighter">
            BECOME PART OF OUR STORY
          </h2>
          <p className="text-xl mb-12 font-medium tracking-wide opacity-90">
            Experience the craftsmanship and passion that defines Zupne Cuts
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="bg-zinc-950 text-amber-400 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:bg-zinc-900 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Book Appointment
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

export default About;