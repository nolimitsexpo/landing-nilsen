
// Fix: Import React to resolve namespace errors for React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  details: string[];
}

export type ProjectCategory = 'all' | 'interior' | 'exterior' | 'pool';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory; // Updated type
  categoryLabel: string;     // Display label
  description: string;
  imageBefore: string;
  imageAfter: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface MaterialFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
