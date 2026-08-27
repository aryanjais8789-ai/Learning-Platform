/**
 * DoubtsPage — Community Q&A with filters, search, and ask-a-doubt modal.
 */
import { useState, useMemo } from 'react';
import { MessageCircle, Search, ChevronDown, Send, X, Clock, User } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import { useUser } from '../../contexts/UserContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

export default function DoubtsPage() {
  const { exams, subjects, doubts, doubtStatuses, addDoubt, addDoubtReply } = useExam();
  const { user } = useUser();

  const [statusFilter, setStatusFilter] = useState('all');
  const [examFilter, setExamFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [replyText, setReplyText] = useState('');

  // New doubt form
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newExam, setNewExam] = useState(user.selectedExamId || 'ssc');
  const [newSubject, setNewSubject] = useState('');

  const filteredDoubts = useMemo(() => {
    let d = [...doubts];
    if (statusFilter !== 'all') d = d.filter(x => x.status === statusFilter);
    if (examFilter !== 'all') d = d.filter(x => x.examId === examFilter);
    if (subjectFilter !== 'all') d = d.filter(x => x.subjectId === subjectFilter);
    if (search.trim()) {
      const s = search.toLowerCase();
      d = d.filter(x => x.title.toLowerCase().includes(s) || x.body.toLowerCase().includes(s));
    }
    return d;
  }, [doubts, statusFilter, examFilter, subjectFilter, search]);

  const handleSubmitDoubt = () => {
    if (!newTitle.trim()) return;
    addDoubt({
      title: newTitle,
      body: newBody,
      examId: newExam,
      subjectId: newSubject || null,
      author: user.name,
      authorAvatar: user.avatar,
    });
    setNewTitle('');
    setNewBody('');
    setShowAskModal(false);
  };

  const handleSubmitReply = () => {
    if (!replyText.trim() || !selectedDoubt) return;
    addDoubtReply(selectedDoubt.id, {
      author: user.name,
      authorAvatar: user.avatar,
      isTeacher: false,
      body: replyText,
    });
    setReplyText('');
    // refresh selected doubt
    setSelectedDoubt(prev => ({
      ...prev,
      replies: [...prev.replies, { id: 'temp', author: user.name, authorAvatar: user.avatar, body: replyText, createdAt: new Date().toISOString(), isTeacher: false }],
      replyCount: prev.replyCount + 1,
    }));
  };

  const statusColors = { open: 'warning', answered: 'info', resolved: 'success' };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now - d;
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  // Doubt detail view
  if (selectedDoubt) {
    const exam = exams.find(e => e.id === selectedDoubt.examId);
    return (
      <div>
        <button
          onClick={() => setSelectedDoubt(null)}
          className="flex items-center gap-1 text-sm text-accent-primary hover:underline mb-4 cursor-pointer"
        >
          ← Back to doubts
        </button>
        <Card className="!p-6 mb-4">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-2xl">{selectedDoubt.authorAvatar}</span>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">{selectedDoubt.title}</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-secondary)]">
                <span>{selectedDoubt.author}</span>
                <span>·</span>
                <span>{formatDate(selectedDoubt.createdAt)}</span>
                {exam && <Badge variant="primary" size="sm">{exam.shortName}</Badge>}
                <Badge variant={statusColors[selectedDoubt.status]} size="sm">{selectedDoubt.status}</Badge>
              </div>
            </div>
          </div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">{selectedDoubt.body}</p>
        </Card>

        {/* Replies */}
        <h3 className="font-semibold text-[var(--text-primary)] mb-3">
          {selectedDoubt.replies.length} {selectedDoubt.replies.length === 1 ? 'Reply' : 'Replies'}
        </h3>
        <div className="space-y-3 mb-6">
          {selectedDoubt.replies.map((reply, i) => (
            <Card key={reply.id || i} className="!p-4">
              <div className="flex items-start gap-3">
                <span className="text-lg">{reply.authorAvatar}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[var(--text-primary)]">{reply.author}</span>
                    {reply.isTeacher && <Badge variant="success" size="sm">Teacher</Badge>}
                    <span className="text-xs text-[var(--text-tertiary)]">{formatDate(reply.createdAt)}</span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">{reply.body}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Reply input */}
        <Card className="!p-4">
          <textarea
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            placeholder="Write your reply..."
            rows={3}
            className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] resize-none transition-colors"
          />
          <div className="flex justify-end mt-2">
            <Button onClick={handleSubmitReply} disabled={!replyText.trim()}>
              <Send size={14} /> Reply
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Doubts</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Ask questions, get answers from the community and verified teachers.
        </p>
      </div>

      {/* Filters */}
      <Card className="!p-4 mb-6">
        <div className="flex flex-wrap items-end gap-3">
          <FilterSelect label="Status" value={statusFilter} onChange={setStatusFilter}>
            <option value="all">All</option>
            {doubtStatuses.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </FilterSelect>
          <FilterSelect label="Exam" value={examFilter} onChange={setExamFilter}>
            <option value="all">All</option>
            {exams.map(e => <option key={e.id} value={e.id}>{e.shortName}</option>)}
          </FilterSelect>
          <FilterSelect label="Subject" value={subjectFilter} onChange={setSubjectFilter}>
            <option value="all">All</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </FilterSelect>
          <div className="min-w-40 flex-1">
            <label className="mb-1 block text-xs font-medium text-[var(--text-tertiary)]">Search</label>
            <div className="relative">
              <Search size={14} className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search doubts…"
                className="h-9 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] transition-colors"
              />
            </div>
          </div>
          <Button onClick={() => setShowAskModal(true)}>
            <MessageCircle size={14} /> Ask a doubt
          </Button>
        </div>
      </Card>

      {/* Doubts list */}
      {filteredDoubts.length > 0 ? (
        <div className="space-y-3 stagger-children">
          {filteredDoubts.map(doubt => {
            const exam = exams.find(e => e.id === doubt.examId);
            return (
              <Card
                key={doubt.id}
                hover
                onClick={() => setSelectedDoubt(doubt)}
                className="!p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{doubt.authorAvatar}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[var(--text-primary)] text-sm">{doubt.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{doubt.body}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className="text-xs text-[var(--text-tertiary)]">{doubt.author}</span>
                      <span className="text-xs text-[var(--text-tertiary)]">·</span>
                      <span className="text-xs text-[var(--text-tertiary)]">{formatDate(doubt.createdAt)}</span>
                      {exam && <Badge variant="primary" size="sm">{exam.shortName}</Badge>}
                      <Badge variant={statusColors[doubt.status]} size="sm">{doubt.status}</Badge>
                      {doubt.replyCount > 0 && (
                        <span className="text-xs text-[var(--text-tertiary)] flex items-center gap-1">
                          <MessageCircle size={12} /> {doubt.replyCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
          <MessageCircle size={32} className="text-[var(--text-tertiary)] mb-3" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No doubts found</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Try different filters or ask a new doubt.</p>
        </div>
      )}

      {/* Ask a doubt modal */}
      <Modal isOpen={showAskModal} onClose={() => setShowAskModal(false)} title="Ask a Doubt">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Title</label>
            <input
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="What's your doubt about?"
              className="h-9 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Description</label>
            <textarea
              value={newBody}
              onChange={e => setNewBody(e.target.value)}
              placeholder="Explain your doubt in detail..."
              rows={4}
              className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] resize-none transition-colors"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FilterSelect label="Exam" value={newExam} onChange={setNewExam}>
              {exams.map(e => <option key={e.id} value={e.id}>{e.shortName}</option>)}
            </FilterSelect>
            <FilterSelect label="Subject" value={newSubject} onChange={setNewSubject}>
              <option value="">Select subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </FilterSelect>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setShowAskModal(false)}>Cancel</Button>
            <Button onClick={handleSubmitDoubt} disabled={!newTitle.trim()}>
              <Send size={14} /> Submit
            </Button>
          </div>
        </div>
      </Modal>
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
