export function getAuniBase(): string {
  const envBase = ((import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL || '/').replace(/\/+$/, '');
  if (envBase) return envBase;
  if (typeof window !== 'undefined' && /^\/auni(?=\/|$)/i.test(window.location.pathname)) {
    return '/auni';
  }
  return '';
}

export function normalizeAuniPath(rawPathname: string): string {
  const clean = String(rawPathname || '/')
    .replace(/^\/auni(?=\/|$)/i, '')
    .split('?')[0]
    .split('#')[0];
  if (!clean || clean === '/' || clean === '/index' || clean === '/index.html') return '/';
  if (clean === '/editais' || clean === '/editais.html') return '/editais.html';
  if (clean === '/editais.php') return '/editais.php';
  if (clean === '/transparencia') return '/transparencia.html';
  return clean;
}

export function resolveAuniPath(rawPath: string): string {
  const raw = String(rawPath || '');
  if (!raw || /^(?:https?:|mailto:|tel:|data:|#)/i.test(raw)) return raw;
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  const base = getAuniBase();
  return base && !normalized.startsWith(`${base}/`) ? `${base}${normalized}` : normalized;
}
