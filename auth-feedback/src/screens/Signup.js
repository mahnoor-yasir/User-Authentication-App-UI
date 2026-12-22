import React, {useState} from 'react';
import {Text} from 'react-native';
import {colors} from '../theme';
import {Screen, Input, Button, Message} from '../components';
import {emailError, passwordError} from '../validate';
import {signup} from '../authService';

export default function Signup({navigation}) {
  const [form, setForm] = useState({name: '', email: '', password: '', confirm: ''});
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const set = field => value => {
    setMessage('');
    setErrors(old => ({...old, [field]: '', ...(field === 'password' ? {confirm: ''} : {})}));
    setForm({...form, [field]: value});
  };

  const submit = () => {
    const next = {
      name: form.name.trim() ? '' : 'Enter your name',
      email: emailError(form.email),
      password: passwordError(form.password),
      confirm: form.confirm === form.password ? '' : 'Passwords do not match',
    };
    setErrors(next);
    setMessage('');
    if (Object.values(next).some(Boolean)) return;
    try {
      signup(form.name, form.email, form.password);
      navigation.reset({index: 0, routes: [{name: 'Login', params: {success: 'Account created. Log in now.'}}]});
    } catch (e) {
      setMessage(e.message);
    }
  };

  return (
    <Screen title="Create account" subtitle="Use a sample email and a throwaway password.">
      <Message text={message} />
      <Input label="Full name" autoCapitalize="words" value={form.name} onChangeText={set('name')} error={errors.name} />
      <Input label="Email" keyboardType="email-address" value={form.email} onChangeText={set('email')} error={errors.email} />
      <Input label="Password" secure value={form.password} onChangeText={set('password')} error={errors.password} />
      {[
        ['At least 8 characters', form.password.length >= 8],
        ['A letter', /[A-Za-z]/.test(form.password)],
        ['A number', /\d/.test(form.password)],
      ].map(([rule, met]) => (
        <Text key={rule} style={{color: met ? colors.success : colors.muted, marginBottom: 4}}>
          {met ? '✓' : '○'} {rule}
        </Text>
      ))}
      <Input label="Confirm password" secure value={form.confirm} onChangeText={set('confirm')} error={errors.confirm} />
      <Button title="Create account" onPress={submit} />
    </Screen>
  );
}
