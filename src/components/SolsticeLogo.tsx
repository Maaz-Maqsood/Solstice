import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

type Props = {
  size?: number;
};

export default function SolsticeLogo({ size = 34 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80">
      <Defs>
        <LinearGradient id="solstice-background" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#11192F" />
          <Stop offset="1" stopColor="#1A3A50" />
        </LinearGradient>
        <LinearGradient id="solstice-orbit" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#7796B0" />
          <Stop offset="1" stopColor="#58B8B2" />
        </LinearGradient>
        <LinearGradient id="solstice-monogram" x1="20%" y1="80%" x2="80%" y2="20%">
          <Stop offset="0" stopColor="#70D5CC" />
          <Stop offset="0.52" stopColor="#F1E8CF" />
          <Stop offset="1" stopColor="#FFD078" />
        </LinearGradient>
        <RadialGradient id="solstice-sun-glow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#FFD078" stopOpacity="0.38" />
          <Stop offset="1" stopColor="#FFD078" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="solstice-moon-glow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#70D5CC" stopOpacity="0.26" />
          <Stop offset="1" stopColor="#70D5CC" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="80" height="80" rx="23" fill="url(#solstice-background)" />
      <Circle cx="59" cy="24" r="17" fill="url(#solstice-sun-glow)" />
      <Circle cx="21" cy="58" r="13" fill="url(#solstice-moon-glow)" />
      <Ellipse
        cx="40"
        cy="40"
        rx="25"
        ry="16"
        transform="rotate(-35 40 40)"
        fill="none"
        stroke="url(#solstice-orbit)"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <Path
        d="M57 23C49 16 36 17 28 23C17 31 23 37 38 42C51 46 61 50 54 59C48 67 33 66 22 58"
        fill="none"
        stroke="url(#solstice-monogram)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7.5"
      />
      <Circle cx="59" cy="24" r="4.7" fill="#FFD078" />
      <Circle cx="57.5" cy="22.5" r="1.4" fill="#FFF4D6" fillOpacity="0.8" />
      <Path
        d="M22 52a5.5 5.5 0 1 0 5.5 8.2A4.3 4.3 0 0 1 22 52Z"
        fill="#85D8D0"
      />
    </Svg>
  );
}
