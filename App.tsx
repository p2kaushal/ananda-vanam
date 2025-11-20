import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Amenities } from './components/Amenities';
import { WisdomCorner } from './components/WisdomCorner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="philosophy">
          <Philosophy />
        </section>
        
        <section id="amenities">
          <Amenities />
        </section>
        
        <section id="wisdom" className="bg-saffron-50">
          <WisdomCorner />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;