import React from 'react';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  TrendingUp,
  Brain,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const AIInsightsView: React.FC<{ onOpenWizard: () => void }> = ({ onOpenWizard }) => {
  const { state, metrics } = useTracking();

  // Dynamic recommendations generated from real state
  const insights: { title: string; desc: string; type: 'tip' | 'action' | 'milestone' }[] = [];

  if (metrics.activeTrackers === 0) {
    insights.push({
      title: 'Initialize Your Personal OS',
      desc: 'You have zero active trackers. We recommend starting with 1 Keystone Habit (e.g., 20 mins reading or morning hydration) and 1 High-Impact Task to establish initial momentum.',
      type: 'action',
    });
  } else {
    insights.push({
      title: 'Active Life Domain Coverage',
      desc: `You currently have ${metrics.activeTrackers} active trackers. Ensure you balance productivity with recovery (sleep and wellness).`,
      type: 'tip',
    });
  }

  if (metrics.habitsTotalCount > 0 && metrics.habitsCompletedToday === 0) {
    insights.push({
      title: 'Habit Consistency Check',
      desc: `You have ${metrics.habitsTotalCount} active habits pending check-in for today. Logging early prevents streak breaks.`,
      type: 'action',
    });
  }

  if (metrics.studyHoursTotal > 5) {
    insights.push({
      title: 'Deep Learning Velocity',
      desc: `You have accumulated ${metrics.studyHoursTotal} hours of focused learning. Consolidate your takeaways by adding brief summary reflections to your Journal.`,
      type: 'milestone',
    });
  }

  if (metrics.netSavings < 0) {
    insights.push({
      title: 'Cashflow Variance Alert',
      desc: `Your current net balance is negative (-$${Math.abs(metrics.netSavings).toFixed(2)}). Review high-frequency expenses in the Finance module.`,
      type: 'action',
    });
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-light-primary-container via-white to-brand-surface border border-light-outline-variant shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Smart Life Architecture
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-normal text-brand-text">
              AI Insights & Optimization
            </h1>
            <p className="text-sm text-brand-text-secondary">
              Real-time pattern analysis and intelligent suggestions based on your honest logs.
            </p>
          </div>

          <Badge variant="primary" size="md">
            AI Engine Active
          </Badge>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="space-y-4">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-2 hover:border-brand-primary/50 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                  {item.type === 'action' ? (
                    <Zap className="w-4 h-4" />
                  ) : item.type === 'milestone' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <Lightbulb className="w-4 h-4" />
                  )}
                </span>
                <h3 className="font-display text-lg font-normal text-brand-text">
                  {item.title}
                </h3>
              </div>
              <Badge variant={item.type === 'action' ? 'primary' : 'neutral'} size="sm">
                {item.type.toUpperCase()}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed pl-10">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Future AI Roadmap preview */}
      <Card variant="surface" padding="lg" className="border-dashed">
        <div className="flex items-start gap-3">
          <Brain className="w-6 h-6 text-brand-primary shrink-0 mt-1" />
          <div className="space-y-1">
            <h4 className="font-display text-base font-normal text-brand-text">
              Future AI Integration Roadmap
            </h4>
            <p className="text-xs text-brand-text-secondary leading-relaxed">
              LTA is architected to seamlessly plug into Gemini & LLM endpoints for automated schedule optimization, conversational natural-language log extraction ("I just ran 5k in 26 minutes"), and predictive burnout prevention.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
