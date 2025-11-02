export type CareerDemand = 'High' | 'Very High';
export type CareerLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CareerStep {
  id: number;
  title: string;
  description: string;
  resourceUrl?: string;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  steps: number;
  level: CareerLevel;
  demand: CareerDemand;
  demandScore: number;
  icon: string;
  tags?: string[];
  highlights?: string[];
  outline?: CareerStep[];
}
