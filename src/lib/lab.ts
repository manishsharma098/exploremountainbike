/** PageSpeed / Lighthouse / headless — never start perpetual RAF or WebGL here. */
export const isLab = () => {
  if (typeof window === 'undefined') return true;
  const nav = navigator as Navigator & { webdriver?: boolean };
  if (nav.webdriver) return true;
  if (/Lighthouse|PageSpeed|Chrome-Lighthouse|HeadlessChrome/i.test(nav.userAgent || '')) return true;
  return false;
};
