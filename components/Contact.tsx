import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        type: 'Interieur',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Merci ! Votre demande a été prise en compte.');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

  return (
    <section id="contact" className="bg-stone-900 text-stone-300 py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <div className="lg:w-5/12 space-y-8">
                <div>
                    <h2 className="text-sm font-bold tracking-widest text-wood uppercase mb-3">Contactez-nous</h2>
                    <h3 className="text-4xl font-serif text-white mb-6">Parlons de votre projet</h3>
                    <p className="text-stone-400 leading-relaxed">
                        Vous avez un projet de rénovation ? Remplissez le formulaire ou contactez-nous directement. 
                        Nous nous déplaçons pour étudier votre demande (devis gratuit).
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-stone-800 p-3 rounded-lg text-wood">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-stone-500 uppercase font-semibold tracking-wider">Téléphone</p>
                            <a href="tel:0556080141" className="text-white text-lg hover:text-wood transition-colors">05 56 08 01 41</a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                         <div className="bg-stone-800 p-3 rounded-lg text-wood">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-stone-500 uppercase font-semibold tracking-wider">Email</p>
                            <a href="mailto:contact@agencenilsen.fr" className="text-white text-lg hover:text-wood transition-colors">contact@agencenilsen.fr</a>
                        </div>
                    </div>

                     <div className="flex items-start gap-4">
                         <div className="bg-stone-800 p-3 rounded-lg text-wood">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-stone-500 uppercase font-semibold tracking-wider">Zone d'intervention</p>
                            <p className="text-white text-lg">Bordeaux et CUB (Rive Gauche / Rive Droite)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="lg:w-7/12 bg-white rounded-2xl p-8 md:p-10 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-stone-700">Nom complet</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-wood focus:border-transparent outline-none text-stone-800 transition-all bg-stone-50"
                                placeholder="Jean Dupont"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium text-stone-700">Téléphone</label>
                            <input 
                                type="tel" 
                                id="phone" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-wood focus:border-transparent outline-none text-stone-800 transition-all bg-stone-50"
                                placeholder="06 12 34 56 78"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                             <label htmlFor="email" className="text-sm font-medium text-stone-700">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-wood focus:border-transparent outline-none text-stone-800 transition-all bg-stone-50"
                                placeholder="jean@exemple.fr"
                            />
                        </div>
                        <div className="space-y-2">
                             <label htmlFor="type" className="text-sm font-medium text-stone-700">Type de projet</label>
                            <select 
                                id="type" 
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-wood focus:border-transparent outline-none text-stone-800 transition-all bg-stone-50"
                            >
                                <option value="Interieur">Rénovation Intérieure</option>
                                <option value="Exterieur">Rénovation Extérieure</option>
                                <option value="Piscine">Espace Piscine</option>
                                <option value="Decoration">Peinture / Déco</option>
                                <option value="Autre">Autre</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-stone-700">Votre message</label>
                        <textarea 
                            id="message" 
                            name="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-wood focus:border-transparent outline-none text-stone-800 transition-all bg-stone-50"
                            placeholder="Décrivez brièvement votre projet..."
                        ></textarea>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-stone-800 text-white py-4 rounded-lg font-medium text-lg hover:bg-stone-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        <Send size={20} />
                        Envoyer la demande
                    </button>
                </form>
            </div>
        </div>
        
        <div className="border-t border-stone-800 mt-20 pt-8 text-center text-stone-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Agence Nilsen. Tous droits réservés. Mentions légales.</p>
        </div>
      </div>
    </section>
  );
};