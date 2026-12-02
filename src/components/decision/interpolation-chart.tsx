import { Text } from '@/src/components/ui/text';
import { ClimateColors, Colors, ForecastColors } from '@/src/constants/colors';
import { useCopy } from '@/src/i18n/LanguageContext';
import type { InterpolationChartData, InterpolationSeries } from '@/src/rcda/summary';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { formatPeso } from './decision-tree';

const HEIGHT = 160;
const Y_AXIS_WIDTH = 56;
const PAD_X = 10;
const PAD_Y = 12;
const X_LABEL_WIDTH = 28;
const BUBBLE_GAP = 10;
const X_TICKS = [1, 25, 50, 75, 100];

const OPTION_COLORS = [Colors.accent, ForecastColors.wet] as const;

const STRIPE_BANDS = [
  { label: 'P10', color: ClimateColors.driest },
  { label: 'P33', color: ClimateColors.below_ave },
  { label: 'P50', color: ClimateColors.average },
  { label: 'P67', color: ForecastColors.average },
  { label: 'P90', color: ClimateColors.above_ave },
  { label: 'P100', color: ForecastColors.wet },
] as const;

interface YScale {
  min: number;
  max: number;
  ticks: number[];
}

interface Props {
  data: InterpolationChartData;
  optionNames: string[];
  showNormal: boolean;
}

function niceStep(roughStep: number): number {
  if (roughStep <= 0) return 1;
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  if (norm <= 1) return mag;
  if (norm <= 2) return 2 * mag;
  if (norm <= 2.5) return 2.5 * mag;
  if (norm <= 5) return 5 * mag;
  return 10 * mag;
}

function buildYScale(values: number[]): YScale {
  const rawMin = Math.min(0, ...values);
  const rawMax = Math.max(0, ...values);
  if (rawMin === 0 && rawMax === 0) return { min: -1000, max: 1000, ticks: [-1000, 0, 1000] };

  const step = niceStep((rawMax - rawMin) / 4);
  const min = Math.floor(rawMin / step) * step;
  const max = Math.ceil(rawMax / step) * step;
  const count = Math.round((max - min) / step);
  const ticks: number[] = [];
  for (let i = 0; i <= count; i++) {
    const v = min + i * step;
    ticks.push(Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(10)));
  }
  return { min, max, ticks };
}

