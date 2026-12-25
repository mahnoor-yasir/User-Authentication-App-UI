import {firebaseEnabled, sendResetLink} from '../firebaseAuth';
import React, {useEffect, useState} from 'react';
import {Text, View, Pressable, StyleSheet} from 'react-native';
import {Screen, Input, Button, Message} from '../components';
import {colors} from '../theme';
import {emailError, passwordError} from '../validate';
import {requestCode, checkCode, resetPassword, status, cancelReset} from '../authService';

export function Forgot({navigation}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (busy) return;
    const invalid = emailError(email);
    if (invalid) return setError(invalid);
    setBusy(true);
    try {
      if (firebaseEnabled) {
        await sendResetLink(email);
        navigation.reset({index: 0, routes: [{name: 'Login', params: {success: 'If an account exists for this email, check your inbox for a reset link.'}}]});
        return;
      }
      requestCode(email);
      navigation.navigate('Otp', {email: email.trim()});
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Screen title="Forgot password" subtitle={firebaseEnabled ? 'Enter your account email to request a reset link.' : 'Enter the email you used for your demo account.'}>
      <Input label="Email" keyboardType="email-address" value={email}
        onChangeText={v => {setEmail(v); setError('');}} error={error} />
      <Button title={busy ? 'Please wait…' : (firebaseEnabled ? 'Send reset link' : 'Get demo code')} disabled={busy} onPress={submit} />
    </Screen>
  );
}

export function Otp({navigation, route}) {
  const {email} = route.params;
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [resent, setResent] = useState(false);
  const [, refresh] = useState(0);
  useEffect(() => {
    const id = setInterval(() => refresh(n => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const {time, wait, left, code: sample} = status(email);
  const submit = () => {
    try {
      checkCode(email, code);
      navigation.replace('Reset', {email});
    } catch (e) {
      setResent(false);
      setError(e.message);
      setCode('');
    }
  };
  const resend = () => {
    if (!requestCode(email)) return;
    setCode('');
    setError('');
    setResent(true);
    refresh(n => n + 1);
  };
  return (
    <Screen title="Enter code" subtitle={'Verify your demo account · ' + email}>
      {sample ? (
        <View style={s.panel}>
          <View style={s.row}>
            <Text style={s.label}>DEMO CODE</Text>
            <Text style={s.clock}>{Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')} left</Text>
          </View>
          <Text selectable style={s.digits}>{sample}</Text>
          <View style={s.track}><View style={[s.bar, {width: (time / 1.2) + '%'}]} /></View>
          <Text style={s.hint}>Shown here only. No email is sent.</Text>
        </View>
      ) : <Message text={time ? 'Attempt limit reached. Request a new code.' : 'Code expired. Request a new code.'} />}
      <Message type="success" text={resent && sample ? 'New code ready. The previous code is no longer valid.' : ''} />
      {sample && <Input label="6-digit code" keyboardType="number-pad" maxLength={6}
        value={code} onChangeText={v => {setCode(v.replace(/\D/g, '')); setError(''); setResent(false);}} error={error} />}
      {sample && <Button title="Verify code" onPress={submit} />}
      <Pressable accessibilityRole="button" disabled={wait > 0} accessibilityState={{disabled: wait > 0}}
        onPress={resend} style={s.resend}>
        <Text style={{color: wait ? colors.muted : colors.primary, fontWeight: '600'}}>
          {wait ? 'Resend in ' + wait + 's' : 'Resend code'}
        </Text>
      </Pressable>
    </Screen>
  );
}

export function Reset({navigation, route}) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [mismatch, setMismatch] = useState('');
  useEffect(() => cancelReset, []);
  const submit = () => {
    const invalid = passwordError(password);
    if (invalid) return setError(invalid);
    if (password !== confirm) return setMismatch('Passwords do not match.');
    try {
      resetPassword(route.params.email, password);
      navigation.reset({index: 0, routes: [{name: 'Login', params: {success: 'Password changed. Log in with your new password.'}}]});
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <Screen title="New password" subtitle="Use at least 8 characters with a letter and a number.">
      <Message type="success" text="Code verified. Choose a new password within five minutes." />
      <Input label="New password" secure value={password} onChangeText={v => {setPassword(v); setError(''); setMismatch('');}} error={error} />
      <Input label="Confirm password" secure value={confirm} onChangeText={v => {setConfirm(v); setMismatch('');}} error={mismatch} />
      <Button title="Save password" onPress={submit} />
    </Screen>
  );
}

const s = StyleSheet.create({
  panel: {backgroundColor:'#EFF5FF', padding:18, borderRadius:16, marginBottom:20},
  row: {flexDirection:'row', justifyContent:'space-between', flexWrap:'wrap', gap:6},
  label: {color:colors.primary, fontSize:12, fontWeight:'700', letterSpacing:1.4},
  clock: {color:colors.primary, fontWeight:'600', fontVariant:['tabular-nums']},
  digits: {fontSize:32, color:colors.text, letterSpacing:5, fontWeight:'700', marginVertical:12},
  track: {height:4, borderRadius:3, backgroundColor:'#D4E3F8', overflow:'hidden'},
  bar: {height:4, backgroundColor:colors.primary},
  hint: {fontSize:13, color:'#475C79', marginTop:12},
  resend: {minHeight:48, alignItems:'center', justifyContent:'center', marginTop:8},
});
