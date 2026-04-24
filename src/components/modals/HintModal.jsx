import Modal from '../ui/Modal';

const HintModal = ({ open, hint, onClose }) => (
  <Modal open={open} title="คำใบ้" onClose={onClose}>
    <p>{hint}</p>
  </Modal>
);

export default HintModal;
