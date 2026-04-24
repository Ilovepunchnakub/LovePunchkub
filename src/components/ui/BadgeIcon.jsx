const BadgeIcon = ({ icon, name, unlocked }) => (
  <div className={`rounded-2xl p-3 text-center ${unlocked ? 'neu-card' : 'bg-gray-200 opacity-50'}`}>
    <p className="text-2xl">{icon}</p>
    <p className="text-sm">{name}</p>
  </div>
);

export default BadgeIcon;
