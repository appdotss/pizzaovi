import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function SearchIcon({ size = 18, color = "black" }) {
  return (
    <Svg width={size} height={(size * 12) / 11} viewBox="0 0 11 12" fill="none">
      <G clipPath="url(#clip0_148_686)">
        <Path
          d="M10.649 10.52L8.03 7.795a4.427 4.427 0 001.042-2.855A4.446 4.446 0 004.63.5a4.446 4.446 0 00-4.44 4.441 4.446 4.446 0 004.44 4.441c.92 0 1.796-.277 2.545-.803l2.638 2.743a.576.576 0 00.819.016.58.58 0 00.016-.819zM4.63 1.658A3.286 3.286 0 017.914 4.94a3.286 3.286 0 01-3.283 3.283A3.286 3.286 0 011.35 4.94 3.286 3.286 0 014.63 1.66z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_148_686">
          <Path fill="#fff" transform="translate(0 .5)" d="M0 0H11V11H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default SearchIcon;
