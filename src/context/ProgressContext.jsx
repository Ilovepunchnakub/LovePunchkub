import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { progressService } from '../services/progressService';

export const ProgressContext = createContext(null);

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(progressService.getDefault());

  useEffect(() => {
    progressService.load().then(setProgress);
  }, []);

  useEffect(() => {
    progressService.save(progress);
  }, [progress]);

  const setQuizResult = useCallback((lessonId, score, passed) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: { ...prev.quizResults, [lessonId]: { score, passed, at: Date.now() } },
      attemptStats: {
        ...prev.attemptStats,
        [lessonId]: {
          ...prev.attemptStats[lessonId],
          quizAttempts: (prev.attemptStats[lessonId]?.quizAttempts || 0) + 1,
        },
      },
    }));
  }, []);

  const setChallengeResult = useCallback((lessonId, passed) => {
    setProgress((prev) => {
      const nextLesson = Math.min(30, lessonId + 1);
      const completed = passed && !prev.completedLessons.includes(lessonId)
        ? [...prev.completedLessons, lessonId]
        : prev.completedLessons;
      const unlocked = passed && !prev.unlockedLessonIds.includes(nextLesson)
        ? [...prev.unlockedLessonIds, nextLesson]
        : prev.unlockedLessonIds;
      return {
        ...prev,
        completedLessons: completed,
        unlockedLessonIds: unlocked,
        challengeResults: { ...prev.challengeResults, [lessonId]: { passed, at: Date.now() } },
        attemptStats: {
          ...prev.attemptStats,
          [lessonId]: {
            ...prev.attemptStats[lessonId],
            challengeAttempts: (prev.attemptStats[lessonId]?.challengeAttempts || 0) + 1,
            failures: (prev.attemptStats[lessonId]?.failures || 0) + (passed ? 0 : 1),
          },
        },
      };
    });
  }, []);

  const value = useMemo(() => ({ progress, setQuizResult, setChallengeResult }), [progress, setQuizResult, setChallengeResult]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};
