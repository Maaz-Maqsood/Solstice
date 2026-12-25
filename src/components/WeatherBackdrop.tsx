import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useEffect, useRef } from "react";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { useWeatherTheme } from "../theme/WeatherTheme";
import useReducedMotion from "../hooks/useReducedMotion";
import { weatherDetails } from "../utils/weather";
import WeatherSymbol from "./WeatherSymbol";

type Props = {
  weatherCode: number;
  isDay: boolean;
  windSpeed: number;
};

type ParticleKind = "rain" | "snow" | "star" | "wind";

const USE_NATIVE_DRIVER = Platform.OS !== "web";

function ScreenParticle({
  kind,
  index,
  width,
  height,
  color,
  reducedMotion,
  windSpeed,
}: {
  kind: ParticleKind;
  index: number;
  width: number;
  height: number;
  color: string;
  reducedMotion: boolean;
  windSpeed: number;
}) {
  const progress = useRef(new Animated.Value(0)).current;
  const offset = (index * 47 + 13) % 100;
  const left = (index * 43 + 7) % 100;
  const duration =
    kind === "rain"
      ? 3900 + (index % 5) * 260
      : kind === "snow"
        ? 6500 + (index % 6) * 460
        : kind === "wind"
          ? Math.max(1800, 3600 - windSpeed * 12)
          : 2600 + (index % 4) * 300;

  useEffect(() => {
    progress.setValue(0);
    if (reducedMotion) return undefined;

    const animation =
      kind === "star"
        ? Animated.loop(
            Animated.sequence([
              Animated.delay(index * 180),
              Animated.timing(progress, {
                toValue: 1,
                duration,
                easing: Easing.inOut(Easing.sin),
                useNativeDriver: USE_NATIVE_DRIVER,
              }),
              Animated.timing(progress, {
                toValue: 0,
                duration,
                easing: Easing.inOut(Easing.sin),
                useNativeDriver: USE_NATIVE_DRIVER,
              }),
            ]),
          )
        : Animated.loop(
            Animated.sequence([
              Animated.delay((index * 190) % 2100),
              Animated.timing(progress, {
                toValue: 1,
                duration,
                easing: Easing.linear,
                useNativeDriver: USE_NATIVE_DRIVER,
              }),
            ]),
          );
    animation.start();
    return () => animation.stop();
  }, [duration, index, kind, progress, reducedMotion]);

  const opacity =
    kind === "star"
      ? progress.interpolate({ inputRange: [0, 1], outputRange: [0.2, 0.8] })
      : kind === "wind"
        ? progress.interpolate({
            inputRange: [0, 0.15, 0.85, 1],
            outputRange: [0, 0.13, 0.13, 0],
          })
        : progress.interpolate({
            inputRange: [0, 0.08, 0.92, 1],
            outputRange: [
              0,
              kind === "snow" ? 0.56 : 0.2,
              kind === "snow" ? 0.56 : 0.2,
              0,
            ],
          });
  const translateY =
    kind === "rain" || kind === "snow"
      ? progress.interpolate({
          inputRange: [0, 1],
          outputRange: [-((height * offset) / 100), height + 24],
        })
      : kind === "wind"
        ? progress.interpolate({
            inputRange: [0, 1],
            outputRange: [-100, width + 100],
          })
        : progress.interpolate({ inputRange: [0, 1], outputRange: [0, 4] });
  const translateX =
    kind === "snow"
      ? progress.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0, index % 2 ? 18 : -18, 0],
        })
      : kind === "rain"
        ? progress.interpolate({ inputRange: [0, 1], outputRange: [0, 24] })
        : progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0] });
  const top =
    reducedMotion || kind === "star" || kind === "wind" ? `${offset}%` : 0;
  const particleLeft = kind === "wind" && !reducedMotion ? 0 : `${left}%`;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.particle,
        {
          left: particleLeft,
          top,
          opacity:
            reducedMotion && kind !== "star"
              ? kind === "snow"
                ? 0.36
                : 0.18
              : opacity,
          transform: [
            { translateX: reducedMotion ? 0 : translateX },
            {
              translateY:
                reducedMotion || kind === "star" || kind === "wind"
                  ? 0
                  : translateY,
            },
          ],
        },
      ]}
    >
      {kind === "rain" ? (
        <View style={[styles.raindrop, { backgroundColor: color }]} />
      ) : null}
      {kind === "snow" ? (
        <View style={[styles.snowflake, { backgroundColor: color }]} />
      ) : null}
      {kind === "star" ? (
        <View style={[styles.star, { backgroundColor: color }]} />
      ) : null}
      {kind === "wind" ? (
        <View style={[styles.windStreak, { backgroundColor: color }]} />
      ) : null}
    </Animated.View>
  );
}

