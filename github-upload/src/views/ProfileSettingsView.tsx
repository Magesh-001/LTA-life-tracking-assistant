import React, { useState } from 'react';
import {
  User,
  Settings,
  Database,
  Bell,
  Moon,
  Trash2,
  Save,
  Check,
  AlertTriangle,
  RotateCcw,
  HardDrive,
  LogOut,
  LogIn,
  Download,
  ShieldCheck,
  Smartphone,
  RefreshCw,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import {
  supabaseUrl,
  supabaseAnonKey,
  isSupabaseConfigured,
  updateSupabaseConfig,
} from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { InputField } from '../components/ui/InputField';
import { Modal } from '../components/ui/Modal';

export const ProfileSettingsView: React.FC<{
  onNavigateToLogin?: () => void;
  onOpenMobileInstall?: () => void;
}> = ({ onNavigateToLogin, onOpenMobileInstall }) => {
  const {
    state,
    authSession,
    logout,
    updateProfile,
    resetAllData,
    saveClientMemoryNow,
    exportClientMemory,
    clientMemoryInfo,
    mongoStatus,
    checkMongoConnection,
    syncMongoNow,
    triggerNotification,
  } = useTracking();

  // Profile fields
  const [displayName, setDisplayName] = useState(state.profile.displayName);
  const [email, setEmail] = useState(state.profile.email);
  const [timezone, setTimezone] = useState(state.profile.timezone);

  // Supabase fields
  const [dbUrl, setDbUrl] = useState(supabaseUrl);
  const [dbKey, setDbKey] = useState(supabaseAnonKey);

  // Notification preferences
  const [inApp, setInApp] = useState(state.profile.notificationPreferences.inApp);
  const [browser, setBrowser] = useState(state.profile.notificationPreferences.browser);
  const [sound, setSound] = useState(state.profile.notificationPreferences.sound);
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(
    state.profile.notificationPreferences.quietHoursEnabled
  );
  const [quietHoursStart, setQuietHoursStart] = useState(
    state.profile.notificationPreferences.quietHoursStart
  );
  const [quietHoursEnd, setQuietHoursEnd] = useState(
    state.profile.notificationPreferences.quietHoursEnd
  );

  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName,
      email,
      timezone,
      notificationPreferences: {
        inApp,
        browser,
        sound,
        quietHoursEnabled,
        quietHoursStart,
        quietHoursEnd,
      },
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveSupabase = (e: React.FormEvent) => {
    e.preventDefault();
    updateSupabaseConfig(dbUrl.trim(), dbKey.trim());
  };

  const handleConfirmReset = () => {
    resetAllData();
    setIsResetConfirmOpen(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center justify-between p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Profile & Settings
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Manage your account, database connectivity, notification alerts, and data state.
          </p>
        </div>

        {savedSuccess && (
          <Badge variant="success" size="md">
            Saved Successfully
          </Badge>
        )}
      </div>

      {/* Account Session & Client Memory Persistence */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-primary" />
            <h2 className="font-display text-lg text-brand-text">Account & Client Memory</h2>
          </div>
          <Badge variant={authSession.isAuthenticated ? 'success' : 'neutral'} size="sm">
            {authSession.isAuthenticated ? 'Session Active' : 'Guest / Demo Mode'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant space-y-1">
            <span className="text-[11px] font-semibold text-brand-text-secondary uppercase tracking-wider">
              Signed in User
            </span>
            <p className="text-xs font-semibold text-brand-text truncate">
              {state.profile.displayName} ({state.profile.email})
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant space-y-1">
            <span className="text-[11px] font-semibold text-brand-text-secondary uppercase tracking-wider">
              Remember Me State
            </span>
            <p className="text-xs font-semibold text-success flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              {authSession.rememberMe ? 'Persistent Device Memory' : 'Session Memory'}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant space-y-1">
            <span className="text-[11px] font-semibold text-brand-text-secondary uppercase tracking-wider">
              Client Storage
            </span>
            <p className="text-xs font-semibold text-brand-text">
              {clientMemoryInfo.totalItems} objects ({clientMemoryInfo.estimatedSizeKb} KB)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={saveClientMemoryNow}
              leftIcon={<Save className="w-3.5 h-3.5 text-success" />}
            >
              Force Save Memory
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const dataStr = exportClientMemory();
                const blob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `lta_backup_${new Date().toISOString().slice(0, 10)}.json`;
                link.click();
                URL.revokeObjectURL(url);
                triggerNotification('Backup Exported', 'Client memory exported to JSON.', 'system');
              }}
              leftIcon={<Download className="w-3.5 h-3.5 text-brand-primary" />}
            >
              Export JSON Backup
            </Button>
            {onOpenMobileInstall && (
              <Button
                variant="secondary"
                size="sm"
                onClick={onOpenMobileInstall}
                leftIcon={<Smartphone className="w-3.5 h-3.5 text-brand-primary" />}
              >
                iPhone & Android App
              </Button>
            )}
          </div>

          {authSession.isAuthenticated ? (
            <Button
              variant="danger"
              size="sm"
              onClick={logout}
              leftIcon={<LogOut className="w-3.5 h-3.5" />}
            >
              Sign Out
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={onNavigateToLogin}
              leftIcon={<LogIn className="w-3.5 h-3.5" />}
            >
              Sign In to Your Account
            </Button>
          )}
        </div>
      </div>

      {/* 1. Profile Information */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-light-outline-variant">
          <User className="w-4 h-4 text-brand-primary" />
          <h2 className="font-display text-lg text-brand-text">User Profile</h2>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Display Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <InputField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <InputField
            label="Timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            helperText="Used for midnight streak resets and scheduled reminder triggers."
          />
          <div className="flex justify-end">
            <Button variant="primary" size="md" type="submit" leftIcon={<Save className="w-4 h-4" />}>
              Save Profile
            </Button>
          </div>
        </form>
      </div>

      {/* 2. Notification Preferences & Quiet Hours */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-light-outline-variant">
          <Bell className="w-4 h-4 text-brand-primary" />
          <h2 className="font-display text-lg text-brand-text">
            Notification System & Quiet Hours
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant">
            <div>
              <span className="text-sm font-semibold text-brand-text block">In-App Notifications</span>
              <span className="text-xs text-brand-text-secondary">Show banner badges and activity alerts inside LTA</span>
            </div>
            <input
              type="checkbox"
              checked={inApp}
              onChange={(e) => setInApp(e.target.checked)}
              className="w-5 h-5 rounded text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant">
            <div>
              <span className="text-sm font-semibold text-brand-text block">Browser Push Notifications</span>
              <span className="text-xs text-brand-text-secondary">Deliver desktop alerts for tasks and habit schedules</span>
            </div>
            <input
              type="checkbox"
              checked={browser}
              onChange={(e) => setBrowser(e.target.checked)}
              className="w-5 h-5 rounded text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant">
            <div>
              <span className="text-sm font-semibold text-brand-text block">Audible Sound Alerts</span>
              <span className="text-xs text-brand-text-secondary">Play soft chime on timer completions</span>
            </div>
            <input
              type="checkbox"
              checked={sound}
              onChange={(e) => setSound(e.target.checked)}
              className="w-5 h-5 rounded text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
          </div>

          {/* Quiet hours */}
          <div className="p-4 rounded-xl border border-light-outline-variant space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Moon className="w-4 h-4 text-brand-secondary" />
                <span className="text-sm font-semibold text-brand-text">Quiet Hours</span>
              </div>
              <input
                type="checkbox"
                checked={quietHoursEnabled}
                onChange={(e) => setQuietHoursEnabled(e.target.checked)}
                className="w-5 h-5 rounded text-brand-primary focus:ring-brand-primary cursor-pointer"
              />
            </div>

            {quietHoursEnabled && (
              <div className="grid grid-cols-2 gap-4 pt-2">
                <InputField
                  label="Quiet Hours Start"
                  type="time"
                  value={quietHoursStart}
                  onChange={(e) => setQuietHoursStart(e.target.value)}
                />
                <InputField
                  label="Quiet Hours End"
                  type="time"
                  value={quietHoursEnd}
                  onChange={(e) => setQuietHoursEnd(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="md" onClick={handleSaveProfile} leftIcon={<Save className="w-4 h-4" />}>
              Save Notification Preferences
            </Button>
          </div>
        </div>
      </div>

      {/* 3. MongoDB Atlas Cloud Sync */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-brand-primary" />
            <h2 className="font-display text-lg text-brand-text">
              MongoDB Atlas Cloud Sync
            </h2>
          </div>
          <Badge variant={mongoStatus.connected ? 'success' : 'neutral'} size="sm">
            {mongoStatus.connected ? 'MongoDB Connected' : 'Not Connected'}
          </Badge>
        </div>

        <p className="text-xs text-brand-text-secondary leading-relaxed">
          Syncs your LTA records to your MongoDB Atlas <code className="px-1 py-0.5 rounded bg-light-surface-variant">{mongoStatus.database}.app_states</code> collection through the local API server (<code className="px-1 py-0.5 rounded bg-light-surface-variant">npm run server</code>). Add your database password to <code className="px-1 py-0.5 rounded bg-light-surface-variant">.env</code> and never store credentials in the browser.
        </p>

        <div className="p-3 rounded-xl bg-light-surface border border-light-outline-variant/60 text-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-brand-text-secondary">Status</span>
            <span className="font-medium text-brand-text">
              {mongoStatus.syncing
                ? 'Syncing...'
                : mongoStatus.message || (mongoStatus.connected ? 'Connected' : 'Waiting for API server')}
            </span>
          </div>
          {mongoStatus.lastSyncedAt && (
            <div className="flex items-center justify-between">
              <span className="text-brand-text-secondary">Last Synced</span>
              <span className="font-medium text-brand-text">
                {new Date(mongoStatus.lastSyncedAt).toLocaleString()}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="outline"
            size="md"
            onClick={() => void checkMongoConnection()}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Test Connection
          </Button>
          <Button
            variant="primary"
            size="md"
            disabled={mongoStatus.syncing}
            onClick={() => void syncMongoNow()}
            leftIcon={<Database className="w-4 h-4" />}
          >
            {mongoStatus.syncing ? 'Syncing...' : 'Sync to MongoDB Now'}
          </Button>
        </div>
      </div>

      {/* 4. Database & Supabase Connectivity */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-brand-primary" />
            <h2 className="font-display text-lg text-brand-text">
              Supabase PostgreSQL Backend
            </h2>
          </div>
          <Badge variant={isSupabaseConfigured ? 'success' : 'neutral'} size="sm">
            {isSupabaseConfigured ? 'Supabase Connected' : 'Local Storage Mode'}
          </Badge>
        </div>

        <p className="text-xs text-brand-text-secondary leading-relaxed">
          LTA operates completely offline out-of-the-box with full data persistence. To sync with a remote PostgreSQL instance with Row Level Security (RLS), enter your Supabase Project URL and Public Anon Key below.
        </p>

        <form onSubmit={handleSaveSupabase} className="space-y-4">
          <InputField
            label="Supabase Project URL"
            placeholder="https://xyzcompany.supabase.co"
            value={dbUrl}
            onChange={(e) => setDbUrl(e.target.value)}
          />
          <InputField
            label="Supabase Anon / Public Key"
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            type="password"
            value={dbKey}
            onChange={(e) => setDbKey(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="md" type="submit">
              Update Supabase Credentials
            </Button>
          </div>
        </form>
      </div>

      {/* 4. Zero-Start Reset Data Management */}
      <div className="p-6 rounded-2xl bg-white border border-error/30 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-error">
          <AlertTriangle className="w-5 h-5" />
          <h2 className="font-display text-lg text-brand-text">Zero-Start Reset</h2>
        </div>
        <p className="text-xs text-brand-text-secondary leading-relaxed">
          Need to test the application from an honest zero state? This will completely clear all local entries, trackers, tasks, habits, and logs, returning all counters strictly to 0.
        </p>
        <div className="pt-2">
          <Button
            variant="danger"
            size="md"
            onClick={() => setIsResetConfirmOpen(true)}
            leftIcon={<RotateCcw className="w-4 h-4" />}
          >
            Reset All Data to 0
          </Button>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}
      <Modal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        title="Confirm Reset to Zero"
        subtitle="This action resets all counters and clears all entries."
      >
        <div className="space-y-4 text-xs text-brand-text-secondary">
          <p>
            Are you sure you want to reset? All trackers, tasks, habits, logs, and analytics will be permanently reset to zero.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setIsResetConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmReset}>
              Yes, Reset Everything to 0
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
