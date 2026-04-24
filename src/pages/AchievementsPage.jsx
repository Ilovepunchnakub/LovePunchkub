import PageWrapper from '../components/layout/PageWrapper';
import BadgeIcon from '../components/ui/BadgeIcon';

const badges = [
  { icon: '🐛', name: 'Bug Hunter', unlocked: true },
  { icon: '🎓', name: 'C Master', unlocked: false },
  { icon: '⚡', name: 'Speed Coder', unlocked: false },
  { icon: '💯', name: 'Perfect Run', unlocked: true },
  { icon: '🔥', name: 'On Fire', unlocked: true },
];

const AchievementsPage = () => (
  <PageWrapper title="ความสำเร็จ">
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{badges.map((badge) => <BadgeIcon key={badge.name} {...badge} />)}</div>
  </PageWrapper>
);

export default AchievementsPage;
