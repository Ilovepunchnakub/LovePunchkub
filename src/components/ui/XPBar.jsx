const getWidthClass = (percent) => {
  if (percent >= 90) return 'w-[90%]';
  if (percent >= 75) return 'w-3/4';
  if (percent >= 50) return 'w-1/2';
  if (percent >= 25) return 'w-1/4';
  return 'w-[10%]';
};

const XPBar = ({ xp, nextLevelXP }) => {
  const percent = Math.min(100, Math.round((xp / nextLevelXP) * 100));
  return (
    <div className="space-y-2">
      <p className="text-sm">XP: {xp}/{nextLevelXP}</p>
      <div className="neu-inset h-4 overflow-hidden">
        <div className={`h-full rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 ${getWidthClass(percent)}`} />
      </div>
    </div>
  );
};

export default XPBar;
