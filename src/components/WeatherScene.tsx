import { Animated, Easing, StyleSheet, View } from "react-native";
import { useEffect, useRef } from "react";
import type { IconName } from "../types/weather";
import useReducedMotion from "../hooks/useReducedMotion";
import WeatherSymbol from "./WeatherSymbol";

type WeatherSceneType =
  | "sun"
  | "moon"
  | "cloud"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "storm";
type ParticleKind = "rain" | "snow" | "star" | "wind" | "mist" | "sparkle";

type Props = {
  icon: IconName;
  weatherCode?: number;
  isDay: boolean;
  windSpeed?: number;
  color: string;
};

const PARTICLE_POSITIONS = [
  { left: 10, top: 22 },
  { left: 29, top: 47 },
  { left: 48, top: 15 },
  { left: 68, top: 39 },
  { left: 87, top: 26 },
  { left: 20, top: 75 },
];

function getSceneType(
  weatherCode: number | undefined,
  isDay: boolean,
): WeatherSceneType {
  if (weatherCode === undefined) return isDay ? "sun" : "moon";
  if (weatherCode === 0) return isDay ? "sun" : "moon";
  if (weatherCode <= 3) {
    if (weatherCode === 3) return "cloud";
    return isDay ? "sun" : "moon";
  }
  if (weatherCode === 45 || weatherCode === 48) return "fog";
  if (weatherCode >= 51 && weatherCode <= 57) return "drizzle";
  if (
    (weatherCode >= 61 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82)
  )
    return "rain";
  if (
    (weatherCode >= 71 && weatherCode <= 77) ||
    (weatherCode >= 85 && weatherCode <= 86)
  )
    return "snow";
  if (weatherCode >= 95) return "storm";
  return "cloud";
}

function WeatherParticle({
  kind,
  index,
  color,
  reducedMotion,
  windSpeed,
}: {
  kind: ParticleKind;
  index: number;
  color: string;
  reducedMotion: boolean;
  windSpeed: number;
}) {
  const progress = useRef(new Animated.Value(0)).current;
  const position = PARTICLE_POSITIONS[index % PARTICLE_POSITIONS.length];
  const duration =
    kind === "rain"
      ? 850
      : kind === "snow"
        ? 2400
        : kind === "wind"
          ? Math.max(1100, 2500 - windSpeed * 24)
          : 2100;

  useEffect(() => {
    progress.setValue(0);
    if (reducedMotion) return undefined;

    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(index * 240),
        Animated.timing(progress, {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: false,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [duration, index, progress, reducedMotion]);

  const translateX =
    kind === "wind"
      ? progress.interpolate({ inputRange: [0, 1], outputRange: [-35, 75] })
      : kind === "snow"
        ? progress.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, index % 2 ? 11 : -11, 0],
          })
        : progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, kind === "rain" ? 13 : 3],
          });
  const translateY =
    kind === "rain"
      ? progress.interpolate({ inputRange: [0, 1], outputRange: [-18, 92] })
      : kind === "snow"
        ? progress.interpolate({ inputRange: [0, 1], outputRange: [-10, 65] })
        : kind === "mist"
          ? progress.interpolate({ inputRange: [0, 1], outputRange: [0, -7] })
          : progress.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, -4, 0],
            });
  const opacity =
    kind === "star" || kind === "sparkle"
      ? progress.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0.25, 1, 0.25],
        })
      : kind === "wind"
        ? progress.interpolate({
            inputRange: [0, 0.2, 0.8, 1],
            outputRange: [0, 0.65, 0.65, 0],
          })
        : kind === "mist"
          ? progress.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0.12, 0.35, 0.12],
            })
          : progress.interpolate({
              inputRange: [0, 0.15, 0.85, 1],
              outputRange: [0, 0.9, 0.9, 0],
            });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.particle,
        {
          left: position.left,
          top: position.top,
          opacity,
          transform: [{ translateX }, { translateY }],
        },
      ]}
    >
      {kind === "rain" ? (
        <View style={[styles.raindrop, { backgroundColor: color }]} />
      ) : null}
      {kind === "snow" ? (
        <View style={styles.snowflake}>
          <View
            style={[
              styles.snowflakeBar,
              styles.snowflakeVertical,
              { backgroundColor: color },
            ]}
          />
          <View style={[styles.snowflakeBar, { backgroundColor: color }]} />
        </View>
      ) : null}
      {kind === "star" || kind === "sparkle" ? (
        <View style={styles.twinkle}>
          <View
            style={[
              styles.twinkleBar,
              styles.twinkleVertical,
              { backgroundColor: color },
            ]}
          />
          <View
            style={[
              styles.twinkleBar,
              styles.twinkleDiagonal,
              { backgroundColor: color },
            ]}
          />
        </View>
      ) : null}
      {kind === "wind" ? (
        <View style={[styles.windStreak, { backgroundColor: color }]} />
      ) : null}
      {kind === "mist" ? (
        <View style={[styles.mistBand, { backgroundColor: color }]} />
      ) : null}
    </Animated.View>
  );
}

