const test = require("node:test");
const assert = require("node:assert/strict");
const { createDemo, validate } = require("../auth");
const user = {
  name: "Alex",
  email: "Alex@example.com",
  password: "example only",
  confirm: "example only",
};
test("invalid fields and matching password", () => {
  assert.deepEqual(validate("signup", user), {});
  assert.deepEqual(
    Object.keys(
      validate("signup", {
        name: " ",
        email: "x",
        password: "short",
        confirm: "no",
      }),
    ),
    ["name", "email", "password", "confirm"],
  );
  assert.ok(validate("otp", { code: "12A345" }).code);
  assert.ok(validate("forgot", { email: "no@" }).email);
});
test("account lookup and duplicate signup", () => {
  const d = createDemo();
  assert.ok(d.register(user));
  assert.equal(d.register({ ...user, email: " alex@example.com " }), false);
  assert.equal(d.login(user.email, "wrong"), null);
  assert.equal(d.login("alex@example.com", user.password), "Alex");
});
test("resend cooldown and replacement", () => {
  let time = 0;
  const d = createDemo(() => time);
  d.issue(user.email);
  const old = d.status().code;
  assert.equal(d.issue(user.email), false);
  time = 30000;
  assert.ok(d.issue(user.email));
  assert.ok(d.verify(old));
  assert.equal(d.verify(d.status().code), null);
});
test("code expires at two minutes", () => {
  let time = 0;
  const d = createDemo(() => time);
  d.issue(user.email);
  time = 120000;
  assert.match(d.verify(d.status().code), /expired/);
});
test("five incorrect entries lock the current code", () => {
  const d = createDemo();
  d.issue(user.email);
  for (let i = 0; i < 5; i++) d.verify("000000");
  assert.match(d.verify(d.status().code), /Too many/);
});
test("a verified reset can be used once", () => {
  const d = createDemo();
  d.register(user);
  d.issue(user.email);
  assert.equal(d.reset("no access"), false);
  d.issue(user.email);
  const code = d.status().code;
  assert.equal(d.verify(code), null);
  assert.ok(d.verify(code));
  assert.ok(d.reset("changed password"));
  assert.equal(d.reset("second try"), false);
  assert.equal(d.login(user.email, user.password), null);
  assert.equal(d.login(user.email, "changed password"), "Alex");
});
test("cancelled and expired resets fail", () => {
  let time = 0;
  const d = createDemo(() => time);
  d.register(user);
  for (const cancel of [true, false]) {
    d.issue(user.email);
    d.verify(d.status().code);
    if (cancel) d.cancel();
    else time += 300000;
    assert.equal(d.reset("changed password"), false);
  }
});
