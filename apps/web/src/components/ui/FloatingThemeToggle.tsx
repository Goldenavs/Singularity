import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/app/providers';

/** Temporary floating theme switcher in the bottom-right corner; will move into Settings later. */
export function FloatingThemeToggle() {
  const { theme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <motion.button
      type="button"
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="group clip-chamfer-sm fixed bottom-5 right-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center bg-line p-px shadow-lg shadow-black/25 transition-colors duration-200 hover:bg-accent"
    >
      <span className="clip-chamfer-sm relative flex h-full w-full items-center justify-center overflow-hidden bg-surface/85 text-muted backdrop-blur-xl transition-colors group-hover:bg-surface group-hover:text-accent-text">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-text/15 to-transparent opacity-0 group-hover:animate-shine-once"
        />
        <AnimatePresence mode="wait" initial={false}>
          {theme === 'light' ? (
            <motion.span
              key="moon"
              initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16 }}
            >
              <Moon className="h-4 w-4" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16 }}
            >
              <Sun className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
