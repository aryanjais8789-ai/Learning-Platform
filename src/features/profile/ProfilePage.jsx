/**
 * ProfilePage — User profile, exam selection, settings, and study statistics.
 */
import { useState } from 'react';
import {
  User, Settings, BookOpen, Target, Flame, Trophy, Clock,
  ChevronRight, LogOut, Bell, Moon, Palette, Shield,
} from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { useExam } from '../../contexts/ExamContext';
import { useTheme } from '../../contexts/ThemeContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Toggle from '../../components/ui/Toggle';

export default function ProfilePage() {
  const { user, updateUser, selectExam } = useUser();
  const { exams } = useExam();
  const { theme, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);

  const selectedExam = exams.find(e => e.id === user.selectedExamId);

  const handleSaveProfile = () => {
    updateUser({ name: editName, email: editEmail });
    setIsEditing(false);
  };

  const stats = [
    { label: 'Questions Solved', value: user.totalQuestionsSolved.toLocaleString(), icon: Target, color: '#6366F1' },
    { label: 'Day Streak', value: user.streak, icon: Flame, color: '#EF4444' },
    { label: 'Accuracy', value: `${user.accuracy}%`, icon: Target, color: '#10B981' },
    { label: 'Tests Taken', value: user.totalTestsTaken, icon: Trophy, color: '#F59E0B' },
    { label: 'Study Hours', value: user.totalStudyHours, icon: Clock, color: '#8B5CF6' },
    { label: 'Rank', value: `#${user.rank.toLocaleString()}`, icon: Trophy, color: '#06B6D4' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profile Card */}
      <Card className="!p-0 overflow-hidden">
        {/* Banner */}
        <div className="h-24 relative" style={{ background: 'var(--gradient-hero)' }}>
          <div className="absolute -bottom-10 left-6">
            <div className="w-20 h-20 rounded-2xl bg-[var(--bg-card)] border-4 border-[var(--bg-card)] flex items-center justify-center text-3xl shadow-lg">
              {user.avatar}
            </div>
          </div>
        </div>
        <div className="pt-12 pb-5 px-6">
          <div className="flex items-start justify-between">
            <div>
              {isEditing ? (
                <div className="space-y-2 mb-3">
                  <input
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="text-lg font-bold text-[var(--text-primary)] bg-[var(--bg-input)] border border-[var(--border-primary)] rounded-xl px-3 py-1 outline-none focus:border-[var(--border-focus)] transition-colors"
                  />
                  <input
                    value={editEmail}
                    onChange={e => setEditEmail(e.target.value)}
                    className="text-sm text-[var(--text-secondary)] bg-[var(--bg-input)] border border-[var(--border-primary)] rounded-xl px-3 py-1 outline-none focus:border-[var(--border-focus)] block transition-colors"
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">{user.name}</h2>
                  <p className="text-sm text-[var(--text-secondary)]">{user.email}</p>
                </>
              )}
              <div className="flex items-center gap-2 mt-2">
                {selectedExam && (
                  <Badge variant="primary">{selectedExam.name}</Badge>
                )}
                <span className="text-xs text-[var(--text-tertiary)]">
                  Joined {new Date(user.joinedDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
            {isEditing ? (
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                <Button size="sm" onClick={handleSaveProfile}>Save</Button>
              </div>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)}>
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {stats.map(stat => (
          <Card key={stat.label} className="!p-4 text-center">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
              <stat.icon size={18} />
            </div>
            <p className="text-xl font-bold text-[var(--text-primary)]">{stat.value}</p>
            <p className="text-xs text-[var(--text-secondary)]">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Badges */}
      {user.badges.length > 0 && (
        <Card className="!p-5">
          <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
            <Trophy size={18} className="text-accent-warning" /> Badges Earned
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.badges.map((badge, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] text-sm font-medium text-[var(--text-primary)]"
              >
                {badge}
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Exam Selection */}
      <Card className="!p-5">
        <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
          <BookOpen size={18} className="text-accent-primary" /> Selected Exam
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {exams.map(exam => (
            <button
              key={exam.id}
              onClick={() => selectExam(exam.id)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                user.selectedExamId === exam.id
                  ? 'bg-accent-primary/10 text-accent-primary border-2 border-accent-primary/30'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] border-2 border-transparent'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: exam.color }}
              />
              {exam.shortName}
            </button>
          ))}
        </div>
      </Card>

      {/* Settings */}
      <Card className="!p-5">
        <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Settings size={18} className="text-[var(--text-secondary)]" /> Settings
        </h3>
        <div className="space-y-4">
          <SettingRow icon={Moon} label="Dark Mode" description="Switch between light and dark theme">
            <Toggle checked={theme === 'dark'} onChange={toggleTheme} size="sm" />
          </SettingRow>
          <SettingRow icon={Bell} label="Notifications" description="Daily reminders and study alerts">
            <Toggle checked={true} onChange={() => {}} size="sm" />
          </SettingRow>
          <SettingRow icon={Shield} label="Data & Privacy" description="Manage your study data">
            <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
          </SettingRow>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="!p-5 border-accent-danger/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Clear All Data</p>
            <p className="text-xs text-[var(--text-secondary)]">This will reset all your progress and settings</p>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              if (confirm('Are you sure? This will delete all your data.')) {
                localStorage.clear();
                window.location.reload();
              }
            }}
          >
            <LogOut size={14} /> Reset
          </Button>
        </div>
      </Card>
    </div>
  );
}

function SettingRow({ icon: Icon, label, description, children }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-secondary)]">
          <Icon size={18} />
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{label}</p>
          <p className="text-xs text-[var(--text-tertiary)]">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
