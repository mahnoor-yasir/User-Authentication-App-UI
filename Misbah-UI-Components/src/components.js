import React, {useState} from 'react';
import {View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from './theme';

export function Screen({title, subtitle, children}) {
  return (
    <SafeAreaView style={s.safe} edges={['left', 'right', 'bottom', 'top']}>
      <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
          <Text style={s.title}>{title}</Text>
          <Text style={s.subtitle}>{subtitle}</Text>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Input({label, error, secure, ...props}) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <View style={[s.box, focused && {borderColor: colors.primary, borderWidth: 2}, !!error && {borderColor: colors.error}]}>
        <TextInput style={s.input} accessibilityLabel={label} autoCapitalize="none"
          placeholderTextColor={colors.muted} secureTextEntry={secure && hidden} {...props}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
        {secure && (
          <Pressable onPress={() => setHidden(!hidden)} hitSlop={12} accessibilityRole="button">
            <Text style={s.link}>{hidden ? 'Show' : 'Hide'}</Text>
          </Pressable>
        )}
      </View>
      {!!error && <Text style={s.error}>{error}</Text>}
    </View>
  );
}

export function Button({title, onPress}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button"
      style={({pressed}) => [s.button, pressed && {opacity: 0.7}]}>
      <Text style={s.buttonText}>{title}</Text>
    </Pressable>
  );
}

export function Link({title, onPress}) {
  return (
    <Pressable onPress={onPress} style={s.linkBox} accessibilityRole="link">
      <Text style={s.link}>{title}</Text>
    </Pressable>
  );
}

export function Message({text, type = 'error'}) {
  if (!text) return null;
  const color = colors[type];
  return (
    <View style={[s.message, {borderColor: color}]} accessibilityLiveRegion="polite">
      <Text style={{color}}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  safe: {flex: 1, backgroundColor: colors.bg},
  flex: {flex: 1},
  content: {flexGrow: 1, justifyContent: 'center', padding: 24, width: '100%', maxWidth: 440, alignSelf: 'center'},
  title: {fontSize: 28, fontWeight: '700', color: colors.text},
  subtitle: {fontSize: 15, color: colors.muted, marginTop: 6, marginBottom: 24},
  field: {marginBottom: 16},
  label: {color: colors.text, fontWeight: '600', marginBottom: 6},
  box: {flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 14},
  input: {flex: 1, minHeight: 50, color: colors.text, fontSize: 16},
  error: {color: colors.error, marginTop: 4},
  button: {backgroundColor: colors.primary, borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 8},
  buttonText: {color: colors.bg, fontSize: 16, fontWeight: '600'},
  linkBox: {padding: 12, alignItems: 'center'},
  link: {color: colors.primary, fontWeight: '600'},
  message: {borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 16},
});
