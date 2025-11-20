import React from 'react';
import { Utensils, BookOpen, Activity, Leaf, Shield, Music } from 'lucide-react';

const amenitiesList = [
  {
    name: 'Satvic Dining Hall',
    description: 'Nutritious, freshly prepared vegetarian meals tailored for senior health requirements.',
    icon: Utensils,
  },
  {
    name: 'Vedic Library',
    description: 'A quiet space filled with spiritual texts, scriptures, and comfortable reading nooks.',
    icon: BookOpen,
  },
  {
    name: '24/7 Medical Support',
    description: 'On-campus clinic with emergency response systems in every residential unit.',
    icon: Activity,
  },
  {
    name: 'Meditation Gardens',
    description: 'Lush green walkways and dedicated spaces for Yoga and Pranayama amidst nature.',
    icon: Leaf,
  },
  {
    name: 'Secure Campus',
    description: 'Gated community with round-the-clock security and CCTV surveillance for peace of mind.',
    icon: Shield,
  },
  {
    name: 'Bhajan Hall',
    description: 'A majestic hall with excellent acoustics for daily prayers, kirtans, and cultural events.',
    icon: Music,
  },
];

export const Amenities: React.FC = () => {
  return (
    <div className="bg-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-saffron-600 font-semibold tracking-wide uppercase">Facilities</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-stone-900 sm:text-4xl">
            Designed for Comfort & Peace
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {amenitiesList.map((item) => (
            <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <item.icon className="h-8 w-8 text-saffron-500" aria-hidden="true" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <h3 className="text-lg font-medium text-stone-900 truncate">{item.name}</h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-stone-500">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};