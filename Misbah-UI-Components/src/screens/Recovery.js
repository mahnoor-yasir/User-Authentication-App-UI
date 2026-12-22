import React, {useState} from 'react';
import {Screen, Input, Button, Message} from '../components';
import {emailError, passwordError} from '../validate';
import {requestCode, checkCode, resetPassword} from '../authService';

export function Forgot({navigation}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    const invalid = emailError(email);
    if (invalid) return setError(invalid);
    try {
      requestCode(email);
      setError('');
      navigation.navigate('Otp', {email});
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <Screen title="Forgot password" subtitle="Enter your account email to get a code">
      <Input label="Email" keyboardType="email-address" value={email} onChangeText={setEmail} error={error} />
      <Button title="Send code" onPress={submit} />
    </Screen>
  );
}

export function Otp({navigation, route}) {
  const {email} = route.params;
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    if (!checkCode(code)) return setError('Incorrect code. Check it and try again.');
    navigation.replace('Reset', {email});
  };
  return (
    <Screen title="Enter code" subtitle={`Demo mode: use 123456 for ${email}`}>
      <Input label="6-digit code" keyboardType="number-pad" maxLength={6} value={code}
        onChangeText={setCode} error={error} />
      <Button title="Verify code" onPress={submit} />
    </Screen>
  );
}

export function Reset({navigation, route}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    const invalid = passwordError(password);
    if (invalid) return setError(invalid);
    resetPassword(route.params.email, password);
    navigation.popTo('Login', {success: 'Password changed. Log in now.'});
  };
  return (
    <Screen title="New password" subtitle="Choose a password you have not used here">
      <Input label="New password" secure value={password} onChangeText={setPassword} error={error} />
      <Button title="Save password" onPress={submit} />
    </Screen>
  );
}
