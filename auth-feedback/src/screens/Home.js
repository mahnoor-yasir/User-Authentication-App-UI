import React from 'react';
import {Screen, Button, Message} from '../components';

export default function Home({navigation, route}) {
  return (
    <Screen title={`Hi, ${route.params.name}`} subtitle="Your account">
      <Message text="You are logged in." type="success" />
      <Button title="Log out" onPress={() => navigation.reset({index: 0, routes: [{name: 'Login', params: {success: 'You have logged out.'}}]})} />
    </Screen>
  );
}
