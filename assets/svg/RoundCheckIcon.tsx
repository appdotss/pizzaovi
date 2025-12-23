import * as React from "react";
import Svg, { Circle, Path } from "react-native-svg";

function RoundCheckIcon({ size = 15, color = "#51AE57", rightColor = "#fff" }) {
  return (
    <Svg width={size} height={(size * 14) / 15} viewBox="0 0 14 14" fill="none">
      <Circle cx={7} cy={7} r={7} fill={color} />
      <Path
        d="M9.523 5.133L6.246 8.41 4.769 6.933a.45.45 0 00-.637.637l1.796 1.797.002.001a.45.45 0 00.637 0v-.002l3.595-3.595a.453.453 0 10-.64-.638z"
        fill={rightColor}
      />
    </Svg>
  );
}

export default RoundCheckIcon;
