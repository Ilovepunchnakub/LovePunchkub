import { createContext, useMemo } from 'react';
import useXP from '../features/gamification/useXP';
import useHearts from '../features/gamification/useHearts';
import useStreak from '../features/gamification/useStreak';

export const GameContext = createContext(null);

export const GameProvider = ({ children }) => {
  const xp = useXP();
  const hearts = useHearts();
  const streak = useStreak();
  const value = useMemo(() => ({ ...xp, ...hearts, ...streak }), [xp, hearts, streak]);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
