import { PotholeReport } from './types';

export const MOCK_REPORTS: PotholeReport[] = [
  {
    id: '1',
    image: 'https://picsum.photos/seed/pothole1/800/600',
    description: 'Large pothole in the middle of the intersection. Dangerous for motorcycles.',
    location: { lat: 12.9716, lng: 77.5946, address: 'MG Road, Bengaluru, Karnataka' },
    severity: 'High',
    status: 'Pending',
    createdAt: new Date().toISOString(),
    userId: 'user1',
  },
  {
    id: '2',
    image: 'https://picsum.photos/seed/pothole2/800/600',
    description: 'Small cracks forming on the side of the road.',
    location: { lat: 12.9352, lng: 77.6245, address: 'Koramangala 4th Block, Bengaluru' },
    severity: 'Low',
    status: 'Under Review',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    userId: 'user1',
  },
  {
    id: '3',
    image: 'https://picsum.photos/seed/pothole3/800/600',
    description: 'Deep pothole near the bus stop.',
    location: { lat: 12.9784, lng: 77.6408, address: 'Indiranagar 100ft Road, Bengaluru' },
    severity: 'Medium',
    status: 'Fixed',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    userId: 'user2',
  },
];
