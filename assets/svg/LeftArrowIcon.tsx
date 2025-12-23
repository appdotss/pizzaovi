import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function LeftArrowIcon({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg width={size} height={(size * 12) / 7} viewBox="0 0 7 12" fill="none">
      <G clipPath="url(#clip0_314_594)">
        <Path
          d="M6.105 11.973a.878.878 0 01-.617-.248L.278 6.588a.85.85 0 010-1.207L5.489.243a.876.876 0 011.179.045.85.85 0 01.045 1.163L2.12 5.98l4.593 4.53a.852.852 0 01.192.931.86.86 0 01-.318.386.877.877 0 01-.481.146z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_314_594">
          <Path fill="#fff" d="M0 0H7V12H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default LeftArrowIcon;
