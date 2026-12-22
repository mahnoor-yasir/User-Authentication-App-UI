import {test} from 'node:test';
import assert from 'node:assert/strict';
import {signup, login, requestCode, status, checkCode, resetPassword, cancelReset} from '../src/authService.js';
import {emailError, passwordError} from '../src/validate.js';
const email='alex@example.com', other='other@example.com';
signup('Alex',email,'sample123');
signup('Sam',other,'sample123');
test('field feedback for invalid email and weak passwords',()=>{
  assert.ok(emailError('a@b@c.com'));
  assert.equal(emailError(email),'');
  for(const p of ['','short1','12345678','abcdefgh']) assert.ok(passwordError(p));
});
test('no password in login result and no duplicate account',()=>{
  assert.deepEqual(login(email,'sample123'),{name:'Alex'});
  assert.throws(()=>signup('Alex',' ALEX@example.com ','sample123'),/registered/);
  assert.throws(()=>login(email,'wrong'),/incorrect/);
});
test('resend cooldown survives navigation and replaces the code',t=>{
  t.mock.timers.enable({apis:['Date'], now:1000});
  requestCode(email);
  const old=status(email).code;
  assert.equal(requestCode(email),false);
  assert.equal(status(email).wait,30);
  t.mock.timers.tick(30000);
  assert.equal(requestCode(email),true);
  assert.notEqual(status(email).code,old);
  assert.throws(()=>checkCode(email,old),/Incorrect/);
  t.mock.timers.tick(120000);
  assert.throws(()=>checkCode(email,status(email).code),/expired/);
});
test('malformed entry and five wrong codes',()=>{
  requestCode(email);
  const correct=status(email).code;
  assert.throws(()=>checkCode(email,'12'),/six digits/);
  assert.equal(status(email).left,5);
  for(let i=0;i<5;i++) assert.throws(()=>checkCode(email,'000000'));
  assert.throws(()=>checkCode(email,correct),/limit/);
  assert.equal(requestCode(email),false);
});
test('reset needs verification for the same account and is single use',()=>{
  assert.throws(()=>resetPassword(other,'updated123'),/Verify/);
  requestCode(other);
  const code=status(other).code;
  checkCode(other,code);
  assert.throws(()=>checkCode(other,code));
  assert.throws(()=>resetPassword(email,'updated123'));
  assert.throws(()=>resetPassword(other,'sample123'),/different/);
  resetPassword(other,'updated123');
  assert.throws(()=>resetPassword(other,'reused123'));
  assert.throws(()=>login(other,'sample123'));
  assert.equal(login(other,'updated123').name,'Sam');
});
test('abandoned or expired reset cannot change a password',t=>{
  t.mock.timers.enable({apis:['Date']});
  for (const cancel of [true,false]){
    requestCode(other);
    checkCode(other,status(other).code);
    if(cancel)cancelReset();else t.mock.timers.tick(300000);
    assert.throws(()=>resetPassword(other,'tryagain1'),/Verify/);
  }
});
