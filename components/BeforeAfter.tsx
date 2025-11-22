
import React, { useState, useRef, useEffect } from 'react';
import { Project, ProjectCategory } from '../types';
import { ArrowRight, MoveHorizontal } from 'lucide-react';

// --- Comparison Slider Sub-Component ---
interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
  alt: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ beforeImage, afterImage, alt }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => setIsResizing(true);
  const handleMouseUp = () => setIsResizing(false);
  
  // Handle touch/mouse move for the slider
  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isResizing) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  // Native input range approach for better accessibility and smoother touch handling across devices
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden rounded-xl shadow-lg bg-stone-200 select-none group"
    >
      {/* Before Image (Background) */}
      <img 
        src={beforeImage} 
        alt={`Avant ${alt}`} 
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      
      {/* Label Before */}
      <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm z-10 pointer-events-none">
        AVANT
      </div>

      {/* After Image (Foreground - Clipped) */}
      <img 
        src={afterImage} 
        alt={`Après ${alt}`} 
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        draggable={false}
      />

      {/* Label After */}
      <div className="absolute top-4 right-4 bg-nature/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm z-10 pointer-events-none">
        APRÈS
      </div>

      {/* Slider Handle Line */}
      <div 
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle Button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-wood-dark border-2 border-wood/20">
          <MoveHorizontal size={16} />
        </div>
      </div>

      {/* Invisible Range Input for Interaction */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleInputChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        aria-label="Slider de comparaison avant après"
      />
    </div>
  );
};

// --- Main Gallery Component ---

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

  const categories: { id: ProjectCategory; label: string }[] = [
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
            Découvrez comment nous transformons des espaces ordinaires en lieux de vie exceptionnels. 
            Glissez le curseur sur les images pour révéler la métamorphose.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? 'bg-stone-800 text-white border-stone-800 shadow-md'
                    : 'bg-white text-stone-500 border-stone-200 hover:border-wood hover:text-wood'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {filteredProjects.map((project) => (
            <div key={project.id} className="flex flex-col gap-4 animate-fade-in-up">
              <ComparisonSlider 
                beforeImage={project.imageBefore} 
                afterImage={project.imageAfter} 
                alt={project.title}
              />
              <div className="space-y-2 px-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-wood uppercase">
                    {project.categoryLabel}
                  </span>
                </div>
                <h4 className="text-2xl font-serif text-stone-800">{project.title}</h4>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-stone-400">
            Aucun projet trouvé dans cette catégorie pour le moment.
          </div>
        )}

        <div className="mt-16 text-center">
            <a href="#contact" className="inline-flex items-center gap-2 text-stone-800 font-medium hover:text-wood transition-colors border-b border-stone-800 hover:border-wood pb-0.5">
                Démarrer votre projet de rénovation <ArrowRight size={18} />
            </a>
        </div>
      </div>
    </section>
  );
};
