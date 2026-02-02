
export interface Solution {
  id: string;
  title: string;
  description: string;
  heroImage: string;
  specs: string[];
  features: string[];
}

export interface Project {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
}

export interface Insight {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}
