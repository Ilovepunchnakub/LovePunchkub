import { useState } from 'react';

const useHearts = (initial = 5) => {
  const [hearts, setHearts] = useState(initial);
  const loseHeart = () => setHearts((h) => Math.max(0, h - 1));
  const refill = () => setHearts(initial);
  return { hearts, loseHeart, refill };
};

export default useHearts;
