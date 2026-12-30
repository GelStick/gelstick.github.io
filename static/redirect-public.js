/* Preserve tracking parameters and fragments on generated same-site redirects. */
(() => {
  try {
    const target = new URL(document.currentScript.dataset.target);
    const from = new URL(location.href);
    const sameSite = h => h.toLowerCase().replace(/^www\./, '');
    if (target.protocol !== 'https:' || sameSite(target.hostname) !== sameSite(from.hostname)) return;
    for (const [key, value] of from.searchParams) target.searchParams.append(key, value);
    if (from.hash) target.hash = from.hash;
    if (target.href !== from.href) location.replace(target.href);
  } catch (_) { /* The immediate HTML refresh remains the fallback. */ }
})();
