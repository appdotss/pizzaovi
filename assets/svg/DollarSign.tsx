import * as React from "react";
import Svg, { Path } from "react-native-svg";

function DollarSign({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg
      width={size}
      height={(size * 24) / 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      color={color}
    >
      <Path d="M12 2L12 22" fill="none" />
      <Path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" fill="none" />
    </Svg>
  );
}

export default DollarSign;
