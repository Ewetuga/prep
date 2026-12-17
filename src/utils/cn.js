// Tiny className joiner (avoids an extra dependency).
export const cn = (...parts) => parts.filter(Boolean).join(' ');