function SoftGlow({
  diameter,
  color,
  id,
}: {
  diameter: number;
  color: string;
  id: string;
}) {
  return (
    <Svg width={diameter} height={diameter}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <Stop offset="48%" stopColor={color} stopOpacity="0.08" />
          <Stop offset="100%" stopColor={color} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle
        cx={diameter / 2}
        cy={diameter / 2}
        r={diameter / 2}
        fill={`url(#${id})`}
      />
    </Svg>
  );
}

function SunRays({
  width,
  color,
  reducedMotion,
}: {
  width: number;
  color: string;
  reducedMotion: boolean;
}) {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const diameter = Math.max(280, Math.min(width * 0.95, 460));
  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const haloOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.075, 0.14],
  });
  const haloScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1.06],
  });

  useEffect(() => {
    rotation.setValue(0);
    pulse.setValue(0);
    if (reducedMotion) return undefined;

    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 36000,
        easing: Easing.linear,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    );
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 4600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 4600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]),
    );
    spin.start();
    breathe.start();
    return () => {
      spin.stop();
      breathe.stop();
    };
  }, [pulse, reducedMotion, rotation]);

  return (
    <View
      pointerEvents="none"
      style={[
        styles.sunField,
        {
          width: diameter,
          height: diameter,
          right: -diameter * 0.38,
          top: -diameter * 0.45,
        },
      ]}
    >
      <Animated.View
        style={[styles.sunRing, { transform: [{ rotate: spin }] }]}
      >
        {Array.from({ length: 12 }, (_, index) => (
          <View
            key={index}
            style={[
              styles.rayOrbit,
              {
                width: diameter,
                height: diameter,
                transform: [{ rotate: `${index * 30}deg` }],
              },
            ]}
          >
            <View
              style={[
                styles.ray,
                {
                  left: diameter / 2 - 2,
                  height: diameter * 0.31,
                  backgroundColor: color,
                },
              ]}
            />
          </View>
        ))}
      </Animated.View>
      <Animated.View
        style={[
          styles.sunGlow,
          {
            width: diameter * 0.68,
            height: diameter * 0.68,
            left: diameter * 0.16,
            top: diameter * 0.16,
            opacity: haloOpacity,
            transform: [{ scale: haloScale }],
          },
        ]}
      >
        <SoftGlow diameter={diameter * 0.68} color={color} id="sun-glow" />
      </Animated.View>
    </View>
  );
}

function MoonGlow({
  width,
  color,
  reducedMotion,
}: {
  width: number;
  color: string;
  reducedMotion: boolean;
}) {
  const pulse = useRef(new Animated.Value(0)).current;
  const diameter = Math.max(190, Math.min(width * 0.66, 320));
  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.045, 0.095],
  });
  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1.04],
  });

  useEffect(() => {
    pulse.setValue(0);
    if (reducedMotion) return undefined;

    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 5500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 5500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]),
    );
    breathe.start();
    return () => breathe.stop();
  }, [pulse, reducedMotion]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.moonGlow,
        {
          width: diameter,
          height: diameter,
          right: -diameter * 0.22,
          top: 24,
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <SoftGlow diameter={diameter} color={color} id="moon-glow" />
    </Animated.View>
  );
}

function CloudLayer({
  width,
  color,
  reducedMotion,
  size,
  top,
  duration,
  reverse = false,
}: {
  width: number;
  color: string;
  reducedMotion: boolean;
  size: number;
  top: number;
  duration: number;
  reverse?: boolean;
}) {
  const travel = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    travel.setValue(0);
    if (reducedMotion) return undefined;

    const drift = Animated.loop(
      Animated.timing(travel, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    );
    drift.start();
    return () => drift.stop();
  }, [duration, reducedMotion, travel]);

  const translateX = travel.interpolate({
    inputRange: [0, 1],
    outputRange: reverse ? [width + size, -size] : [-size, width + size],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.cloud,
        {
          top,
          opacity: reducedMotion ? 0.025 : 0.035,
          transform: [{ translateX: reducedMotion ? (width - size) / 2 : translateX }],
        },
      ]}
    >
      <WeatherSymbol name="cloud" size={size} color={color} strokeWidth={0.8} />
    </Animated.View>
  );
}

