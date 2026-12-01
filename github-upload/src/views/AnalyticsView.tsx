import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  Repeat,
  Target,
  GraduationCap,
  Download,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useTracking } from '../context/TrackingContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const AnalyticsView: React.FC = () => {
  const { state, metrics } = useTracking();

  // Activity breakdown for pie chart
  const domainData = [
    { name: 'Tasks Completed', count: state.tasks.filter((t) => t.status === 'completed').length, color: '#7655F5' },
    { name: 'Habit Days Logged', count: state.habitLogs.length, color: '#A78BFA' },
    { name: 'Study Sessions', count: state.studySessions.length, color: '#F59E0B' },
    { name: 'Fitness Workouts', count: state.fitnessActivities.length, color: '#EF4444' },
    { name: 'Journal Entries', count: state.journalEntries.length, color: '#10B981' },
  ].filter((d) => d.count > 0);

  const totalActionsCount =
    state.tasks.filter((t) => t.status === 'completed').length +
    state.habitLogs.length +
    state.studySessions.length +
    state.fitnessActivities.length +
    state.journalEntries.length;

  const exportJSONReport = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `lta_life_report_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Analytics & Performance Reports
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Real data intelligence generated from your logged activities.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={exportJSONReport}
          leftIcon={<Download className="w-4 h-4 text-brand-primary" />}
        >
          Export Life Data (JSON)
        </Button>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Total Completed Actions
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-primary">
            {totalActionsCount}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Real historical logs</p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Task Completion Rate
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
            {state.tasks.length > 0
              ? Math.round(
                  (state.tasks.filter((t) => t.status === 'completed').length / state.tasks.length) * 100
                )
              : 0}%
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">
            {state.tasks.filter((t) => t.status === 'completed').length} of {state.tasks.length} tasks
          </p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Total Study Hours
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-amber-500">
            {metrics.studyHoursTotal}h
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Across all logged subjects</p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Workout Energy
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-rose-500">
            {metrics.fitnessCaloriesTotal} kcal
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">
            {metrics.fitnessSessionsTotal} fitness sessions
          </p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Bar Chart (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-display text-lg font-normal text-brand-text">
              Weekly Activity Trajectory
            </h3>
            <p className="text-xs text-brand-text-secondary">
              Logs recorded Monday through Sunday
            </p>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.weeklyActivityDays} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="shortDay"
                  stroke="#77778A"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E0F6' }}
                />
                <YAxis
                  stroke="#77778A"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E0F6' }}
                  allowDecimals={false}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-brand-text text-white text-xs px-3 py-1.5 rounded-lg shadow-lg">
                          <p className="font-semibold">{payload[0].payload.day}</p>
                          <p>{payload[0].value} recorded sessions</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" fill="#7655F5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-brand-text-secondary mt-2">
            Zero-start honesty: bars populate only when you complete actions.
          </p>
        </div>

        {/* Domain Distribution (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-display text-lg font-normal text-brand-text">
              Activity Domain Distribution
            </h3>
            <p className="text-xs text-brand-text-secondary">
              Proportion of logged life actions
            </p>
          </div>

          <div className="h-64 w-full flex items-center justify-center pt-2">
            {domainData.length === 0 ? (
              <div className="text-center text-xs text-brand-text-secondary">
                <p>No activity records logged yet.</p>
                <p className="text-[11px] text-brand-text-secondary/70 mt-1">
                  Distribution pie chart populates as you complete tasks, log habits, study, and workouts.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={domainData}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {domainData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <span className="text-[11px] text-brand-text-secondary">
            {totalActionsCount} total logged actions tracked
          </span>
        </div>
      </div>
    </div>
  );
};
