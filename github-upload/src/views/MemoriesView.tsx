import React, { useState } from 'react';
import {
  Sparkles,
  Bookmark,
  BookmarkCheck,
  Star,
  Plus,
  Trash2,
  Calendar,
  Smile,
  Meh,
  Frown,
  Search,
  Filter,
  Flame,
  Award,
  Zap,
  Heart,
  Save,
  Download,
  Upload,
  HardDrive,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { MemoryItem, MemoryCategory } from '../types';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const MemoriesView: React.FC = () => {
  const {
    state,
    addMemory,
    updateMemory,
    deleteMemory,
    toggleMemoryFavorite,
    autoMemoreAchievements,
    saveClientMemoryNow,
    exportClientMemory,
    importClientMemory,
    clientMemoryInfo,
    triggerNotification,
  } = useTracking();

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<MemoryCategory>('milestone');
  const [memoryDate, setMemoryDate] = useState(getTodayDateString());
  const [mood, setMood] = useState<'great' | 'good' | 'neutral' | 'low' | 'rough'>('great');
  const [tagsInput, setTagsInput] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  // Client Memory Hub Modal
  const [isMemoryHubOpen, setIsMemoryHubOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const memories = state.memories || [];

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addMemory({
      title: title.trim(),
      description: description.trim(),
      category,
      memoryDate: memoryDate || getTodayDateString(),
      mood,
      tags: parsedTags,
      isFavorite,
    });

    setTitle('');
    setDescription('');
    setTagsInput('');
    setIsFavorite(false);
    setIsAddModalOpen(false);
  };

  const handleAutoMemore = () => {
    const count = autoMemoreAchievements();
    if (count === 0) {
      triggerNotification('Client Memory Up-to-Date', 'No new milestones found. Try completing tasks, habits, or workouts!', 'system');
    }
  };

  const handleExportBackup = () => {
    const dataStr = exportClientMemory();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lta_client_memory_${getTodayDateString()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    triggerNotification('Backup Exported', 'Full client memory downloaded as JSON file.', 'system');
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importText.trim()) return;
    const success = importClientMemory(importText.trim());
    if (success) {
      setImportStatus('Successfully imported client memory!');
      setImportText('');
      setTimeout(() => {
        setImportStatus(null);
        setIsMemoryHubOpen(false);
      }, 1500);
    } else {
      setImportStatus('Failed to import: invalid JSON format.');
    }
  };

  const filteredMemories = memories.filter((m) => {
    if (onlyFavorites && !m.isFavorite) return false;
    if (activeCategoryFilter !== 'all' && m.category !== activeCategoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = m.title.toLowerCase().includes(q);
      const matchDesc = m.description.toLowerCase().includes(q);
      const matchTags = m.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  const getCategoryBadgeVariant = (cat: MemoryCategory) => {
    switch (cat) {
      case 'milestone':
        return 'primary';
      case 'achievement':
        return 'success';
      case 'habit_streak':
        return 'warning';
      case 'breakthrough':
        return 'lavender';
      case 'reflection':
      case 'gratitude':
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const getCategoryIcon = (cat: MemoryCategory) => {
    switch (cat) {
      case 'milestone':
        return <Award className="w-3.5 h-3.5" />;
      case 'achievement':
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      case 'habit_streak':
        return <Flame className="w-3.5 h-3.5 text-warning" />;
      case 'breakthrough':
        return <Zap className="w-3.5 h-3.5 text-brand-primary" />;
      case 'reflection':
      case 'gratitude':
        return <Heart className="w-3.5 h-3.5 text-pink-500" />;
      default:
        return <Bookmark className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-light-primary-container via-white to-brand-surface border border-light-outline-variant shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-brand-primary text-white">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Client Memory & Life Milestones
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-normal text-brand-text">
              Memories Vault (Memored)
            </h1>
            <p className="text-xs sm:text-sm text-brand-text-secondary max-w-xl">
              Turn everyday tracking into meaningful life memories. Breakthrough moments, habit streaks, and goal milestones permanently remembered in client storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsMemoryHubOpen(true)}
              leftIcon={<HardDrive className="w-4 h-4 text-brand-primary" />}
            >
              Client Memory Hub
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={handleAutoMemore}
              leftIcon={<Sparkles className="w-4 h-4 text-brand-primary" />}
            >
              Auto-Memore Achievements
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsAddModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Capture Memory
            </Button>
          </div>
        </div>
      </div>

      {/* Memory Diagnostics & Quick Status Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white border border-light-outline-variant shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary">
              Memored Moments
            </p>
            <p className="font-mono text-2xl font-semibold text-brand-text">
              {memories.length}
            </p>
          </div>
          <span className="p-2.5 rounded-xl bg-light-primary-container text-brand-primary">
            <BookmarkCheck className="w-5 h-5" />
          </span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-light-outline-variant shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary">
              Client Memory Stored
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-success animate-pulse" />
              <p className="font-mono text-xl font-semibold text-brand-text">
                {clientMemoryInfo.totalItems} Objects ({clientMemoryInfo.estimatedSizeKb} KB)
              </p>
            </div>
          </div>
          <button
            onClick={saveClientMemoryNow}
            title="Force Save to Client Memory"
            className="p-2.5 rounded-xl bg-success-container text-success hover:bg-success hover:text-white transition-all cursor-pointer"
          >
            <Save className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-white border border-light-outline-variant shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary">
              Local Storage Mode
            </p>
            <p className="text-xs font-semibold text-brand-text flex items-center gap-1.5">
              <span className="text-success font-medium">Remembered</span> Across Sessions
            </p>
          </div>
          <button
            onClick={handleExportBackup}
            title="Export Memory JSON"
            className="p-2.5 rounded-xl bg-brand-surface text-brand-text-secondary hover:text-brand-text hover:bg-brand-accent/30 transition-all cursor-pointer"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'All Memories' },
            { id: 'milestone', label: 'Milestones' },
            { id: 'achievement', label: 'Achievements' },
            { id: 'habit_streak', label: 'Streaks' },
            { id: 'breakthrough', label: 'Breakthroughs' },
            { id: 'reflection', label: 'Reflections' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activeCategoryFilter === cat.id
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-brand-surface text-brand-text-secondary hover:text-brand-text'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Right Search & Favorite Toggle */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-secondary pointer-events-none" />
            <input
              type="text"
              placeholder="Search memories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs text-brand-text placeholder:text-brand-text-secondary/60 focus:outline-none focus:border-brand-primary"
            />
          </div>

          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              onlyFavorites
                ? 'bg-amber-50 border-amber-300 text-amber-600'
                : 'bg-white border-light-outline-variant text-brand-text-secondary hover:text-brand-text'
            }`}
            title="Show only favorites"
          >
            <Star className={`w-4 h-4 ${onlyFavorites ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Memories Grid */}
      {filteredMemories.length === 0 ? (
        <Card className="p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-light-primary-container text-brand-primary flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="font-display text-xl text-brand-text">
              {memories.length === 0 ? 'No Memories Memored Yet' : 'No Matching Memories'}
            </h3>
            <p className="text-xs text-brand-text-secondary leading-relaxed">
              {memories.length === 0
                ? 'Your life moments will appear here. Capture special breakthroughs or click "Auto-Memore Achievements" to convert your tracked activities into remembered milestones!'
                : 'Try adjusting your search filters or categories to view your preserved memories.'}
            </p>
          </div>
          {memories.length === 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsAddModalOpen(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Capture First Memory
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={handleAutoMemore}
                leftIcon={<Sparkles className="w-4 h-4 text-brand-primary" />}
              >
                Auto-Memore from History
              </Button>
            </div>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMemories.map((memory) => (
            <div
              key={memory.id}
              className="p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs hover:shadow-md hover:border-brand-primary/40 transition-all flex flex-col justify-between group space-y-3"
            >
              {/* Card Top */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={getCategoryBadgeVariant(memory.category)} size="sm">
                    <span className="flex items-center gap-1">
                      {getCategoryIcon(memory.category)}
                      <span className="capitalize">{memory.category.replace('_', ' ')}</span>
                    </span>
                  </Badge>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleMemoryFavorite(memory.id)}
                      className="p-1 rounded-md text-brand-text-secondary hover:text-amber-500 transition-colors cursor-pointer"
                      title={memory.isFavorite ? 'Unfavorite' : 'Favorite'}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          memory.isFavorite ? 'fill-amber-400 text-amber-500' : ''
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => deleteMemory(memory.id)}
                      className="p-1 rounded-md text-brand-text-secondary hover:text-error opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Delete memory"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-base font-semibold text-brand-text leading-snug">
                  {memory.title}
                </h3>

                <p className="text-xs text-brand-text-secondary leading-relaxed line-clamp-4">
                  {memory.description}
                </p>
              </div>

              {/* Card Bottom: Tags & Date */}
              <div className="pt-3 border-t border-light-outline-variant/60 space-y-2">
                {memory.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {memory.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-brand-surface text-[10px] font-medium text-brand-text-secondary"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-brand-text-secondary">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-brand-text-secondary/70" />
                    {memory.memoryDate}
                  </span>
                  {memory.mood && (
                    <span className="capitalize flex items-center gap-1 text-[11px]">
                      {memory.mood === 'great' || memory.mood === 'good' ? (
                        <Smile className="w-3.5 h-3.5 text-success" />
                      ) : (
                        <Meh className="w-3.5 h-3.5 text-warning" />
                      )}
                      <span>{memory.mood}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Capture Memory Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Capture a Memory"
        subtitle="Immortalize a milestone, breakthrough, or memorable reflection."
      >
        <form onSubmit={handleCreateMemory} className="space-y-4">
          <InputField
            label="Memory Title"
            placeholder="e.g. Ran my first 10K without stopping"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value as MemoryCategory)}
              options={[
                { value: 'milestone', label: 'Milestone' },
                { value: 'achievement', label: 'Achievement' },
                { value: 'habit_streak', label: 'Habit Streak' },
                { value: 'breakthrough', label: 'Breakthrough' },
                { value: 'reflection', label: 'Reflection' },
                { value: 'gratitude', label: 'Gratitude' },
                { value: 'personal', label: 'Personal' },
              ]}
            />

            <InputField
              label="Date"
              type="date"
              value={memoryDate}
              onChange={(e) => setMemoryDate(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Description & Meaning
            </label>
            <textarea
              rows={3}
              placeholder="What made this moment special? What did you learn or feel?"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-light-outline text-xs text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Mood"
              value={mood}
              onChange={(e) => setMood(e.target.value as any)}
              options={[
                { value: 'great', label: '😄 Great' },
                { value: 'good', label: '🙂 Good' },
                { value: 'neutral', label: '😐 Neutral' },
                { value: 'low', label: '😔 Low' },
                { value: 'rough', label: '😣 Rough' },
              ]}
            />

            <InputField
              label="Tags (comma-separated)"
              placeholder="Fitness, Running, Personal"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="fav-check"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="w-4 h-4 rounded text-brand-primary border-light-outline cursor-pointer accent-brand-primary"
            />
            <label htmlFor="fav-check" className="text-xs text-brand-text font-medium cursor-pointer">
              Mark as Favorite Memory ⭐
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant/60">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save to Memories
            </Button>
          </div>
        </form>
      </Modal>

      {/* Client Memory Hub Modal */}
      <Modal
        isOpen={isMemoryHubOpen}
        onClose={() => setIsMemoryHubOpen(false)}
        title="Client Memory Hub"
        subtitle="Manage and sync your locally remembered state & offline data."
      >
        <div className="space-y-5 text-xs text-brand-text">
          <div className="p-4 rounded-xl bg-light-primary-container text-light-on-primary-container space-y-1">
            <div className="flex items-center gap-2 font-semibold">
              <HardDrive className="w-4 h-4" />
              <span>Offline Client Memory Active</span>
            </div>
            <p className="text-[11px] opacity-90 leading-relaxed">
              All your tasks, trackers, habits, journals, and memories are safely remembered in your browser's persistent client memory. They remain intact across browser refreshes and restarts.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-brand-text text-xs uppercase tracking-wider">
              Memory Diagnostics
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant">
                <span className="text-brand-text-secondary">Total Objects:</span>{' '}
                <span className="font-semibold">{clientMemoryInfo.totalItems}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant">
                <span className="text-brand-text-secondary">Footprint:</span>{' '}
                <span className="font-semibold">{clientMemoryInfo.estimatedSizeKb} KB</span>
              </div>
              <div className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant col-span-2">
                <span className="text-brand-text-secondary">Last Saved:</span>{' '}
                <span className="font-semibold">{new Date(clientMemoryInfo.lastSavedAt).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="font-semibold text-brand-text text-xs uppercase tracking-wider">
              Import / Restore Memory
            </h4>
            <form onSubmit={handleImportSubmit} className="space-y-2">
              <textarea
                rows={3}
                placeholder="Paste exported JSON memory backup here..."
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-light-outline text-xs text-brand-text font-mono placeholder:font-sans focus:border-brand-primary focus:outline-none"
              />
              {importStatus && (
                <div
                  className={`p-2 rounded-lg text-xs font-medium ${
                    importStatus.includes('Successfully')
                      ? 'bg-success-container text-success'
                      : 'bg-error-container text-error'
                  }`}
                >
                  {importStatus}
                </div>
              )}
              <div className="flex justify-between items-center pt-1">
                <Button variant="secondary" size="sm" onClick={handleExportBackup} leftIcon={<Download className="w-3.5 h-3.5" />}>
                  Download Backup
                </Button>
                <Button variant="primary" size="sm" type="submit" leftIcon={<Upload className="w-3.5 h-3.5" />}>
                  Restore JSON
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
};