export default function WeatherScene({
  icon,
  weatherCode,
  isDay,
  windSpeed = 0,
  color,
}: Props) {
  const reducedMotion = useReducedMotion();
  const sceneType = getSceneType(weatherCode, isDay);
  const phase = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const windy = windSpeed >= 15;
  const particleKind: ParticleKind | null =
    sceneType === "rain" || sceneType === "storm"
      ? "rain"
      : sceneType === "drizzle"
        ? "rain"
        : sceneType === "snow"
          ? "snow"
          : sceneType === "fog"
            ? "mist"
            : sceneType === "moon"
              ? "star"
              : sceneType === "sun"
                ? "sparkle"
                : null;
  const particleCount =
    particleKind === "snow"
      ? 6
      : particleKind === "star"
        ? 4
        : particleKind
          ? 5
          : 0;
  const pulseOpacity = phase.interpolate({
    inputRange: [0, 1],
    outputRange: [0.12, 0.24],
  });
  const pulseScale = phase.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.08],
  });
  const iconRotation =
    sceneType === "sun"
      ? spin.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "360deg"],
        })
      : phase.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: ["-2deg", "2deg", "-2deg"],
        });
  const iconDrift = phase.interpolate({
    inputRange: [0, 1],
    outputRange: [-2, 2],
  });
  const stormFlash = phase.interpolate({
    inputRange: [0, 0.42, 0.46, 0.5, 1],
    outputRange: [0, 0, 0.65, 0, 0],
  });

  useEffect(() => {
    phase.setValue(0);
    spin.setValue(0);
    if (reducedMotion) return undefined;

    const drift = Animated.loop(
      Animated.sequence([
        Animated.timing(phase, {
          toValue: 1,
          duration: 2300,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(phase, {
          toValue: 0,
          duration: 2300,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ]),
    );
    drift.start();

    if (sceneType === "sun") {
      const sunRotation = Animated.loop(
        Animated.timing(spin, {
          toValue: 1,
          duration: 28000,
          easing: Easing.linear,
          useNativeDriver: false,
        }),
      );
      sunRotation.start();
      return () => {
        drift.stop();
        sunRotation.stop();
      };
    }

    return () => drift.stop();
  }, [phase, reducedMotion, sceneType, spin]);

  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={styles.scene}
    >
      {sceneType === "sun" || sceneType === "moon" ? (
        <Animated.View
          style={[
            styles.glow,
            {
              backgroundColor: color,
              opacity: pulseOpacity,
              transform: [{ scale: pulseScale }],
            },
          ]}
        />
      ) : null}
      {sceneType === "storm" ? (
        <Animated.View
          style={[
            styles.flash,
            { backgroundColor: color, opacity: stormFlash },
          ]}
        />
      ) : null}

      {particleKind
        ? Array.from({ length: particleCount }, (_, index) => (
            <WeatherParticle
              key={`${particleKind}-${index}`}
              kind={particleKind}
              index={index}
              color={color}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}
      {windy
        ? Array.from({ length: 3 }, (_, index) => (
            <WeatherParticle
              key={`wind-${index}`}
              kind="wind"
              index={index + 2}
              color={color}
              reducedMotion={reducedMotion}
              windSpeed={windSpeed}
            />
          ))
        : null}

      <Animated.View
        style={[
          styles.weatherIcon,
          {
            transform: [
              { translateX: iconDrift },
              {
                translateY: iconDrift.interpolate({
                  inputRange: [-2, 2],
                  outputRange: [2, -2],
                }),
              },
              { rotate: iconRotation },
            ],
          },
        ]}
      >
        <WeatherSymbol name={icon} size={68} color={color} strokeWidth={1.45} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    width: "100%",
    height: "100%",
    position: "relative",
    overflow: "hidden",
  },
  glow: {
    position: "absolute",
    width: 88,
    height: 88,
    left: 8,
    top: 12,
    borderRadius: 44,
  },
  flash: {
    position: "absolute",
    width: 76,
    height: 76,
    left: 15,
    top: 18,
    borderRadius: 38,
  },
  particle: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  raindrop: {
    width: 2,
    height: 9,
    borderRadius: 2,
    transform: [{ rotate: "18deg" }],
  },
  snowflake: {
    width: 8,
    height: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  snowflakeBar: {
    position: "absolute",
    width: 8,
    height: 1.5,
    borderRadius: 1,
  },
  snowflakeVertical: { transform: [{ rotate: "90deg" }] },
  twinkle: { width: 8, height: 8, alignItems: "center", justifyContent: "center" },
  twinkleBar: { position: "absolute", width: 1.5, height: 8, borderRadius: 2 },
  twinkleVertical: {},
  twinkleDiagonal: { transform: [{ rotate: "45deg" }] },
  windStreak: { width: 16, height: 1.5, borderRadius: 2 },
  mistBand: { width: 22, height: 3, borderRadius: 2 },
  weatherIcon: {
    position: "absolute",
    left: 18,
    top: 22,
    width: 68,
    height: 68,
    alignItems: "center",
    justifyContent: "center",
  },
});
