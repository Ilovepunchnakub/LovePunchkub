import Modal from '../ui/Modal';

const VictoryModal = ({ open, xp, onNext }) => (
  <Modal open={open} title="ผ่านด่านแล้ว! 🎉" onClose={onNext}>
    <div className="burst space-y-3 text-center">
      <p className="text-3xl">+{xp} XP</p>
      <p>เก่งมาก! พร้อมไปบทถัดไปแล้ว 🚀</p>
      <button onClick={onNext} className="rounded-2xl bg-gradient-to-r from-purple-500 to-pink-400 px-4 py-2 text-white">ไปบทถัดไป →</button>
    </div>
  </Modal>
);

export default VictoryModal;
