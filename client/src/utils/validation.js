export const validateAuthForm = ({ name, email, password }, isSignup) => {
  if (isSignup && name.trim().length < 2) return 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email address.';
  if (password.length < 8) return 'Password must contain at least 8 characters.';
  return '';
};
