import React, { useState } from 'react';
import {
  Target,
  Plus,
  CheckCircle2,
  Circle,
  Calendar,
  Sparkles,
  Trash2,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { GoalItem } from '../types';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const GoalsView: React.FC = () => {
  const {
    state,
    addGoal,
    toggleGoalMilestone,
    addGoalMilestone,
    deleteGoal,
  } = useTracking();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalCategory, setGoalCategory] = useState('Personal Growth');
  const [targetDate, setTargetDate] = useState('');

  // Milestone input for specific goal
  const [activeGoalIdForMilestone, setActiveGoalIdForMilestone] = useState<string | null>(null);
  const [milestoneTitle, setMilestoneTitle] = useState('');

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addGoal({
      title: goalTitle.trim(),
      description: goalDesc.trim() || undefined,
      category: goalCategory,
      targetValue: 100,
      unit: '%',
      startDate: getTodayDateString(),
      targetDate: targetDate || undefined,
      status: 'in_progress',
      milestones: [],
    });
    setGoalTitle('');
    setGoalDesc('');
    setIsModalOpen(false);
  };

  const handleAddMilestone = (goalId: string) => {
    if (!milestoneTitle.trim()) return;
    addGoalMilestone(goalId, milestoneTitle.trim());
    setMilestoneTitle('');
    setActiveGoalIdForMilestone(null);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Goal Tracker & Milestones
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Turn vision into step-by-step reality with measurable milestone progress.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          New Goal
        </Button>
      </div>

      {state.goals.length === 0 ? (
        <Card variant="surface" className="text-center py-16">
          <Target className="w-10 h-10 text-brand-text-secondary/50 mx-auto mb-2" />
          <h3 className="font-display text-lg text-brand-text">No active goals</h3>
          <p className="text-xs text-brand-text-secondary mt-1 max-w-sm mx-auto">
            Zero-start honesty: define your ambitious milestones and calculate automatic progress as you achieve each checkpoint.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="mt-4"
          >
            Set Your First Goal
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {state.goals.map((goal) => {
            const completedCount = goal.milestones.filter((m) => m.isCompleted).length;
            const totalMilestones = goal.milestones.length;
            const progress = totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;
            const isAchieved = goal.status === 'achieved' || (totalMilestones > 0 && progress === 100);

            return (
              <div
                key={goal.id}
                className="p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between space-y-4 hover:border-brand-primary/50 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Badge variant={isAchieved ? 'success' : 'primary'} size="sm">
                        {goal.category}
                      </Badge>
                      <h3 className="font-display text-lg font-normal text-brand-text mt-1.5">
                        {goal.title}
                      </h3>
                      {goal.description && (
                        <p className="text-xs text-brand-text-secondary mt-1">
                          {goal.description}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1.5 rounded-lg text-brand-text-secondary hover:text-error hover:bg-error-container/40"
                      title="Delete Goal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-brand-text">Progress</span>
                      <span className="font-mono text-brand-primary">{progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-brand-surface border border-light-outline-variant/60 overflow-hidden">
                      <div
                        className="h-full bg-brand-primary rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-brand-text-secondary block">
                      {completedCount} of {totalMilestones} milestones completed
                    </span>
                  </div>

                  {/* Milestones list */}
                  <div className="mt-4 pt-3 border-t border-light-outline-variant/60 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary block">
                      Milestones
                    </span>

                    {goal.milestones.length === 0 ? (
                      <p className="text-xs text-brand-text-secondary italic">
                        No milestones added yet. Add checkpoints below to track percentage progress.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {goal.milestones.map((m) => (
                          <div
                            key={m.id}
                            onClick={() => toggleGoalMilestone(goal.id, m.id)}
                            className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-brand-surface cursor-pointer text-xs"
                          >
                            <button
                              className={`w-4 h-4 rounded-md flex items-center justify-center border transition-colors ${
                                m.isCompleted
                                  ? 'bg-brand-primary border-brand-primary text-white'
                                  : 'border-light-outline text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </button>
                            <span
                              className={`flex-1 ${
                                m.isCompleted ? 'line-through text-brand-text-secondary' : 'text-brand-text'
                              }`}
                            >
                              {m.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Inline add milestone input */}
                    {activeGoalIdForMilestone === goal.id ? (
                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Milestone title..."
                          value={milestoneTitle}
                          onChange={(e) => setMilestoneTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddMilestone(goal.id);
                          }}
                          autoFocus
                          className="flex-1 py-1 px-2.5 rounded-lg border border-light-outline-variant text-xs focus:outline-none focus:border-brand-primary"
                        />
                        <Button size="sm" variant="primary" onClick={() => handleAddMilestone(goal.id)}>
                          Add
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setActiveGoalIdForMilestone(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setActiveGoalIdForMilestone(goal.id)}
                        className="text-xs text-brand-primary hover:underline font-medium flex items-center gap-1 pt-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Milestone Checkpoint
                      </button>
                    )}
                  </div>
                </div>

                {goal.targetDate && (
                  <div className="pt-2 border-t border-light-outline-variant/60 flex items-center gap-1.5 text-xs text-brand-text-secondary">
                    <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                    <span>Target Date: {goal.targetDate}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE GOAL MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Set Major Goal"
        subtitle="Define clear targets and step-by-step milestones."
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <InputField
            label="Goal Title *"
            placeholder="e.g. Master Full-Stack Architecture, Run a Half Marathon"
            value={goalTitle}
            onChange={(e) => setGoalTitle(e.target.value)}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Description & Motivation
            </label>
            <textarea
              rows={3}
              placeholder="Why does this matter? What is the outcome?"
              value={goalDesc}
              onChange={(e) => setGoalDesc(e.target.value)}
              className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField
              label="Domain Category"
              value={goalCategory}
              onChange={(e) => setGoalCategory(e.target.value)}
              options={[
                { value: 'Personal Growth', label: 'Personal Growth' },
                { value: 'Career & Tech', label: 'Career & Tech' },
                { value: 'Health & Fitness', label: 'Health & Fitness' },
                { value: 'Financial Freedom', label: 'Financial Freedom' },
                { value: 'Creative & Projects', label: 'Creative & Projects' },
              ]}
            />
            <InputField
              label="Target Completion Date"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Goal
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
