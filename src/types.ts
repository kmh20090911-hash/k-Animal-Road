export type EndangeredStatus = 'stable' | 'vulnerable' | 'endangered';

export interface Animal {
  id: string;
  name: string;
  species: string;
  region: string[];
  habitat: string;
  features: string;
  intro: string;
  description: string;
  environmentalMessage: string;
  status: EndangeredStatus;
  image: string;
}

export interface Region {
  id: string;
  name: string;
  animals: string[];
  path: string; // SVG path
}
