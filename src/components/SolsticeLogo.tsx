
import * as React from "react";
import Svg, { Rect, G, Path, SvgProps } from "react-native-svg";

const SVGComponent = (props: SvgProps) => (
  <Svg
    width={40}
    height={40}
    viewBox="0 0 512 512"
    {...props}
  >
    <Rect
      width={512}
      height={512}
      rx={100}
      fill="#FFFFFF"
    />

    <G transform="translate(76 76) scale(0.7)">
      {/* Orange upper semicircle */}
      <Path
        d="M 0 252 A 256 256 0 0 1 512 252 Z"
        fill="#F8774A"
        transform="translate(0 4)"
      />

      {/* Navy lower semicircle */}
      <Path
        d="M 512 260 A 256 256 0 0 1 0 260 Z"
        fill="#254365"
        transform="translate(0 4)"
      />
    </G>
  </Svg>
);

export default SVGComponent;
