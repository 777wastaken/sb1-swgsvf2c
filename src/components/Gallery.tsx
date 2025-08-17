import React, { useState } from 'react';
import { ArrowLeft, Scissors, User, Zap, Star, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryProps {
  onBackToHome: () => void;
}

const Gallery: React.FC<GalleryProps> = ({ onBackToHome }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cuts' | 'fades' | 'beards' | 'transformations'>('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Sample gallery data - in a real app, this would come from a database
  const galleryItems = [
    { id: 1, category: 'cuts', title: 'Classic Gentleman Cut', description: 'Timeless style with modern precision' },
    { id: 2, category: 'fades', title: 'Skin Fade Perfection', description: 'Seamless blend from skin to length' },
    { id: 3, category: 'beards', title: 'Beard Sculpting', description: 'Defined lines and perfect shape' },
    { id: 4, category: 'transformations', title: 'Complete Makeover', description: 'Before and after transformation' },
    { id: 5, category: 'cuts', title: 'Modern Textured Cut', description: 'Contemporary style with movement' },
    { id: 6, category: 'fades', title: 'High Fade Precision', description: 'Sharp contrast and clean lines' },
    { id: 7, category: 'beards', title: 'Full Beard Styling', description: 'Complete beard transformation' },
    { id: 8, category: 'transformations', title: 'Style Evolution', description: 'From ordinary to extraordinary' },
    { id: 9, category: 'cuts', title: 'Business Professional', description: 'Corporate-ready styling' },
    { id: 10, category: 'fades', title: 'Mid Fade Excellence', description: 'Perfect balance and proportion' },
    { id: 11, category: 'beards', title: 'Mustache Artistry', description: 'Precision mustache styling' },
    { id: 12, category: 'transformations', title: 'Color Transformation', description: 'Bold bleaching results' }
  ];

  const categories = [
    { id: 'all', name: 'All Work', icon: Star },
    { id: 'cuts', name: 'Haircuts', icon: Scissors },
    { id: 'fades', name: 'Fades', icon: Zap },
    { id: 'beards', name: 'Beards', icon: User },
    { id: 'transformations', name: 'Transformations', icon: Star }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredItems.length - 1 : selectedImage - 1);
    }
  };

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
            <span className="text-amber-400 font-medium tracking-wide uppercase">Gallery</span>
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
            OUR <span className="text-amber-400">PORTFOLIO</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
            Witness the artistry and precision that goes into every cut. 
            Each image tells a story of transformation and excellence.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id as any)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-none font-black tracking-wider uppercase text-sm transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 shadow-lg'
                      : 'bg-zinc-800 text-zinc-300 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square bg-zinc-900 border-2 border-zinc-800 hover:border-amber-400 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Placeholder for actual image */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 group-hover:from-zinc-700 group-hover:to-zinc-800 transition-all duration-300">
                  <Scissors className="w-12 h-12 text-zinc-600 group-hover:text-amber-400 transition-colors duration-300" />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-75 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-4">
                    <h3 className="text-white font-black tracking-tight uppercase text-sm mb-2">
                      {item.title}
                    </h3>
                    <p className="text-amber-400 text-xs font-light tracking-wide">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-amber-400 text-zinc-950 px-2 py-1 rounded-none text-xs font-black tracking-wider uppercase">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <Scissors className="w-16 h-16 text-zinc-600 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-zinc-400 mb-2 tracking-tight uppercase">No Work Found</h3>
              <p className="text-zinc-500 font-light">
                No gallery items found for the selected category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50">
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 transition-colors z-10"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 transition-colors z-10"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Image */}
            <div className="aspect-square bg-zinc-900 border-2 border-amber-400 flex items-center justify-center">
              <div className="text-center">
                <Scissors className="w-24 h-24 text-amber-400 mx-auto mb-4" />
                <h3 className="text-2xl font-black text-white tracking-tight uppercase mb-2">
                  {filteredItems[selectedImage]?.title}
                </h3>
                <p className="text-amber-400 font-light tracking-wide">
                  {filteredItems[selectedImage]?.description}
                </p>
              </div>
            </div>

            {/* Image Counter */}
            <div className="text-center mt-4">
              <span className="text-white font-medium tracking-wide">
                {selectedImage + 1} of {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-white mb-6 tracking-tighter">
            WANT TO BE <span className="text-amber-400">FEATURED?</span>
          </h2>
          <p className="text-xl text-zinc-300 mb-12 font-light tracking-wide">
            Book your appointment and become part of our portfolio of excellence
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Book Your Cut
            </button>
            <button
              onClick={onBackToHome}
              className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors font-medium tracking-wide uppercase"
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

export default Gallery;