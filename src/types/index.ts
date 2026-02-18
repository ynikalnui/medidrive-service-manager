export enum EServiceType {
  PLANNED = 'planned',
  UNPLANNED = 'unplanned',
  EMERGENCY = 'emergency',
}

type TStatus = 'draft' | 'completed'

export interface IServiceLog {
  id: string; 
  providerId: string;
  serviceOrder: string;
  carId: string;
  odometer: number;
  engineHours: number;
  startDate: string; 
  endDate: string;  
  type: EServiceType;
  serviceDescription: string;
  status: TStatus; 
}

export type TServiceLogFormData = Omit<IServiceLog, 'id' | 'status'>;