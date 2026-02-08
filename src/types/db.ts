
export interface Procedure {
  id: string;
  name: string;
  description: string;
  version: string;
  category: string;
  steps: ProcedureStep[];
}

export interface ProcedureStep {
  id: string;
  title: string;
  type: 'group' | 'check' | 'instruction';
  details?: string;
  steps?: ProcedureStep[];
}
