/**
 * TestsPage — Browse tests, take timed tests, see results.
 * Filters: Test type, exam, subject. Test cards with start button.
 * Full test-taking mode with timer, question nav, submit, and results.
 */
import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Target, Clock, Trophy, ChevronDown, Play, ArrowRight, ArrowLeft, CheckCircle2, XCircle, Timer } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

export default function TestsPage() {
  const { exams, subjects, testTypes, getTestsForFilters, questions, saveTestResult } = useExam();

  const [typeFilter, setTypeFilter] = useState('all');
  const [examFilter, setExamFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');

  // Test-taking state
  const [activeTest, setActiveTest] = useState(null);
  const [testQuestions, setTestQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [testComplete, setTestComplete] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const timerRef = useRef(null);

  const filteredTests = useMemo(() => getTestsForFilters({
    type: typeFilter, examId: examFilter, subjectId: subjectFilter,
  }), [typeFilter, examFilter, subjectFilter, getTestsForFilters]);

  const startTest = useCallback((test) => {
    const tqs = test.questionIds
      .map(id => questions.find(q => q.id === id))
      .filter(Boolean)
      .filter((q, i, arr) => arr.findIndex(a => a.id === q.id) === i); // dedupe
    setActiveTest(test);
    setTestQuestions(tqs);
    setCurrentQIndex(0);
    setAnswers({});
    setTimeLeft(test.duration * 60);
    setTestComplete(false);
    setTestResult(null);
  }, [questions]);

  // Timer countdown
  useEffect(() => {
    if (!activeTest || testComplete) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [activeTest, testComplete]);

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    testQuestions.forEach(q => {
      if (answers[q.id] !== undefined) {
        if (answers[q.id] === q.correctIndex) correct++;
        else wrong++;
      } else {
        unanswered++;
      }
    });
    const result = {
      testId: activeTest.id,
      testTitle: activeTest.title,
      correct,
      wrong,
      unanswered,
      total: testQuestions.length,
      score: Math.round((correct / testQuestions.length) * 100),
      date: new Date().toISOString(),
      timeTaken: activeTest.duration * 60 - timeLeft,
    };
    setTestResult(result);
    setTestComplete(true);
    saveTestResult(result);
  }, [answers, testQuestions, activeTest, timeLeft, saveTestResult]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const exitTest = () => {
    setActiveTest(null);
    setTestComplete(false);
    setTestResult(null);
  };

  // ========= TEST-TAKING VIEW =========
  if (activeTest && !testComplete) {
    const currentQ = testQuestions[currentQIndex];
    return (
      <div>
        {/* Test header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-lg font-semibold text-[var(--text-primary)]">{activeTest.title}</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Question {currentQIndex + 1} of {testQuestions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold ${timeLeft < 60 ? 'bg-accent-danger/15 text-accent-danger animate-pulse' : 'bg-accent-warning/15 text-accent-warning'}`}>
              <Timer size={16} />
              {formatTime(timeLeft)}
            </div>
            <Button variant="danger" size="sm" onClick={submitTest}>Submit Test</Button>
          </div>
        </div>

        {/* Progress */}
        <ProgressBar value={Object.keys(answers).length} max={testQuestions.length} color="gradient" showPercent={false} className="mb-4" />

        {/* Question navigation dots */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {testQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => setCurrentQIndex(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer transition-all ${
                i === currentQIndex
                  ? 'bg-accent-primary text-white scale-110'
                  : answers[q.id] !== undefined
                  ? 'bg-accent-success/20 text-accent-success'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-tertiary)] hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* Question */}
        {currentQ && (
          <Card className="!p-6">
            <p className="text-base font-medium text-[var(--text-primary)] mb-6 leading-relaxed">
              Q{currentQIndex + 1}. {currentQ.text}
            </p>
            <div className="space-y-3">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setAnswers(prev => ({ ...prev, [currentQ.id]: i }))}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left text-sm transition-all cursor-pointer active:scale-[0.98] ${
                    answers[currentQ.id] === i
                      ? 'border-accent-primary bg-accent-primary/10'
                      : 'border-[var(--border-primary)] hover:bg-[var(--bg-card-hover)]'
                  }`}
                >
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    answers[currentQ.id] === i ? 'bg-accent-primary text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <Button
                variant="ghost"
                disabled={currentQIndex === 0}
                onClick={() => setCurrentQIndex(prev => prev - 1)}
              >
                <ArrowLeft size={16} /> Previous
              </Button>
              <Button
                onClick={() => {
                  if (currentQIndex < testQuestions.length - 1) setCurrentQIndex(prev => prev + 1);
                }}
                disabled={currentQIndex === testQuestions.length - 1}
              >
                Next <ArrowRight size={16} />
              </Button>
            </div>
          </Card>
        )}
      </div>
    );
  }

  // ========= RESULT VIEW =========
  if (testComplete && testResult) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center !p-8">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'var(--gradient-primary)' }}>
            <Trophy size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Test Complete!</h2>
          <p className="text-sm text-[var(--text-secondary)] mb-6">{testResult.testTitle}</p>

          <div className="inline-block mb-6">
            <div className="text-5xl font-bold gradient-text">{testResult.score}%</div>
            <p className="text-sm text-[var(--text-secondary)] mt-1">Your Score</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-3 rounded-xl bg-accent-success/10">
              <p className="text-2xl font-bold text-accent-success">{testResult.correct}</p>
              <p className="text-xs text-[var(--text-secondary)]">Correct</p>
            </div>
            <div className="p-3 rounded-xl bg-accent-danger/10">
              <p className="text-2xl font-bold text-accent-danger">{testResult.wrong}</p>
              <p className="text-xs text-[var(--text-secondary)]">Wrong</p>
            </div>
            <div className="p-3 rounded-xl bg-accent-warning/10">
              <p className="text-2xl font-bold text-accent-warning">{testResult.unanswered}</p>
              <p className="text-xs text-[var(--text-secondary)]">Skipped</p>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] mb-6">
            Time taken: {formatTime(testResult.timeTaken)}
          </p>

          {/* Review answers */}
          <div className="text-left space-y-4 mb-6">
            <h3 className="font-semibold text-[var(--text-primary)]">Review Answers</h3>
            {testQuestions.map((q, i) => {
              const userAnswer = answers[q.id];
              const isCorrect = userAnswer === q.correctIndex;
              return (
                <div key={q.id} className="p-4 rounded-xl bg-[var(--bg-secondary)]">
                  <div className="flex items-start gap-2 mb-2">
                    {userAnswer !== undefined ? (
                      isCorrect ? <CheckCircle2 size={16} className="text-accent-success mt-0.5 shrink-0" /> : <XCircle size={16} className="text-accent-danger mt-0.5 shrink-0" />
                    ) : (
                      <span className="text-xs text-[var(--text-tertiary)] mt-0.5">—</span>
                    )}
                    <p className="text-sm text-[var(--text-primary)]">{i + 1}. {q.text}</p>
                  </div>
                  <p className="text-xs text-accent-success ml-6">Answer: {q.options[q.correctIndex]}</p>
                  {userAnswer !== undefined && !isCorrect && (
                    <p className="text-xs text-accent-danger ml-6">Your answer: {q.options[userAnswer]}</p>
                  )}
                </div>
              );
            })}
          </div>

          <Button onClick={exitTest} variant="secondary">
            Back to Tests
          </Button>
        </Card>
      </div>
    );
  }

  // ========= TEST LIST VIEW =========
  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Tests</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Quizzes, mock tests, previous year questions and daily practice.
        </p>
      </div>

      {/* Filters */}
      <Card className="!p-4 mb-6">
        <div className="flex flex-wrap items-end gap-3">
          <FilterSelect label="Test type" value={typeFilter} onChange={setTypeFilter}>
            <option value="all">All</option>
            {testTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </FilterSelect>
          <FilterSelect label="Exam" value={examFilter} onChange={setExamFilter}>
            <option value="all">All</option>
            {exams.map(e => <option key={e.id} value={e.id}>{e.shortName}</option>)}
          </FilterSelect>
          <FilterSelect label="Subject" value={subjectFilter} onChange={setSubjectFilter}>
            <option value="all">All</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </FilterSelect>
        </div>
      </Card>

      {/* Test cards */}
      {filteredTests.length > 0 ? (
        <div className="space-y-3 stagger-children">
          {filteredTests.map(test => {
            const exam = exams.find(e => e.id === test.examId);
            return (
              <Card key={test.id} className="!p-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: (exam?.color || '#6366F1') + '15', color: exam?.color || '#6366F1' }}
                  >
                    <Target size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[var(--text-primary)] text-sm">{test.title}</h3>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                        <Target size={12} /> {test.questionCount} Qs
                      </span>
                      <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                        <Clock size={12} /> {test.duration} min
                      </span>
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {test.attempts?.toLocaleString()} attempts
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={test.difficulty === 'easy' ? 'success' : test.difficulty === 'hard' ? 'danger' : 'warning'} size="sm">
                      {test.difficulty}
                    </Badge>
                    <Button size="sm" onClick={() => startTest(test)}>
                      <Play size={14} /> Start
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
          <Target size={32} className="text-[var(--text-tertiary)] mb-3" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No tests found</p>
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
