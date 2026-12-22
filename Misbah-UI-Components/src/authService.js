// Mock backend: data is lost when the app restarts. Replace with Firebase Auth later.
const users = {};
const key = email => email.trim().toLowerCase();

export function signup(name, email, password) {
  if (users[key(email)]) throw new Error('This email is already registered');
  users[key(email)] = {name: name.trim(), password};
}
export function login(email, password) {
  const user = users[key(email)];
  if (!user || user.password !== password) throw new Error('Wrong email or password');
  return user;
}
export function requestCode(email) {
  if (!users[key(email)]) throw new Error('No account found for this email');
}
export const checkCode = code => code === '123456'; // demo code
export function resetPassword(email, password) {
  users[key(email)].password = password;
}
