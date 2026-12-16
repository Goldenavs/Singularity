import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';

const GoogleIcon = () => (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="currentColor"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84C3.99 20.53 7.7 23 12 23z"
      fill="currentColor"
      opacity="0.85"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.16C1.43 8.55 1 10.22 1 12s.43 3.45 1.16 4.93l3.68-2.84z"
      fill="currentColor"
      opacity="0.7"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.16 7.07l3.68 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="currentColor"
      opacity="0.92"
    />
  </svg>
);

function computePasswordStrength(password: string): number {
  let score = 0;
  if (password.length > 5) score += 1;
  if (password.length > 7) score += 1;
  if (/[A-Z]/.test(password) || /[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 4);
}

const STRENGTH_META = [
  { label: 'Weak', barClass: 'bg-danger', textClass: 'text-danger' },
  { label: 'Fair', barClass: 'bg-warning', textClass: 'text-warning' },
  { label: 'Good', barClass: 'bg-accent', textClass: 'text-accent-text' },
  { label: 'Strong', barClass: 'bg-success', textClass: 'text-success' },
] as const;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 320, damping: 26 } },
};

interface AuthSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (next: boolean) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AuthSidebar({
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AuthSidebarProps) {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const strength = computePasswordStrength(password);
  const strengthInfo = STRENGTH_META[Math.max(0, strength - 1)] ?? STRENGTH_META[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setNoticeMsg(null);

    if (!isLogin) {
      if (password.length < 6) {
        setErrorMsg('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match. Please double-check.');
        return;
      }
    }

    // UI preview only — real Supabase auth hooks up in a later branch
    setNoticeMsg(
      isLogin
        ? 'UI preview: Sign-in flow ready. Entering CE Hub...'
        : 'UI preview: Account form validated. Entering CE Hub...',
    );
    window.setTimeout(() => {
      onCloseMobile();
      navigate('/quests/ce');
    }, 650);
  };

  const handleGuestLogin = () => {
    onCloseMobile();
    navigate('/quests/ce');
  };

  // Single clamp() width target (no toggling min-w/max-w) so expand/collapse glides without snapping
  const widthClass = isCollapsed ? 'lg:w-[44px]' : 'lg:w-[clamp(360px,30vw,440px)]';

  const formBody = (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative z-10 mx-auto w-full max-w-sm"
    >
      {/* Emblem + brand header */}
      <motion.div variants={itemVariants} className="mb-5 flex items-center gap-3">
        <SingularityEmblem size="md" />
        <div>
          <p className="font-display text-base font-extrabold uppercase tracking-[0.1em] text-text">
            {APP_NAME}
          </p>
          <p className="font-hud text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-text">
            CELE Command Deck
          </p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-5">
        <h2 className="font-hud text-2xl font-bold tracking-tight text-text">
          {isLogin ? 'Welcome back' : 'Initialize profile'}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {isLogin
            ? 'Sign in to sync your Elo, streaks, and Mistakes Inbox.'
            : 'Create an account to lock in your CELE progression.'}
        </p>
      </motion.div>

      {/* Error / Preview Notice */}
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="clip-chamfer-sm bg-danger/70 p-px">
              <div className="clip-chamfer-sm flex items-center gap-2 bg-surface-2 p-3 text-xs text-danger">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <p>{errorMsg}</p>
              </div>
            </div>
          </motion.div>
        )}
        {noticeMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="clip-chamfer-sm bg-success/70 p-px">
              <div className="clip-chamfer-sm flex items-center gap-2 bg-surface-2 p-3 text-xs text-success">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <p>{noticeMsg}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google OAuth button (chamfered) */}
      <motion.div variants={itemVariants} className="mb-4">
        <Button
          type="button"
          variant="secondary"
          size="md"
          fullWidth
          icon={<GoogleIcon />}
          onClick={() => setNoticeMsg('UI preview: Google OAuth connects in the auth branch.')}
        >
          Continue with Google
        </Button>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="font-hud text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">
          Or email
        </span>
        <div className="h-px flex-1 bg-line" />
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <motion.div variants={itemVariants} className="space-y-1.5">
          <label
            htmlFor="auth-email"
            className="block font-hud text-xs font-semibold uppercase tracking-[0.1em] text-muted"
          >
            Email
          </label>
          <div className="clip-chamfer-sm bg-line p-px transition-colors focus-within:bg-primary">
            <div className="clip-chamfer-sm relative flex items-center bg-surface-2">
              <Mail
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-dim"
                aria-hidden="true"
              />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="engineer@singularity.ph"
                className="min-h-11 w-full bg-transparent py-2.5 pl-10 pr-3.5 text-base text-text placeholder:text-dim focus:outline-none sm:text-sm"
              />
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-1.5">
          <label
            htmlFor="auth-password"
            className="block font-hud text-xs font-semibold uppercase tracking-[0.1em] text-muted"
          >
            Password
          </label>
          <div className="clip-chamfer-sm bg-line p-px transition-colors focus-within:bg-primary">
            <div className="clip-chamfer-sm relative flex items-center bg-surface-2">
              <Lock
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-dim"
                aria-hidden="true"
              />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="min-h-11 w-full bg-transparent py-2.5 pl-10 pr-11 text-base text-text placeholder:text-dim focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 flex h-8 w-8 cursor-pointer items-center justify-center text-dim transition-colors hover:text-text"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* 4-segment Password Strength Meter on Sign Up */}
          <AnimatePresence>
            {!isLogin && password.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-1.5 overflow-hidden pt-1"
              >
                <div className="flex h-1.5 gap-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={[
                        'flex-1 transition-all duration-300',
                        strength >= level ? strengthInfo.barClass : 'bg-line/60',
                      ].join(' ')}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-dim">Min 6 characters</span>
                  <span
                    className={[
                      'font-hud font-bold uppercase tracking-[0.12em]',
                      strengthInfo.textClass,
                    ].join(' ')}
                  >
                    {strengthInfo.label}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Confirm Password on Sign Up */}
        <AnimatePresence>
          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-1.5 overflow-hidden"
            >
              <label
                htmlFor="auth-confirm"
                className="block font-hud text-xs font-semibold uppercase tracking-[0.1em] text-muted"
              >
                Confirm Password
              </label>
              <div className="clip-chamfer-sm bg-line p-px transition-colors focus-within:bg-primary">
                <div className="clip-chamfer-sm relative flex items-center bg-surface-2">
                  <Lock
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-dim"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={!isLogin}
                    placeholder="••••••••"
                    className="min-h-11 w-full bg-transparent py-2.5 pl-10 pr-16 text-base text-text placeholder:text-dim focus:outline-none sm:text-sm"
                  />
                  <div className="absolute right-10 flex items-center">
                    <AnimatePresence mode="wait">
                      {confirmPassword.length > 0 &&
                        (password === confirmPassword ? (
                          <motion.span
                            key="match"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                          >
                            <CheckCircle2 className="h-4 w-4 text-success" aria-label="Match" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="mismatch"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                          >
                            <XCircle className="h-4 w-4 text-danger" aria-label="Mismatch" />
                          </motion.span>
                        ))}
                    </AnimatePresence>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show password'}
                    className="absolute right-2.5 flex h-8 w-8 cursor-pointer items-center justify-center text-dim transition-colors hover:text-text"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={itemVariants} className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            icon={<ArrowRight className="h-4 w-4" />}
          >
            {isLogin ? 'Access Hub' : 'Create Account'}
          </Button>
        </motion.div>
      </form>

      <motion.div variants={itemVariants} className="mt-5 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            setIsLogin((prev) => !prev);
            setPassword('');
            setConfirmPassword('');
            setErrorMsg(null);
            setNoticeMsg(null);
          }}
          className="cursor-pointer text-sm text-muted transition-colors hover:text-text"
        >
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span className="font-hud font-semibold uppercase tracking-wider text-primary-text hover:underline">
            {isLogin ? 'Sign up' : 'Log in'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleGuestLogin}
          className="clip-chamfer-sm inline-flex min-h-10 cursor-pointer items-center gap-2 px-4 py-1.5 font-hud text-xs font-semibold uppercase tracking-[0.1em] text-muted transition-colors hover:bg-surface-2 hover:text-accent-text"
        >
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          Skip &amp; Continue as Guest
        </button>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      {/* Desktop spacer matching fixed sidebar width */}
      <div
        className={[
          'hidden shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:block',
          widthClass,
        ].join(' ')}
      />

      {/* Desktop Fixed Collapsible/Draggable Frosted Glass Sidebar */}
      <aside
        aria-label="Account sign-in panel"
        className={[
          'fixed left-0 top-0 z-30 hidden h-screen shrink-0 flex-col justify-center border-r border-line/70 bg-surface/72 backdrop-blur-xl transition-[width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:flex',
          widthClass,
        ].join(' ')}
      >
        {/* Draggable edge hitbox */}
        <motion.div
          onPanEnd={(_, info) => {
            if (info.offset.x < -50 && !isCollapsed) onToggleCollapse(true);
            else if (info.offset.x > 50 && isCollapsed) onToggleCollapse(false);
          }}
          className="absolute -right-2 top-0 z-40 h-full w-4 cursor-ew-resize"
        />

        {/* Drag / Click Handle (unbroken 1px chamfered outline, clean border highlight, no zoom) */}
        <motion.button
          type="button"
          onClick={() => onToggleCollapse(!isCollapsed)}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -20 && !isCollapsed) onToggleCollapse(true);
            else if (info.offset.x > 20 && isCollapsed) onToggleCollapse(false);
          }}
          aria-label={isCollapsed ? 'Expand sign-in panel' : 'Collapse sign-in panel'}
          className="group clip-chamfer-sm absolute -right-4 top-1/2 z-50 h-16 w-8 -translate-y-1/2 cursor-pointer bg-line p-px transition-colors duration-200 hover:bg-primary active:cursor-grabbing"
        >
          <span className="clip-chamfer-sm relative flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden bg-surface-2 text-muted transition-colors duration-200 group-hover:bg-surface group-hover:text-primary-text">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-primary/25 to-transparent opacity-0 group-hover:animate-shine-once"
            />
            <span className="h-1 w-1 rounded-full bg-current opacity-55" />
            <span>
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </span>
            <span className="h-1 w-1 rounded-full bg-current opacity-55" />
          </span>
        </motion.button>

        {/* Scrollable Content Mask (fixed inner width prevents text reflow jitter during glide) */}
        <div className="no-scrollbar absolute inset-0 overflow-y-auto overflow-x-hidden">
          <div
            className={[
              'flex min-h-full w-[clamp(360px,30vw,440px)] flex-col justify-center px-7 py-6 transition-opacity duration-300',
              isCollapsed ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100',
            ].join(' ')}
          >
            {formBody}
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer (keeps mobile Hero 100% unobstructed on first visit) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-bg/80"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="no-scrollbar relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-r border-line/70 bg-surface/82 px-6 py-8 backdrop-blur-xl"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onCloseMobile}
                aria-label="Close sign-in panel"
                className="group clip-chamfer-sm absolute right-4 top-4 h-10 w-10 cursor-pointer bg-line p-px transition-colors hover:bg-primary"
              >
                <span className="clip-chamfer-sm relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2 text-muted transition-colors group-hover:text-text">
                  <X className="h-4 w-4" />
                </span>
              </motion.button>
              <div className="my-auto pt-4">{formBody}</div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
