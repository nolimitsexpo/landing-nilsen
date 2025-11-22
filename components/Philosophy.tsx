import React from 'react';
import { Leaf, Recycle, Ruler, Award } from 'lucide-react';
import { MaterialFeature } from '../types';

const features: MaterialFeature[] = [
  {
    id: 'natural',
    title: 'Matériaux Naturels',
    description: 'Nous privilégions le bois, la pierre et les fibres naturelles pour un intérieur sain et chaleureux.',
    icon: <Leaf className="w-8 h-8 text-nature-dark" />
  },
  {
    id: 'sustainable',
    title: 'Durables & Recyclables',
    description: 'Une démarche éco-responsable avec des produits sourcés localement et recyclables.',
    icon: <Recycle className="w-8 h-8 text-nature-dark" />
  },
  {
    id: 'custom',
    title: 'Solutions Sur-mesure',
    description: 'Chaque maison est unique. Nos menuiseries et aménagements sont dessinés pour vous.',
    icon: <Ruler className="w-8 h-8 text-nature-dark" />
  },
  {
    id: 'design',
    title: 'Design Européen',
    description: 'Une esthétique moderne, épurée et intemporelle inspirée des grands designers.',
    icon: <Award className="w-8 h-8 text-nature-dark" />
  }
];

export const Philosophy: React.FC = () => {
  return (
    <section id="materiaux" className="py-20 bg-nature-light/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Text Content */}
            <div className="lg:w-1/2">
                <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Notre Philosophie</h2>
                <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
                    L'élégance durable au cœur de votre habitat
                </h3>
                <p className="text-stone-600 leading-relaxed mb-8">
                    Chez Nilsen, nous croyons qu'une rénovation réussie ne se limite pas à l'esthétique. 
                    C'est un équilibre subtil entre respect de l'environnement, confort thermique et beauté des matières brutes.
                    Nous sélectionnons rigoureusement nos partenaires pour vous offrir le meilleur du design européen.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {features.map((feature) => (
                        <div key={feature.id} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-stone-100/50">
                            <div className="bg-nature-light p-3 rounded-full shrink-0">
                                {feature.icon}
                            </div>
                            <div>
                                <h4 className="font-serif font-medium text-stone-900 mb-1">{feature.title}</h4>
                                <p className="text-xs text-stone-500 leading-relaxed">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Image Collage */}
            <div className="lg:w-1/2 relative h-[500px] w-full hidden md:block">
                <div className="absolute top-0 right-0 w-3/4 h-3/4 rounded-2xl overflow-hidden shadow-xl z-10">
                    <img 
                        src="https://picsum.photos/id/250/800/800" 
                        alt="Texture bois" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>
                <div className="absolute bottom-0 left-0 w-2/3 h-2/3 rounded-2xl overflow-hidden shadow-xl border-8 border-stone-50 z-20">
                    <img 
                        src="https://picsum.photos/id/1082/600/600" 
                        alt="Détail pierre" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-wood/20 rounded-full blur-2xl z-0"></div>
            </div>
        </div>
      </div>
    </section>
  );
};