import { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import LessonTheory from '../features/lesson/LessonTheory';
import LessonQuiz from '../features/lesson/LessonQuiz';
import LessonChallenge from '../features/lesson/LessonChallenge';
import LessonVictory from '../features/lesson/LessonVictory';
import QuizModal from '../components/modals/QuizModal';
import KeyboardHelper from '../components/ide/KeyboardHelper';
import useKeyboardVisible from '../hooks/useKeyboardVisible';
import useFullscreen from '../hooks/useFullscreen';
import { lessonDataMap } from '../data/lessonIndex';
import { ProgressContext } from '../context/ProgressContext';

const LessonPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const keyboardVisible = useKeyboardVisible();
  const { isFullscreen, enter, exit } = useFullscreen();
  const { progress, setQuizResult, setChallengeResult } = useContext(ProgressContext);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [challengeUnlocked, setChallengeUnlocked] = useState(false);
  const [victory, setVictory] = useState(false);
  const [insertCommand, setInsertCommand] = useState(null);
  const lesson = useMemo(() => lessonDataMap[Number(id)] || lessonDataMap[1], [id]);
  const [code, setCode] = useState(lesson.challenge.starterCode);

  useEffect(() => {
    setCode(lesson.challenge.starterCode);
    setChallengeUnlocked(Boolean(progress.quizResults[lesson.id]?.passed));
    setVictory(Boolean(progress.challengeResults[lesson.id]?.passed));
  }, [lesson, progress]);

  const handleQuizSubmit = ({ score, passed }) => {
    setQuizOpen(true);
    setQuizScore(score);
    setChallengeUnlocked(passed);
    setQuizResult(lesson.id, score, passed);
  };

  const handleChallengeAttempt = (passed) => {
    setChallengeResult(lesson.id, passed);
  };

  const lessonLayout = (
    <>
      <LessonTheory theory={lesson.theory} />
      <section className="neu-card p-4">
        <h2 className="mb-2 text-xl">ตัวอย่างโค้ด</h2>
        <pre className="rounded-xl bg-slate-900 p-3 text-sm text-green-200">{lesson.codeExample.code}</pre>
      </section>
      <LessonQuiz quiz={lesson.quiz} onSubmit={handleQuizSubmit} />
      {challengeUnlocked ? (
        <LessonChallenge
          challenge={lesson.challenge}
          code={code}
          onCodeChange={setCode}
          onPass={() => setVictory(true)}
          onAttempt={handleChallengeAttempt}
          insertCommand={insertCommand}
          onEditorFocus={enter}
        />
      ) : (
        <div className="neu-card p-4 text-sm">ผ่าน Quiz ก่อนเพื่อปลดล็อกด่านโค้ดนะ ✨</div>
      )}
      <QuizModal open={quizOpen} result={quizScore} onClose={() => setQuizOpen(false)} />
      <LessonVictory open={victory} xp={lesson.xpReward} onNext={() => navigate(`/lesson/${Math.min(30, lesson.id + 1)}`)} />
      <KeyboardHelper visible={keyboardVisible} onInsert={(token) => setInsertCommand({ token, id: Date.now() })} />
    </>
  );

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-[120] overflow-auto bg-[#f0f2f5] p-3">
        <button onClick={exit} className="mb-3 rounded-xl bg-gray-200 px-3 py-2">← ออกจากโหมดเต็มจอ</button>
        {challengeUnlocked && (
          <LessonChallenge
            challenge={lesson.challenge}
            code={code}
            onCodeChange={setCode}
            onPass={() => setVictory(true)}
            onAttempt={handleChallengeAttempt}
            insertCommand={insertCommand}
            onEditorFocus={enter}
          />
        )}
        <KeyboardHelper visible={keyboardVisible} onInsert={(token) => setInsertCommand({ token, id: Date.now() })} />
      </div>
    );
  }

  return <PageWrapper title={lesson.title} hideNav={keyboardVisible || isFullscreen}>{lessonLayout}</PageWrapper>;
};

export default LessonPage;
