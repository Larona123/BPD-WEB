export interface Risk {
  id?: number;
  description: string;
  severity: string;
  owner: string;
  dateRaised: string;
  mitigationPlan: string;
  project: Project;
}
export interface Owner {
  id?: number;
  name: string;
  email: string;
  company: string;
  phoneNumber?: string | null;
}

export interface Project {
  id?: number;
  name: string;
  budget: number;
  description: string;
  startDate: string;
  endDate: string;
  owner: Owner;
}

export interface CreateRisks {
  id?: number;
  description: string;
  severity: string;
  owner: string;
  dateRaised: string;
  mitigationPlan: string;
  project: {
    id: number;
    name?: string;
  };
}