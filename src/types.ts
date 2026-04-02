export type Severity = 'Low' | 'Medium' | 'High';
export type Status = 'Pending' | 'Under Review' | 'Fixed';

export interface PotholeReport {
  id: string;
  image: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  severity: Severity;
  status: Status;
  createdAt: string;
  userId: string;
}
