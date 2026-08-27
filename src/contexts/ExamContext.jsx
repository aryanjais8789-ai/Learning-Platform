/**
 * ExamContext — manages exam-related state: selected exam, learn progress,
 * practice sessions, test results, doubts, planner, and live classes.
 * Uses localStorage for persistence with seed data as defaults.
 */
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import {
  exams, subjects, chapters, topics, questions, tests, testTypes,
  doubts as seedDoubts, doubtStatuses, liveClasses,
  defaultPlannerEntries, progressData,
} from '../data/seedData';

const ExamContext = createContext(null);
const STORAGE_KEY = 'examverse-data';

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        topicProgress: parsed.topicProgress || {},
        practiceHistory: parsed.practiceHistory || [],
        testResults: parsed.testResults || [],
        doubts: parsed.doubts || seedDoubts,
        plannerEntries: parsed.plannerEntries || defaultPlannerEntries,
        bookmarkedTopics: parsed.bookmarkedTopics || [],
      };
    }
  } catch (e) {
    console.warn('Failed to load exam data:', e);
  }
  return {
    topicProgress: {},
    practiceHistory: [],
    testResults: [],
    doubts: seedDoubts,
    plannerEntries: defaultPlannerEntries,
    bookmarkedTopics: [],
  };
}

function examReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_TOPIC_COMPLETE': {
      const { topicId } = action.payload;
      return {
        ...state,
        topicProgress: {
          ...state.topicProgress,
          [topicId]: !state.topicProgress[topicId],
        },
      };
    }

    case 'SAVE_PRACTICE_SESSION': {
      return {
        ...state,
        practiceHistory: [...state.practiceHistory, action.payload],
      };
    }

    case 'SAVE_TEST_RESULT': {
      return {
        ...state,
        testResults: [...state.testResults, action.payload],
      };
    }

    case 'ADD_DOUBT': {
      const newDoubt = {
        ...action.payload,
        id: 'd-' + Date.now(),
        status: 'open',
        createdAt: new Date().toISOString(),
        replies: [],
        replyCount: 0,
      };
      return {
        ...state,
        doubts: [newDoubt, ...state.doubts],
      };
    }

    case 'ADD_DOUBT_REPLY': {
      return {
        ...state,
        doubts: state.doubts.map(d =>
          d.id === action.payload.doubtId
            ? {
              ...d,
              replies: [...d.replies, { ...action.payload.reply, id: 'r-' + Date.now(), createdAt: new Date().toISOString() }],
              replyCount: d.replyCount + 1,
              status: d.status === 'open' ? 'answered' : d.status,
            }
            : d
        ),
      };
    }

    case 'ADD_PLANNER_ENTRY': {
      return {
        ...state,
        plannerEntries: [...state.plannerEntries, { ...action.payload, id: 'pl-' + Date.now() }],
      };
    }

    case 'REMOVE_PLANNER_ENTRY': {
      return {
        ...state,
        plannerEntries: state.plannerEntries.filter(e => e.id !== action.payload.id),
      };
    }

    case 'TOGGLE_BOOKMARK': {
      const { topicId } = action.payload;
      const isBookmarked = state.bookmarkedTopics.includes(topicId);
      return {
        ...state,
        bookmarkedTopics: isBookmarked
          ? state.bookmarkedTopics.filter(id => id !== topicId)
          : [...state.bookmarkedTopics, topicId],
      };
    }

    default:
      return state;
  }
}

export function ExamProvider({ children }) {
  const [state, dispatch] = useReducer(examReducer, null, getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleTopicComplete = useCallback((topicId) => {
    dispatch({ type: 'TOGGLE_TOPIC_COMPLETE', payload: { topicId } });
  }, []);

  const savePracticeSession = useCallback((session) => {
    dispatch({ type: 'SAVE_PRACTICE_SESSION', payload: session });
  }, []);

  const saveTestResult = useCallback((result) => {
    dispatch({ type: 'SAVE_TEST_RESULT', payload: result });
  }, []);

  const addDoubt = useCallback((doubt) => {
    dispatch({ type: 'ADD_DOUBT', payload: doubt });
  }, []);

  const addDoubtReply = useCallback((doubtId, reply) => {
    dispatch({ type: 'ADD_DOUBT_REPLY', payload: { doubtId, reply } });
  }, []);

  const addPlannerEntry = useCallback((entry) => {
    dispatch({ type: 'ADD_PLANNER_ENTRY', payload: entry });
  }, []);

  const removePlannerEntry = useCallback((id) => {
    dispatch({ type: 'REMOVE_PLANNER_ENTRY', payload: { id } });
  }, []);

  const toggleBookmark = useCallback((topicId) => {
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: { topicId } });
  }, []);

  // Static data accessors
  const getSubjectsForExam = useCallback((examId) => {
    return subjects.filter(s => s.examIds.includes(examId));
  }, []);

  const getChaptersForSubject = useCallback((subjectId) => {
    return chapters.filter(c => c.subjectId === subjectId);
  }, []);

  const getTopicsForChapter = useCallback((chapterId) => {
    return topics.filter(t => t.chapterId === chapterId);
  }, []);

  const getQuestionsForFilters = useCallback(({ examId, subjectId, chapterId, topicId } = {}) => {
    let qs = [...questions];
    if (subjectId && subjectId !== 'all') qs = qs.filter(q => q.subjectId === subjectId);
    if (chapterId && chapterId !== 'all') qs = qs.filter(q => q.chapterId === chapterId);
    if (topicId && topicId !== 'all') qs = qs.filter(q => q.topicId === topicId);
    if (examId && examId !== 'all') {
      const examSubjects = subjects.filter(s => s.examIds.includes(examId)).map(s => s.id);
      qs = qs.filter(q => examSubjects.includes(q.subjectId));
    }
    return qs;
  }, []);

  const getTestsForFilters = useCallback(({ type, examId, subjectId } = {}) => {
    let ts = [...tests];
    if (type && type !== 'all') ts = ts.filter(t => t.type === type);
    if (examId && examId !== 'all') ts = ts.filter(t => t.examId === examId || t.examId === null);
    if (subjectId && subjectId !== 'all') ts = ts.filter(t => t.subjectId === subjectId || t.subjectId === null);
    return ts;
  }, []);

  const value = {
    // Static data
    exams,
    subjects,
    chapters,
    topics,
    questions,
    tests,
    testTypes,
    doubtStatuses,
    liveClasses,
    progressData,
    // Dynamic state
    topicProgress: state.topicProgress,
    practiceHistory: state.practiceHistory,
    testResults: state.testResults,
    doubts: state.doubts,
    plannerEntries: state.plannerEntries,
    bookmarkedTopics: state.bookmarkedTopics,
    // Actions
    toggleTopicComplete,
    savePracticeSession,
    saveTestResult,
    addDoubt,
    addDoubtReply,
    addPlannerEntry,
    removePlannerEntry,
    toggleBookmark,
    // Accessors
    getSubjectsForExam,
    getChaptersForSubject,
    getTopicsForChapter,
    getQuestionsForFilters,
    getTestsForFilters,
  };

  return (
    <ExamContext.Provider value={value}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const ctx = useContext(ExamContext);
  if (!ctx) throw new Error('useExam must be used within ExamProvider');
  return ctx;
}
