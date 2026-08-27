/**
 * StudyMode — the core flashcard study experience.
 * Features a 3D card flip animation, SRS confidence rating,
 * keyboard shortcuts, progress bar, and session summary.
 */
import { useState, useMemo, useCallback, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  RotateCcw,
  X,
  Keyboard,
  CheckCircle2,
  Zap,
  Brain,
  Flame,
  Trophy,
} from 'lucide-react';
import { useFlashcards } from '../../contexts/FlashcardContext';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import { formatInterval, getPreviewIntervals } from './srs';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import EmptyState from '../../components/ui/EmptyState';

// Rating config: maps quality to label, color, and icon
const RATINGS = [
  { quality: 0, label: 'Again', key: '1', color: '#EF4444', bgColor: 'rgba(239,68,68,0.1)', icon: RotateCcw },
  { quality: 1, label: 'Hard', key: '2', color: '#F59E0B', bgColor: 'rgba(245,158,11,0.1)', icon: Flame },
  { quality: 2, label: 'Good', key: '3', color: '#10B981', bgColor: 'rgba(16,185,129,0.1)', icon: Brain },
  { quality: 3, label: 'Easy', key: '4', color: '#6366F1', bgColor: 'rgba(99,102,241,0.1)', icon: Zap },
];

export default function StudyMode() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const {
    decks,
    reviewCard,
    getDueCards,
    startStudySession,
    updateStudySession,
    endStudySession,
    studySession,
  } = useFlashcards();

  const deck = decks.find((d) => d.id === deckId);

  // Get study cards — due cards first, then all cards if none are due
  const studyCards = useMemo(() => {
    if (!deck) return [];
    const due = getDueCards(deck.id);
    return due.length > 0 ? due : deck.cards;
  }, [deck, getDueCards]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [sessionStats, setSessionStats] = useState({ again: 0, hard: 0, good: 0, easy: 0, total: 0 });
  const [startTime] = useState(Date.now());

  // Start session on mount
  useEffect(() => {
    if (deck && studyCards.length > 0) {
      startStudySession(deck.id);
    }
    // Cleanup: end session on unmount
    return () => {
      // Note: this won't run if navigating away after summary
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentCard = studyCards[currentIndex];
  const previews = currentCard ? getPreviewIntervals(currentCard) : null;

  // Flip the card
  const flipCard = useCallback(() => {
    if (!showSummary && currentCard) {
      setIsFlipped((prev) => !prev);
    }
  }, [showSummary, currentCard]);

  // Rate the card and move to next
  const rateCard = useCallback(
    (quality) => {
      if (!isFlipped || !currentCard || !deck) return;

      // Update SRS
      reviewCard(deck.id, currentCard.id, quality);

      // Track session stats
      const ratingLabel = ['again', 'hard', 'good', 'easy'][quality];
      updateStudySession(ratingLabel);
      setSessionStats((prev) => ({
        ...prev,
        [ratingLabel]: prev[ratingLabel] + 1,
        total: prev.total + 1,
      }));

      // Move to next card or show summary
      if (currentIndex < studyCards.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
      } else {
        endStudySession();
        setShowSummary(true);
      }
    },
    [isFlipped, currentCard, deck, currentIndex, studyCards.length, reviewCard, updateStudySession, endStudySession]
  );

  // --- Keyboard Shortcuts ---
  useKeyboardShortcut('Space', flipCard, { enabled: !showSummary });
  useKeyboardShortcut(
    ['1', '2', '3', '4'],
    (key) => {
      if (isFlipped) rateCard(parseInt(key) - 1);
    },
    { enabled: !showSummary && isFlipped }
  );
  useKeyboardShortcut('Escape', () => navigate(`/flashcards/${deckId}`), { enabled: true });

  // Handle missing deck or empty cards
  if (!deck) {
    return (
      <EmptyState
        icon={Brain}
        title="Deck not found"
        action="Back to Decks"
        onAction={() => navigate('/flashcards')}
      />
    );
  }

  if (studyCards.length === 0) {
    return (
      <EmptyState
        icon={CheckCircle2}
        title="All caught up! 🎉"
        description="No cards are due for review. Come back later or add new cards."
        action="Back to Deck"
        onAction={() => navigate(`/flashcards/${deckId}`)}
      />
    );
  }

  // --- Session Summary ---
  if (showSummary) {
    const elapsed = Math.round((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    const accuracy = sessionStats.total > 0
      ? Math.round(((sessionStats.good + sessionStats.easy) / sessionStats.total) * 100)
      : 0;

    return (
      <div className="max-w-lg mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-20 h-20 rounded-3xl mx-auto mb-4 flex items-center justify-center animate-scale-in"
            style={{ background: 'var(--gradient-primary)' }}
          >
            <Trophy size={36} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">
            Session Complete!
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Great work studying <strong>{deck.name}</strong>
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] p-4 text-center">
            <p className="text-2xl font-bold text-[var(--text-primary)]">{sessionStats.total}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Cards Reviewed</p>
          </div>
          <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] p-4 text-center">
            <p className="text-2xl font-bold text-accent-success">{accuracy}%</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Accuracy</p>
          </div>
          <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] p-4 text-center">
            <p className="text-2xl font-bold text-accent-primary">
              {minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`}
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Time Spent</p>
          </div>
          <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] p-4 text-center">
            <p className="text-2xl font-bold text-accent-warning">{sessionStats.again}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Need Review</p>
          </div>
        </div>

        {/* Rating breakdown */}
        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] p-4 mb-6">
          <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-3">Rating Breakdown</h3>
          <div className="space-y-2">
            {RATINGS.map((r) => {
              const count = sessionStats[r.label.toLowerCase()];
              const pct = sessionStats.total > 0 ? (count / sessionStats.total) * 100 : 0;
              return (
                <div key={r.quality} className="flex items-center gap-3">
                  <span className="text-xs font-medium w-12" style={{ color: r.color }}>
                    {r.label}
                  </span>
                  <div className="flex-1 h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: r.color }}
                    />
                  </div>
                  <span className="text-xs text-[var(--text-tertiary)] w-6 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => navigate(`/flashcards/${deckId}`)}
          >
            Back to Deck
          </Button>
          <Button
            variant="gradient"
            className="flex-1"
            onClick={() => {
              setCurrentIndex(0);
              setIsFlipped(false);
              setShowSummary(false);
              setSessionStats({ again: 0, hard: 0, good: 0, easy: 0, total: 0 });
              startStudySession(deck.id);
            }}
          >
            <RotateCcw size={16} /> Study Again
          </Button>
        </div>
      </div>
    );
  }

  // --- Study Mode UI ---
  return (
    <div className="max-w-2xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <Link
          to={`/flashcards/${deckId}`}
          className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-accent-primary transition-colors"
        >
          <ArrowLeft size={16} />
          <span>{deck.name}</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-[var(--text-secondary)]">
            {currentIndex + 1} / {studyCards.length}
          </span>
          <button
            onClick={() => {
              endStudySession();
              navigate(`/flashcards/${deckId}`);
            }}
            className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
            aria-label="Exit study mode"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar
        value={currentIndex}
        max={studyCards.length}
        showPercent={false}
        size="sm"
        color="gradient"
        className="mb-8"
      />

      {/* Flashcard */}
      <div
        className="flashcard-container mb-8"
        style={{ minHeight: '320px' }}
      >
        <div
          className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}
          onClick={flipCard}
          style={{ cursor: 'pointer', minHeight: '320px' }}
        >
          {/* Front */}
          <div
            className="flashcard-front bg-[var(--bg-card)] border border-[var(--border-primary)] shadow-[var(--shadow-lg)]"
          >
            <div className="text-center px-8">
              <p className="text-xs uppercase tracking-wider text-[var(--text-tertiary)] font-medium mb-4">
                Question
              </p>
              <p className="text-xl font-semibold text-[var(--text-primary)] leading-relaxed">
                {currentCard.front}
              </p>
              <p className="text-xs text-[var(--text-tertiary)] mt-8">
                Click or press <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-mono text-[10px]">Space</kbd> to flip
              </p>
            </div>
          </div>

          {/* Back */}
          <div
            className="flashcard-back border border-[var(--border-primary)] shadow-[var(--shadow-lg)]"
            style={{ background: 'var(--bg-card)' }}
          >
            <div className="text-center px-8">
              <p className="text-xs uppercase tracking-wider text-accent-primary font-medium mb-4">
                Answer
              </p>
              <p className="text-xl font-semibold text-[var(--text-primary)] leading-relaxed">
                {currentCard.back}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rating buttons (visible only when card is flipped) */}
      <div
        className={`transition-all duration-300 ${
          isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <p className="text-center text-xs text-[var(--text-tertiary)] mb-3">
          How well did you know this?
        </p>
        <div className="grid grid-cols-4 gap-2">
          {RATINGS.map((r) => {
            const Icon = r.icon;
            const previewKey = r.label.toLowerCase();
            const interval = previews ? previews[previewKey] : 0;

            return (
              <button
                key={r.quality}
                onClick={() => rateCard(r.quality)}
                className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border border-[var(--border-primary)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
                style={{
                  backgroundColor: r.bgColor,
                  borderColor: `${r.color}30`,
                }}
              >
                <Icon size={20} style={{ color: r.color }} />
                <span className="text-xs font-semibold" style={{ color: r.color }}>
                  {r.label}
                </span>
                <span className="text-[10px] text-[var(--text-tertiary)]">
                  {formatInterval(interval)}
                </span>
                <kbd className="text-[9px] px-1 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-tertiary)] font-mono">
                  {r.key}
                </kbd>
              </button>
            );
          })}
        </div>
      </div>

      {/* Keyboard shortcut hint */}
      <div className="flex items-center justify-center gap-2 mt-6 text-xs text-[var(--text-tertiary)]">
        <Keyboard size={12} />
        <span>
          <kbd className="px-1 py-0.5 rounded bg-[var(--bg-secondary)] font-mono text-[10px]">Space</kbd> flip
          · <kbd className="px-1 py-0.5 rounded bg-[var(--bg-secondary)] font-mono text-[10px]">1-4</kbd> rate
          · <kbd className="px-1 py-0.5 rounded bg-[var(--bg-secondary)] font-mono text-[10px]">Esc</kbd> exit
        </span>
      </div>
    </div>
  );
}
