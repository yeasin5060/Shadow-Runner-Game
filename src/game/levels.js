// Levels & Difficulty Configuration for Shadow Runner

export const LEVELS = [
  {
    level: 1,
    name: 'Beginner',
    title: 'Twilight Forest',
    minDistance: 0,
    maxDistance: 300,
    baseSpeed: 7.0,
    obstacleIntervalMin: 1200, // ms between spawns
    obstacleIntervalMax: 1800,
    coinSpawnChance: 0.65,
    powerupSpawnChance: 0.14,
    allowedObstacles: ['stone', 'crate'],
    bgTheme: {
      skyGradient: ['#070712', '#151028', '#23153c'],
      mountainColor: '#0f0c1d',
      midgroundColor: '#17132a',
      groundColor: '#100c22',
      groundAccent: '#a855f7',
      moonColor: '#e9d5ff',
      moonGlow: 'rgba(168, 85, 247, 0.4)',
      gridColor: 'rgba(168, 85, 247, 0.15)',
    }
  },
  {
    level: 2,
    name: 'Intermediate',
    title: 'Neon Metropolis',
    minDistance: 300,
    maxDistance: 800,
    baseSpeed: 8.8,
    obstacleIntervalMin: 950,
    obstacleIntervalMax: 1500,
    coinSpawnChance: 0.75,
    powerupSpawnChance: 0.18,
    allowedObstacles: ['stone', 'crate', 'spikes', 'drone'],
    bgTheme: {
      skyGradient: ['#040a16', '#091c30', '#0a2a44'],
      mountainColor: '#051424',
      midgroundColor: '#0b263e',
      groundColor: '#071828',
      groundAccent: '#00f5ff',
      moonColor: '#a5f3fc',
      moonGlow: 'rgba(0, 245, 255, 0.4)',
      gridColor: 'rgba(0, 245, 255, 0.18)',
    }
  },
  {
    level: 3,
    name: 'Advanced',
    title: 'Crimson Citadel',
    minDistance: 800,
    maxDistance: 1500,
    baseSpeed: 10.6,
    obstacleIntervalMin: 800,
    obstacleIntervalMax: 1300,
    coinSpawnChance: 0.8,
    powerupSpawnChance: 0.22,
    allowedObstacles: ['crate', 'spikes', 'laser', 'drone', 'blade'],
    bgTheme: {
      skyGradient: ['#120408', '#2d0912', '#440f1a'],
      mountainColor: '#20070e',
      midgroundColor: '#320b16',
      groundColor: '#1a050b',
      groundAccent: '#ef4444',
      moonColor: '#fca5a5',
      moonGlow: 'rgba(239, 68, 68, 0.45)',
      gridColor: 'rgba(239, 68, 68, 0.2)',
    }
  },
  {
    level: 4,
    name: 'Shadow Master',
    title: 'Abyssal Void',
    minDistance: 1500,
    maxDistance: 2500,
    baseSpeed: 12.2,
    obstacleIntervalMin: 740,
    obstacleIntervalMax: 1150,
    coinSpawnChance: 0.85,
    powerupSpawnChance: 0.24,
    allowedObstacles: ['stone', 'crate', 'spikes', 'laser', 'drone', 'blade'],
    bgTheme: {
      skyGradient: ['#080410', '#180728', '#2b0b42'],
      mountainColor: '#120420',
      midgroundColor: '#220838',
      groundColor: '#0d0317',
      groundAccent: '#eab308',
      moonColor: '#fde047',
      moonGlow: 'rgba(234, 179, 8, 0.5)',
      gridColor: 'rgba(234, 179, 8, 0.25)',
    }
  },
  {
    level: 5,
    name: 'Eclipse Grandmaster',
    title: 'Eclipse Nexus',
    minDistance: 2500,
    maxDistance: Infinity,
    baseSpeed: 13.8,
    obstacleIntervalMin: 640,
    obstacleIntervalMax: 1020,
    coinSpawnChance: 0.9,
    powerupSpawnChance: 0.28,
    allowedObstacles: ['crate', 'spikes', 'laser', 'drone', 'blade'],
    bgTheme: {
      skyGradient: ['#02100d', '#062620', '#0b3b32'],
      mountainColor: '#041a15',
      midgroundColor: '#092e26',
      groundColor: '#041410',
      groundAccent: '#10b981',
      moonColor: '#6ee7b7',
      moonGlow: 'rgba(16, 185, 129, 0.5)',
      gridColor: 'rgba(16, 185, 129, 0.25)',
    }
  }
];

export function getLevelForDistance(distance) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (distance >= LEVELS[i].minDistance) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getLevelProgress(distance) {
  const lvl = getLevelForDistance(distance);
  if (lvl.maxDistance === Infinity) return 100;
  const span = lvl.maxDistance - lvl.minDistance;
  if (span <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round(((distance - lvl.minDistance) / span) * 100)));
}
