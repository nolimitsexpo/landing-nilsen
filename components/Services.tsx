import React from 'react';
import { Home, Trees, Waves, PaintRoller } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'interior',
    title: 'Rénovation Intérieure',
    description: 'Repensez vos espaces de vie pour plus de confort et de modernité.',
    icon: <Home className="w-6 h-6" />,
    image: 'https://picsum.photos/id/142/800/600', // Living room/light vibes
    details: ['Salon & Séjour', 'Cuisines ouvertes', 'Chambres parentales', 'Salles de bain zen']
  },
  {
    id: 'exterior',
    title: 'Rénovation Extérieure',
    description: 'Prolongez votre espace de vie vers l’extérieur avec élégance.',
    icon: <Trees className="w-6 h-6" />,
    image: 'https://picsum.photos/id/160/800/600', // Looking out, modern
    details: ['Terrasses en bois', 'Jardins paysagers', 'Aménagement extérieur', 'Allées & Clôtures']
  },
  {
    id: 'pool',
    title: 'Espace Piscine',
    description: 'Une oasis de détente intégrée parfaitement à votre jardin.',
    icon: <Waves className="w-6 h-6" />,
    image: 'https://picsum.photos/id/10/800/600', // Nature/Water
    details: ['Modernisation bassins', 'Margelles naturelles', 'Plages immergées', 'Habillages bois/pierre']
  },
  {
    id: 'decor',
    title: 'Peinture & Décoration',
    description: 'La touche finale qui révèle le caractère de votre maison.',
    icon: <PaintRoller className="w-6 h-6" />,
    image: 'https://picsum.photos/id/62/800/600', // Detail oriented
    details: ['Peintures écologiques', 'Enduits décoratifs', 'Papiers peints', 'Harmonie des couleurs']
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-stone-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Notre Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">Des services pensés pour votre bien-être</h3>
            <p className="text-stone-500 leading-relaxed">
                Chez Nilsen, nous prenons en charge l'intégralité de votre projet de rénovation résidentielle. 
                De la conception à la réalisation, nous créons des lieux de vie uniques.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 hover:border-wood/30 flex flex-col h-full">
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors"></div>
                <div className="absolute bottom-4 left-4 bg-white p-2.5 rounded-lg shadow-lg text-wood-dark">
                    {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-xl font-serif font-medium text-stone-800 mb-3 group-hover:text-wood-dark transition-colors">
                    {service.title}
                </h4>
                <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-1">
                    {service.description}
                </p>
                
                <ul className="space-y-2 border-t border-stone-100 pt-4">
                    {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center text-sm text-stone-600">
                            <span className="w-1.5 h-1.5 bg-wood/60 rounded-full mr-2"></span>
                            {detail}
                        </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};