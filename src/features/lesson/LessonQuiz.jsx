import { useMemo, useState } from 'react';

const getOptionStyle = (answered, selected, correct) => {
  if (!answered) return 'bg-white hover:bg-slate-100 active:scale-[0.99]';
  if (correct) return 'bg-green-200 ring-2 ring-green-400';
  if (selected) return 'shake bg-red-200 ring-2 ring-red-400';
  return 'bg-white/70';
};

const LessonQuiz = ({ quiz, onSubmit }) => {
  const [answers, setAnswers] = useState({});
  const allAnswered = useMemo(() => quiz.every((q) => answers[q.id] !== undefined), [answers, quiz]);

  const pick = (q, index) => {
    setAnswers((prev) => ({ ...prev, [q.id]: index }));
  };

  const submit = () => {
    const score = quiz.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
    const passed = score >= 2;
    onSubmit({ score, passed, answers });
  };

  return (
    <section className="neu-card space-y-3 p-4">
      <h2 className="text-xl">มินิ Quiz (ต้องได้อย่างน้อย 2/3)</h2>
      {quiz.map((q) => {
        const selectedIndex = answers[q.id];
        const answered = selectedIndex !== undefined;
        return (
          <div key={q.id} className="space-y-2">
            <p>{q.question}</p>
            <div className="grid gap-2">
              {q.options.map((option, idx) => {
                const selected = selectedIndex === idx;
                const correct = idx === q.correctIndex;
                const style = getOptionStyle(answered, selected, correct);
                return (
                  <button key={option} onClick={() => pick(q, idx)} className={`rounded-xl p-2 text-left transition ${style}`}>
                    {option}
                  </button>
                );
              })}
            </div>
            {answered && <p className="text-sm text-slate-600">เฉลย: {q.explanation}</p>}
          </div>
        );
      })}
      <button
        disabled={!allAnswered}
        onClick={submit}
        className="rounded-xl bg-indigo-500 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        ส่งคำตอบ
      </button>
    </section>
  );
};

export default LessonQuiz;
