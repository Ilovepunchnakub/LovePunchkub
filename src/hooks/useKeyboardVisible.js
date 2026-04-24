import { useEffect, useState } from 'react';

const useKeyboardVisible = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onFocus = () => setVisible(true);
    const onBlur = () => setVisible(false);
    window.addEventListener('focusin', onFocus);
    window.addEventListener('focusout', onBlur);
    return () => {
      window.removeEventListener('focusin', onFocus);
      window.removeEventListener('focusout', onBlur);
    };
  }, []);
  return visible;
};

export default useKeyboardVisible;
