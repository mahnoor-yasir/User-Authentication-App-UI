import React, {useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Splash from '../dist/AuthApp/src/screens/Splash';
import Login from '../dist/AuthApp/src/screens/Login';
import Signup from '../dist/AuthApp/src/screens/Signup';
import {Forgot, Otp, Reset} from '../dist/AuthApp/src/screens/Recovery';
import Home from '../dist/AuthApp/src/screens/Home';

// Native screens and service, with a browser adapter for stack navigation.
const screens = {Splash, Login, Signup, Forgot, Otp, Reset, Home};
function Demo(){
  const [route, setRoute] = useState({name:'Splash'});
  const navigation = useMemo(() => {
    const show = (name, params) => setRoute({name, params});
    return {navigate:show, replace:show, reset:({routes,index})=>setRoute(routes[index])};
  }, []);
  const Screen = screens[route.name];
  return <SafeAreaProvider>
    {!['Splash','Login','Home'].includes(route.name) &&
      <button className="back" onClick={()=>navigation.navigate('Login')}>← Back to login</button>}
    <Screen navigation={navigation} route={route}/>
  </SafeAreaProvider>;
}
createRoot(document.getElementById('root')).render(<Demo/>);
