import { ExternalLink, X } from 'lucide-react';
import { useState } from 'react';

interface InAppBrowserBannerProps {
  /** Force visible in UI design preview; later driven by User-Agent detection (FR-LND-07). */
  forceVisible?: boolean;
}

export function InAppBrowserBanner({ forceVisible = false }: InAppBrowserBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  const isWebView =
    forceVisible ||
    (typeof navigator !== 'undefined' &&
      /FBAN|FBAV|Instagram|TikTok|Line\//i.test(navigator.userAgent));

  if (!isWebView || dismissed) return null;

  return (
    <div
      role="status"
      className="border-b border-line bg-surface-2 px-4 py-2.5 text-xs text-muted sm:text-sm"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ExternalLink className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
          <span>
            Viewing in an in-app browser? Open in <strong className="text-text">Chrome</strong> or{' '}
            <strong className="text-text">Safari</strong> for PWA install and reliable checkout.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss browser notice"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-dim transition-colors hover:text-text"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
