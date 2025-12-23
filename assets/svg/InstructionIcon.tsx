import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function InstructionIcon({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg width={size} height={(size * 13) / 14} viewBox="0 0 14 13" fill="none">
      <G clipPath="url(#clip0_314_707)" fill={color}>
        <Path d="M3.267 13a.465.465 0 01-.467-.464v-2.322H1.4c-.772 0-1.4-.625-1.4-1.393V1.393C0 .625.628 0 1.4 0h11.2c.772 0 1.4.625 1.4 1.393V8.82c0 .768-.628 1.393-1.4 1.393H6.93l-3.372 2.684a.467.467 0 01-.291.102zM1.4.929a.466.466 0 00-.467.464V8.82c0 .256.21.465.467.465h1.867c.258 0 .466.207.466.464v1.82l2.742-2.183a.468.468 0 01.292-.101H12.6a.466.466 0 00.467-.465V1.393A.466.466 0 0012.6.929H1.4z" />
        <Path d="M10.733 4.643H3.266a.465.465 0 110-.929h7.467a.465.465 0 110 .929zM7 6.5H3.266a.465.465 0 110-.929H7A.465.465 0 117 6.5z" />
      </G>
      <Defs>
        <ClipPath id="clip0_314_707">
          <Path fill="#fff" d="M0 0H14V13H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default InstructionIcon;
