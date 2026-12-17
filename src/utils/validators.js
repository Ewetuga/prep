export const required = (v) => (!String(v ?? '').trim() ? 'This field is required' : '');
export const email = (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '') ? '' : 'Enter a valid email address');
export const phone = (v) => (/^(\+?234|0)[789][01]\d{8}$/.test((v || '').replace(/\s/g, '')) ? '' : 'Enter a valid Nigerian phone number');
export const minLength = (n) => (v) => ((v || '').length >= n ? '' : `Must be at least ${n} characters`);
export const matches = (other, msg = 'Values do not match') => (v, all) => (v === all[other] ? '' : msg);
export const compose = (...fns) => (v, all) => fns.map((f) => f(v, all)).find(Boolean) || '';
export const naira = (n) => `₦${Number(n).toLocaleString('en-NG')}`;
export const formatTime = (s) => {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  return `${m}:${(s % 60).toString().padStart(2, '0')}`;
};
