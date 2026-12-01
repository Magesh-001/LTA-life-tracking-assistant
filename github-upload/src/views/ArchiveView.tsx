import React from 'react';
import {
  Archive,
  RotateCcw,
  Trash2,
  Repeat,
  CheckCircle2,
  FolderOpen,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const ArchiveView: React.FC = () => {
  const { state, restoreTracker, deleteTracker } = useTracking();

  const archivedTrackers = state.trackers.filter((t) => t.isArchived);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex items-center justify-between p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Archive Vault
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Archived trackers are preserved with their historical entries intact.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <h3 className="font-display text-lg font-normal text-brand-text">
          Archived Trackers ({archivedTrackers.length})
        </h3>

        {archivedTrackers.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-text-secondary">
            <Archive className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
            <p>Archive vault is empty.</p>
            <p className="mt-1 text-[11px] text-brand-text-secondary/70">
              When you retire a habit or goal, archive it to keep history without cluttering daily views.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {archivedTrackers.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-4 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-brand-text text-sm">{t.name}</span>
                    <Badge variant="neutral" size="sm" className="capitalize">
                      {t.category}
                    </Badge>
                  </div>
                  <p className="text-brand-text-secondary text-[11px] mt-0.5">
                    Target: {t.targetValue} {t.unit} • Started {t.startDate}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => restoreTracker(t.id)}
                    leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  >
                    Restore
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTracker(t.id)}
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    Delete Permanently
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
