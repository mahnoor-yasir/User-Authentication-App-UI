export const emailError = v => (/^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter a valid email address');
export const passwordError = v =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? '' : 'Use 8+ characters with a letter and a number';
