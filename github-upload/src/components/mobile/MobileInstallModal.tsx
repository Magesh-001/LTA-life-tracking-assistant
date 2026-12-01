import React, { useState } from 'react';
import {
  Smartphone,
  Share2,
  PlusSquare,
  CheckCircle2,
  Download,
  Terminal,
  ExternalLink,
  Apple,
  Sparkles,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface MobileInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileInstallModal: React.FC<MobileInstallModalProps> = ({ isOpen, onClose }) => {
  const [activePlatform, setActivePlatform] = useState<'ios' | 'android' | 'native'>('ios');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="📱 Get LTA for iPhone & Android"
      subtitle="Install LTA directly to your home screen or build native iOS & Android binaries."
      maxWidth="lg"
    >
      <div className="space-y-5 text-brand-text">
        {/* Platform Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-brand-surface border border-light-outline-variant">
          <button
            onClick={() => setActivePlatform('ios')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activePlatform === 'ios'
                ? 'bg-white text-brand-primary shadow-xs'
                : 'text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <span>iPhone (iOS)</span>
          </button>

          <button
            onClick={() => setActivePlatform('android')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activePlatform === 'android'
                ? 'bg-white text-brand-primary shadow-xs'
                : 'text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <span>Android</span>
          </button>

          <button
            onClick={() => setActivePlatform('native')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activePlatform === 'native'
                ? 'bg-white text-brand-primary shadow-xs'
                : 'text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <span>Native Builds</span>
          </button>
        </div>

        {/* Tab 1: iPhone (iOS) Walkthrough */}
        {activePlatform === 'ios' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-light-primary-container text-light-on-primary-container flex items-start gap-3">
              <span className="p-2 rounded-lg bg-brand-primary text-white shrink-0 mt-0.5">
                <Smartphone className="w-4 h-4" />
              </span>
              <div className="space-y-1">
                <h4 className="font-semibold text-xs">Full Screen iPhone Experience</h4>
                <p className="text-[11px] opacity-90 leading-relaxed">
                  LTA runs in standalone fullscreen on iOS without Safari address bars, with offline caching, local data persistence, and touch icons.
                </p>
              </div>
            </div>

            <ol className="space-y-3 text-xs">
              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Open LTA in Safari</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    Ensure you are browsing on your iPhone using Apple Safari.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Tap the "Share" Button</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    At the bottom center of the Safari screen, tap the Share icon (the square with an arrow pointing upward <Share2 className="w-3.5 h-3.5 inline mx-0.5 text-brand-primary" />).
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Select "Add to Home Screen"</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    Scroll down through the share actions and tap <strong className="text-brand-text">"Add to Home Screen"</strong> <PlusSquare className="w-3.5 h-3.5 inline mx-0.5 text-brand-primary" />.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Tap "Add" in the Top Right</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    LTA will appear on your iPhone Home Screen with its official violet app icon!
                  </p>
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Tab 2: Android Walkthrough */}
        {activePlatform === 'android' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-success-container text-on-success-container flex items-start gap-3">
              <span className="p-2 rounded-lg bg-success text-white shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div className="space-y-1">
                <h4 className="font-semibold text-xs">PWA & WebAPK for Android</h4>
                <p className="text-[11px] opacity-90 leading-relaxed">
                  Android automatically packages LTA with ServiceWorker offline caching, WebAPK sandbox security, and full home screen presence.
                </p>
              </div>
            </div>

            <ol className="space-y-3 text-xs">
              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-success/15 text-success font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Open LTA in Google Chrome</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    Open the web app URL on your Android phone or tablet.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-success/15 text-success font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Tap the Chrome Menu (⋮)</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    Tap the 3 vertical dots at the top right of the browser.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-xl border border-light-outline-variant bg-white">
                <span className="w-6 h-6 rounded-full bg-success/15 text-success font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div className="space-y-0.5">
                  <p className="font-semibold text-brand-text">Tap "Install App" or "Add to Home screen"</p>
                  <p className="text-brand-text-secondary text-[11px]">
                    Chrome will prompt you to install LTA to your device's app drawer.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Tab 3: Native Mobile Builds (Capacitor) */}
        {activePlatform === 'native' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-brand-surface border border-light-outline-variant text-xs space-y-2">
              <div className="flex items-center gap-2 font-semibold text-brand-text">
                <Terminal className="w-4 h-4 text-brand-primary" />
                <span>Native Xcode & Android Studio Projects Ready</span>
              </div>
              <p className="text-[11px] text-brand-text-secondary leading-relaxed">
                Both full native platforms are already initialized in your project root (<code className="px-1 py-0.5 bg-white rounded border border-light-outline font-mono">android/</code> and <code className="px-1 py-0.5 bg-white rounded border border-light-outline font-mono">ios/</code>).
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl border border-light-outline-variant bg-white space-y-2">
                <p className="font-semibold text-brand-text flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-primary" />
                  Android Native APK / AAB Build
                </p>
                <div className="p-2.5 rounded-lg bg-brand-text text-white font-mono text-[11px] overflow-x-auto">
                  npm run build:mobile<br />
                  npm run android:open
                </div>
                <p className="text-[11px] text-brand-text-secondary">
                  Opens Android Studio directly. Click "Build" &rarr; "Build Bundle(s) / APK(s)" &rarr; "Build APK" to install on any Android phone.
                </p>
              </div>

              <div className="p-3 rounded-xl border border-light-outline-variant bg-white space-y-2">
                <p className="font-semibold text-brand-text flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-primary" />
                  iPhone (iOS) Xcode & Simulator Build
                </p>
                <div className="p-2.5 rounded-lg bg-brand-text text-white font-mono text-[11px] overflow-x-auto">
                  npm run build:mobile<br />
                  npm run ios:open
                </div>
                <p className="text-[11px] text-brand-text-secondary">
                  Opens Xcode with <code className="text-brand-accent">ios/App/App.xcodeproj</code>. Connect your iPhone via USB or select any iPhone Simulator and press Run (⌘R).
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-light-outline-variant">
          <Button variant="primary" size="md" onClick={onClose}>
            Got It
          </Button>
        </div>
      </div>
    </Modal>
  );
};
