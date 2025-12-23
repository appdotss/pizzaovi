import React from "react";
import Svg, { Path, ClipPath, Defs, Rect, G } from "react-native-svg";

const PhoneOutlineIcon = ({ size = 20, color = "#A0A0A0" }) => {
  return (
    <Svg
      width={size}
      height={(size * 16) / 16}
      viewBox="-1 -1 16 16"
      fill="none"
    >
      <Defs>
        <ClipPath id="clip0">
          <Rect
            width="16"
            height="16"
            fill="white"
            transform="translate(-1 -1)"
          />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0)">
        <Path
          d="M2.65 9.14C3.93 10.67 5.47 11.88 7.24 12.73C7.91 13.05 8.8 13.43 9.8 13.49C9.86 13.5 9.92 13.5 9.99 13.5C10.66 13.5 11.2 13.27 11.64 12.79C11.8 12.59 11.98 12.42 12.17 12.24C12.29 12.12 12.42 11.99 12.55 11.86C13.12 11.26 13.12 10.5 12.54 9.93L10.92 8.31C10.65 8.02 10.32 7.87 9.97 7.87C9.63 7.87 9.3 8.02 9.01 8.3L8.05 9.27C7.96 9.22 7.87 9.17 7.78 9.13C7.68 9.07 7.58 9.02 7.49 8.97C6.61 8.41 5.81 7.68 5.05 6.75C4.66 6.26 4.41 5.85 4.22 5.43C4.48 5.2 4.72 4.96 4.94 4.73C5.02 4.65 5.11 4.56 5.19 4.48C5.48 4.19 5.64 3.85 5.64 3.51C5.64 3.17 5.49 2.83 5.19 2.54L4.39 1.74C4.29 1.64 4.21 1.55 4.11 1.46C3.94 1.27 3.75 1.08 3.57 0.91C3.29 0.64 2.96 0.5 2.62 0.5C2.28 0.5 1.95 0.64 1.66 0.92L0.65 1.92C0.29 2.29 0.08 2.74 0.04 3.25C-0.02 3.89 0.1 4.58 0.41 5.41C0.88 6.68 1.59 7.87 2.65 9.14Z"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </G>
    </Svg>
  );
};

export default PhoneOutlineIcon;
