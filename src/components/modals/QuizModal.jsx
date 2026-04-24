import Modal from '../ui/Modal';

const QuizModal = ({ open, result, onClose }) => (
  <Modal open={open} title="ผลแบบทดสอบ" onClose={onClose}>
    <p className="text-lg">คุณได้ {result}/3 คะแนน</p>
  </Modal>
);

export default QuizModal;
