import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  X,
  Zap,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';

interface LoginViewProps {
  onSuccess?: () => void;
  onExploreAsGuest?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSuccess, onExploreAsGuest }) => {
  const { login, triggerNotification } = useTracking();

  const [isSignUp, setIsSignUp] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      if (isSupabaseConfigured && supabase) {
        if (isSignUp) {
          const { data, error } = await supabase.auth.signUp({
            email: email.trim(),
            password: password.trim(),
            options: {
              data: {
                display_name: displayName.trim() || email.split('@')[0],
              },
            },
          });
          if (error) throw error;
          login(email.trim(), displayName.trim() || email.split('@')[0], rememberMe);
          triggerNotification('Account Created', 'Welcome to LTA! Your account is active.', 'system');
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: password.trim(),
          });
          if (error) throw error;
          const userMetaName = data.user?.user_metadata?.display_name;
          login(email.trim(), userMetaName || email.split('@')[0], rememberMe);
          triggerNotification('Welcome Back', 'Signed in successfully!', 'system');
        }
      } else {
        // Fast, reliable local authentication with client memory persistence
        const userDisplayName = isSignUp
          ? (displayName.trim() || email.split('@')[0])
          : email.split('@')[0];

        login(email.trim(), userDisplayName, rememberMe);
      }

      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error('Auth error:', err);
      setErrorMessage(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    login('alex@example.com', 'Alex', true);
    triggerNotification('Demo Mode Active', 'Welcome, Alex! Loaded with honest zero-start system.', 'system');
    if (onSuccess) onSuccess();
  };

  const handleSocialLogin = (provider: 'google' | 'apple') => {
    setLoading(true);
    setTimeout(() => {
      const demoEmail = provider === 'google' ? 'user@gmail.com' : 'user@icloud.com';
      const demoName = provider === 'google' ? 'Google User' : 'Apple User';
      login(demoEmail, demoName, rememberMe);
      triggerNotification(`${provider === 'google' ? 'Google' : 'Apple'} Connected`, 'Logged in via social identity.', 'system');
      setLoading(false);
      if (onSuccess) onSuccess();
    }, 450);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
    triggerNotification('Password Reset Sent', `Reset instructions sent to ${forgotEmail}`, 'system');
    setTimeout(() => {
      setShowForgotPassword(false);
      setForgotSent(false);
      setForgotEmail('');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-light-surface-container-low selection:bg-brand-accent selection:text-brand-text">
      {/* Centered Auth Card Container */}
      <main className="w-full max-w-md flex flex-col gap-6 p-6 sm:p-8 rounded-2xl bg-white border border-light-outline-variant shadow-lg animate-in fade-in duration-300">
        
        {/* Brand Lockup */}
        <header className="flex flex-col items-center text-center gap-2">
          <div className="flex items-center gap-2.5">
            <svg width="42" height="42" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="ltaAuthGrad" x1="8" y1="48" x2="48" y2="8" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7655F5" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <path d="M14 44C14 26.3269 26.3269 14 44 14C44 31.6731 31.6731 44 14 44Z" fill="url(#ltaAuthGrad)" fillOpacity="0.22" />
              <path d="M16 42C16 27.6406 27.6406 16 42 16" stroke="url(#ltaAuthGrad)" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M16 42C24.8366 42 32 34.8366 32 26" stroke="#7655F5" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M43 9L44.6 13.4L49 15L44.6 16.6L43 21L41.4 16.6L37 15L41.4 13.4L43 9Z" fill="#7655F5" />
            </svg>
            <span className="font-headline text-2xl font-normal text-light-on-surface tracking-tight">LTA</span>
          </div>
          <div className="flex flex-col gap-1 mt-1">
            <h1 className="font-headline text-2xl sm:text-3xl text-light-on-surface">
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="font-body text-sm text-brand-text-secondary">
              Design Your Days. Build Your Future.
            </p>
          </div>
        </header>

        {/* Error message */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-error-container text-error text-xs font-medium flex items-start gap-2 animate-in fade-in">
            <span className="material-symbols-outlined text-base shrink-0 mt-0.5">error</span>
            <div className="flex-1">{errorMessage}</div>
          </div>
        )}

        {/* Login / Registration Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Display Name (Only in Sign Up mode) */}
          {isSignUp && (
            <label className="flex flex-col gap-1.5 text-left">
              <span className="font-body text-xs font-semibold text-light-on-surface">Full Name</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-lg text-brand-text-secondary pointer-events-none">
                  person
                </span>
                <input
                  type="text"
                  placeholder="Alex Rivera"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-light-outline text-sm text-light-on-surface placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all"
                />
              </div>
            </label>
          )}

          {/* Email Field */}
          <label className="flex flex-col gap-1.5 text-left">
            <span className="font-body text-xs font-semibold text-light-on-surface">Email Address</span>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-lg text-brand-text-secondary pointer-events-none">
                mail
              </span>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-light-outline text-sm text-light-on-surface placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all"
              />
            </div>
          </label>

          {/* Password Field */}
          <label className="flex flex-col gap-1.5 text-left">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs font-semibold text-light-on-surface">Password</span>
              {!isSignUp && (
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="font-body text-xs text-brand-primary hover:underline font-medium"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-lg text-brand-text-secondary pointer-events-none">
                lock
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder={isSignUp ? 'At least 6 characters' : 'Enter your password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white border border-light-outline text-sm text-light-on-surface placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface focus:outline-none transition-colors"
              >
                <span className="material-symbols-outlined text-lg">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </label>

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-brand-primary focus:ring-brand-primary border-light-outline cursor-pointer accent-brand-primary"
              />
              <span className="text-xs text-brand-text font-medium">Remember me on this device</span>
            </label>
            <span className="text-[11px] text-brand-text-secondary flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-success" />
              Client Memory
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-primary text-white font-medium text-sm shadow-sm hover:bg-brand-primary/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-light-outline-variant" />
          <span className="font-body text-xs text-brand-text-secondary">or continue with</span>
          <div className="flex-1 h-px bg-light-outline-variant" />
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-light-on-surface border border-light-outline-variant hover:bg-brand-surface font-medium text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary transition-all cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
            </svg>
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin('apple')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-light-on-surface border border-light-outline-variant hover:bg-brand-surface font-medium text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary transition-all cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
            </svg>
            <span>Apple</span>
          </button>
        </div>

        {/* Quick Demo Access Bar */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleQuickDemo}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-light-primary-container text-light-on-primary-container border border-brand-primary/20 hover:border-brand-primary/40 transition-all text-left cursor-pointer group"
          >
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-brand-primary text-white">
                <Zap className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-brand-text">⚡ Instant Demo Access</p>
                <p className="text-[11px] text-brand-text-secondary">Enter as Alex with zero setup</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-brand-primary group-hover:translate-x-0.5 transition-transform">
              Explore &rarr;
            </span>
          </button>
        </div>

        {/* Mode Switch Footer */}
        <footer className="text-center pt-2 border-t border-light-outline-variant/60">
          <p className="font-body text-xs text-brand-text-secondary">
            {isSignUp ? 'Already have an account?' : 'New to LTA?'}
            {' '}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMessage('');
              }}
              className="font-body text-xs text-brand-primary hover:underline font-semibold cursor-pointer"
            >
              {isSignUp ? 'Sign In' : 'Create an account'}
            </button>
          </p>
        </footer>
      </main>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-text/40 backdrop-blur-xs">
          <div className="relative w-full max-w-sm p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xl animate-in zoom-in-95">
            <button
              onClick={() => setShowForgotPassword(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 mb-4 text-center">
              <div className="w-10 h-10 rounded-full bg-light-primary-container text-brand-primary flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-headline text-lg text-brand-text">Reset Password</h3>
              <p className="text-xs text-brand-text-secondary">
                Enter your registered email and we'll send you recovery steps.
              </p>
            </div>

            {forgotSent ? (
              <div className="p-3 rounded-xl bg-success-container text-on-success-container text-xs font-medium text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>Reset email sent successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-3">
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-light-outline text-xs text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none"
                />
                <Button variant="primary" size="md" type="submit" className="w-full">
                  Send Reset Link
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
