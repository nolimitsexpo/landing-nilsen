import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image - Residential Interior */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
            // Using a specific high-quality Picsum ID that resembles a modern interior
            backgroundImage: 'url("https://picsum.photos/id/42/2400/1600")' 
        }}
      >
        <div className="absolute inset-0 bg-stone-900/30 md:bg-stone-900/20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-6 md:px-12 flex flex-col justify-center items-start pt-20">
        <div className="max-w-3xl space-y-6 animate-fade-in-up">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/30">
                <span className="text-stone-50 text-sm tracking-widest uppercase font-medium">Rénovation Premium &bull; Bordeaux</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight">
                Transformez votre maison <br />
                <span className="italic font-light opacity-90">avec Nilsen</span>
            </h1>
            
            <p className="text-lg md:text-xl text-stone-200 font-light max-w-xl leading-relaxed">
                Des solutions de rénovation intérieure et extérieure sur-mesure pour les particuliers. 
                Harmonie, durabilité et design européen.
            </p>

            <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <a 
                    href="#contact" 
                    className="px-8 py-4 bg-white text-stone-900 rounded-lg font-medium hover:bg-stone-100 transition-colors text-center shadow-lg shadow-stone-900/10"
                >
                    Demander un devis gratuit
                </a>
                <a 
                    href="#services" 
                    className="px-8 py-4 bg-transparent border border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors text-center backdrop-blur-sm"
                >
                    Découvrir nos services
                </a>
            </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <a href="#services" aria-label="Scroll down">
            <ArrowDown size={32} />
        </a>
      </div>
    </section>
  );
};