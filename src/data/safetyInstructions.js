import { Bandage, Flashlight, TriangleAlert } from 'lucide-react';

// Simulované lokálne dáta: pokyny na obrazovke potvrdenia.
export const SAFETY_INSTRUCTIONS = [
  { id: 'stay', icon: TriangleAlert, tone: 'danger' },
  { id: 'firstAid', icon: Bandage, tone: 'info' },
  { id: 'mark', icon: Flashlight, tone: 'accent' },
];
