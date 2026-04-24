import PageWrapper from '../components/layout/PageWrapper';
import BentoCard from '../components/ui/BentoCard';
import XPBar from '../components/ui/XPBar';
import StreakCounter from '../components/ui/StreakCounter';
import HeartBar from '../components/ui/HeartBar';
import { getNextLevelXP } from '../utils/levelCalculator';
import { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const DashboardPage = () => {
  const game = useContext(GameContext);
  return (
    <PageWrapper title="แดชบอร์ด">
      <div className="grid gap-4 md:grid-cols-3">
        <BentoCard title="ความคืบหน้า"><XPBar xp={game.xp} nextLevelXP={getNextLevelXP(game.xp)} /></BentoCard>
        <BentoCard title="สตรีค"><StreakCounter streak={game.streak} /></BentoCard>
        <BentoCard title="พลัง"><HeartBar hearts={game.hearts} /></BentoCard>
      </div>
    </PageWrapper>
  );
};

export default DashboardPage;
