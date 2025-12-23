import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

function EditIcon({ size = 16, color = "#272727" }) {
  return (
    <Svg width={size} height={(size * 17) / 16} viewBox="0 0 16 17" fill="none">
      <G clipPath="url(#clip0_170_2435)">
        <Path
          d="M11.784 1.412a.534.534 0 01.756-.756l2.068 2.068a.534.534 0 11-.756.756l-2.068-2.068zm3.083 14.02H1.133a.534.534 0 000 1.068h13.734a.534.534 0 000-1.068zm-13.475-1.56a.534.534 0 01-.139-.513l.737-2.805a.534.534 0 01.14-.242l8.206-8.207a.534.534 0 01.755 0l2.068 2.068a.534.534 0 010 .755l-8.207 8.207a.534.534 0 01-.242.139l-2.804.737a.534.534 0 01-.514-.139zm1.127-1.127l1.78-.468 7.727-7.727-1.312-1.312-7.727 7.727-.468 1.78z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_170_2435">
          <Path fill="#fff" transform="translate(0 .5)" d="M0 0H16V16H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default EditIcon;
