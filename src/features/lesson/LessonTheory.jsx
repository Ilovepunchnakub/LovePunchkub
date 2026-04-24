const LessonTheory = ({ theory }) => (
  <section className="neu-card space-y-3 p-4">
    <h2 className="text-xl">ทำไมต้องรู้เรื่องนี้?</h2>
    <p>{theory.why}</p>
    <h3 className="text-lg">ใช้ทำอะไรได้บ้าง?</h3>
    <ul className="list-disc pl-5">{theory.useCases.map((item) => <li key={item}>{item}</li>)}</ul>
    <h3 className="text-lg">ระวัง! ข้อผิดพลาดที่มือใหม่มักทำ</h3>
    <ul className="list-disc pl-5">{theory.commonMistakes.map((item) => <li key={item}>{item}</li>)}</ul>
  </section>
);

export default LessonTheory;
