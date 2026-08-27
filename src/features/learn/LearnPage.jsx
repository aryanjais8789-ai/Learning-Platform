/**
 * LearnPage — Browse exams → subjects → chapters → topics with progress tracking.
 * Left sidebar: Exam & subject selector. Right panel: Topics list with completion toggle.
 */
import { useState, useMemo } from 'react';
import {
  BookOpen,
  ChevronRight,
  GraduationCap,
  Search,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  Clock,
} from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import { useUser } from '../../contexts/UserContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

export default function LearnPage() {
  const {
    exams, subjects, chapters, topics,
    topicProgress, toggleTopicComplete,
    bookmarkedTopics, toggleBookmark,
    getSubjectsForExam, getChaptersForSubject, getTopicsForChapter,
  } = useExam();
  const { user } = useUser();

  const [selectedExamId, setSelectedExamId] = useState(user.selectedExamId || exams[0]?.id);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [search, setSearch] = useState('');

  const examSubjects = useMemo(() => getSubjectsForExam(selectedExamId), [selectedExamId, getSubjectsForExam]);
  const subjectChapters = useMemo(() => selectedSubjectId ? getChaptersForSubject(selectedSubjectId) : [], [selectedSubjectId, getChaptersForSubject]);
  const chapterTopics = useMemo(() => selectedChapterId ? getTopicsForChapter(selectedChapterId) : [], [selectedChapterId, getTopicsForChapter]);

  // Filter topics by search
  const filteredTopics = useMemo(() => {
    if (!search.trim()) return chapterTopics;
    return chapterTopics.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
  }, [chapterTopics, search]);

  // All topics for search-all mode
  const allTopicsSearch = useMemo(() => {
    if (!search.trim() || selectedChapterId) return null;
    return topics.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
  }, [search, selectedChapterId, topics]);

  // Calculate progress for chapters
  const getChapterProgress = (chapterId) => {
    const chTopics = getTopicsForChapter(chapterId);
    if (chTopics.length === 0) return 0;
    const completed = chTopics.filter(t => topicProgress[t.id] || t.completed).length;
    return Math.round((completed / chTopics.length) * 100);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Learn</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Browse exams, subjects, chapters and topics. Track what you have completed.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-tertiary)]" />
        <input
          className="h-9 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 py-1 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] transition-colors"
          placeholder="Search topics by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-4">
          {/* Exams */}
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-tertiary)] uppercase">
              <GraduationCap size={14} /> Exams
            </p>
            <div className="space-y-1">
              {exams.map(exam => (
                <button
                  key={exam.id}
                  onClick={() => {
                    setSelectedExamId(exam.id);
                    setSelectedSubjectId(null);
                    setSelectedChapterId(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                    selectedExamId === exam.id
                      ? 'bg-accent-primary/10 text-accent-primary font-medium'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                  }`}
                >
                  <span>{exam.shortName}</span>
                  <ChevronRight size={14} className="opacity-60" />
                </button>
              ))}
            </div>
          </div>

          {/* Subjects */}
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-tertiary)] uppercase">
              <BookOpen size={14} /> Subjects
            </p>
            <div className="space-y-1">
              {examSubjects.length === 0 ? (
                <p className="px-3 text-sm text-[var(--text-tertiary)]">Select an exam above.</p>
              ) : (
                examSubjects.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setSelectedSubjectId(sub.id);
                      setSelectedChapterId(null);
                    }}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                      selectedSubjectId === sub.id
                        ? 'bg-accent-primary/10 text-accent-primary font-medium'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                    }`}
                  >
                    <span>{sub.icon}</span>
                    <span className="flex-1 text-left">{sub.name}</span>
                    <ChevronRight size={14} className="opacity-60" />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Chapters */}
          {selectedSubjectId && (
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-tertiary)] uppercase">
                📖 Chapters
              </p>
              <div className="space-y-1">
                {subjectChapters.map(ch => {
                  const progress = getChapterProgress(ch.id);
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`flex w-full flex-col rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                        selectedChapterId === ch.id
                          ? 'bg-accent-primary/10 text-accent-primary font-medium'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span>{ch.name}</span>
                        <span className="text-[10px] text-[var(--text-tertiary)]">{progress}%</span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-[var(--bg-secondary)] mt-1.5">
                        <div
                          className="h-1 rounded-full bg-accent-success transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>

        {/* Topics panel */}
        <section>
          <p className="mb-3 text-sm text-[var(--text-secondary)]">Topics</p>

          {/* Search results across all topics */}
          {allTopicsSearch && allTopicsSearch.length > 0 && (
            <div className="space-y-2">
              {allTopicsSearch.map(topic => (
                <TopicRow
                  key={topic.id}
                  topic={topic}
                  isComplete={topicProgress[topic.id] || topic.completed}
                  isBookmarked={bookmarkedTopics.includes(topic.id)}
                  onToggleComplete={() => toggleTopicComplete(topic.id)}
                  onToggleBookmark={() => toggleBookmark(topic.id)}
                />
              ))}
            </div>
          )}

          {/* Chapter topics */}
          {selectedChapterId && filteredTopics.length > 0 && (
            <div className="space-y-2">
              {filteredTopics.map(topic => (
                <TopicRow
                  key={topic.id}
                  topic={topic}
                  isComplete={topicProgress[topic.id] || topic.completed}
                  isBookmarked={bookmarkedTopics.includes(topic.id)}
                  onToggleComplete={() => toggleTopicComplete(topic.id)}
                  onToggleBookmark={() => toggleBookmark(topic.id)}
                />
              ))}
            </div>
          )}

          {/* Empty states */}
          {selectedChapterId && filteredTopics.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">No topics found</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {search ? 'Try a different search term.' : 'New lessons are added regularly — check back soon.'}
              </p>
            </div>
          )}

          {!selectedChapterId && !allTopicsSearch && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
              <BookOpen size={32} className="text-[var(--text-tertiary)] mb-3" />
              <p className="text-sm font-medium text-[var(--text-primary)]">Select a chapter to view topics</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Choose an exam, subject, and chapter from the sidebar to start learning.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function TopicRow({ topic, isComplete, isBookmarked, onToggleComplete, onToggleBookmark }) {
  return (
    <Card className="!p-3">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleComplete}
          className="shrink-0 cursor-pointer transition-colors"
          aria-label={isComplete ? 'Mark incomplete' : 'Mark complete'}
        >
          {isComplete ? (
            <CheckCircle2 size={20} className="text-accent-success" />
          ) : (
            <Circle size={20} className="text-[var(--text-tertiary)] hover:text-accent-primary" />
          )}
        </button>
        <span className={`flex-1 text-sm ${isComplete ? 'line-through text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'}`}>
          {topic.name}
        </span>
        <button
          onClick={onToggleBookmark}
          className="shrink-0 p-1 cursor-pointer transition-colors"
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {isBookmarked ? (
            <BookmarkCheck size={16} className="text-accent-warning" />
          ) : (
            <Bookmark size={16} className="text-[var(--text-tertiary)] hover:text-accent-warning" />
          )}
        </button>
      </div>
    </Card>
  );
}
