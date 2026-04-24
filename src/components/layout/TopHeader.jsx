const TopHeader = ({ title }) => (
  <header className="hidden items-center justify-between rounded-3xl bg-white p-4 shadow-soft md:flex">
    <h1 className="text-2xl">{title}</h1>
    <p className="text-sm text-gray-500">เรียน C แบบเกมสนุก ๆ</p>
  </header>
);

export default TopHeader;
