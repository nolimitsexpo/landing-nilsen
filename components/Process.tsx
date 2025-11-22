
import React from 'react';
import { ClipboardList, Leaf, Hammer, Smile } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Rencontre & Conception",
      description: "Tout commence chez vous. Nous étudions vos espaces et votre mode de vie pour imaginer un projet résidentiel unique qui vous ressemble.",
      icon: <ClipboardList className="w-6 h-6 text-stone-700" />
    },
    {
      id: 2,
      title: "Sélection Naturelle",
      description: "Nos architectes sélectionnent des matériaux nobles, durables et biosourcés (bois, pierre, chaux) pour une esthétique saine et intemporelle.",
      icon: <Leaf className="w-6 h-6 text-nature" />
    },
    {
      id: 3,
      title: "Réalisation Expert",
      description: "Nos artisans partenaires, experts en rénovation, réalisent les travaux avec soin, dans le respect strict des délais et de votre tranquillité.",
      icon: <Hammer className="w-6 h-6 text-stone-700" />
    },
    {
      id: 4,
      title: "Livraison & Harmonie",
      description: "Une réception de chantier rigoureuse pour des finitions parfaites. Il ne vous reste plus qu'à profiter de votre nouvel intérieur.",
      icon: <Smile className="w-6 h-6 text-stone-700" />
    }
  ];

  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Notre Méthode</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">Un processus serein, étape par étape</h3>
          <p className="text-stone-500 leading-relaxed">
            Pour les particuliers, la rénovation doit être une expérience fluide. Nous vous accompagnons de A à Z avec une transparence totale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-stone-200 -z-10 transform translate-y-4"></div>

          {steps.map((step, index) => (
            <div key={step.id} className="relative bg-white lg:bg-transparent p-8 lg:p-0 rounded-2xl shadow-sm lg:shadow-none border lg:border-none border-stone-200">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-stone-100 flex items-center justify-center shadow-sm mb-6 relative z-10">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-wood text-white text-xs font-bold flex items-center justify-center rounded-full">
                    {step.id}
                  </div>
                </div>
                <h4 className="text-xl font-serif font-medium text-stone-800 mb-3">{step.title}</h4>
                <p className="text-sm text-stone-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
