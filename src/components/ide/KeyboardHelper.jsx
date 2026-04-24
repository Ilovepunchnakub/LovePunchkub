const keys = ['{', '}', '[', ']', '(', ')', '<', '>', ';', '=', '"', "'", '#', '/', '*', '→', '←', 'Tab', 'Enter'];

const KeyboardHelper = ({ visible, onInsert }) => {
  if (!visible) return null;
  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 overflow-x-auto bg-white/95 p-2 md:hidden">
      <div className="flex gap-2">
        {keys.map((key) => (
          <button
            key={key}
            onClick={() => onInsert(key)}
            className="h-9 min-w-9 rounded-xl bg-gray-100 px-2 text-sm active:scale-95"
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
};

export default KeyboardHelper;