function formatCompactPeso(value: number): string {
  if (value === 0) return '₱0';
  const sign = value < 0 ? '−' : '';
  const abs = Math.abs(value);
  if (abs >= 1_000_000) {
    const m = abs / 1_000_000;
    return `${sign}₱${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    const k = abs / 1_000;
    return `${sign}₱${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `${sign}₱${Math.round(abs)}`;
}

function bandIndexForPercentile(pct: number, thresholds: number[]): number {
  for (let j = 1; j < thresholds.length; j++) {
    if (j === 1 ? pct <= thresholds[j] : pct > thresholds[j - 1] && pct <= thresholds[j]) {
      return j - 1;
    }
  }
  return -1;
}

function buildLinePath(xs: number[], ys: number[]): string {
  if (xs.length === 0) return '';
  let d = `M ${xs[0].toFixed(2)} ${ys[0].toFixed(2)}`;
  for (let i = 1; i < xs.length; i++) {
    d += ` L ${xs[i].toFixed(2)} ${ys[i].toFixed(2)}`;
  }
  return d;
}

const StaticPlotLayer = React.memo(function StaticPlotLayer({
  plotWidth,
  ticks,
  stripeCeiling,
  series,
  min,
  max,
}: {
  plotWidth: number;
  ticks: number[];
  stripeCeiling: number;
  series: InterpolationSeries;
  min: number;
  max: number;
}) {
  const innerW = Math.max(plotWidth - PAD_X * 2, 0);
  const innerH = HEIGHT - PAD_Y * 2;
  const xForPct = (pct: number) => PAD_X + ((pct - 1) / 99) * innerW;
  const yFor = (val: number) => PAD_Y + ((max - val) / (max - min)) * innerH;
  const zeroY = yFor(0);
  const topY = yFor(stripeCeiling);

  const { stripes, pathA, pathB } = useMemo(() => {
    const xs: number[] = [];
    const ysA: number[] = [];
    const ysB: number[] = [];
    const stripeItems: { pct: number; x: number; color: string }[] = [];

    for (let i = 0; i < series.points.length; i++) {
      const pct = i + 1;
      const x = xForPct(pct);
      xs.push(x);
      ysA.push(yFor(series.points[i][0]));
      ysB.push(yFor(series.points[i][1]));

      if (stripeCeiling > 0) {
        const band = bandIndexForPercentile(pct, series.thresholds);
        if (band >= 0 && band < STRIPE_BANDS.length) {
          stripeItems.push({ pct, x, color: STRIPE_BANDS[band].color });
        }
      }
    }

    return {
      stripes: stripeItems,
      pathA: buildLinePath(xs, ysA),
      pathB: buildLinePath(xs, ysB),
    };
  }, [series, plotWidth, min, max, stripeCeiling]);

  return (
    <>
      {/* Thin 40%-opacity vertical climatology stripes from ₱0 up to 1.2×max */}
      {stripes.map(st => (
        <Line
          key={`st-${st.pct}`}
          x1={st.x}
          y1={zeroY}
          x2={st.x}
          y2={topY}
          stroke={st.color}
          strokeWidth={1}
          strokeOpacity={0.4}
        />
      ))}

      {/* Horizontal gridlines + emphasized zero baseline */}
      {ticks.map(t => (
        <Line
          key={`h-${t}`}
          x1={PAD_X}
          y1={yFor(t)}
          x2={plotWidth - PAD_X}
          y2={yFor(t)}
          stroke={t === 0 ? Colors.borderStrong : Colors.divider}
          strokeWidth={t === 0 ? 1.5 : 1}
        />
      ))}

      {/* Subtle white halo behind lines so green & blue stay crisp over matching stripes */}
      <Path d={pathA} stroke={Colors.surface} strokeWidth={3.6} strokeOpacity={0.75} fill="none" strokeLinejoin="round" />
      <Path d={pathB} stroke={Colors.surface} strokeWidth={3.6} strokeOpacity={0.75} fill="none" strokeLinejoin="round" />

      {/* 100-point profit curves */}
      <Path d={pathA} stroke={OPTION_COLORS[0]} strokeWidth={2.2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <Path d={pathB} stroke={OPTION_COLORS[1]} strokeWidth={2.2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </>
  );
});

function InterpolationPlot({
  series,
  optionNames,
  caption,
  scale,
  stripeCeiling,
}: {
  series: InterpolationSeries;
  optionNames: string[];
  caption: string;
  scale: YScale;
  stripeCeiling: number;
}) {
  const { resultCopy: copy } = useCopy();
  const [plotWidth, setPlotWidth] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [bubbleSize, setBubbleSize] = useState({ width: 0, height: 0 });
  const { min, max, ticks } = scale;

  useEffect(() => {
    setSelectedIdx(null);
  }, [series]);

  const innerW = Math.max(plotWidth - PAD_X * 2, 0);
  const innerH = HEIGHT - PAD_Y * 2;
  const xForPct = (pct: number) => PAD_X + ((pct - 1) / 99) * innerW;
  const yFor = (val: number) => PAD_Y + ((max - val) / (max - min)) * innerH;

  const onPlotLayout = (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    if (w !== plotWidth) setPlotWidth(w);
  };

  const onPressPlot = (e: GestureResponderEvent) => {
    if (innerW <= 0 || series.points.length === 0) return;
    const ratio = (e.nativeEvent.locationX - PAD_X) / innerW;
    const idx = Math.min(
      series.points.length - 1,
      Math.max(0, Math.round(ratio * (series.points.length - 1))),
    );
    setSelectedIdx(prev => (prev === idx ? null : idx));
  };

  const sel = selectedIdx !== null && series.points[selectedIdx]
    ? {
        pct: selectedIdx + 1,
        x: xForPct(selectedIdx + 1),
        valA: series.points[selectedIdx][0],
        valB: series.points[selectedIdx][1],
        yA: yFor(series.points[selectedIdx][0]),
        yB: yFor(series.points[selectedIdx][1]),
      }
    : undefined;

  const topDotY = sel ? Math.min(sel.yA, sel.yB) : 0;
  const bottomDotY = sel ? Math.max(sel.yA, sel.yB) : 0;
  const bubbleTop = sel
    ? topDotY - bubbleSize.height - BUBBLE_GAP >= 0
      ? topDotY - bubbleSize.height - BUBBLE_GAP
      : Math.min(bottomDotY + BUBBLE_GAP, Math.max(HEIGHT - bubbleSize.height, 0))
    : 0;
  const bubbleLeft = sel
    ? Math.min(Math.max(sel.x - bubbleSize.width / 2, 0), Math.max(plotWidth - bubbleSize.width, 0))
    : 0;

  return (
    <View>
      <View style={s.groupCaption}>
        <Text style={s.groupCaptionText}>{caption}</Text>
      </View>

      <View style={s.chartRow}>
        <View style={[s.yAxis, { height: HEIGHT }]} pointerEvents="none">
          {ticks.map(t => (
            <Text
              key={t}
              numberOfLines={1}
              style={[s.yLabel, t === 0 && s.yLabelZero, { top: yFor(t) - 7 }]}
            >
              {formatCompactPeso(t)}
            </Text>
          ))}
        </View>

        <View style={s.plotWrap}>
          <Pressable
            onPress={onPressPlot}
            onLayout={onPlotLayout}
            style={{ height: HEIGHT }}
            accessible
            accessibilityRole="image"
            accessibilityLabel={`${caption}. ${optionNames[0]} and ${optionNames[1]} across 100 percentiles.`}
            accessibilityHint={copy.interpolationA11yLabel(caption, optionNames[0], optionNames[1])}
          >
            {plotWidth > 0 && (
              <Svg width={plotWidth} height={HEIGHT}>
                <StaticPlotLayer
                  plotWidth={plotWidth}
                  ticks={ticks}
                  stripeCeiling={stripeCeiling}
                  series={series}
                  min={min}
                  max={max}
                />

                {sel && (
                  <>
                    <Line
                      x1={sel.x}
                      y1={PAD_Y}
                      x2={sel.x}
                      y2={HEIGHT - PAD_Y}
                      stroke={Colors.ink}
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />
                    <Circle
                      cx={sel.x}
                      cy={sel.yA}
                      r={4.5}
                      fill={OPTION_COLORS[0]}
                      stroke={Colors.surface}
                      strokeWidth={2}
                    />
                    <Circle
                      cx={sel.x}
                      cy={sel.yB}
                      r={4.5}
                      fill={OPTION_COLORS[1]}
                      stroke={Colors.surface}
                      strokeWidth={2}
                    />
                  </>
                )}
              </Svg>
            )}
          </Pressable>

          {sel && (
            <View
              pointerEvents="none"
              onLayout={e => {
                const { width, height } = e.nativeEvent.layout;
                if (Math.round(width) !== bubbleSize.width || Math.round(height) !== bubbleSize.height) {
                  setBubbleSize({ width: Math.round(width), height: Math.round(height) });
                }
              }}
              style={[
                s.bubble,
                {
                  left: bubbleLeft,
                  top: bubbleTop,
                  opacity: bubbleSize.width ? 1 : 0,
                },
              ]}
            >
              <Text style={s.bubbleHeader} numberOfLines={1}>
                {copy.profitChartPoint(sel.pct)}
              </Text>
              <View style={s.bubbleRow}>
                <View style={[s.bubbleDot, { backgroundColor: OPTION_COLORS[0] }]} />
                <Text style={s.bubbleText} numberOfLines={1}>
                  {optionNames[0]}: {formatPeso(sel.valA)}
                </Text>
              </View>
              <View style={s.bubbleRow}>
                <View style={[s.bubbleDot, { backgroundColor: OPTION_COLORS[1] }]} />
                <Text style={s.bubbleText} numberOfLines={1}>
                  {optionNames[1]}: {formatPeso(sel.valB)}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      <View style={s.xAxisRow}>
        {plotWidth > 0 &&
          X_TICKS.map(t => (
            <Text key={t} style={[s.xLabel, { left: xForPct(t) - X_LABEL_WIDTH / 2 }]}>
              {t}
            </Text>
          ))}
      </View>
      <Text style={s.xAxisCaption}>{copy.profitChartXAxis}</Text>
    </View>
  );
}

export function InterpolationChart({ data, optionNames, showNormal }: Props) {
  const { resultCopy: copy } = useCopy();

  const { scale, stripeCeiling } = useMemo(() => {
    const activePoints = showNormal
      ? [...data.forecast.points, ...data.normal.points]
      : data.forecast.points;

    if (activePoints.length === 0) {
      return { scale: buildYScale([0]), stripeCeiling: 0 };
    }

    const flatValues = activePoints.flatMap(([a, b]) => [a, b]);
    const maxProfit = Math.max(...flatValues);
    const ceiling = maxProfit > 0 ? maxProfit * 1.2 : 0;

    return {
      scale: buildYScale([...flatValues, ceiling]),
      stripeCeiling: ceiling,
    };
  }, [data, showNormal]);

  if (data.forecast.points.length === 0) return null;

  return (
    <View>
      <Text style={s.title}>{copy.interpolationTitle}</Text>
      <Text style={s.description}>{copy.interpolationDesc}</Text>

      <View style={s.chartFrame}>
        <Text style={s.yAxisCaption}>{copy.interpolationYAxis}</Text>

        <View style={s.plots}>
          <InterpolationPlot
            series={data.forecast}
            optionNames={optionNames}
            caption={showNormal ? copy.earningsForecast : copy.earningsSameAsNormal}
            scale={scale}
            stripeCeiling={stripeCeiling}
          />
          {showNormal && data.normal.points.length > 0 && (
            <InterpolationPlot
              series={data.normal}
              optionNames={optionNames}
              caption={copy.earningsNormal}
              scale={scale}
              stripeCeiling={stripeCeiling}
            />
          )}
        </View>
      </View>

      {/* Option line legend */}
      <View style={s.legendRow}>
        {optionNames.slice(0, 2).map((name, i) => (
          <View key={name} style={s.legendItem}>
            <View style={[s.legendLine, { backgroundColor: OPTION_COLORS[i] }]} />
            <Text style={s.legendText}>{name}</Text>
          </View>
        ))}
      </View>

      {/* Climatology stripe legend */}
      <View style={s.bandLegendRow}>
        {STRIPE_BANDS.map(band => (
          <View key={band.label} style={s.bandItem}>
            <View style={[s.bandSwatch, { backgroundColor: band.color }]} />
            <Text style={s.bandText}>{band.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 15, fontWeight: '800', color: Colors.ink, marginBottom: 6 },
  description: { fontSize: 12, lineHeight: 20, color: Colors.inkMuted, marginBottom: 14 },

  chartFrame: { width: '80%', alignSelf: 'center' },
  yAxisCaption: { fontSize: 10, fontWeight: '600', color: Colors.inkSoft, marginBottom: 12 },

  plots: { gap: 22 },
  groupCaption: {
    alignSelf: 'center',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 12,
  },
  groupCaptionText: { fontSize: 12, fontWeight: '700', color: Colors.inkSoft, textAlign: 'center' },

  chartRow: { flexDirection: 'row', alignItems: 'flex-start' },
  yAxis: { width: Y_AXIS_WIDTH, position: 'relative' },
  yLabel: {
    position: 'absolute',
    right: 6,
    fontSize: 10,
    color: Colors.inkFaint,
    fontVariant: ['tabular-nums'],
  },
  yLabelZero: { fontWeight: '700', color: Colors.inkSoft },

  plotWrap: { flex: 1, position: 'relative' },

  bubble: {
    position: 'absolute',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.ink,
    gap: 2,
    maxWidth: 190,
  },
  bubbleHeader: { fontSize: 10, fontWeight: '700', color: Colors.onDarkSoft },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  bubbleDot: { width: 7, height: 7, borderRadius: 999 },
  bubbleText: { fontSize: 11, fontWeight: '700', color: Colors.onDark, fontVariant: ['tabular-nums'], flexShrink: 1 },

  xAxisRow: { height: 16, marginLeft: Y_AXIS_WIDTH, marginTop: 4, position: 'relative' },
  xLabel: {
    position: 'absolute',
    width: X_LABEL_WIDTH,
    textAlign: 'center',
    fontSize: 10,
    color: Colors.inkFaint,
    fontVariant: ['tabular-nums'],
  },
  xAxisCaption: {
    marginLeft: Y_AXIS_WIDTH,
    marginTop: 4,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: Colors.inkSoft,
  },

  legendRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16, marginTop: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendLine: { width: 14, height: 3, borderRadius: 999 },
  legendText: { fontSize: 12, fontWeight: '600', color: Colors.inkMuted },

  bandLegendRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 10 },
  bandItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bandSwatch: { width: 8, height: 10, borderRadius: 2, opacity: 0.4 },
  bandText: { fontSize: 11, color: Colors.inkFaint },
});