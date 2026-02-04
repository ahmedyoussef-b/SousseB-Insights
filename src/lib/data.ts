import plantZonesData from '@/master-data/plant-zones.json';
import recentActivitiesData from '@/master-data/recent-activities.json';

export type Activity = {
  id: string;
  type: 'ALARM' | 'PROCEDURE' | 'MAINTENANCE' | 'SYSTEM';
  description: string;
  timestamp: string;
  criticality: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
};

export const recentActivities: Activity[] = recentActivitiesData;

export type PlantZone = {
  id: string;
  label: string;
  description: string;
  equipment: string[];
};

export const plantZones: PlantZone[] = plantZonesData;
