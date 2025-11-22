
import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types';
import { ArrowRight, MoveHorizontal } from 'lucide-react';

// --- Simplified Slider Component ---
interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
  alt: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ beforeImage, afterImage, alt }) => {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl shadow-lg bg-stone-200 group">
      {/* 1. Before Image (Background) */}
      <img 
        src={beforeImage} 
        alt={`Avant ${alt}`} 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm z-10">
        AVANT
      </div>

      {/* 2. After Image (Foreground - Clipped) */}
      <img 
        src={afterImage} 
        alt={`Après ${alt}`} 
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <div className="absolute top-4 right-4 bg-nature/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm z-10">
        APRÈS
      </div>

      {/* 3. The Slider Handle (Visual only) */}
      <div 
        className="absolute inset-y-0 w-1 bg-white z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-wood-dark border-2 border-wood/20">
          <MoveHorizontal size={16} />
        </div>
      </div>

      {/* 4. The Interaction Layer (Native Range Input) */}
      {/* This invisible input handles all touch/drag logic automatically */}
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        aria-label="Slider avant-après"
      />
    </div>
  );
};

// --- Main Gallery Data & Component ---

const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'Salon Cathédrale',
    category: 'interior',
    categoryLabel: 'Rénovation Intérieure',
    description: 'Création d’une ouverture XXL sur le jardin et pose d’un parquet chêne massif.',
    imageBefore: 'https://picsum.photos/id/201/800/600?grayscale',
    imageAfter: 'https://picsum.photos/id/364/800/600'
  },
  {
    id: 'p2',
    title: 'Cuisine Familiale',
    category: 'interior',
    categoryLabel: 'Rénovation Intérieure',
    description: 'Modernisation complète : îlot central en pierre naturelle et façades en noyer.',
    imageBefore: 'https://picsum.photos/id/449/800/600?grayscale',
    imageAfter: 'https://picsum.photos/id/425/800/600'
  },
  {
    id: 'p3',
    title: 'Oasis Urbaine',
    category: 'pool',
    categoryLabel: 'Espace Piscine',
    description: 'Bassin contemporain avec margelles en travertin et terrasse en bois exotique.',
    imageBefore: 'https://picsum.photos/id/955/800/600?grayscale',
    imageAfter: 'https://picsum.photos/id/738/800/600'
  },
  {
    id: 'p4',
    title: 'Jardin Méditerranéen',
    category: 'exterior',
    categoryLabel: 'Rénovation Extérieure',
    description: 'Aménagement paysager complet, création d\'allées et plantations d\'essences locales.',
    imageBefore: 'https://picsum.photos/id/184/800/600?grayscale',
    imageAfter: 'https://picsum.photos/id/28/800/600'
  },
];

export const BeforeAfter: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = activeCategory === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'all', label: 'Tous les projets' },
    { id: 'interior', label: 'Intérieur' },
    { id: 'exterior', label: 'Extérieur' },
    { id: 'pool', label: 'Piscine' },
  ];

  return (
    <section id="projets" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Galerie Interactive</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">Nos Réalisations Avant / Après</h3>
          <p className="text-stone-500 max-w-2xl mb-8">
            Glissez le curseur sur les images pour révéler la métamorphose.
          </p>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as ProjectCategory)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'bg-white text-stone-500 border-stone-200 hover:border-wood hover:text-wood'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {filteredProjects.map((project) => (
            <div key={project.id} className="flex flex-col gap-4 animate-fade-in-up">
              <ComparisonSlider 
                beforeImage={project.imageBefore} 
                afterImage={project.imageAfter} 
                alt={project.title}
              />
              <div className="px-1">
                <span className="text-xs font-bold tracking-wider text-wood uppercase block mb-1">
                    {project.categoryLabel}
                </span>
                <h4 className="text-2xl font-serif text-stone-800">{project.title}</h4>
                <p className="text-stone-600 text-sm mt-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center py-20 text-stone-400">Aucun projet dans cette catégorie.</p>
        )}

        <div className="mt-16 text-center">
            <a href="#contact" className="inline-flex items-center gap-2 text-stone-800 font-medium hover:text-wood transition-colors border-b border-stone-800 hover:border-wood pb-0.5">
                Démarrer votre projet <ArrowRight size={18} />
            </a>
        </div>
      </div>
    </section>
  );
};
