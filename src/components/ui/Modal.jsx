const Modal = ({ open, title, children, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <section className="neu-card max-h-[85vh] w-[90vw] max-w-xl overflow-auto p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xl">{title}</h3>
          <button onClick={onClose} className="rounded-xl bg-gray-100 px-3 py-1">ปิด</button>
        </div>
        {children}
      </section>
    </div>
  );
};

export default Modal;
