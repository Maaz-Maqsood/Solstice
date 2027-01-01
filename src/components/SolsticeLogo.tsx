
import * as React from "react";
import Svg, { Circle, ClipPath, Defs, Rect, SvgProps } from "react-native-svg";

type Props = SvgProps & {
  size?: number;
};

const SVGComponent = ({ size = 40, ...props }: Props) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 512 512"
    {...props}
  >
    <Rect
      width={512}
      height={512}
      rx={100}
      fill="#FFFFFF"
    />
    <Defs>
      <ClipPath id="solstice-upper">
        <Rect x="143.5" y="143.5" width="225" height="111" />
      </ClipPath>
      <ClipPath id="solstice-lower">
        <Rect x="143.5" y="257.5" width="225" height="111" />
      </ClipPath>
    </Defs>
    <Circle cx="256" cy="256" r="112.5" fill="#F8774A" clipPath="url(#solstice-upper)" />
    <Circle cx="256" cy="256" r="112.5" fill="#254365" clipPath="url(#solstice-lower)" />
  </Svg>
);

export default SVGComponent;
