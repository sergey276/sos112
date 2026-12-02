import { Ambulance, Car, Flame, TriangleAlert } from 'lucide-react';

// Simulované lokálne dáta: typy udalostí na prvej obrazovke.
export const INCIDENT_TYPES = [
  { id: 'fire', icon: Flame, iconColor: 'var(--color-danger)' },
  { id: 'crash', icon: Car, iconColor: 'var(--color-text)' },
  { id: 'medical', icon: Ambulance, iconColor: 'var(--color-text)' },
  { id: 'other', icon: TriangleAlert, iconColor: 'var(--color-warning-strong)' },
];
