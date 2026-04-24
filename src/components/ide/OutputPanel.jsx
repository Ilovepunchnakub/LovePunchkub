const OutputPanel = ({ result }) => (
  <section className="neu-inset mt-3 min-h-24 p-3 code-font text-sm">
    <p className="mb-1 font-semibold">ผลลัพธ์:</p>
    <pre>{result || 'ยังไม่มีผลลัพธ์'}</pre>
  </section>
);

export default OutputPanel;
