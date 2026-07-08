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

export type LinkFieldKey = 'caseDq' | 'marketplace' | 'hays' | 'profileSheet';

export interface ExternalLink {
  url: string;
  displayName?: string;
}

export type DemandLinks = Record<LinkFieldKey, ExternalLink | null>;

export interface StageHistoryItem {
  stage: Stage;
  enteredAt: string;
  exitedAt?: string | null;
}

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
  links: DemandLinks;
  stageHistory: StageHistoryItem[];
}

export interface StageTotal {
  stage: Stage;
  total: number;
  percent: number;
}

export interface LinkColumn {
  key: LinkFieldKey;
  label: string;
}
