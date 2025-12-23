import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function UpArrowIcon({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg width={size} height={(size * 7) / 12} viewBox="0 0 12 7" fill="none">
      <G clipPath="url(#clip0_314_826)">
        <Path
          d="M11.592 5.998a.731.731 0 00-.224-.533L6.741.966a.783.783 0 00-1.088 0l-4.627 4.5a.737.737 0 00.04 1.017.785.785 0 001.047.04l4.08-3.967 4.08 3.967a.792.792 0 00.84.166.767.767 0 00.347-.275.735.735 0 00.132-.416z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_314_826">
          <Path fill="#fff" transform="matrix(1 0 0 -1 0 7)" d="M0 0H12V7H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default UpArrowIcon;
