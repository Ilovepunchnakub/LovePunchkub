import { BrowserRouter } from 'react-router-dom';
import AppRouter from './router/AppRouter';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import { GameProvider } from './context/GameContext';

const App = () => (
  <AuthProvider>
    <ProgressProvider>
      <GameProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </GameProvider>
    </ProgressProvider>
  </AuthProvider>
);

export default App;
