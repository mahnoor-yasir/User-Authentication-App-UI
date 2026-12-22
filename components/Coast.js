import React from "react";
import { Text, View, StyleSheet } from "react-native";
import Svg, {
  Path,
  Rect,
  Circle,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";

export function Brand() {
  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", gap: 9 }}
      accessible
      accessibilityLabel="Cove"
    >
      <Svg width={36} height={36} viewBox="0 0 36 36">
        <Circle cx="18" cy="18" r="18" fill="#fff" />
        <Path
          d="M4 21Q11 21 14 14Q19 4 28 11Q21 10 21 16Q21 23 31 18Q27 30 15 26Z"
          fill="#5845C5"
        />
      </Svg>
      <Text
        style={{
          fontSize: 29,
          fontWeight: "800",
          letterSpacing: -1,
          color: "white",
        }}
      >
        Cove
      </Text>
    </View>
  );
}

export function Coast() {
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 400 235"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0" stopColor="#40348D" />
            <Stop offset=".42" stopColor="#9279E0" />
            <Stop offset=".72" stopColor="#FFB9AB" />
          </LinearGradient>
          <LinearGradient id="water" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0" stopColor="#BF9ADC" />
            <Stop offset="1" stopColor="#5045B2" />
          </LinearGradient>
        </Defs>
        <Rect width="400" height="235" fill="url(#sky)" />
        <Circle cx="232" cy="142" r="44" fill="#FFE3B9" opacity=".16" />
        <Circle cx="232" cy="142" r="32" fill="#FFE8C0" />
        <Path d="M0 106Q45 95 102 140T200 160L400 130V190H0Z" fill="#9872BC" />
        <Path
          d="M0 121Q55 136 84 150L162 168H0M400 108Q368 115 343 139L250 168H400"
          fill="#6853A6"
        />
        <Rect y="165" width="400" height="70" fill="url(#water)" />
        <Path
          d="M192 166H267L213 170H247L195 174H263L210 178H243L223 182H258L209 185L237 188L202 190L246 193"
          fill="#FFD4BD"
        />
        <Path
          d="M0 137L42 146L65 162L108 171L135 181L0 176ZM400 127L362 146L330 140L300 153L289 168L263 178L400 187Z"
          fill="#392C76"
        />
        <Path d="M312 147L318 91H329L336 144Z" fill="#FFEEE2" />
        <Path d="M326 92H329L336 144L327 145Z" fill="#D097B8" />
        <Path d="M316 108H331L332 119H315Z" fill="#EB797D" />
        <Path d="M323 84L191 122L323 92Z" fill="#FFF2B2" opacity=".38" />
        <Path
          d="M316 92V81L323 74L331 81V92M312 92H335V96H312M320 146V135Q323 130 326 135V146"
          fill="#302964"
        />
        <Rect x="318" y="83" width="11" height="7" fill="#FFF5AB" />
        <Path
          d="M128 111Q134 109 140 115Q142 109 150 107M160 93Q165 93 168 97Q170 92 175 91M109 98L115 100L120 96"
          fill="none"
          stroke="#423379"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Path
          d="M0 166L36 179L91 188L181 216H0M400 165L379 170L355 187L290 199L400 218Z"
          fill="#282258"
        />
        <Path
          d="M77 186H122M151 175H180M279 186H305M133 193H169"
          stroke="#EFE3FA"
          opacity=".6"
          strokeLinecap="round"
        />
        {[
          [34, 26],
          [185, 52],
          [255, 27],
          [370, 50],
          [286, 78],
          [199, 84],
          [352, 23],
          [150, 28],
        ].map(([x, y]) => (
          <Circle key={x} cx={x} cy={y} r="1.2" fill="white" />
        ))}
      </Svg>
    </View>
  );
}
