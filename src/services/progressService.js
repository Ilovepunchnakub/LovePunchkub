const KEY = 'c-learning-progress-v1';

const defaultProgress = {
  completedLessons: [],
  unlockedLessonIds: [1],
  quizResults: {},
  challengeResults: {},
  attemptStats: {},
};

const safeParse = (raw) => {
  try {
    const parsed = JSON.parse(raw || '{}');
    return { ...defaultProgress, ...parsed };
  } catch {
    return defaultProgress;
  }
};

export const progressService = {
  load: async () => safeParse(localStorage.getItem(KEY)),
  save: async (data) => localStorage.setItem(KEY, JSON.stringify({ ...defaultProgress, ...data })),
  getDefault: () => defaultProgress,
};
