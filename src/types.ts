export type Stage =
  | 'Waiting information'
  | 'Profiles validation'
  | 'Preboarding Revision'
  | 'On hold'
  | 'Contract validation'
  | 'Follow up activation'
  | 'Closed Won'
  | 'Closed Lost';

export type Priority = 'Alta' | 'Média' | 'Baixa';

export interface Demand {
  id: number;
  clinicName: string;
  seller: string;
  owner: string;
  stage: Stage;
  priority: Priority;
  entryDate: string;
  deadline: string;
  notes: string;
  city: string;
}

export interface StageTotal {
  stage: Stage;
  total: number;
  percent: number;
}
