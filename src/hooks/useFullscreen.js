import { useState } from 'react';

const useFullscreen = () => {
  const [isFullscreen, setFullscreen] = useState(false);
  return { isFullscreen, enter: () => setFullscreen(true), exit: () => setFullscreen(false) };
};

export default useFullscreen;
