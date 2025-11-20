import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-stone-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-saffron-600 font-semibold tracking-wide uppercase">Contact Us</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-stone-900 sm:text-4xl">
            Begin Your Journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Visit Ananda Vanam</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-saffron-600 mt-1 mr-4" />
                <div>
                  <p className="font-medium text-stone-900">Address</p>
                  <p className="text-stone-600">
                    Plot No. 45, Near Baner Hills,<br />
                    Baner-Pashan Link Road,<br />
                    Pune, Maharashtra 411045
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-saffron-600 mr-4" />
                <div>
                  <p className="font-medium text-stone-900">Phone</p>
                  <p className="text-stone-600">+91 20 2456 7890</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="h-6 w-6 text-saffron-600 mr-4" />
                <div>
                  <p className="font-medium text-stone-900">Email</p>
                  <p className="text-stone-600">info@anandavanam-pune.in</p>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="mt-8 h-48 w-full bg-stone-200 rounded-lg overflow-hidden relative">
               <img 
                src="https://picsum.photos/600/300?blur=2" 
                alt="Map location of Baner Pune"
                className="w-full h-full object-cover opacity-80"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="bg-white/80 px-4 py-2 rounded text-stone-800 font-medium shadow-sm">Map View</span>
               </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Request Information</h3>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                 <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Send className="h-8 w-8 text-green-600" />
                 </div>
                 <h4 className="text-xl font-bold text-stone-800">Thank You!</h4>
                 <p className="text-stone-600 mt-2">We have received your inquiry and will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-saffron-500 focus:border-saffron-500"
                    placeholder="I am interested in..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron-500"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};