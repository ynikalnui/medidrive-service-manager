export enum EServiceType {
  PLANNED = 'planned',
  UNPLANNED = 'unplanned',
  EMERGENCY = 'emergency',
}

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
  status: 'draft' | 'completed'; 
}

export type TServiceLogFormData = Omit<IServiceLog, 'id' | 'status'>;