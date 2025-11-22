import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sophie & Marc L.',
    location: 'Bordeaux Caudéran',
    text: 'Nilsen a transformé notre maison des années 80 en un bijou contemporain. L\'équipe a été à l\'écoute et les finitions sont impeccables. Le bois de la terrasse est magnifique.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Jean-Pierre Dubois',
    location: 'Mérignac',
    text: 'Un grand professionnalisme pour la rénovation de notre espace piscine. Les délais ont été respectés et le chantier est resté propre du début à la fin. Je recommande pour les particuliers exigeants.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Claire V.',
    location: 'Pessac',
    text: 'J\'ai fait appel à Nilsen pour refaire ma cuisine et mon salon. Leurs conseils sur les couleurs et les matériaux ont tout changé. C\'est chaleureux et moderne à la fois.',
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
             <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Avis Clients</h2>
             <h3 className="text-3xl md:text-4xl font-serif text-stone-900">Ce que disent nos clients particuliers</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-stone-50 p-8 rounded-2xl border border-stone-100 relative">
              <Quote className="absolute top-6 right-6 text-wood/20 w-10 h-10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-wood fill-wood" />
                ))}
              </div>
              
              <p className="text-stone-600 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-stone-200 pt-4">
                <p className="font-serif font-bold text-stone-900">{testimonial.name}</p>
                <p className="text-xs text-stone-500 uppercase tracking-wide">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};