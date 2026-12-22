import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Brand, Coast } from "./components/Coast";
import { Field, Button, Banner } from "./components/Controls";
import { createDemo, validate } from "./auth";

const blank = { email: "", name: "", password: "", confirm: "", code: "" };
const labels = {
  email: "Email address",
  name: "Full name",
  password: "Password",
  confirm: "Confirm password",
  code: "Six-digit code",
};
const pages = {
  login: [
    "Welcome back",
    "Sign in to your Cove account.",
    ["email", "password"],
    "Sign in",
  ],
  signup: [
    "Create account",
    "Use a sample email and a password with at least 10 characters.",
    ["name", "email", "password", "confirm"],
    "Create account",
  ],
  forgot: [
    "Forgot password?",
    "Enter your demo account email to get a verification code.",
    ["email"],
    "Get code",
  ],
  otp: ["Check your code", "Enter the code for ", ["code"], "Verify code"],
  reset: [
    "New password",
    "Choose a password with at least 10 characters.",
    ["password", "confirm"],
    "Update password",
  ],
  home: ["You’re signed in", "", [], "Sign out"],
};

function Splash({ done }) {
  const fade = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let live = true;
    const timer = setTimeout(done, 1650);
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => true)
      .then((reduce) => {
        if (!live) return;
        if (reduce) {
          clearTimeout(timer);
          done();
          return;
        }
        Animated.timing(fade, {
          toValue: 1,
          duration: 680,
          useNativeDriver: Platform.OS !== "web",
        }).start();
      });
    return () => {
      live = false;
      clearTimeout(timer);
      fade.stopAnimation();
    };
  }, []);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#473C99",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        style={{
          opacity: fade,
          transform: [
            {
              translateY: fade.interpolate({
                inputRange: [0, 1],
                outputRange: [18, 0],
              }),
            },
            { scale: 1.45 },
          ],
        }}
      >
        <Brand />
      </Animated.View>
    </View>
  );
}

