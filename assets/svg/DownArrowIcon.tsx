import * as React from "react";
import Svg, { Path } from "react-native-svg";

function DownArrowIcon({ size = 15, color = "#A0A0A0" }) {
  return (
    <Svg width={size} height={(size * 7) / 12} viewBox="0 0 12 7" fill="none">
      <Path
        d="M11.592 1.747a.704.704 0 01-.224.522L6.741 6.676a.791.791 0 01-.544.214.791.791 0 01-.544-.214L1.026 2.269a.713.713 0 01.04-.997.796.796 0 011.047-.039l4.08 3.886 4.08-3.886a.807.807 0 01.84-.163.764.764 0 01.347.27.71.71 0 01.132.407z"
        fill={color}
      />
    </Svg>
  );
}

export default DownArrowIcon;
