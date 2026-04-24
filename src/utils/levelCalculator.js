const LEVELS = [0, 200, 500, 1000, 2000, 4000, 8000];

export const getLevelFromXP = (xp) => LEVELS.filter((threshold) => xp >= threshold).length;
export const getNextLevelXP = (xp) => LEVELS.find((threshold) => threshold > xp) || LEVELS[LEVELS.length - 1];
