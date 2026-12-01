import React, { useState } from 'react';
import {
  CheckCircle2,
  Plus,
  FolderOpen,
  Calendar,
  AlertTriangle,
  Trash2,
  Check,
  Filter,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { TaskItem, TaskPriority } from '../types';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const TasksProjectsView: React.FC = () => {
  const { state, addTask, updateTask, toggleTaskStatus, deleteTask } = useTracking();

  const [activeTab, setActiveTab] = useState<'all' | 'todo' | 'completed'>('all');
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectName, setProjectName] = useState('Personal');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState(getTodayDateString());

  // Distinct projects
  const uniqueProjects = Array.from(new Set(['Personal', ...state.tasks.map((t) => t.projectName)])).filter(Boolean);

  const filteredTasks = state.tasks.filter((t) => {
    if (activeTab === 'todo' && t.status === 'completed') return false;
    if (activeTab === 'completed' && t.status !== 'completed') return false;
    if (selectedProject !== 'all' && t.projectName !== selectedProject) return false;
    return true;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      description: description.trim() || undefined,
      projectName: projectName.trim() || 'Personal',
      priority,
      status: 'todo',
      dueDate: dueDate || undefined,
    });
    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'urgent':
        return <Badge variant="error" size="sm">Urgent</Badge>;
      case 'high':
        return <Badge variant="warning" size="sm">High</Badge>;
      case 'medium':
        return <Badge variant="primary" size="sm">Medium</Badge>;
      case 'low':
        return <Badge variant="neutral" size="sm">Low</Badge>;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Tasks & Projects
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Organize actionable items by project and priorities. (Total: {state.tasks.length})
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          New Task
        </Button>
      </div>

      {/* Filter and Project Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status filters */}
        <div className="flex items-center gap-2 border border-light-outline-variant bg-white p-1 rounded-xl shadow-2xs">
          {(['all', 'todo', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
                  : 'text-brand-text-secondary hover:text-brand-text'
              }`}
            >
              {tab === 'all' ? `All (${state.tasks.length})` : tab === 'todo' ? `To Do (${state.tasks.filter((t) => t.status !== 'completed').length})` : `Done (${state.tasks.filter((t) => t.status === 'completed').length})`}
            </button>
          ))}
        </div>

        {/* Project Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedProject('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border shrink-0 transition-colors ${
              selectedProject === 'all'
                ? 'border-brand-primary bg-light-primary-container text-brand-primary'
                : 'border-light-outline-variant bg-white text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            All Projects
          </button>
          {uniqueProjects.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedProject(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border shrink-0 transition-colors ${
                selectedProject === p
                  ? 'border-brand-primary bg-light-primary-container text-brand-primary'
                  : 'border-light-outline-variant bg-white text-brand-text-secondary hover:text-brand-text'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <Card variant="surface" className="text-center py-16">
          <CheckCircle2 className="w-10 h-10 text-brand-text-secondary/50 mx-auto mb-2" />
          <h3 className="font-display text-lg text-brand-text">No tasks found</h3>
          <p className="text-xs text-brand-text-secondary mt-1 max-w-sm mx-auto">
            {state.tasks.length === 0
              ? 'Start by creating your first task. Organize work into projects and track completion cleanly.'
              : 'No tasks match your current filter selection.'}
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="mt-4"
          >
            Create Task
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const isCompleted = task.status === 'completed';
            return (
              <div
                key={task.id}
                className={`flex items-start justify-between p-4 rounded-xl border transition-all ${
                  isCompleted
                    ? 'bg-brand-surface/60 border-light-outline-variant/60 opacity-75'
                    : 'bg-white border-light-outline-variant hover:border-brand-primary shadow-xs'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                      isCompleted
                        ? 'bg-brand-primary border-brand-primary text-white'
                        : 'border-light-outline hover:border-brand-primary text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>

                  <div className="min-w-0 flex-1 space-y-1">
                    <span
                      className={`text-sm font-semibold block ${
                        isCompleted ? 'line-through text-brand-text-secondary' : 'text-brand-text'
                      }`}
                    >
                      {task.title}
                    </span>
                    {task.description && (
                      <p className="text-xs text-brand-text-secondary line-clamp-2">
                        {task.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      <span className="flex items-center gap-1 text-brand-text-secondary">
                        <FolderOpen className="w-3.5 h-3.5 text-brand-primary" />
                        {task.projectName}
                      </span>
                      {task.dueDate && (
                        <span className="flex items-center gap-1 text-brand-text-secondary">
                          <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                          {task.dueDate}
                        </span>
                      )}
                      {getPriorityBadge(task.priority)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 ml-3">
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 rounded-lg text-brand-text-secondary hover:text-error hover:bg-error-container/40 transition-colors"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE TASK MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Task"
        subtitle="Schedule an actionable item with project grouping."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <InputField
            label="Title *"
            placeholder="e.g. Implement Supabase Authentication"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Description (optional)
            </label>
            <textarea
              rows={3}
              placeholder="Add key notes, links, or acceptance criteria"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InputField
              label="Project Name"
              placeholder="e.g. LifeOS"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
            <SelectField
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              options={[
                { value: 'low', label: 'Low Priority' },
                { value: 'medium', label: 'Medium Priority' },
                { value: 'high', label: 'High Priority' },
                { value: 'urgent', label: 'Urgent' },
              ]}
            />
            <InputField
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Task
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
