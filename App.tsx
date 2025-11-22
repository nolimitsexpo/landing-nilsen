
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { Process } from './components/Process';
import { Philosophy } from './components/Philosophy';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Process />
        <Philosophy />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
};

export default App;
