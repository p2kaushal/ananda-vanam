import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-saffron-50 pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl tracking-tight font-serif font-bold text-stone-900 sm:text-5xl md:text-6xl">
              <span className="block">Peaceful Living for</span>
              <span className="block text-saffron-600">The Golden Years</span>
            </h1>
            <p className="mt-4 text-lg text-stone-600 sm:mt-5 sm:text-xl sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Discover Ananda Vanam in Pune. A spiritually rooted community designed exclusively for seniors who seek devotion, community, and comfort.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 lg:justify-start">
              <a href="#contact" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-saffron-600 hover:bg-saffron-700 md:py-4 md:text-lg md:px-10 transition-all shadow-md hover:shadow-lg">
                Schedule a Visit
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#wisdom" className="flex items-center justify-center px-8 py-3 border border-saffron-600 text-base font-medium rounded-full text-saffron-700 bg-white hover:bg-saffron-50 md:py-4 md:text-lg md:px-10 transition-all">
                Daily Wisdom
              </a>
            </div>
          </div>
          <div className="relative lg:ml-10">
            <div className="aspect-w-16 aspect-h-9 rounded-2xl shadow-2xl overflow-hidden">
               <img
                src="https://picsum.photos/800/600?grayscale"
                alt="Seniors enjoying peaceful time in garden"
                className="object-cover w-full h-full transform hover:scale-105 transition-duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-saffron-900/10 mix-blend-multiply"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl hidden md:block max-w-xs">
              <p className="font-serif text-lg italic text-stone-700">"The evening of life brings with it its own lamp."</p>
              <p className="mt-2 text-saffron-600 font-bold">- Joseph Joubert</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};