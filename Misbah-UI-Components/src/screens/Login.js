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

  const submit = () => {
    const next = {email: emailError(email), password: password ? '' : 'Enter your password'};
    setErrors(next);
    setMessage('');
    if (next.email || next.password) return;
    try {
      const user = login(email, password);
      navigation.reset({index: 0, routes: [{name: 'Home', params: {name: user.name}}]});
    } catch (e) {
      setMessage(e.message);
    }
  };

  return (
    <Screen title="Welcome back" subtitle="Log in to continue">
      <View style={{width: 64, height: 64, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 24}}>
        <Text style={{color: colors.bg, fontSize: 32, fontWeight: '800'}}>A</Text>
      </View>
      <Message text={message || route.params?.success} type={message ? 'error' : 'success'} />
      <Input label="Email" value={email} onChangeText={setEmail} error={errors.email} keyboardType="email-address" />
      <Input label="Password" value={password} onChangeText={setPassword} error={errors.password} secure />
      <Link title="Forgot password?" onPress={() => navigation.navigate('Forgot')} />
      <Button title="Log in" onPress={submit} />
      <Link title="New here? Create an account" onPress={() => navigation.navigate('Signup')} />
    </Screen>
  );
}
