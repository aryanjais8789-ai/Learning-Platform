/**
 * PracticePage — Answer MCQ questions one at a time with instant feedback.
 * Filter by exam, subject, chapter, topic. Shows explanations after answering.
 */
import { useState, useMemo, useCallback } from 'react';
import { Dumbbell, ChevronDown, ArrowRight, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import { useUser } from '../../contexts/UserContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

export default function PracticePage() {
  const { exams, subjects, chapters, getSubjectsForExam, getChaptersForSubject, getQuestionsForFilters, savePracticeSession } = useExam();
  const { user } = useUser();

  // Filters
  const [examFilter, setExamFilter] = useState(user.selectedExamId || 'all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [chapterFilter, setChapterFilter] = useState('all');

  // Practice state
  const [loaded, setLoaded] = useState(false);
  const [practiceQuestions, setPracticeQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [results, setResults] = useState({ correct: 0, wrong: 0, total: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);

  const filteredSubjects = useMemo(() => {
    if (examFilter === 'all') return subjects;
    return getSubjectsForExam(examFilter);
  }, [examFilter, subjects, getSubjectsForExam]);

  const filteredChapters = useMemo(() => {
    if (subjectFilter === 'all') return [];
    return getChaptersForSubject(subjectFilter);
  }, [subjectFilter, getChaptersForSubject]);

  const loadQuestions = useCallback(() => {
    const qs = getQuestionsForFilters({
      examId: examFilter,
      subjectId: subjectFilter,
      chapterId: chapterFilter,
    });
    // Shuffle
    const shuffled = [...qs].sort(() => Math.random() - 0.5);
    setPracticeQuestions(shuffled);
    setLoaded(true);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setResults({ correct: 0, wrong: 0, total: 0 });
    setSessionComplete(false);
  }, [examFilter, subjectFilter, chapterFilter, getQuestionsForFilters]);

  const currentQ = practiceQuestions[currentIndex];

  const handleAnswer = (optionIndex) => {
    if (selectedAnswer !== null) return; // already answered
    setSelectedAnswer(optionIndex);
    setShowExplanation(true);
    const isCorrect = optionIndex === currentQ.correctIndex;
    setResults(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    if (currentIndex < practiceQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setSessionComplete(true);
      savePracticeSession({
        ...results,
        total: results.total,
        date: new Date().toISOString(),
        examId: examFilter,
        subjectId: subjectFilter,
      });
    }
  };

  const resetSession = () => {
    setLoaded(false);
    setPracticeQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setResults({ correct: 0, wrong: 0, total: 0 });
    setSessionComplete(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Practice</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Answer questions one at a time with instant feedback. Your session is saved when you finish.
        </p>
      </div>

      {/* Filters */}
      <Card className="!p-4 mb-6">
        <div className="flex flex-wrap items-end gap-3">
          <FilterSelect label="Exam" value={examFilter} onChange={(v) => { setExamFilter(v); setSubjectFilter('all'); setChapterFilter('all'); }}>
            <option value="all">All</option>
            {exams.map(e => <option key={e.id} value={e.id}>{e.shortName}</option>)}
          </FilterSelect>

          <FilterSelect label="Subject" value={subjectFilter} onChange={(v) => { setSubjectFilter(v); setChapterFilter('all'); }}>
            <option value="all">All</option>
            {filteredSubjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </FilterSelect>

          <FilterSelect label="Chapter" value={chapterFilter} onChange={setChapterFilter}>
            <option value="all">All</option>
            {filteredChapters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </FilterSelect>

          <Button onClick={loadQuestions}>
            <Dumbbell size={16} /> Load questions
          </Button>
        </div>
      </Card>

      {/* Session complete */}
      {sessionComplete && (
        <Card className="text-center !p-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-accent-success/15 text-accent-success">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Session Complete! 🎉</h2>
          <div className="flex justify-center gap-6 my-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-success">{results.correct}</p>
              <p className="text-xs text-[var(--text-secondary)]">Correct</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-danger">{results.wrong}</p>
              <p className="text-xs text-[var(--text-secondary)]">Wrong</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-primary">{results.total > 0 ? Math.round((results.correct / results.total) * 100) : 0}%</p>
              <p className="text-xs text-[var(--text-secondary)]">Accuracy</p>
            </div>
          </div>
          <Button onClick={resetSession} variant="secondary">
            <RotateCcw size={16} /> Practice Again
          </Button>
        </Card>
      )}

      {/* Question card */}
      {loaded && !sessionComplete && currentQ && (
        <div className="space-y-4">
          {/* Progress bar */}
          <div className="flex items-center gap-3 mb-2">
            <ProgressBar
              value={currentIndex + 1}
              max={practiceQuestions.length}
              color="gradient"
              showPercent={false}
              className="flex-1"
            />
            <span className="text-sm text-[var(--text-secondary)] shrink-0">
              {currentIndex + 1}/{practiceQuestions.length}
            </span>
          </div>

          {/* Stats bar */}
          <div className="flex items-center gap-4 text-sm">
            <span className="text-accent-success flex items-center gap-1">
              <CheckCircle2 size={14} /> {results.correct}
            </span>
            <span className="text-accent-danger flex items-center gap-1">
              <XCircle size={14} /> {results.wrong}
            </span>
            <span className="text-[var(--text-secondary)]">
              Accuracy: {results.total > 0 ? Math.round((results.correct / results.total) * 100) : 0}%
            </span>
            {currentQ.difficulty && (
              <Badge variant={currentQ.difficulty === 'easy' ? 'success' : currentQ.difficulty === 'hard' ? 'danger' : 'warning'} size="sm">
                {currentQ.difficulty}
              </Badge>
            )}
          </div>

          {/* Question */}
          <Card className="!p-6">
            <p className="text-base font-medium text-[var(--text-primary)] mb-6 leading-relaxed">
              Q{currentIndex + 1}. {currentQ.text}
            </p>

            <div className="space-y-3">
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedAnswer === i;
                const isCorrect = i === currentQ.correctIndex;
                const answered = selectedAnswer !== null;
                let optionClass = 'border-[var(--border-primary)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] cursor-pointer';

                if (answered) {
                  if (isCorrect) {
                    optionClass = 'border-accent-success bg-accent-success/10';
                  } else if (isSelected && !isCorrect) {
                    optionClass = 'border-accent-danger bg-accent-danger/10';
                  } else {
                    optionClass = 'border-[var(--border-secondary)] opacity-60';
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={answered}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left text-sm transition-all ${optionClass} ${answered ? '' : 'active:scale-[0.98]'}`}
                  >
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                      answered && isCorrect ? 'bg-accent-success text-white' : answered && isSelected ? 'bg-accent-danger text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1 text-[var(--text-primary)]">{opt}</span>
                    {answered && isCorrect && <CheckCircle2 size={18} className="text-accent-success shrink-0" />}
                    {answered && isSelected && !isCorrect && <XCircle size={18} className="text-accent-danger shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && currentQ.explanation && (
              <div className="mt-6 p-4 rounded-xl bg-accent-info/10 border border-accent-info/20">
                <p className="text-xs font-semibold text-accent-info mb-1">EXPLANATION</p>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">{currentQ.explanation}</p>
              </div>
            )}

            {/* Next button */}
            {selectedAnswer !== null && (
              <div className="mt-6 flex justify-end">
                <Button onClick={handleNext}>
                  {currentIndex < practiceQuestions.length - 1 ? (
                    <>Next <ArrowRight size={16} /></>
                  ) : (
                    'Finish Session'
                  )}
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Not loaded state */}
      {!loaded && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
          <Dumbbell size={32} className="text-[var(--text-tertiary)] mb-3" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No questions loaded</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Choose a topic (or keep the default daily practice) and press Load questions.
          </p>
        </div>
      )}

      {/* Loaded but no questions found */}
      {loaded && !sessionComplete && practiceQuestions.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">No questions found</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Try different filters.</p>
        </div>
      )}
    </div>
  );
}

function FilterSelect({ label, value, onChange, children }) {
  return (
    <div className="min-w-36 flex-1">
      <label className="mb-1 block text-xs font-medium text-[var(--text-tertiary)]">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="h-9 w-full appearance-none rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 pr-8 text-sm text-[var(--text-primary)] cursor-pointer outline-none focus:border-[var(--border-focus)] transition-colors"
        >
          {children}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-tertiary)]" />
      </div>
    </div>
  );
}
