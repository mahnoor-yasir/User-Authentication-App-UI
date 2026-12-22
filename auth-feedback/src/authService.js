// Offline classroom simulator. Accounts and codes exist only in memory.
const key = email => email.trim().toLowerCase();
const seconds = deadline => Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
const users = new Map();
let verified;

export function signup(name, email, password) {
  if (users.has(key(email))) throw new Error('This email is already registered. Try logging in.');
  users.set(key(email), {name: name.trim(), password});
}

export function login(email, password) {
  const user = users.get(key(email));
  if (!user || user.password !== password) throw new Error('Email or password incorrect. Check both and try again.');
  return {name: user.name};
}

export function requestCode(email) {
  const user = users.get(key(email));
  if (!user) throw new Error('Create a demo account with this email first.');
  if (user.otp && seconds(user.otp.resend)) return false;
  // Visible mock code, never an authentication factor for real accounts.
  let code = String(100000 + Math.floor(Math.random() * 900000));
  if (code === user.otp?.code) code = code === '999999' ? '100000' : String(Number(code) + 1);
  verified = undefined;
  user.otp = {code, expires: Date.now() + 120000, resend: Date.now() + 30000, left: 5};
  return true;
}

export function status(email) {
  const otp = users.get(key(email))?.otp;
  if (!otp) return {left: 0, wait: 0, time: 0};
  const time = seconds(otp.expires);
  return {time, wait: seconds(otp.resend), left: otp.left, code: time && otp.left ? otp.code : null};
}

export function checkCode(email, input) {
  const user = users.get(key(email));
  const info = status(email);
  if (!info.time) throw new Error('Code expired. Request a new code.');
  if (!info.left) throw new Error('Attempt limit reached. Request a new code.');
  if (!/^\d{6}$/.test(input)) throw new Error('Enter all six digits.');
  if (info.code !== input) {
    const left = --user.otp.left;
    throw new Error(left ? 'Incorrect code. ' + left + (left === 1 ? ' try left.' : ' tries left.') : 'Attempt limit reached. Request a new code.');
  }
  user.otp = undefined;
  verified = {user, expires: Date.now() + 300000};
}

export function cancelReset() {
  verified = undefined;
}

export function resetPassword(email, password) {
  const user = users.get(key(email));
  if (!verified || verified.user !== user || !seconds(verified.expires)) {
    throw new Error('Verify your email again to reset the password.');
  }
  if (password === user.password) throw new Error('Choose a password different from your current one.');
  user.password = password;
  cancelReset();
}
