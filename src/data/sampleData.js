// SAMPLE DATA ONLY: not live traffic. Coordinates are approximate.
const p = (latitude, longitude) => ({ latitude, longitude });

export const CDO = {
  ...p(8.4803, 124.6470),
  latitudeDelta: 0.02,
  longitudeDelta: 0.02
};

export const ROADS = [
  {
    id: 'chavez',
    name: 'R. Chavez Street',
    level: 'Heavy',
    path: [p(8.4790, 124.6420), p(8.4790, 124.6500)]
  },
  {
    id: 'corrales',
    name: 'Corrales Avenue',
    level: 'Moderate',
    path: [p(8.4740, 124.6460), p(8.4860, 124.6460)]
  },
  {
    id: 'recto',
    name: 'CM Recto Avenue',
    level: 'Light',
    path: [p(8.4860, 124.6420), p(8.4860, 124.6540)]
  },
  {
    id: 'velez',
    name: 'Velez Street',
    level: 'Moderate',
    path: [p(8.4750, 124.6435), p(8.4850, 124.6435)]
  }
];

export const ROUTES = [
  {
    id: 'r1',
    name: 'Via CM Recto Avenue',
    minutes: 12,
    km: 3.8,
    level: 'Light',
    roadId: 'recto'
  },
  {
    id: 'r2',
    name: 'Via Corrales Avenue',
    minutes: 16,
    km: 3.1,
    level: 'Moderate',
    roadId: 'corrales'
  },
  {
    id: 'r3',
    name: 'Via R. Chavez Street',
    minutes: 23,
    km: 2.7,
    level: 'Heavy',
    roadId: 'chavez'
  }
];

export const ALERTS = [
  {
    id: 'a1',
    type: 'traffic',
    road: 'R. Chavez Street',
    level: 'Heavy',
    message: 'Slow-moving vehicles.',
    time: '8:15 AM'
  },
  {
    id: 'a2',
    type: 'closure',
    road: 'Sample side street',
    level: 'Heavy',
    message: 'Road closed (demo notice).',
    time: '7:50 AM'
  },
  {
    id: 'a3',
    type: 'traffic',
    road: 'Velez Street',
    level: 'Moderate',
    message: 'Traffic is building up.',
    time: '7:30 AM'
  }
];