import Svg, { Path } from "react-native-svg";

type Props = {
  size?: number;
};

export default function SolsticeLogo({ size = 36 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="367.531 367.504 511.937 511.992">
      {/* Upper orange half */}
      <Path
        fill="#F8774A"
        d="M 367.5313 619.5 A 256 256 0 0 1 879.4687 619.5 Z"
      />

      {/* Lower navy half */}
      <Path
        fill="#254365"
        d="M 879.4687 627.5 A 256 256 0 0 1 367.5313 627.5 Z"
      />
    </Svg>
  );
}
