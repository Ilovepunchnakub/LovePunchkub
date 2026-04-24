import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/dashboard', icon: '🏠', label: 'หน้าแรก' },
  { to: '/lessons', icon: '📚', label: 'บทเรียน' },
  { to: '/lesson/1', icon: '💻', label: 'โค้ด' },
  { to: '/achievements', icon: '🏆', label: 'รางวัล' },
  { to: '/profile', icon: '👤', label: 'โปรไฟล์' },
];

const BottomNavBar = ({ hidden }) => {
  if (hidden) return null;
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#f8f9fa] p-2 shadow-soft md:hidden">
      <ul className="grid grid-cols-5 gap-2">
        {tabs.map((tab) => (
          <li key={tab.to}>
            <NavLink to={tab.to} className="flex min-h-12 flex-col items-center justify-center rounded-2xl text-xs">
              <span className="text-lg">{tab.icon}</span>{tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNavBar;
