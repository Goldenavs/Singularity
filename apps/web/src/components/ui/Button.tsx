import { motion, useReducedMotion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '../game/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    to?: undefined;
  };

type RouterLinkButtonProps = BaseProps &
  Omit<LinkProps, 'children' | 'className'> & {
    to: LinkProps['to'];
  };

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps;

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-xs',
  md: 'min-h-11 px-6 text-sm',
  lg: 'min-h-12 px-7 text-sm sm:text-base',
};

function renderInner(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  icon: ReactNode,
  children: ReactNode,
) {
  const content = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2 font-hud font-semibold uppercase tracking-[0.07em]">
      {icon && (
        <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );

  // Primary CTA: 45-degree chamfered HUD blade with animated shine sweep on hover
  if (variant === 'primary') {
    return (
      <span
        className={cn(
          'clip-chamfer-sm relative inline-flex items-center justify-center overflow-hidden bg-primary text-on-primary transition-colors duration-200 group-hover:bg-primary-hover',
          SIZE_CLASSES[size],
          fullWidth && 'w-full',
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:animate-shine group-hover:opacity-100"
        />
        {content}
      </span>
    );
  }

  // Ghost: clean minimal action
  if (variant === 'ghost') {
    return (
      <span
        className={cn(
          'inline-flex items-center justify-center px-3 text-muted transition-colors duration-200 group-hover:text-text',
          SIZE_CLASSES[size],
          fullWidth && 'w-full',
        )}
      >
        {content}
      </span>
    );
  }

  // Secondary / Accent / Danger: unbroken 1px 45-degree chamfered outline + hover sheen
  const borderBg =
    variant === 'accent'
      ? 'bg-accent group-hover:bg-accent-hover'
      : variant === 'danger'
        ? 'bg-danger'
        : 'bg-line group-hover:bg-accent';

  const innerSurface =
    variant === 'accent'
      ? 'bg-surface-2 text-accent-text group-hover:bg-surface'
      : variant === 'danger'
        ? 'bg-surface-2 text-danger'
        : 'bg-surface-2 text-text group-hover:bg-surface group-hover:text-accent-text';

  return (
    <span
      className={cn(
        'clip-chamfer-sm inline-flex p-px transition-colors duration-200',
        borderBg,
        fullWidth && 'w-full',
      )}
    >
      <span
        className={cn(
          'clip-chamfer-sm relative inline-flex w-full items-center justify-center overflow-hidden transition-colors duration-200',
          innerSurface,
          SIZE_CLASSES[size],
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine group-hover:opacity-100"
        />
        {content}
      </span>
    </span>
  );
}

const SPRING = { type: 'spring' as const, stiffness: 420, damping: 24 };

export function Button(props: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const { variant = 'primary', size = 'md', fullWidth = false, icon, children, className } = props;

  const hoverMotion = prefersReducedMotion ? undefined : { y: -2, scale: 1.015 };
  const tapMotion = prefersReducedMotion ? undefined : { y: 0, scale: 0.97 };

  const wrapperClass = cn(
    'group inline-flex cursor-pointer select-none items-center justify-center transition-[filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-45',
    variant === 'primary' &&
      'drop-shadow-[0_0_10px_rgb(255_106_0/0.28)] hover:drop-shadow-[0_0_18px_rgb(255_106_0/0.5)]',
    variant === 'secondary' && 'hover:drop-shadow-[0_0_12px_rgb(176_92_255/0.24)]',
    fullWidth && 'w-full',
    className,
  );

  const inner = renderInner(variant, size, fullWidth, icon, children);

  if (props.to !== undefined) {
    const { to, ...linkRest } = props;
    const rest = { ...linkRest } as Partial<RouterLinkButtonProps>;
    delete rest.variant;
    delete rest.size;
    delete rest.fullWidth;
    delete rest.icon;
    delete rest.children;
    delete rest.className;

    return (
      <motion.span
        whileHover={hoverMotion}
        whileTap={tapMotion}
        transition={SPRING}
        className={cn('inline-flex', fullWidth && 'w-full')}
      >
        <Link to={to} className={wrapperClass} {...rest}>
          {inner}
        </Link>
      </motion.span>
    );
  }

  const buttonRest = { ...props } as Partial<ActionButtonProps>;
  delete buttonRest.variant;
  delete buttonRest.size;
  delete buttonRest.fullWidth;
  delete buttonRest.icon;
  delete buttonRest.children;
  delete buttonRest.className;
  delete buttonRest.to;

  return (
    <motion.button
      type={buttonRest.type ?? 'button'}
      whileHover={buttonRest.disabled ? undefined : hoverMotion}
      whileTap={buttonRest.disabled ? undefined : tapMotion}
      transition={SPRING}
      className={wrapperClass}
      {...(buttonRest as Record<string, unknown>)}
    >
      {inner}
    </motion.button>
  );
}
