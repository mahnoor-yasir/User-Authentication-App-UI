// Copy the Web API key from Firebase Project settings here, then rebuild.
export const firebaseApiKey = 'AIzaSyBJ-aNOEujV_D66-X-lVM5xDubY1egT63A';
export const firebaseEnabled = Boolean(firebaseApiKey.trim());

const messages = {
  EMAIL_EXISTS: 'This email is already registered. Try logging in.',
  INVALID_EMAIL: 'Enter a valid email address.',
  INVALID_LOGIN_CREDENTIALS: 'Check your email and password.',
  EMAIL_NOT_FOUND: 'Check your email and password.',
  INVALID_PASSWORD: 'Check your email and password.',
  WEAK_PASSWORD: 'Choose a stronger password.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many attempts. Try again later.',
  OPERATION_NOT_ALLOWED: 'Enable Email/Password in Firebase Authentication.',
};

async function request(action, payload) {
  let response;
  try {
    response = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:' + action +
      '?key=' + encodeURIComponent(firebaseApiKey.trim()), {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Could not reach Firebase. Check your connection and try again.');
  }
  const data = await response.json();
  if (!response.ok) {
    const code = data.error?.message?.split(' : ')[0];
    if (action === 'sendOobCode' && code === 'EMAIL_NOT_FOUND') return;
    throw new Error(messages[code] || 'Firebase could not complete the request. Check the project settings and try again.');
  }
  return data;
}

export async function createAccount(name, email, password) {
  await request('signUp', {displayName: name.trim(), email: email.trim(), password, returnSecureToken: true});
}

export async function signIn(email, password) {
  const user = await request('signInWithPassword', {email: email.trim(), password, returnSecureToken: true});
  return {name: user.displayName || user.email};
}

export async function sendResetLink(email) {
  await request('sendOobCode', {requestType: 'PASSWORD_RESET', email: email.trim()});
}
