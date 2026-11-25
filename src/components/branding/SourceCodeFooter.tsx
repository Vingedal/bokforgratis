import { useTranslations } from 'next-intl'
import { getBranding } from '@/lib/branding/service'
import { cn } from '@/lib/utils'

/**
 * Discreet source-code footer line (WL-06 slice A6).
 *
 * AGPL-3.0 section 13 compliance: the running service must offer its source
 * to everyone who interacts with it over the network, so this renders on BOTH
 * default and branded hosts; never gate it on a brand. It links the source of
 * the code this deployment runs: the canonical repo, or a fork's own
 * (getBranding().sourceRepoUrl). Dual-use component: works as a server
 * component (privacy/dpa) and inside client pages (login); next-intl supports
 * useTranslations in both, and getBranding() is synchronous in both.
 */

export function SourceCodeFooter({ className }: { className?: string }) {
  const t = useTranslations('common')
  return (
    <p className={cn('text-center text-xs text-muted-foreground', className)}>
      <a
        href={getBranding().sourceRepoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-[3px] hover:text-foreground transition-colors"
      >
        {t('source_code')}
      </a>
    </p>
  )
}
