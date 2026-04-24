import { useEffect, useState } from 'react';

const useStreak = () => {
  const [streak, setStreak] = useState(0);
  useEffect(() => {
    const today = new Date().toDateString();
    const last = localStorage.getItem('lastOpenDate');
    if (!last) setStreak(1);
    else setStreak(last === today ? Number(localStorage.getItem('streak') || 1) : Number(localStorage.getItem('streak') || 0) + 1);
    localStorage.setItem('lastOpenDate', today);
    localStorage.setItem('streak', String(streak || 1));
  }, [streak]);
  return { streak };
};

export default useStreak;
