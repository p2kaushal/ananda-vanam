import React from 'react';
import { Flower } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Flower className="h-8 w-8 text-saffron-500" />
              <span className="ml-2 text-2xl font-serif font-bold text-stone-100">
                Ananda Vanam
              </span>
            </div>
            <p className="max-w-xs text-stone-400 leading-relaxed">
              A sanctuary for senior citizens in Pune, fostering a life of dignity, devotion, and community.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-stone-100 tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-saffron-400 transition-colors">Home</a></li>
              <li><a href="#philosophy" className="hover:text-saffron-400 transition-colors">Philosophy</a></li>
              <li><a href="#amenities" className="hover:text-saffron-400 transition-colors">Amenities</a></li>
              <li><a href="#contact" className="hover:text-saffron-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-100 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-stone-800 text-center">
          <p className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} Ananda Vanam Pune. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};