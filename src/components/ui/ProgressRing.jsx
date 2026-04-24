const ProgressRing = ({ value }) => (
  <div className="relative h-24 w-24 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 p-2">
    <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-semibold">{value}%</div>
  </div>
);

export default ProgressRing;
