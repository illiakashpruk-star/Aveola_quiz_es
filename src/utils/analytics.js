export const track = (event, payload = {}) => {
  if (typeof window === 'undefined') return;
  // Placeholder hook: swap with real analytics later.
  // eslint-disable-next-line no-console
  console.debug(`[analytics] ${event}`, payload);
};
