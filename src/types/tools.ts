export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  color: string;
  features: string[];
  isNew?: boolean;
  isAdvanced?: boolean;
  externalUrl?: string;
  component?: string;
}

export type ToolCategory = 
  | 'Thinking' 
  | 'Data' 
  | 'Analysis' 
  | 'Health' 
  | 'Business' 
  | 'AI' 
  | 'Development' 
  | 'Productivity'
  | 'Research'
  | 'Creative';

export interface ToolConnection {
  from: string;
  to: string;
  dataType: string;
  active: boolean;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  createdAt: number;
  lastRun?: number;
}

export interface WorkflowStep {
  id: string;
  toolId: string;
  action: string;
  params: Record<string, any>;
  nextStep?: string;
}

export interface SharedData {
  id: string;
  fromTool: string;
  toTool: string;
  type: string;
  data: any;
  timestamp: number;
}

export interface ToolSettings {
  apiBase?: string;
  model?: string;
  apiKey?: string;
  temperature?: number;
  maxTokens?: number;
  theme?: 'dark' | 'light';
  [key: string]: any;
}

export interface GlobalSettings {
  apiBase: string;
  model: string;
  apiKey?: string;
  temperature: number;
  maxTokens: number;
  theme: 'dark' | 'light';
  syncAcrossTools: boolean;
  enableMessageBus: boolean;
  enableContextSharing: boolean;
}
