// Offline UI simulator. Never use real credentials here.
const normalize = (value) => value.trim().toLowerCase();
function validate(screen, data) {
  const errors = {};
  if (screen === "signup" && !data.name.trim())
    errors.name = "Enter your name.";
  if (
    ["signup", "login", "forgot"].includes(screen) &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalize(data.email))
  )
    errors.email = "Enter an email like alex@example.com.";
  if (screen === "login" && !data.password)
    errors.password = "Enter your password.";
  if (["signup", "reset"].includes(screen)) {
    if (data.password.length < 10 || !/\S/.test(data.password))
      errors.password =
        "Use at least 10 characters, including a non-space character.";
    if (data.confirm !== data.password || !data.confirm)
      errors.confirm = "Enter the same password again.";
  }
  if (screen === "otp" && !/^\d{6}$/.test(data.code))
    errors.code = "Enter all six digits.";
  return errors;
}

function createDemo(now = Date.now) {
  const accounts = new Map();
  let challenge, grant;
  function cancel() {
    challenge = grant = undefined;
  }
  function issue(email) {
    const time = now();
    if (challenge && time < challenge.resend) return false;
    const previous = challenge?.code;
    let code = String(Math.floor(100000 + Math.random() * 900000));
    if (code === previous)
      code = code === "999999" ? "100000" : String(Number(code) + 1);
    cancel();
    challenge = {
      email: normalize(email),
      code,
      resend: time + 30000,
      expires: time + 120000,
      remaining: 5,
    };
    return true;
  }
  return {
    cancel,
    issue,
    register({ email, password, name }) {
      const key = normalize(email);
      if (accounts.has(key)) return false;
      accounts.set(key, { name: name.trim(), password });
      return true;
    },
    login(email, password) {
      const account = accounts.get(normalize(email));
      return account && account.password === password ? account.name : null;
    },
    status() {
      if (!challenge) return null;
      const time = now();
      return {
        code: challenge.code,
        remaining: challenge.remaining,
        seconds: Math.max(0, Math.ceil((challenge.expires - time) / 1000)),
        wait: Math.max(0, Math.ceil((challenge.resend - time) / 1000)),
      };
    },
    verify(code) {
      if (!challenge || now() >= challenge.expires)
        return "Code expired. Request a new one.";
      if (!challenge.remaining) return "Too many attempts. Request a new code.";
      if (code !== challenge.code) {
        challenge.remaining--;
        return challenge.remaining
          ? "Incorrect code. Attempts left: " + challenge.remaining
          : "Too many attempts. Request a new code.";
      }
      grant = { email: challenge.email, expires: now() + 300000 };
      challenge = undefined;
      return null;
    },
    reset(password) {
      const account =
        grant && now() < grant.expires && accounts.get(grant.email);
      cancel();
      if (!account) return false;
      account.password = password;
      return true;
    },
  };
}
module.exports = { validate, createDemo };