function Flow() {
  const { width, height } = useWindowDimensions(),
    insets = useSafeAreaInsets();
  const [demo] = useState(createDemo);
  const [screen, setScreen] = useState("splash"),
    [data, setData] = useState(blank);
  const [errors, setErrors] = useState({}),
    [message, setMessage] = useState(null);
  const [, tick] = useState(0);
  const scroll = useRef(null);
  function notify(text, type = "error") {
    setMessage({ text, type });
    scroll.current?.scrollTo({ y: 0, animated: false });
    if (Platform.OS === "ios") AccessibilityInfo.announceForAccessibility(text);
  }
  function go(next, text, type = "success", keepEmail = true) {
    Keyboard.dismiss();
    if (!["otp", "reset"].includes(next)) demo.cancel();
    setScreen(next);
    setData({ ...blank, email: keepEmail ? data.email.trim() : "" });
    setErrors({});
    setMessage(null);
    if (text) notify(text, type);
  }
  useEffect(() => {
    if (screen !== "otp") return;
    const id = setInterval(() => tick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [screen]);
  useEffect(() => {
    if (["login", "splash", "home"].includes(screen)) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      go(screen === "otp" ? "forgot" : "login");
      return true;
    });
    return () => sub.remove();
  }, [screen, data.email]);
  if (screen === "splash") return <Splash done={() => go("login")} />;
  const [title, subtitle, fields, action] = pages[screen];
  const challenge = demo.status();
  function submit() {
    const problems = validate(screen, data);
    setErrors(problems);
    if (Object.keys(problems).length)
      return notify("Check the highlighted fields.");
    const { email, password, code } = data;
    switch (screen) {
      case "login": {
        const name = demo.login(email, password);
        if (!name)
          return notify(
            "Email or password incorrect. New here? Create a demo account first.",
          );
        return go("home", "Welcome, " + name + "!", "success", false);
      }
      case "signup":
        if (!demo.register(data))
          return notify(
            "This demo email is in use. Sign in or reset your password.",
          );
        return go("login", "Account created. Sign in to continue.");
      case "forgot":
        if (demo.issue(email)) go("otp");
        return;
      case "otp": {
        const error = demo.verify(code);
        if (error) return notify(error);
        return go("reset", "Code verified.");
      }
      case "reset":
        if (!demo.reset(password))
          return go(
            "login",
            "Reset unavailable. Check your demo account and start again.",
            "error",
          );
        return go("login", "Password updated. Sign in again.");
      case "home":
        return go("login", "You’ve signed out.", "success", false);
    }
  }
  const hero = Math.max(165, Math.min(285, height * 0.29, width * 0.65));
  const login = screen === "login",
    signup = screen === "signup";
  return (
    <KeyboardAvoidingView
      style={s.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        ref={scroll}
        key={screen}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={{ height: hero + insets.top, backgroundColor: "#40348D" }}>
          <View
            style={{
              marginTop: insets.top,
              flex: 1,
              width: "100%",
              maxWidth: 600,
              alignSelf: "center",
            }}
          >
            <Coast />
            <View style={{ paddingLeft: 26, paddingTop: hero * 0.12 }}>
              <Brand />
            </View>
          </View>
        </View>
        <View
          style={[
            s.sheet,
            {
              paddingHorizontal: width < 350 ? 18 : 28,
              paddingBottom: 24 + insets.bottom,
            },
          ]}
        >
          <View style={s.form}>
            <View style={{ gap: 7 }}>
              <Text accessibilityRole="header" style={s.title}>
                {title}
              </Text>
              {!!subtitle && (
                <Text style={s.body}>
                  {subtitle}
                  {screen === "otp" ? data.email + "." : ""}
                </Text>
              )}
            </View>
            {message && <Banner type={message.type}>{message.text}</Banner>}
            {screen === "otp" && challenge && (
              <View style={s.demo}>
                <Text selectable style={s.label}>
                  Demo code · {challenge.code}
                </Text>
                <Text style={s.body}>
                  {challenge.seconds
                    ? "Expires in " + challenge.seconds + "s"
                    : "Code expired"}
                </Text>
              </View>
            )}
            {fields.map((id, i) => (
              <Field
                key={id}
                id={id}
                label={
                  id === "password" && screen === "reset"
                    ? "New password"
                    : labels[id]
                }
                value={data[id]}
                error={errors[id]}
                newPassword={signup || screen === "reset"}
                onSubmit={i === fields.length - 1 ? submit : undefined}
                onChange={(v) => {
                  setData((old) => ({ ...old, [id]: v }));
                  setErrors((old) => ({ ...old, [id]: null }));
                  setMessage(null);
                }}
              />
            ))}
            {login && (
              <View style={{ alignSelf: "flex-end", marginVertical: -12 }}>
                <Button link onPress={() => go("forgot")}>
                  Forgot password?
                </Button>
              </View>
            )}
            <Button onPress={submit}>{action}</Button>
            {login || signup ? (
              <View style={s.row}>
                <Text style={s.body}>
                  {login ? "New to Cove?" : "Already have an account?"}
                </Text>
                <Button link onPress={() => go(login ? "signup" : "login")}>
                  {login ? "Create account" : "Sign in"}
                </Button>
              </View>
            ) : (
              screen !== "home" && (
                <View>
                  {screen === "otp" && challenge && (
                    <Button
                      link
                      disabled={challenge.wait > 0}
                      onPress={() => {
                        if (demo.issue(data.email)) {
                          setData({ ...data, code: "" });
                          setErrors({});
                          notify("New demo code ready.", "success");
                        }
                      }}
                    >
                      {challenge.wait
                        ? "Resend in " + challenge.wait + "s"
                        : "Resend code"}
                    </Button>
                  )}
                  <Button link onPress={() => go("login")}>
                    Back to sign in
                  </Button>
                </View>
              )
            )}
          </View>
          <Text style={s.footer}>Offline demo · Use sample details only</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <Flow />
    </SafeAreaProvider>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F1EFFB" },
  sheet: {
    backgroundColor: "white",
    flexGrow: 1,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    marginTop: -36,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 31,
  },
  form: {
    gap: 19,
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingBottom: 25,
  },
  title: {
    fontWeight: "800",
    letterSpacing: -1.1,
    fontSize: 32,
    color: "#211C40",
  },
  body: { fontSize: 16, lineHeight: 23, color: "#625E78" },
  label: { fontSize: 17, fontWeight: "700", color: "#443095" },
  demo: { backgroundColor: "#F3EFFF", borderRadius: 15, padding: 14, gap: 4 },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: 6,
  },
  footer: {
    color: "#6B6681",
    textAlign: "center",
    fontSize: 13,
    marginTop: "auto",
  },
});
