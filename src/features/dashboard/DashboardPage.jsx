/**
 * DashboardPage — ExamVerse main landing page showing exam prep overview.
 * Displays streak, stats, quick actions, upcoming tests, and recent activity.
 */
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Target,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Flame,
  Trophy,
  Clock,
  BookOpen,
  Dumbbell,
  BarChart3,
  Zap,
  Calendar,
} from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import { useUser } from '../../contexts/UserContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { exams, tests, liveClasses, testResults, practiceHistory } = useExam();
  const { user } = useUser();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const selectedExam = exams.find(e => e.id === user.selectedExamId);
  const upcomingClasses = liveClasses.filter(c => c.status === 'upcoming').slice(0, 3);
  const upcomingTests = tests.slice(0, 3);

  // Stats
  const todayGoal = 50;
  const todaySolved = Math.min(todayGoal, 32);

  return (
    <div className="space-y-8">
      {/* Hero greeting */}
      <div className="relative overflow-hidden rounded-2xl p-6 md:p-8" style={{ background: 'var(--gradient-hero)' }}>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            {selectedExam && (
              <Badge variant="default" className="!bg-white/20 !text-white border border-white/30">
                {selectedExam.shortName}
              </Badge>
            )}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {greeting}, {user.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-white/80 text-sm md:text-base max-w-lg">
            You're on a {user.streak}-day streak! Keep up the momentum and crush your {selectedExam?.shortName || 'exam'} preparation.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <Button
              variant="secondary"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => navigate('/practice')}
            >
              <Dumbbell size={16} /> Start Practice
            </Button>
            <Button
              variant="secondary"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => navigate('/tests')}
            >
              <Target size={16} /> Take a Test
            </Button>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -right-4 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute top-4 right-24 w-16 h-16 rounded-full bg-white/10" />
      </div>

      {/* Today's Goal Progress */}
      <Card className="!p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <Zap size={18} className="text-accent-warning" />
            Today's Goal
          </h3>
          <span className="text-sm text-[var(--text-secondary)]">{todaySolved}/{todayGoal} questions</span>
        </div>
        <ProgressBar value={todaySolved} max={todayGoal} color="gradient" showPercent={false} />
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Questions Solved', value: user.totalQuestionsSolved.toLocaleString(), icon: Target, color: '#6366F1' },
          { label: 'Day Streak', value: user.streak, icon: Flame, color: '#EF4444', suffix: '🔥' },
          { label: 'Accuracy', value: `${user.accuracy}%`, icon: TrendingUp, color: '#10B981' },
          { label: 'Tests Taken', value: user.totalTestsTaken, icon: Trophy, color: '#F59E0B' },
        ].map((stat) => (
          <Card key={stat.label} className="!p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {stat.value} {stat.suffix || ''}
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{stat.label}</p>
              </div>
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
              >
                <stat.icon size={18} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Learn', icon: BookOpen, color: '#6366F1', path: '/learn', desc: 'Study topics' },
            { label: 'Practice', icon: Dumbbell, color: '#8B5CF6', path: '/practice', desc: 'Solve MCQs' },
            { label: 'Mock Test', icon: Target, color: '#06B6D4', path: '/tests', desc: 'Timed tests' },
            { label: 'AI Assistant', icon: Sparkles, color: '#10B981', path: '/assistant', desc: 'Get help' },
          ].map((action) => (
            <Card
              key={action.label}
              hover
              onClick={() => navigate(action.path)}
              className="!p-4 text-center"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-2"
                style={{ backgroundColor: `${action.color}15`, color: action.color }}
              >
                <action.icon size={22} />
              </div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{action.label}</p>
              <span className="text-[10px] text-[var(--text-tertiary)]">{action.desc}</span>
            </Card>
          ))}
        </div>
      </div>

      {/* Upcoming Tests & Live Classes side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Tests */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Recommended Tests
            </h2>
            <button
              onClick={() => navigate('/tests')}
              className="flex items-center gap-1 text-sm text-accent-primary hover:underline cursor-pointer"
            >
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3 stagger-children">
            {upcomingTests.map((test) => (
              <Card key={test.id} hover onClick={() => navigate('/tests')} className="!p-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#6366F115', color: '#6366F1' }}
                  >
                    <Target size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[var(--text-primary)] text-sm truncate">{test.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-[var(--text-secondary)]">{test.questionCount} Qs</span>
                      <span className="text-xs text-[var(--text-tertiary)]">·</span>
                      <span className="text-xs text-[var(--text-secondary)]">{test.duration} min</span>
                    </div>
                  </div>
                  <Badge variant={test.difficulty === 'easy' ? 'success' : test.difficulty === 'hard' ? 'danger' : 'warning'} size="sm">
                    {test.difficulty}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Live Classes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Upcoming Classes
            </h2>
            <button
              onClick={() => navigate('/live')}
              className="flex items-center gap-1 text-sm text-accent-primary hover:underline cursor-pointer"
            >
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3 stagger-children">
            {upcomingClasses.map((cls) => (
              <Card key={cls.id} hover onClick={() => navigate('/live')} className="!p-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-accent-info/15 text-accent-info"
                  >
                    <Clock size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[var(--text-primary)] text-sm truncate">{cls.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-[var(--text-secondary)]">{cls.date}</span>
                      <span className="text-xs text-[var(--text-tertiary)]">·</span>
                      <span className="text-xs text-[var(--text-secondary)]">{cls.time}</span>
                    </div>
                  </div>
                  <Badge variant="info" size="sm">{cls.teacher.split(' ')[0]}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Badges */}
      {user.badges.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
            Your Badges
          </h2>
          <div className="flex flex-wrap gap-2">
            {user.badges.map((badge, i) => (
              <div
                key={i}
                className="px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-primary)] text-sm font-medium text-[var(--text-primary)] shadow-sm"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
