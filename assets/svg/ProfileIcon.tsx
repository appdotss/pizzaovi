import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function ProfileIcon({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg width={size} height={(size * 12) / 15} viewBox="0 0 15 12" fill="none">
      <G clipPath="url(#clip0_170_4452)" fill={color}>
        <Path d="M4.946 5.63a2.71 2.71 0 100-5.422 2.71 2.71 0 000 5.421zm0-4.473a1.762 1.762 0 110 3.524 1.762 1.762 0 010-3.524zM10.671 5.867a2.016 2.016 0 100-4.032 2.016 2.016 0 000 4.032zm0-3.083a1.067 1.067 0 110 2.134 1.067 1.067 0 010-2.134zM10.671 6.421A3.566 3.566 0 008.11 7.518 4.948 4.948 0 000 11.321a.474.474 0 00.474.474H9.42a.474.474 0 00.474-.474c0-.291-.027-.582-.079-.868h3.94a.474.474 0 00.474-.474 3.561 3.561 0 00-3.557-3.557zM.977 10.846a3.995 3.995 0 017.782-.72c.076.234.129.475.157.72H.976zm8.561-1.342a4.929 4.929 0 00-.764-1.31 2.605 2.605 0 014.463 1.31H9.538z" />
      </G>
      <Defs>
        <ClipPath id="clip0_170_4452">
          <Path
            fill="#fff"
            transform="translate(0 .205)"
            d="M0 0H14.2281V11.59H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default ProfileIcon;
