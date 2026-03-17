// =============================================================================
// RadarChart - 7-axis radar chart using react-native-svg
// =============================================================================

import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Polygon, Line, Text as SvgText } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

interface RadarDataPoint {
  label: string;
  value: number; // 0-100
  color: string;
}

interface RadarChartProps {
  data: RadarDataPoint[];
  size?: number;
}

const GRID_LEVELS = [33, 66, 100];
const LABEL_OFFSET = 20;

/** Compute the (x, y) coordinate for a given axis index, value, and chart parameters. */
function getPoint(
  index: number,
  value: number,
  total: number,
  cx: number,
  cy: number,
  radius: number,
): [number, number] {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = (value / 100) * radius;
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

function polygonPoints(
  values: number[],
  total: number,
  cx: number,
  cy: number,
  radius: number,
): string {
  return values
    .map((v, i) => {
      const [x, y] = getPoint(i, v, total, cx, cy, radius);
      return `${x},${y}`;
    })
    .join(' ');
}

const RadarChart: React.FC<RadarChartProps> = ({ data, size = 280 }) => {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - LABEL_OFFSET - 10;
  const total = data.length;

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => {
    const scaledValues = data.map((d) => d.value * progress.value);
    const points = scaledValues
      .map((v, i) => {
        const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
        const r = (v / 100) * radius;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `${x},${y}`;
      })
      .join(' ');
    return { points };
  });

  // Grid polygons
  const gridPolygons = GRID_LEVELS.map((level) => {
    const pts = Array.from({ length: total }, (_, i) =>
      getPoint(i, level, total, cx, cy, radius),
    );
    return pts.map(([x, y]) => `${x},${y}`).join(' ');
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {/* Grid lines */}
        {gridPolygons.map((pts, i) => (
          <Polygon
            key={`grid-${i}`}
            points={pts}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={1}
          />
        ))}

        {/* Axis lines */}
        {data.map((_, i) => {
          const [x, y] = getPoint(i, 100, total, cx, cy, radius);
          return (
            <Line
              key={`axis-${i}`}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={1}
            />
          );
        })}

        {/* Data polygon */}
        <AnimatedPolygon
          animatedProps={animatedProps}
          fill="rgba(167,139,250,0.2)"
          stroke="#a78bfa"
          strokeWidth={2}
        />

        {/* Labels */}
        {data.map((d, i) => {
          const [x, y] = getPoint(i, 100, total, cx, cy, radius + LABEL_OFFSET);
          return (
            <SvgText
              key={`label-${i}`}
              x={x}
              y={y}
              fill={d.color}
              fontSize={11}
              fontWeight="600"
              textAnchor="middle"
              alignmentBaseline="central"
            >
              {d.label}
            </SvgText>
          );
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default RadarChart;
