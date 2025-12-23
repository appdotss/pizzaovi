import * as React from "react";
import Svg, { G, Path, Defs, ClipPath, Rect, Circle } from "react-native-svg";

const UserIcon = ({ size = 15, color = "#A0A0A0", ...props }) => (
  <Svg
    width={size}
    height={(size * 32) / 32}
    fill="none"
    {...props}
    viewBox="0 0 32 32"
  >
    <G data-name="Layer 2" fill={color}>
      <Path d="M16 17a6 6 0 116-6 6 6 0 01-6 6zm0-10a4 4 0 104 4 4 4 0 00-4-4z" />
      <Path d="M16 31a15 15 0 01-11.59-5.49l-.52-.64.52-.63a15 15 0 0123.18 0l.52.63-.52.64A15 15 0 0116 31zm-9.49-6.12a13 13 0 0019 0 13 13 0 00-19 0z" />
      <Path d="M16 31a15 15 0 1111.59-5.49A15 15 0 0116 31zm0-28a13 13 0 1013 13A13 13 0 0016 3z" />
      <Path d="M5.18 24.88S15.25 36.13 25.5 26l1.32-1.12S18.26 16 9.57 21.33z" />
      <Circle cx={16} cy={11} r={5} />
    </G>
  </Svg>
);

export default UserIcon;
