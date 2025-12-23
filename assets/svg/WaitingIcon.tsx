import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function WaitingIcon({ size = 13, color = "#272727" }) {
  return (
    <Svg width={size} height={(size * 13) / 13} viewBox="0 0 13 13" fill="none">
      <G clipPath="url(#clip0_314_691)" fill={color}>
        <Path d="M6.5 12.99c3.584 0 6.5-2.911 6.5-6.488C13 2.925 10.084.015 6.5.015S0 2.925 0 6.502s2.916 6.487 6.5 6.487zM6.5.88c3.107 0 5.633 2.521 5.633 5.622S9.607 12.124 6.5 12.124.867 9.603.867 6.502 3.393.88 6.5.88z" />
        <Path d="M8.396 8.57a.431.431 0 10.542-.675l-2.004-1.6V3.042a.434.434 0 00-.867 0v3.46c0 .132.06.255.162.338l2.167 1.73z" />
      </G>
      <Defs>
        <ClipPath id="clip0_314_691">
          <Path fill="#fff" d="M0 0H13V13H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default WaitingIcon;