export default function WeatherBackdrop({
  weatherCode,
  isDay,
  windSpeed,
}: Props) {
  const { width, height } = useWindowDimensions();
  const theme = useWeatherTheme();
  const reducedMotion = useReducedMotion();
  const flash = useRef(new Animated.Value(0)).current;
  const icon = weatherDetails(weatherCode, isDay).icon;
  const hasSun = icon === "sun" || icon === "cloudSun";
  const hasMoon = icon === "moon" || icon === "cloudMoon";
  const hasClouds = icon !== "sun" && icon !== "moon";
  const hasRain =
    icon === "drizzle" || icon === "rain" || icon === "thunderstorm";
  const hasSnow = icon === "snow";
  const hasStorm = icon === "thunderstorm";
  const isFoggy = icon === "fog";
  const windy = windSpeed >= 15;
  const precipitationColor = theme.isDark ? "#BBD3E5" : theme.accentStrong;

  useEffect(() => {
    flash.setValue(0);
    if (reducedMotion || !hasStorm) return undefined;

    const lightning = Animated.loop(
      Animated.sequence([
        Animated.delay(2100),
        Animated.timing(flash, {
          toValue: 0.12,
          duration: 100,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(flash, {
          toValue: 0,
          duration: 260,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.delay(2800),
      ]),
    );
    lightning.start();
    return () => lightning.stop();
  }, [flash, hasStorm, reducedMotion]);

  return (
    <View
      testID="weather-backdrop"
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={styles.overlay}
    >
      {hasSun ? (
        <SunRays
          width={width}
          color={theme.accent}
          reducedMotion={reducedMotion}
        />
      ) : null}
      {hasMoon ? (
        <MoonGlow
          width={width}
          color={theme.accent}
          reducedMotion={reducedMotion}
        />
      ) : null}

      {hasClouds ? (
        <>
          <CloudLayer
            width={width}
            color={theme.accent}
            reducedMotion={reducedMotion}
            size={180}
            top={height * 0.15}
            duration={52000}
          />
          <CloudLayer
            width={width}
            color={theme.accent}
            reducedMotion={reducedMotion}
            size={140}
            top={height * 0.43}
            duration={67000}
            reverse
          />
        </>
      ) : null}

      {isFoggy ? (
        <>
          <View
            style={[
              styles.fogBand,
              { top: height * 0.32, backgroundColor: theme.accent },
            ]}
          />
          <View
            style={[
              styles.fogBand,
              { top: height * 0.58, backgroundColor: theme.accent },
            ]}
          />
        </>
      ) : null}

      {hasStorm ? (
        <Animated.View
          style={[
            styles.lightningFlash,
            { backgroundColor: theme.text, opacity: flash },
          ]}
        />
      ) : null}

      {hasRain
        ? Array.from({ length: 24 }, (_, index) => (
            <ScreenParticle
              key={`rain-${index}`}
              kind="rain"
              index={index}
              width={width}
              height={height}
              color={precipitationColor}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}
      {hasSnow
        ? Array.from({ length: 18 }, (_, index) => (
            <ScreenParticle
              key={`snow-${index}`}
              kind="snow"
              index={index}
              width={width}
              height={height}
              color={precipitationColor}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}
      {hasMoon
        ? Array.from({ length: 14 }, (_, index) => (
            <ScreenParticle
              key={`star-${index}`}
              kind="star"
              index={index}
              width={width}
              height={height}
              color={theme.accent}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}
      {windy
        ? Array.from({ length: 8 }, (_, index) => (
            <ScreenParticle
              key={`wind-${index}`}
              kind="wind"
              index={index + 2}
              width={width}
              height={height}
              color={precipitationColor}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}

      {isFoggy ? (
        <View style={[styles.fogWash, { backgroundColor: theme.accent }]} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 3, overflow: "hidden" },
  particle: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  raindrop: {
    width: 1.5,
    height: 15,
    borderRadius: 2,
    transform: [{ rotate: "16deg" }],
  },
  snowflake: { width: 4, height: 4, borderRadius: 3 },
  star: { width: 3, height: 3, borderRadius: 2 },
  windStreak: { width: 32, height: 1, borderRadius: 2 },
  sunField: { position: "absolute" },
  sunRing: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  rayOrbit: { position: "absolute", left: 0, top: 0 },
  ray: {
    position: "absolute",
    top: 0,
    width: 4,
    borderRadius: 3,
    opacity: 0.13,
  },
  sunGlow: { position: "absolute" },
  moonGlow: { position: "absolute" },
  cloud: { position: "absolute", left: 0 },
  fogBand: {
    position: "absolute",
    left: "-15%",
    width: "130%",
    height: 64,
    opacity: 0.08,
    borderRadius: 40,
  },
  fogWash: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, opacity: 0.025 },
  lightningFlash: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
});
