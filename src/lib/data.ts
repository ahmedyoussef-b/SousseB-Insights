export type Activity = {
  id: string;
  type: 'ALARM' | 'PROCEDURE' | 'MAINTENANCE' | 'SYSTEM';
  description: string;
  timestamp: string;
  criticality: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
};

export const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'ALARM',
    description: "ALM-TG1-OIL-PRESS-LOW: Pression d'huile basse détectée.",
    timestamp: '2024-07-30 14:32:10',
    criticality: 'HIGH',
  },
  {
    id: '2',
    type: 'MAINTENANCE',
    description: 'Maintenance préventive CR2 effectuée par Opérateur 04.',
    timestamp: '2024-07-30 11:05:23',
    criticality: 'LOW',
  },
  {
    id: '3',
    type: 'PROCEDURE',
    description: "Procédure de démarrage à froid TG1 lancée.",
    timestamp: '2024-07-30 08:00:00',
    criticality: 'MEDIUM',
  },
  {
    id: '4',
    type: 'SYSTEM',
    description: 'Journal de bord exporté pour audit réglementaire.',
    timestamp: '2024-07-29 17:45:01',
    criticality: 'LOW',
  },
    {
    id: '5',
    type: 'ALARM',
    description: 'ALM-TV-VIB-HIGH: Vibration excessive sur la turbine à vapeur.',
    timestamp: '2024-07-29 16:20:15',
    criticality: 'CRITICAL',
  },
];

export type PlantZone = {
  id: string;
  label: string;
  description: string;
  equipment: string[];
};

export const plantZones: PlantZone[] = [
  {
    id: "A0",
    label: "Divers",
    description: "Zones diverses et équipements non spécifiques",
    equipment: []
  },
  {
    id: "B0",
    label: "Auxiliaires",
    description: "Systèmes auxiliaires de la centrale",
    equipment: []
  },
  {
    id: "B1",
    label: "CR1 pour TG1",
    description: "Zone de contrôle de la turbine à gaz 1",
    equipment: ["TG1", "Compresseur CR1", "Système de combustion"]
  },
  {
    id: "B2",
    label: "CR2 pour TG2",
    description: "Zone de contrôle de la turbine à gaz 2",
    equipment: ["TG2", "Compresseur CR2", "Système de combustion"]
  },
  {
    id: "B3",
    label: "TV",
    description: "Zone de la turbine vapeur et systèmes intégrés",
    equipment: ["TV", "Générateur de vapeur", "Système de refroidissement"]
  },
  {
    id: "TG1",
    label: "TG1",
    description: "Zone de la turbine gaz et systèmes intégrés",
    equipment: ["TG"]
  },
  {
    id: "TG2",
    label: "TG2",
    description: "Zone de la turbine gaz et systèmes intégrés",
    equipment: ["TG"]
  }
];