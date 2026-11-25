import type { Extension } from '@/lib/extensions/types'
import { registerBrandingService } from '@/lib/branding/service'

// BokförGratis whitelabel values (docs/WHITELABEL.md). appUrl is left to
// NEXT_PUBLIC_APP_URL so local development keeps its own URL; production sets
// it to https://app.bokforgratis.se. The icons in public/brand/bokforgratis/
// are cut from the bokforgratis.se logo.
registerBrandingService({
  appName: 'BokförGratis',
  appDescription: 'Gratis bokföringsprogram',
  legalEntity: 'Vingedal Consulting AB',
  supportEmail: 'kontakt@bokforgratis.se',
  privacyEmail: 'kontakt@bokforgratis.se',
  securityEmail: 'kontakt@bokforgratis.se',
  // Must match the From address configured in Supabase Auth SMTP.
  authEmailFrom: 'noreply@bokforgratis.se',
  // The "Källkod" link: AGPL-3.0 section 13 requires offering this fork's source.
  sourceRepoUrl: 'https://github.com/Vingedal/bokforgratis',
  logoPath: '/brand/bokforgratis/mark.png',
  faviconPath: '/brand/bokforgratis/favicon.ico',
  appleTouchIconPath: '/brand/bokforgratis/apple-touch-icon.png',
  pwaIconBasePath: '/brand/bokforgratis/icons',
  // Dark aubergine from the logo's dark variant: the installed app's title bar.
  manifestThemeColor: '#25142d',
})

export const bokforgratisBrandingExtension: Extension = {
  id: 'bokforgratis',
  name: 'BokförGratis branding',
  version: '1.0.0',
}
