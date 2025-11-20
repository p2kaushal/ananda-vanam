import React from 'react';
import { Heart, Sun, Users } from 'lucide-react';

export const Philosophy: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-saffron-600 font-semibold tracking-wide uppercase">Our Philosophy</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-stone-900 sm:text-4xl">
            Living with Grace and Devotion
          </p>
          <p className="mt-4 max-w-2xl text-xl text-stone-500 mx-auto">
            At Ananda Vanam, we believe retirement is a time for spiritual growth (Adhyatma) and community (Sangha).
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-saffron-100 text-saffron-600 mb-6">
                <Sun className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Satvic Lifestyle</h3>
              <p className="mt-4 text-base text-stone-500">
                Pure vegetarian cuisine prepared with mindfulness, promoting health and clarity of thought for spiritual practices.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-saffron-100 text-saffron-600 mb-6">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Bhakti & Seva</h3>
              <p className="mt-4 text-base text-stone-500">
                Daily Satsangs, meditation sessions, and opportunities for community service to nurture the soul.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-saffron-100 text-saffron-600 mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Community Care</h3>
              <p className="mt-4 text-base text-stone-500">
                A support system of like-minded individuals, ensuring you never feel lonely on your journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};