export const LEGACY_HASH_REDIRECTS: Record<string, string> = {
  '#home': '/',
  '#features': '/features',
  '#industries': '/solutions',
  '#resources': '/resources',
  '#pricing': '/pricing',
  '#experts': '/explore',
  '#booking': '/booking',
  '#badges': '/badges',
  '#tools': '/tools',
  '#no-show': '/tools/no-show-cost-calculator',
  '#gst': '/tools/gst-calculator',
  '#payments': '/features/payments',
  '#analytics': '/features/analytics',
  '#glossary': '/glossary',
  '#templates': '/templates',
  '#numbers': '/stats',
  '#careers': '/careers',
  '#blog': '/blog',
  '#stories': '/wall-of-love',
  '#support': '/help',
  '#dentists': '/for/dentists',
  '#consultants': '/for/business-consultant',
  '#coaches': '/for/coaches',
}

export function resolveLegacyHashRoute(hash: string): string | null {
  if (!hash) return null
  const normalized = hash.toLowerCase().trim()
  return LEGACY_HASH_REDIRECTS[normalized] ?? null
}
