import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface BookingFlowProps {
  onClose: () => void;
}

// Declare Calendly global type
declare global {
  interface Window {
    Calendly: any;
  }
}

const BookingFlow: React.FC<BookingFlowProps> = ({ onClose }) => {
  const [selectedBarber, setSelectedBarber] = useState<'maks' | 'urke' | null>(null);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  const barbers = [
    {
      id: 'maks',
      name: 'Maks',
      image: '/maks.png/image.png',
      experience: '2 years',
      calendlyUrl: 'https://calendly.com/maks-zupan03/haircut?hide_event_type_details=1&hide_gdpr_banner=1',
      rating: '4.9'
    },
    {
      id: 'urke',
      name: 'Urke',
      image: '/urke.png',
      experience: '1 year',
      calendlyUrl: 'https://calendly.com/svetinauros43/sisanje?hide_event_type_details=1&hide_gdpr_banner=1',
      rating: '4.8'
    }
  ];

  const selectedBarberData = barbers.find(b => b.id === selectedBarber);

  // Load Calendly script and initialize widget
  useEffect(() => {
    const loadCalendly = () => {
      // Check if script already exists
      if (document.querySelector('script[src*="calendly"]')) {
        setCalendlyLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => {
        setCalendlyLoaded(true);
      };
      script.onerror = () => {
        console.error('Failed to load Calendly script');
      };
      document.head.appendChild(script);
    };

    loadCalendly();
  }, []);

  // Initialize Calendly widget when barber is selected and script is loaded
  useEffect(() => {
    if (selectedBarber && calendlyLoaded && selectedBarberData) {
      const container = document.getElementById('calendly-container');
      if (container && window.Calendly) {
        // Clear previous widget
        container.innerHTML = '';
        
        // Initialize new widget
        window.Calendly.initInlineWidget({
          url: selectedBarberData.calendlyUrl,
          parentElement: container,
          prefill: {},
          utm: {},
          // Custom styling to match our dark theme
          styles: {
            height: '700px'
          },
          // Calendly embed parameters for styling
          embedType: 'Inline'
        });
      }
    }
  }, [selectedBarber, calendlyLoaded, selectedBarberData]);

  const handleBarberSelect = (barberId: 'maks' | 'urke') => {
    setSelectedBarber(barberId);
  };

  const handleBackToSelection = () => {
    setSelectedBarber(null);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col z-50">
      {/* Mobile-optimized Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          {selectedBarber ? (
            <button
              onClick={handleBackToSelection}
              className="flex items-center text-zinc-400 hover:text-amber-400 transition-colors min-h-[44px] min-w-[44px] justify-center"
              aria-label="Go back to barber selection"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          ) : (
            <div className="min-h-[44px] min-w-[44px]"></div>
          )}
          
          <div className="text-center flex-1 px-4">
            <h1 className="text-lg sm:text-xl font-black text-white tracking-tight uppercase">
              {selectedBarber ? `Book with ${selectedBarberData?.name}` : 'Choose Your Barber'}
            </h1>
            {selectedBarber && (
              <div className="flex items-center justify-center mt-1">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
                </div>
                <span className="text-xs text-zinc-400 ml-2">Step 2 of 2</span>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-amber-400 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close booking"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        {!selectedBarber ? (
          /* Mobile-optimized Barber Selection */
          <div className="p-4 pb-8">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
                </div>
                <span className="text-xs text-zinc-400 ml-2">Step 1 of 2</span>
              </div>
              <p className="text-zinc-400 font-light text-sm">Select the master craftsman for your transformation</p>
            </div>

            <div className="space-y-4 max-w-md mx-auto">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => handleBarberSelect(barber.id as 'maks' | 'urke')}
                  className="w-full bg-zinc-900 border-2 border-zinc-800 hover:border-amber-400 active:border-amber-300 transition-all duration-200 p-4 text-left group"
                  style={{ minHeight: '44px' }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative flex-shrink-0">
                      <img
                        src={barber.image}
                        alt={`${barber.name} - Barber`}
                        className="w-16 h-16 object-cover border-2 border-zinc-700 group-hover:border-amber-400 transition-colors"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-amber-400 text-zinc-950 text-xs font-black px-1 py-0.5 rounded-none">
                        ★{barber.rating}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">{barber.name}</h3>
                        <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-amber-400 transition-colors flex-shrink-0" />
                      </div>
                      
                      <p className="text-xs text-amber-400 font-medium mb-2 tracking-wide uppercase">
                        {barber.experience} experience
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-6 text-zinc-500 text-xs">
                <div className="flex items-center space-x-1">
                  <Check className="w-4 h-4 text-amber-400" />
                  <span>Instant Booking</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Check className="w-4 h-4 text-amber-400" />
                  <span>Free Cancellation</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Calendly Widget Container */
          <div className="h-full flex flex-col">
            {/* Selected Barber Info */}
            <div className="bg-zinc-900 border-b border-zinc-800 p-4 flex-shrink-0">
              <div className="flex items-center space-x-3 max-w-md mx-auto">
                <img
                  src={selectedBarberData?.image}
                  alt={selectedBarberData?.name}
                  className="w-12 h-12 object-cover border-2 border-amber-400"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-black text-white tracking-tight uppercase">
                    {selectedBarberData?.name}
                  </h2>
                  <p className="text-sm text-zinc-400 font-light">Choose your preferred time</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-amber-400 font-black text-sm">★{selectedBarberData?.rating}</div>
                  <div className="text-xs text-zinc-500">{selectedBarberData?.experience}</div>
                </div>
              </div>
            </div>

            {/* Calendly Container */}
            <div className="flex-1 bg-zinc-950">
              <div 
                id="calendly-container"
                style={{ 
                  minWidth: '320px', 
                  height: '100%',
                  width: '100%',
                  backgroundColor: '#09090b'
                }}
                className="calendly-custom-theme"
              >
                {!calendlyLoaded && (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile-friendly bottom padding for safe area */}
      <div className="h-safe-area-inset-bottom bg-zinc-950"></div>
    </div>
  );
};

export default BookingFlow;