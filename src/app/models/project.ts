export interface Project {
  id: number;
  name: string;
  budget: number;
  description: string;
  startDate: string;
  endDate: string;
  resources: Resource[];
}

export interface Resource {
  id: number;
  name: string;
  cost: number;
  type: string; // human | hardware
}