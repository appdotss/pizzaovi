import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function HistoryIcon({ color = "#272727", size = 14 }) {
  return (
    <Svg width={size} height={(size * 14) / 14} viewBox="0 0 14 14" fill="none">
      <G
        clipPath="url(#clip0_314_853)"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={color}
      >
        <Path d="M6.55 4.124c.274 0 .496.222.496.496v2.472l1.64 1.64a.496.496 0 11-.701.701L6.2 7.648a.496.496 0 01-.145-.35V4.62c0-.274.222-.496.496-.496zM1.433 1.03c.274 0 .496.222.496.496v2.135h2.136a.496.496 0 110 .992H1.433a.496.496 0 01-.496-.496V1.526c0-.274.222-.496.496-.496z" />
        <Path d="M1.336 3.92A6.446 6.446 0 11.555 7a.496.496 0 11.99 0 5.455 5.455 0 10.66-2.605.496.496 0 11-.87-.475z" />
      </G>
      <Defs>
        <ClipPath id="clip0_314_853">
          <Path fill="#fff" d="M0 0H14V14H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default HistoryIcon;
