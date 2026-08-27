/**
 * LiveClassesPage — Upcoming and recorded live classes schedule.
 */
import { useState } from 'react';
import { Video, Clock, Users, Play, Calendar, ExternalLink } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function LiveClassesPage() {
  const { liveClasses, exams } = useExam();
  const [tab, setTab] = useState('upcoming');

  const upcoming = liveClasses.filter(c => c.status === 'upcoming');
  const recorded = liveClasses.filter(c => c.status === 'recorded');
  const displayClasses = tab === 'upcoming' ? upcoming : recorded;

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Live Classes</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Attend live sessions with expert teachers or watch recordings at your pace.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[var(--bg-secondary)] rounded-xl mb-6 w-fit">
        {[
          { id: 'upcoming', label: 'Upcoming', count: upcoming.length },
          { id: 'recorded', label: 'Recorded', count: recorded.length },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              tab === t.id
                ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Classes list */}
      {displayClasses.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 stagger-children">
          {displayClasses.map(cls => {
            const exam = exams.find(e => e.id === cls.examId);
            return (
              <Card key={cls.id} className="!p-0 overflow-hidden">
                {/* Color banner */}
                <div
                  className="h-2"
                  style={{ background: exam?.color || 'var(--gradient-primary)' }}
                />
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-accent-info/15 text-accent-info">
                      <Video size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[var(--text-primary)] text-sm">{cls.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cls.subject}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="text-base">{cls.teacherAvatar}</span>
                      <span>{cls.teacher}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {cls.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {cls.time}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {cls.duration} min</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                      <Users size={12} />
                      <span>{cls.enrolled} enrolled</span>
                      {cls.views && <span>· {cls.views.toLocaleString()} views</span>}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    {exam && (
                      <Badge variant="primary" size="sm">{exam.shortName}</Badge>
                    )}
                    {cls.status === 'upcoming' ? (
                      <Button size="sm" className="ml-auto">
                        <Calendar size={14} /> Join Class
                      </Button>
                    ) : (
                      <Button size="sm" variant="secondary" className="ml-auto">
                        <Play size={14} /> Watch Recording
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-card)] p-10 text-center">
          <Video size={32} className="text-[var(--text-tertiary)] mb-3" />
          <p className="text-sm font-medium text-[var(--text-primary)]">No classes found</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">New classes are scheduled regularly.</p>
        </div>
      )}
    </div>
  );
}
