import BottomNavBar from './BottomNavBar';
import TopHeader from './TopHeader';

const PageWrapper = ({ children, title, hideNav }) => (
  <div className="mx-auto min-h-screen max-w-6xl space-y-4 p-4 pb-24">
    <TopHeader title={title} />
    {children}
    <BottomNavBar hidden={hideNav} />
  </div>
);

export default PageWrapper;
