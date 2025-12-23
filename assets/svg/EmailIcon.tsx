import React from "react";
import { Svg, Path, Rect, G } from "react-native-svg";

const EmailIcon = ({ size = 15, color = "#A0A0A0" }) => {
  return (
    <Svg width={size} height={(size * 12) / 15} viewBox="0 0 15 12" fill="none">
      <G stroke={color} fill="none" strokeWidth="1">
        <Rect x="0.5" y="0.5" width="14" height="10.5" rx="1" />
        <Path d="M1 2L6 7C6.5 7.5 7.5 7.5 8 7L14 2" />
        <Path d="M1 10L5.5 6" />
        <Path d="M14 10L9.5 6" />
      </G>
    </Svg>
  );
};

export default EmailIcon;
