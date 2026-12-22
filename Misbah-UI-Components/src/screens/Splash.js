import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {colors} from '../theme';

export default function Splash({navigation}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, {toValue: 1, friction: 5, useNativeDriver: true}).start();
    const timer = setTimeout(() => navigation.replace('Login'), 2200);
    return () => clearTimeout(timer);
  }, [anim, navigation]);

  return (
    <View style={s.screen}>
      <Animated.View style={{alignItems: 'center', opacity: anim, transform: [{scale: anim}]}}>
        <View style={s.logo}><Animated.Text style={s.letter}>A</Animated.Text></View>
        <Animated.Text style={s.name}>AuthApp</Animated.Text>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: {flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary},
  logo: {width: 96, height: 96, borderRadius: 28, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center'},
  letter: {fontSize: 48, fontWeight: '800', color: colors.primary},
  name: {marginTop: 16, fontSize: 26, fontWeight: '700', color: colors.bg},
});
