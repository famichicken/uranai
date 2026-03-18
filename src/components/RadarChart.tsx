import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';
import { CATEGORIES } from '../types/palm';

interface RadarChartProps {
  scores: number[];
  size?: number;
}

const AXIS_COUNT = 7;
const GRID_LEVELS = 4;

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleIndex: number,
  total: number
): { x: number; y: number } {
  const angle = (Math.PI * 2 * angleIndex) / total - Math.PI / 2;
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
}

export function RadarChart({ scores, size = 280 }: RadarChartProps) {
  const center = size / 2;
  const maxRadius = size / 2 - 40;

  const gridPolygons = Array.from({ length: GRID_LEVELS }, (_, level) => {
    const radius = (maxRadius * (level + 1)) / GRID_LEVELS;
    const points = Array.from({ length: AXIS_COUNT }, (_, i) =>
      polarToCartesian(center, center, radius, i, AXIS_COUNT)
    );
    return points.map((p) => `${p.x},${p.y}`).join(' ');
  });

  const axisLines = Array.from({ length: AXIS_COUNT }, (_, i) =>
    polarToCartesian(center, center, maxRadius, i, AXIS_COUNT)
  );

  const dataPoints = scores.map((score, i) => {
    const radius = (maxRadius * score) / 100;
    return polarToCartesian(center, center, radius, i, AXIS_COUNT);
  });
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const labels = CATEGORIES.map((cat, i) => {
    const pos = polarToCartesian(center, center, maxRadius + 22, i, AXIS_COUNT);
    return { ...pos, icon: cat.icon, color: cat.color };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {gridPolygons.map((points, i) => (
          <Polygon
            key={`grid-${i}`}
            points={points}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={0.5}
          />
        ))}

        {axisLines.map((end, i) => (
          <Line
            key={`axis-${i}`}
            x1={center}
            y1={center}
            x2={end.x}
            y2={end.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={0.5}
          />
        ))}

        <Polygon
          points={dataPolygon}
          fill="rgba(167, 139, 250, 0.2)"
          stroke="#a78bfa"
          strokeWidth={2}
        />

        {dataPoints.map((point, i) => (
          <Circle
            key={`point-${i}`}
            cx={point.x}
            cy={point.y}
            r={4}
            fill={CATEGORIES[i].color}
            stroke="#fff"
            strokeWidth={1}
          />
        ))}

        {labels.map((label, i) => (
          <SvgText
            key={`label-${i}`}
            x={label.x}
            y={label.y}
            fontSize={14}
            fill={label.color}
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {label.icon}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
