import { useReducedMotion } from 'framer-motion';
import {
  Bell,
  Calculator,
  Calendar,
  CreditCard,
  Download,
  Monitor,
  Moon,
  Save,
  ShieldAlert,
  Sparkles,
  Sun,
  Trash2,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import {
  useTheme,
  useVisualPreferences,
  type AmbientIntensity,
  type CalculatorModel,
  type ThemePreference,
} from '@/app/providers';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { PLAYER_DOSSIER } from '@/data/cele-mock';

const THEME_OPTIONS: { id: ThemePreference; label: string; icon: typeof Sun }[] = [
  { id: 'dark', label: 'Event Horizon', icon: Moon },
  { id: 'light', label: 'Photon', icon: Sun },
  { id: 'system', label: 'System', icon: Monitor },
];

const INTENSITY_OPTIONS: { id: AmbientIntensity; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
];

const CALCULATOR_MODELS: CalculatorModel[] = ['fx-991ES PLUS', 'fx-991EX', 'fx-570ES PLUS'];
const BOARD_WINDOWS = ['March 2027 CELE', 'November 2027 CELE', 'April 2028 CELE'] as const;

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const {
    ambientIntensity,
    setAmbientIntensity,
    ambientInteractive,
    setAmbientInteractive,
    sfxEnabled,
    setSfxEnabled,
    calculatorModel,
    setCalculatorModel,
  } = useVisualPreferences();
  const prefersReducedMotion = useReducedMotion();

  const [displayName, setDisplayName] = useState(PLAYER_DOSSIER.handle);
  const [university, setUniversity] = useState(PLAYER_DOSSIER.university);
  const [boardWindow, setBoardWindow] = useState<(typeof BOARD_WINDOWS)[number]>(BOARD_WINDOWS[0]);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [leitnerAlert, setLeitnerAlert] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setNotice(`Calibration saved locally for ${displayName} (${boardWindow}).`);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            System Calibration &amp; Preferences
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Settings" />
          </h1>
        </div>
        <Link to="/profile">
          <Button variant="secondary" size="sm">
            View Dossier
          </Button>
        </Link>
      </header>

      {notice && (
        <div
          role="status"
          className="clip-chamfer-sm border border-accent/60 bg-accent/15 px-4 py-3 text-xs text-accent-text sm:text-sm"
        >
          {notice}
        </div>
      )}

      {/* Examinee Identity & Target Exam */}
      <HudCard reticles grid>
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Examinee Calibration
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Customize your leaderboard handle, school tag, and target PRC board date.
              </p>
            </div>
            <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-bold text-muted">
              Guest Session
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block space-y-1.5">
              <span className="font-hud text-[11px] font-bold uppercase tracking-wider text-muted">
                Display Handle
              </span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="clip-chamfer-sm min-h-11 w-full border border-line bg-surface-2 px-3.5 text-base text-text focus:border-accent focus:outline-none sm:text-sm"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-hud text-[11px] font-bold uppercase tracking-wider text-muted">
                University / Review Tag
              </span>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="clip-chamfer-sm min-h-11 w-full border border-line bg-surface-2 px-3.5 text-base text-text focus:border-accent focus:outline-none sm:text-sm"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 font-hud text-[11px] font-bold uppercase tracking-wider text-muted">
                <Calendar className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                Target Board Window
              </span>
              <select
                value={boardWindow}
                onChange={(e) => setBoardWindow(e.target.value as (typeof BOARD_WINDOWS)[number])}
                className="clip-chamfer-sm min-h-11 w-full border border-line bg-surface-2 px-3.5 text-base text-text focus:border-accent focus:outline-none sm:text-sm"
              >
                {BOARD_WINDOWS.map((win) => (
                  <option key={win} value={win}>
                    {win}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4">
            <Link
              to="/auth"
              className="font-hud text-xs font-semibold uppercase text-accent-text hover:underline"
            >
              Link Email / Google Account to Sync →
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              icon={<Save className="h-3.5 w-3.5" />}
            >
              Save Calibration
            </Button>
          </div>
        </form>
      </HudCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Appearance & Theme */}
        <HudCard reticles>
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Appearance &amp; Theme
              </h2>
              <p className="mt-1 text-xs text-muted">
                Switch between Event Horizon (dark) and Photon (high-contrast daylight) palettes.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(opt.id)}
                    className={[
                      'clip-chamfer-sm flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 border px-2 py-2.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                      active
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-text',
                    ].join(' ')}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-line/60 pt-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                    Ambient Cosmic Field
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase text-dim">{ambientIntensity}</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Lower or disable the animated smoke &amp; particle canvas on battery or older
                devices.
              </p>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {INTENSITY_OPTIONS.map((opt) => {
                  const active = ambientIntensity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAmbientIntensity(opt.id)}
                      className={[
                        'clip-chamfer-sm min-h-10 cursor-pointer border font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                        active
                          ? 'border-accent bg-accent text-on-accent'
                          : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-text',
                      ].join(' ')}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line/60 pt-4">
                <div>
                  <p className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                    Interactive Cursor Gravity
                  </p>
                  <p className="text-xs text-dim">
                    Stir smoke plumes and slingshot particles with pointer movement.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={ambientInteractive}
                  disabled={ambientIntensity === 'off'}
                  onClick={() => setAmbientInteractive(!ambientInteractive)}
                  className={[
                    'clip-chamfer-sm min-h-9 min-w-16 cursor-pointer border px-3 font-mono text-xs font-bold uppercase transition-colors disabled:opacity-40',
                    ambientInteractive
                      ? 'border-success bg-success/15 text-success'
                      : 'border-line bg-surface-2 text-dim',
                  ].join(' ')}
                >
                  {ambientInteractive ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>
        </HudCard>

        {/* Audio, Reminders & Calculator */}
        <HudCard reticles>
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Audio, Alerts &amp; Calculator
              </h2>
              <p className="mt-1 text-xs text-muted">
                Configure CalcTech keystroke guides, study alerts, and arena sensory feedback.
              </p>
            </div>

            {/* SFX Toggle */}
            <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-4">
              <div className="flex items-start gap-2.5">
                {sfxEnabled ? (
                  <Volume2 className="mt-0.5 h-4 w-4 text-primary-text" aria-hidden="true" />
                ) : (
                  <VolumeX className="mt-0.5 h-4 w-4 text-dim" aria-hidden="true" />
                )}
                <div>
                  <p className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                    Sound Effects (Web Audio Synth)
                  </p>
                  <p className="text-xs text-dim">
                    Combat hit tones, glitch pulses &amp; portal warp audio (coming next phase).
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={sfxEnabled}
                onClick={() => setSfxEnabled(!sfxEnabled)}
                className={[
                  'clip-chamfer-sm min-h-9 min-w-16 cursor-pointer border px-3 font-mono text-xs font-bold uppercase transition-colors',
                  sfxEnabled
                    ? 'border-primary bg-primary/15 text-primary-text'
                    : 'border-line bg-surface-2 text-dim',
                ].join(' ')}
              >
                {sfxEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Study Reminders */}
            <div className="space-y-3 border-b border-line/60 pb-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                    Daily Streak Reminder (20:00 PHT)
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={dailyReminder}
                  onClick={() => setDailyReminder((v) => !v)}
                  className={[
                    'clip-chamfer-sm min-h-8 min-w-14 cursor-pointer border px-2.5 font-mono text-xs font-bold uppercase transition-colors',
                    dailyReminder
                      ? 'border-success bg-success/15 text-success'
                      : 'border-line bg-surface-2 text-dim',
                  ].join(' ')}
                >
                  {dailyReminder ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="pl-6 font-hud text-xs font-bold uppercase tracking-wider text-muted">
                  Leitner Box Due Alerts
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={leitnerAlert}
                  onClick={() => setLeitnerAlert((v) => !v)}
                  className={[
                    'clip-chamfer-sm min-h-8 min-w-14 cursor-pointer border px-2.5 font-mono text-xs font-bold uppercase transition-colors',
                    leitnerAlert
                      ? 'border-success bg-success/15 text-success'
                      : 'border-line bg-surface-2 text-dim',
                  ].join(' ')}
                >
                  {leitnerAlert ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Reduced Motion Status */}
            <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-4 text-xs">
              <div>
                <p className="font-hud font-bold uppercase tracking-wider text-text">
                  OS Reduced Motion
                </p>
                <p className="text-dim">Automatically respected across all animations.</p>
              </div>
              <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-1 font-mono font-bold text-muted">
                {prefersReducedMotion ? 'ACTIVE' : 'STANDARD'}
              </span>
            </div>

            {/* Calculator Model Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-accent-text" aria-hidden="true" />
                <p className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                  PRC-Approved Calculator Model
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {CALCULATOR_MODELS.map((model) => {
                  const active = calculatorModel === model;
                  return (
                    <button
                      key={model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCalculatorModel(model)}
                      className={[
                        'clip-chamfer-sm min-h-10 cursor-pointer border px-2.5 py-2 font-mono text-xs font-bold transition-colors',
                        active
                          ? 'border-accent bg-accent text-on-accent'
                          : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-text',
                      ].join(' ')}
                    >
                      {model}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </HudCard>

        {/* Account & Season Pass */}
        <HudCard>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-primary-text" aria-hidden="true" />
                <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                  Season Pass &amp; Billing
                </h2>
              </div>
              <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-bold text-muted">
                Free Tier
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Upgrade to the CELE Season Pass for unlimited Deep Solving sessions, Raid Boss
              replays, and full offline Reviewer Vault access.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link to="/auth">
                <Button variant="primary" size="sm">
                  Claim Account
                </Button>
              </Link>
              <Link to="/checkout/return">
                <Button variant="secondary" size="sm" icon={<CreditCard className="h-3.5 w-3.5" />}>
                  Season Pass Preview
                </Button>
              </Link>
            </div>
          </div>
        </HudCard>

        {/* Privacy & Legal */}
        <HudCard>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-accent-text" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Privacy &amp; Data Controls
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Export your attempt telemetry in JSON format or request account deletion under the
              Philippine Data Privacy Act (RA 10173).
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button
                variant="secondary"
                size="sm"
                icon={<Download className="h-3.5 w-3.5" />}
                onClick={() =>
                  setNotice('UI preview: Data export will package your Supabase attempt history.')
                }
              >
                Export My Data
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={() =>
                  setNotice('UI preview: Account deletion confirmation will be wired on backend.')
                }
              >
                Delete Account
              </Button>
              <Link
                to="/legal"
                className="inline-flex min-h-9 items-center px-2 font-hud text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent-text"
              >
                About &amp; Legal →
              </Link>
            </div>
          </div>
        </HudCard>
      </div>
    </div>
  );
}
