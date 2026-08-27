/**
 * ProgressPage — Analytics with charts, streak calendar, subject breakdown,
 * and weak topics. Uses recharts for visualization.
 */
import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import { TrendingUp, Target, Flame, Trophy, AlertTriangle } from 'lucide-react';
import { useExam } from '../../contexts/ExamContext';
import { useUser } from '../../contexts/UserContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

const COLORS = ['#6366F1', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];

export default function ProgressPage() {
  const { progressData, testResults } = useExam();
  const { user } = useUser();

  const { weeklyAccuracy, subjectPerformance, streakCalendar, weakTopics } = progressData;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Progress</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Track your preparation journey with detailed analytics and insights.
        </p>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Questions Solved', value: user.totalQuestionsSolved, icon: Target, color: '#6366F1' },
          { label: 'Study Hours', value: user.totalStudyHours, icon: TrendingUp, color: '#10B981' },
          { label: 'Current Streak', value: `${user.streak} days`, icon: Flame, color: '#EF4444' },
          { label: 'Tests Taken', value: user.totalTestsTaken, icon: Trophy, color: '#F59E0B' },
        ].map(stat => (
          <Card key={stat.label} className="!p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{stat.label}</p>
              </div>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={18} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Accuracy Chart */}
      <Card className="!p-5">
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Weekly Accuracy</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={weeklyAccuracy}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-primary)',
                borderRadius: '12px',
                fontSize: '12px',
              }}
            />
            <Line
              type="monotone"
              dataKey="accuracy"
              stroke="#6366F1"
              strokeWidth={3}
              dot={{ fill: '#6366F1', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, fill: '#6366F1' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Performance */}
        <Card className="!p-5">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={subjectPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
              <YAxis type="category" dataKey="subject" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} width={80} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-primary)',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="accuracy" radius={[0, 8, 8, 0]}>
                {subjectPerformance.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Streak Calendar */}
        <Card className="!p-5">
          <h3 className="font-semibold text-[var(--text-primary)] mb-1">Study Streak</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-4">August 2026</p>
          <div className="grid grid-cols-7 gap-1.5">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-medium text-[var(--text-tertiary)] py-1">
                {d}
              </div>
            ))}
            {/* Offset for first day (Saturday = 6 for Aug 2026) */}
            {Array.from({ length: 6 }, (_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {streakCalendar.map((day, i) => (
              <div
                key={i}
                className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-medium transition-colors ${
                  day.active
                    ? 'bg-accent-success text-white'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-tertiary)]'
                }`}
                title={day.date}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-accent-success" /> Active
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[var(--bg-secondary)]" /> Missed
            </span>
          </div>
        </Card>
      </div>

      {/* Weak Topics */}
      <Card className="!p-5">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={18} className="text-accent-warning" />
          <h3 className="font-semibold text-[var(--text-primary)]">Topics to Improve</h3>
        </div>
        <div className="space-y-3">
          {weakTopics.map((topic, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-32 text-sm text-[var(--text-primary)] truncate">{topic.topic}</span>
              <ProgressBar
                value={topic.accuracy}
                max={100}
                color={topic.accuracy < 50 ? 'danger' : 'warning'}
                showPercent={false}
                className="flex-1"
                size="sm"
              />
              <span className="text-sm font-medium text-[var(--text-primary)] w-12 text-right">{topic.accuracy}%</span>
              <span className="text-xs text-[var(--text-tertiary)] w-20 text-right">{topic.attempted} Qs</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Test Results */}
      {testResults.length > 0 && (
        <Card className="!p-5">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Recent Test Results</h3>
          <div className="space-y-3">
            {testResults.slice(-5).reverse().map((result, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-secondary)]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-accent-primary/15 text-accent-primary shrink-0">
                  <Target size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">{result.testTitle}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {result.correct}/{result.total} correct
                  </p>
                </div>
                <Badge variant={result.score >= 70 ? 'success' : result.score >= 50 ? 'warning' : 'danger'}>
                  {result.score}%
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
