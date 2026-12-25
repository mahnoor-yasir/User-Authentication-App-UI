import {firebaseEnabled, signIn} from '../firebaseAuth';
import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {colors} from '../theme';
import {Screen, Input, Button, Link, Message} from '../components';
import {emailError} from '../validate';
import {login} from '../authService';

export default function Login({navigation, route}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const [success, setSuccess] = useState(route.params?.success);
  const edit = (field, update) => value => {
    update(value);
    setMessage('');
    setSuccess('');
    setErrors(old => ({...old, [field]: ''}));
  };
  const open = screen => {
    setPassword('');
    setSuccess('');
    setErrors({});
    setMessage('');
    navigation.navigate(screen);
  };
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (busy) return;
    setSuccess('');
    const next = {email: emailError(email), password: password ? '' : 'Enter your password'};
    setErrors(next);
    setMessage('');
    if (next.email || next.password) return;
    setBusy(true);
    try {
      const user = firebaseEnabled ? await signIn(email, password) : login(email, password);
      navigation.reset({index: 0, routes: [{name: 'Home', params: {name: user.name}}]});
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen title="Welcome back" subtitle={firebaseEnabled ? 'Sign in with your email and password.' : 'Offline demo · Use fictional details only'}>
      <View style={{width: 64, height: 64, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 24}}>
        <Text style={{color: colors.bg, fontSize: 32, fontWeight: '800'}}>A</Text>
      </View>
      <Message text={message || success} type={message ? 'error' : 'success'} />
      <Input label="Email" value={email} onChangeText={edit('email', setEmail)} error={errors.email} keyboardType="email-address" />
      <Input label="Password" value={password} onChangeText={edit('password', setPassword)} error={errors.password} secure />
      <Link title="Forgot password?" onPress={() => open('Forgot')} />
      <Button title={busy ? 'Please wait…' : 'Log in'} disabled={busy} onPress={submit} />
      <Link title="New here? Create an account" onPress={() => open('Signup')} />
    </Screen>
  );
}
