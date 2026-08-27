/**
 * PlannerPage — Weekly study planner with add/remove study blocks.
 */
import { useState } from 'react';
import { Calendar, Plus, Trash2, X } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const timeSlots = [
  '6:00 AM – 8:00 AM',
  '8:00 AM – 9:00 AM',
  '9:00 AM – 10:30 AM',
  '10:30 AM – 12:00 PM',
  '12:00 PM – 1:00 PM',
  '2:00 PM – 3:30 PM',
  '3:30 PM – 5:00 PM',
  '5:00 PM – 6:30 PM',
  '7:00 PM – 8:30 PM',
  '8:30 PM – 10:00 PM',
];

export default function PlannerPage() {
  const { plannerEntries, addPlannerEntry, removePlannerEntry, subjects } = useExam();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newDay, setNewDay] = useState('Mon');
  const [newTimeSlot, setNewTimeSlot] = useState(timeSlots[0]);
  const [newSubjectId, setNewSubjectId] = useState('');
  const [newChapter, setNewChapter] = useState('');

  const handleAdd = () => {
    if (!newChapter.trim()) return;
    const sub = subjects.find(s => s.id === newSubjectId);
    addPlannerEntry({
      day: newDay,
      timeSlot: newTimeSlot,
      subjectId: newSubjectId || null,
      chapter: newChapter,
      color: sub?.color || '#6366F1',
    });
    setNewChapter('');
    setShowAddModal(false);
  };

  const getEntriesForDay = (day) => {
    return plannerEntries.filter(e => e.day === day).sort((a, b) => {
      const timeA = timeSlots.indexOf(a.timeSlot);
      const timeB = timeSlots.indexOf(b.timeSlot);
      return timeA - timeB;
    });
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Study Planner</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Plan your week for maximum productivity. Add study blocks for each day.
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={16} /> Add Block
        </Button>
      </div>

      {/* Weekly view */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {days.map(day => {
          const entries = getEntriesForDay(day);
          const isToday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()] === day;
          return (
            <Card
              key={day}
              className={`!p-0 overflow-hidden ${isToday ? '!border-accent-primary/40 shadow-[var(--shadow-glow)]' : ''}`}
            >
              <div className={`px-4 py-2.5 font-semibold text-sm flex items-center justify-between ${
                isToday
                  ? 'bg-accent-primary/10 text-accent-primary'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
              }`}>
                <span>{day}</span>
                {isToday && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-primary text-white font-medium">Today</span>
                )}
              </div>
              <div className="p-3 space-y-2 min-h-[120px]">
                {entries.length === 0 ? (
                  <p className="text-xs text-[var(--text-tertiary)] text-center py-4">No blocks</p>
                ) : (
                  entries.map(entry => (
                    <div
                      key={entry.id}
                      className="relative group rounded-lg p-2.5 text-xs"
                      style={{
                        backgroundColor: entry.color + '12',
                        borderLeft: `3px solid ${entry.color}`,
                      }}
                    >
                      <p className="font-medium text-[var(--text-primary)]">{entry.chapter}</p>
                      <p className="text-[var(--text-tertiary)] mt-0.5">{entry.timeSlot}</p>
                      <button
                        onClick={() => removePlannerEntry(entry.id)}
                        className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 p-1 rounded-md bg-[var(--bg-primary)] text-[var(--text-tertiary)] hover:text-accent-danger transition-all cursor-pointer"
                        aria-label="Remove"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add block modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Study Block">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Day</label>
              <select
                value={newDay}
                onChange={e => setNewDay(e.target.value)}
                className="h-9 w-full appearance-none rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] cursor-pointer outline-none focus:border-[var(--border-focus)]"
              >
                {days.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Time Slot</label>
              <select
                value={newTimeSlot}
                onChange={e => setNewTimeSlot(e.target.value)}
                className="h-9 w-full appearance-none rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] cursor-pointer outline-none focus:border-[var(--border-focus)]"
              >
                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Subject (optional)</label>
            <select
              value={newSubjectId}
              onChange={e => setNewSubjectId(e.target.value)}
              className="h-9 w-full appearance-none rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] cursor-pointer outline-none focus:border-[var(--border-focus)]"
            >
              <option value="">None</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">Topic / Chapter</label>
            <input
              value={newChapter}
              onChange={e => setNewChapter(e.target.value)}
              placeholder="e.g., Number System Practice"
              className="h-9 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!newChapter.trim()}>
              <Plus size={14} /> Add Block
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
