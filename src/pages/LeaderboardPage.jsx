import { useEffect, useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import { leaderboardService } from '../services/leaderboardService';

const LeaderboardPage = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => { leaderboardService.fetchWeekly().then(setRows); }, []);
  return (
    <PageWrapper title="จัดอันดับประจำสัปดาห์">
      <section className="neu-card p-4">
        {rows.map((row, idx) => <p key={row.name}>{idx + 1}. {row.name} — {row.xp} XP</p>)}
      </section>
    </PageWrapper>
  );
};

export default LeaderboardPage;
