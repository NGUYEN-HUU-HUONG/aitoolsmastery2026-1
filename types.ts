
export enum Service {
  Zapier,
  Webhook,
  ChatGPT,
  GoogleSheets,
  GoogleDrive,
  Canva,
  YouTube,
  TikTok,
  Instagram,
  Facebook,
  X,
  Pinterest,
  Gmail,
  GoogleAnalytics,
  Claude,
  Bitly,
  Filter,
  Gemini,
}

export type StepType = 'Trigger' | 'Action' | 'Filter';

export interface Step {
  service: Service;
  type: StepType;
  title: string;
  description: string;
  details?: string;
}

export interface Flow {
  id: string;
  title: string;
  description: string;
  steps: Step[];
  isActive?: boolean;
}
