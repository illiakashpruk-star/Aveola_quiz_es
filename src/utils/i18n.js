export const detectPreferredLanguage = (supported = ['es']) => {
  if (typeof navigator === 'undefined') return supported[0];
  const lang = (navigator.language || navigator.userLanguage || '').toLowerCase();
  const match = supported.find((code) => lang.startsWith(code));
  return match || supported[0];
};
