import React, { useState } from "react";
import { Pressable, TextInput, View, Text, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

const icons = {
  email: "M2 5H22V19H2Z M2 6L12 13L22 6",
  password: "M5 10H19V21H5Z M8 10V7A4 4 0 0 1 16 7V10 M12 14V17",
  name: "M8 8A4 4 0 1 0 16 8A4 4 0 1 0 8 8M4 21Q4 15 12 15T20 21",
  eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12",
  arrow: "M4 12H20M14 6L20 12L14 18",
  success: "M4 12L10 18L20 6",
  error: "M12 6V13M12 17V18",
};
function Icon({ name, color = "#716C87", slash }) {
  return (
    <Svg width={21} height={21} viewBox="0 0 24 24">
      <Path
        d={icons[name] + (slash ? " M3 3L21 21" : "")}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export function Button({ children, onPress, link, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      onPress={onPress}
      style={({ pressed }) => [
        s.action,
        !link && s.primary,
        { opacity: disabled ? 0.58 : pressed ? 0.75 : 1 },
      ]}
    >
      <Text
        style={[
          s.label,
          {
            color: link ? "#5741B5" : "white",
            fontSize: link ? 15 : 17,
            flexShrink: 1,
            textAlign: "center",
          },
        ]}
      >
        {children}
      </Text>
      {!link && <Icon name="arrow" color="white" />}
    </Pressable>
  );
}
export function Banner({ type = "success", children }) {
  const bad = type === "error",
    color = bad ? "#9A263B" : "#11634D";
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      accessible
      style={[s.banner, { backgroundColor: bad ? "#FFF0F2" : "#E1F8F0" }]}
    >
      <Icon name={type} color={color} />
      <Text style={{ color, flex: 1, lineHeight: 21, fontWeight: "600" }}>
        {children}
      </Text>
    </View>
  );
}
export function Field({
  id,
  label,
  value,
  onChange,
  error,
  newPassword,
  onSubmit,
}) {
  const [visible, setVisible] = useState(false),
    [focus, setFocus] = useState(false);
  const secret = ["password", "confirm"].includes(id),
    otp = id === "code";
  const hint = secret
    ? newPassword
      ? "new-password"
      : "current-password"
    : otp
      ? "one-time-code"
      : id;
  return (
    <View style={{ gap: 7 }}>
      <Text style={s.label}>{label}</Text>
      <View
        style={[
          s.input,
          { borderColor: error ? "#BA3147" : focus ? "#614CCB" : "#D9D7E5" },
        ]}
      >
        {!otp && <Icon name={secret ? "password" : id} />}
        <TextInput
          accessibilityLabel={label + (error ? ", " + error : "")}
          value={value}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChangeText={(v) =>
            onChange(otp ? v.replace(/\D/g, "").slice(0, 6) : v)
          }
          autoComplete={hint}
          autoCapitalize={id === "name" ? "words" : "none"}
          autoCorrect={false}
          keyboardType={
            id === "email" ? "email-address" : otp ? "number-pad" : "default"
          }
          secureTextEntry={secret && !visible}
          placeholder={
            otp
              ? "000000"
              : secret
                ? "••••••••"
                : id === "name"
                  ? "Alex Lee"
                  : "alex@example.com"
          }
          placeholderTextColor="#79758B"
          onSubmitEditing={onSubmit}
          style={[
            {
              flex: 1,
              minWidth: 0,
              fontSize: 16,
              color: "#201D3B",
              paddingVertical: 14,
            },
            otp && { textAlign: "center", fontSize: 23, letterSpacing: 6 },
          ]}
        />
        {secret && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              (visible ? "Hide " : "Show ") + label.toLowerCase()
            }
            style={s.eye}
            onPress={() => setVisible(!visible)}
          >
            <Icon name="eye" slash={visible} />
          </Pressable>
        )}
      </View>
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: "#A42440" }}>
          {error}
        </Text>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  label: { color: "#292542", fontSize: 15, fontWeight: "600" },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 14,
    minHeight: 54,
    borderWidth: 1.5,
    borderRadius: 15,
    backgroundColor: "#FCFBFF",
  },
  eye: {
    width: 48,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
    marginRight: -12,
  },
  action: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },
  primary: {
    minHeight: 56,
    backgroundColor: "#5842BD",
    borderRadius: 16,
    padding: 12,
  },
  banner: { borderRadius: 14, padding: 14, flexDirection: "row", gap: 9 },
});
