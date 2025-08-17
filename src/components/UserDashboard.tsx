import React, { useState } from 'react';
import { ArrowLeft, Calendar, Phone, MapPin, Mail, Plus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import BookingFlow from './BookingFlow';

interface UserDashboardProps {
  onClose: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ onClose }) => {
  const { user, signOut } = useAuth();
  const [showBookingFlow, setShowBookingFlow] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      onClose();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-zinc-900 border-2 border-zinc-800 rounded-none max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button
                onClick={onClose}
                className="text-zinc-400 hover:text-amber-400 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase">My Dashboard</h1>
                <p className="text-zinc-400 font-light tracking-wide">Welcome back, {user.name}!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowBookingFlow(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-6 py-3 rounded-none font-black tracking-wider uppercase text-sm hover:from-amber-300 hover:to-amber-400 transition-colors"
              >
                Book New
              </button>
              <button
                onClick={handleLogout}
                className="text-zinc-400 hover:text-amber-400 transition-colors font-medium tracking-wider uppercase text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Account Info */}
          <div className="bg-gradient-to-br from-amber-400/10 to-amber-500/10 border-2 border-amber-400/20 rounded-none p-8 mb-12">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center text-zinc-950 font-black text-2xl">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-black text-white tracking-tight uppercase">{user.name}</h2>
                <p className="text-zinc-300 font-light">{user.email}</p>
                {user.phone && (
                  <p className="text-zinc-400 text-sm font-light">{user.phone}</p>
                )}
                <p className="text-sm text-zinc-500 font-light tracking-wide">
                  Member since {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Booking */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-black text-white tracking-tighter uppercase">Book Appointment</h3>
            </div>

            <div className="bg-zinc-800 border-2 border-zinc-700 rounded-none p-16 text-center">
              <Calendar className="w-20 h-20 text-zinc-600 mx-auto mb-8" />
              <h4 className="text-3xl font-black text-zinc-300 mb-4 tracking-tight uppercase">Ready for your next cut?</h4>
              <p className="text-zinc-400 mb-8 max-w-md mx-auto font-light leading-relaxed">
                Book your appointment now and experience premium barbershop services with our skilled barbers.
              </p>
              <button
                onClick={() => setShowBookingFlow(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-12 py-4 rounded-none font-black tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-zinc-950 border-2 border-zinc-800 rounded-none p-8">
            <h3 className="text-xl font-black text-white mb-6 tracking-tight uppercase">Need Help?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-amber-400" />
                  <div>
                    <p className="font-black text-white tracking-tight uppercase">Call Us</p>
                    <a href="tel:070777990" className="text-zinc-300 hover:text-amber-400 transition-colors font-light">
                      070 777 990
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6 text-amber-400" />
                  <div>
                    <p className="font-black text-white tracking-tight uppercase">Visit Us</p>
                    <p className="text-zinc-300 font-light">Sora 33a, 1215 Medvode</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-zinc-800 border border-zinc-700 rounded-none h-32 overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d691.1218368189104!2d14.373029586308427!3d46.14104082764579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477acecfd439aa2f%3A0xc89a19f885d5f4f1!2sSora%2033a%2C%201215%20Medvode!5e0!3m2!1sen!2ssi!4v1755191951407!5m2!1sen!2ssi" 
                  width="100%" 
                  height="100%" 
                  style={{border: 0}} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zupne Cuts Location"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Flow Modal */}
      {showBookingFlow && (
        <BookingFlow 
          onClose={() => setShowBookingFlow(false)}
        />
      )}
    </div>
  );
};

export default UserDashboard;