import { useMemo, useState } from 'react';
import { getLevelFromXP } from '../../utils/levelCalculator';

const useXP = () => {
  const [xp, setXP] = useState(0);
  const level = useMemo(() => getLevelFromXP(xp), [xp]);
  const addXP = (value) => setXP((prev) => prev + value);
  return { xp, level, addXP };
};

export default useXP;
