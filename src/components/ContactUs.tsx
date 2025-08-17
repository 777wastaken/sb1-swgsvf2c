import React, { useState } from 'react';
import { ArrowLeft, Phone, MapPin, Clock, Instagram, MessageCircle, Mail, Send, User, CheckCircle } from 'lucide-react';

interface ContactUsProps {
  onBackToHome: () => void;
}

// Timezone configuration
const TIMEZONE = 'Europe/Belgrade'; // GMT+2 Belgrade timezone
const TIMEZONE_DISPLAY = 'Belgrade Time (GMT+2)';

const ContactUs: React.FC<ContactUsProps> = ({ onBackToHome }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 2000);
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
            <span className="text-amber-400 font-medium tracking-wide uppercase">Contact</span>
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
            GET IN <span className="text-amber-400">TOUCH</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
            Have questions about our services or want to book an appointment? 
            We're here to help you look and feel your absolute best.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Details */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-black text-white mb-8 tracking-tighter uppercase">
                  Contact <span className="text-amber-400">Information</span>
                </h2>
                
                {/* Phone */}
                <div className="flex items-start space-x-6 mb-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center flex-shrink-0">
                    <Phone className="w-8 h-8 text-zinc-950" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">Phone</h3>
                    <p className="text-zinc-400 mb-4 font-light">Call us to book your appointment or ask any questions</p>
                    <a 
                      href="tel:070777990" 
                      className="text-3xl font-black text-amber-400 hover:text-amber-300 transition-colors tracking-tight"
                    >
                      070 777 990
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-6 mb-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-zinc-700 to-zinc-600 rounded-none flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-8 h-8 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">Location</h3>
                    <p className="text-zinc-400 mb-4 font-light">Visit us at our premium barbershop</p>
                    <p className="text-xl font-black text-white tracking-tight">
                      SORA 33A, 1215 MEDVODE
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-6 mb-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-none flex items-center justify-center flex-shrink-0">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">Hours</h3>
                    <div className="space-y-2 text-zinc-400 font-light">
                      <p><span className="font-medium text-white">MON - WED:</span> 12:00 PM - 5:00 PM</p>
                      <p><span className="font-medium text-white">THU - FRI:</span> Closed</p>
                      <p><span className="font-medium text-white">SATURDAY:</span> 9:15 AM - 6:00 PM</p>
                      <p><span className="font-medium text-white">SUNDAY:</span> 9:30 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-pink-500 rounded-none flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-3 tracking-tight uppercase">Follow Us</h3>
                    <p className="text-zinc-400 mb-6 font-light">Stay updated with our latest work and offers</p>
                    <div className="flex items-center space-x-4">
                      <a 
                        href="https://www.instagram.com/zupnecuts?igsh=MWRqanVpdzZvZzllYQ%3D%3D&utm_source=qr" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-gradient-to-r from-pink-600 to-pink-500 text-white px-6 py-3 rounded-none hover:from-pink-500 hover:to-pink-400 transition-all duration-300 transform hover:scale-105 shadow-lg font-black tracking-wider uppercase text-sm"
                      >
                        <Instagram className="w-5 h-5" />
                        <span>@zupnecuts</span>
                      </a>
                      <a 
                        href="https://www.tiktok.com/@byzupnecuts?_t=ZN-8xNAbW87AE2&_r=1" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-zinc-950 text-amber-400 border-2 border-amber-400 px-6 py-3 rounded-none hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105 shadow-lg font-black tracking-wider uppercase text-sm"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                        </svg>
                        <span>@byzupnecuts</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-black text-white mb-8 tracking-tighter uppercase">
                  Send Us A <span className="text-amber-400">Message</span>
                </h2>
                
                {isSubmitted ? (
                  <div className="bg-zinc-900 border-2 border-amber-400 p-12 text-center">
                    <CheckCircle className="w-16 h-16 text-amber-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">Message Sent!</h3>
                    <p className="text-zinc-400 font-light mb-8">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-8 py-3 rounded-none font-black tracking-wider uppercase text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-300"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                          <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className={`w-full pl-12 pr-4 py-4 bg-zinc-900 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                              errors.name ? 'border-red-500' : 'border-zinc-700'
                            }`}
                            placeholder="Enter your full name"
                            disabled={isSubmitting}
                          />
                        </div>
                        {errors.name && (
                          <p className="text-red-400 text-sm mt-1 font-light">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                          <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className={`w-full pl-12 pr-4 py-4 bg-zinc-900 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                              errors.email ? 'border-red-500' : 'border-zinc-700'
                            }`}
                            placeholder="Enter your email address"
                            disabled={isSubmitting}
                          />
                        </div>
                        {errors.email && (
                          <p className="text-red-400 text-sm mt-1 font-light">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Phone & Subject Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                          <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className={`w-full pl-12 pr-4 py-4 bg-zinc-900 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                              errors.phone ? 'border-red-500' : 'border-zinc-700'
                            }`}
                            placeholder="Enter your phone number"
                            disabled={isSubmitting}
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-red-400 text-sm mt-1 font-light">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          className={`w-full px-4 py-4 bg-zinc-900 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white ${
                            errors.subject ? 'border-red-500' : 'border-zinc-700'
                          }`}
                          disabled={isSubmitting}
                        >
                          <option value="">Select a subject</option>
                          <option value="booking">Booking Inquiry</option>
                          <option value="services">Service Questions</option>
                          <option value="pricing">Pricing Information</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && (
                          <p className="text-red-400 text-sm mt-1 font-light">{errors.subject}</p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        rows={6}
                        className={`w-full px-4 py-4 bg-zinc-900 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors resize-none font-light text-white placeholder-zinc-500 ${
                          errors.message ? 'border-red-500' : 'border-zinc-700'
                        }`}
                        placeholder="Tell us how we can help you..."
                        maxLength={1000}
                        disabled={isSubmitting}
                      />
                      <div className="flex justify-between items-center mt-2">
                        {errors.message ? (
                          <p className="text-red-400 text-sm font-light">{errors.message}</p>
                        ) : (
                          <p className="text-zinc-500 text-sm font-light">
                            {formData.message.length}/1000 characters
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 py-4 px-8 rounded-none font-black tracking-wider uppercase text-lg hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-zinc-950 mr-3"></div>
                          Sending Message...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </div>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-amber-400/10 to-amber-500/10 border-2 border-amber-400/20 rounded-none p-8">
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 text-amber-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">Quick Contact</h3>
                  <p className="text-zinc-300 mb-8 font-light">
                    Need immediate assistance? Give us a call or send us a message on Instagram.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a 
                      href="tel:070777990"
                      className="bg-amber-400 text-zinc-950 px-8 py-4 rounded-none font-black tracking-wider uppercase text-sm hover:bg-amber-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Call Now
                    </a>
                    <a 
                      href="https://www.instagram.com/zupnecuts?igsh=MWRqanVpdzZvZzllYQ%3D%3D&utm_source=qr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-zinc-950 text-amber-400 border-2 border-amber-400 px-8 py-4 rounded-none font-black tracking-wider uppercase text-sm hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Message Us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-black text-white mb-8 tracking-tighter uppercase">
                  Find <span className="text-amber-400">Us</span>
                </h2>
                <div className="bg-zinc-900 border-2 border-zinc-800 p-2 hover:border-amber-400 transition-colors duration-300">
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

              {/* Directions */}
              <div className="bg-zinc-900 border-2 border-zinc-800 p-8">
                <h3 className="text-xl font-black text-white mb-6 tracking-tight uppercase">Getting Here</h3>
                <div className="space-y-4 text-zinc-400 font-light">
                  <div className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 flex-shrink-0"></span>
                    <p>Located in the heart of Medvode, easily accessible by car or public transport</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 flex-shrink-0"></span>
                    <p>Free parking available on-site for all clients</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-amber-400 rounded-none mt-2 flex-shrink-0"></span>
                    <p>Just 15 minutes from Ljubljana city center</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 tracking-tighter">
            READY TO EXPERIENCE EXCELLENCE?
          </h2>
          <p className="text-xl mb-12 font-medium tracking-wide opacity-90">
            Book your appointment today and discover why we're Medvode's premier barbershop
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="bg-zinc-950 text-amber-400 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:bg-zinc-900 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Book Appointment
            </button>
            <a 
              href="tel:070777990"
              className="flex items-center space-x-2 text-zinc-950 hover:text-zinc-800 transition-colors font-medium tracking-wide uppercase"
            >
              <Phone className="w-5 h-5" />
              <span>070 777 990</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;