const RunButton = ({ loading, onClick }) => (
  <button
    disabled={loading}
    onClick={onClick}
    className="rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-400 px-4 py-2 text-white disabled:opacity-60"
  >
    {loading ? 'กำลังรัน...' : '▶ รันโค้ด'}
  </button>
);

export default RunButton;
