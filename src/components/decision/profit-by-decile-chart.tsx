import { Text } from '@/src/components/ui/text';
import { Colors } from '@/src/constants/colors';
import { useCopy } from '@/src/i18n/LanguageContext';
import type { DecileDiffPoint } from '@/src/rcda/summary';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { formatPeso } from './decision-tree';

const HEIGHT = 100;
const Y_AXIS_WIDTH = 56;
const PAD_X = 10;
const PAD_Y = 10;
const X_LABEL_WIDTH = 28;
const BUBBLE_HEIGHT = 30;
const BUBBLE_GAP = 10;
const X_TICKS = [0, 25, 50, 75, 100];

type XKey = 'normalX' | 'forecastX';
interface YScale { min: number; max: number; ticks: number[] }

interface Props {
  points: DecileDiffPoint[];
  optionNames: string[];
  recommendedOption: number | null;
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

function formatSignedPeso(value: number): string {
  if (value === 0) return formatPeso(0);
  return `${value > 0 ? '+' : '−'}${formatPeso(Math.abs(value))}`;
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={s.legendItem}>
      <View style={[s.legendDot, { backgroundColor: color }]} />
      <Text style={s.legendText}>{label}</Text>
    </View>
  );
}

function ProfitPlot({ points, xKey, caption, scale, recommendedOption }: {
  points: DecileDiffPoint[];
  xKey: XKey;
  caption: string;
  scale: YScale;
  recommendedOption: number | null;
}) {
  const { resultCopy: copy } = useCopy();
  const [plotWidth, setPlotWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [bubbleWidth, setBubbleWidth] = useState(0);
  const { min, max, ticks } = scale;

  useEffect(() => {
    setSelected(null);
  }, [points]);

  const innerW = Math.max(plotWidth - PAD_X * 2, 0);
  const innerH = HEIGHT - PAD_Y * 2;
  const xFor = (pct: number) => PAD_X + (pct / 100) * innerW;
  const yFor = (val: number) => PAD_Y + ((max - val) / (max - min)) * innerH;
  const zeroY = yFor(0);

  const coords = points.map(p => ({ pct: p[xKey], difference: p.difference, x: xFor(p[xKey]), y: yFor(p.difference) }));

  const dotColor = (diff: number) => {
    if (recommendedOption === null || diff === 0) return Colors.inkSoft;
    const recommendedAhead = recommendedOption === 1 ? diff > 0 : diff < 0;
    return recommendedAhead ? Colors.accent : Colors.danger;
  };

  const onPlotLayout = (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    if (w !== plotWidth) setPlotWidth(w);
  };

  const onPressPlot = (e: GestureResponderEvent) => {
    const tapX = e.nativeEvent.locationX;
    let nearest = 0;
    let best = Infinity;
    coords.forEach((c, i) => {
      const d = Math.abs(c.x - tapX);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setSelected(prev => (prev === nearest ? null : nearest));
  };

  const sel = selected !== null ? coords[selected] : undefined;
  const bubbleAbove = sel ? sel.y - BUBBLE_HEIGHT - BUBBLE_GAP >= 0 : true;
  const bubbleLeft = sel
    ? Math.min(Math.max(sel.x - bubbleWidth / 2, 0), Math.max(plotWidth - bubbleWidth, 0))
    : 0;

  const a11yData = coords.map(c => `${Math.round(c.pct)}%: ${formatSignedPeso(c.difference)}`).join('; ');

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
            accessibilityLabel={`${caption}. ${a11yData}`}
            accessibilityHint={copy.profitChartA11yHint}
          >
            {plotWidth > 0 && (
              <Svg width={plotWidth} height={HEIGHT}>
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

                {X_TICKS.map(t => (
                  <Line
                    key={`v-${t}`}
                    x1={xFor(t)}
                    y1={PAD_Y}
                    x2={xFor(t)}
                    y2={HEIGHT - PAD_Y}
                    stroke={Colors.divider}
                    strokeWidth={1}
                    strokeOpacity={0.7}
                  />
                ))}

                {sel && (
                  <Line
                    x1={sel.x}
                    y1={sel.y}
                    x2={sel.x}
                    y2={zeroY}
                    stroke={Colors.borderStrong}
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                )}

                {coords.map((c, i) => (
                  <Circle
                    key={i}
                    cx={c.x}
                    cy={c.y}
                    r={i === selected ? 6.5 : 5}
                    fill={dotColor(c.difference)}
                    stroke={i === selected ? Colors.ink : Colors.surface}
                    strokeWidth={i === selected ? 2.5 : 1.5}
                  />
                ))}
              </Svg>
            )}
          </Pressable>

          {sel && (
            <View
              pointerEvents="none"
              onLayout={e => setBubbleWidth(Math.round(e.nativeEvent.layout.width))}
              style={[
                s.bubble,
                {
                  left: bubbleLeft,
                  top: bubbleAbove ? sel.y - BUBBLE_HEIGHT - BUBBLE_GAP : sel.y + BUBBLE_GAP + 4,
                  opacity: bubbleWidth ? 1 : 0,
                },
              ]}
            >
              <Text style={s.bubbleText} numberOfLines={1}>
                {copy.profitChartPoint(Math.round(sel.pct))} · {formatSignedPeso(sel.difference)}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={s.xAxisRow}>
        {plotWidth > 0 &&
          X_TICKS.map(t => (
            <Text key={t} style={[s.xLabel, { left: xFor(t) - X_LABEL_WIDTH / 2 }]}>
              {t}
            </Text>
          ))}
      </View>
      <Text style={s.xAxisCaption}>{copy.profitChartXAxis}</Text>
    </View>
  );
}

export function ProfitByDecileChart({ points, optionNames, recommendedOption, showNormal }: Props) {
  const { resultCopy: copy } = useCopy();
  const scale = useMemo(() => buildYScale(points.map(p => p.difference)), [points]);

  if (points.length === 0) return null;

  const [opt1, opt2] = optionNames;

  return (
    <View>
      <Text style={s.title}>{copy.profitChartTitle}</Text>
      <Text style={s.description}>{copy.profitChartDesc(opt2, opt1)}</Text>

      <View style={s.chartFrame}>
        <Text style={s.yAxisCaption}>{copy.profitChartYAxis(opt2, opt1)}</Text>

        <View style={s.plots}>
          <ProfitPlot
            points={points}
            xKey="forecastX"
            caption={showNormal ? copy.earningsForecast : copy.earningsSameAsNormal}
            scale={scale}
            recommendedOption={recommendedOption}
          />
          {showNormal && (
            <ProfitPlot
              points={points}
              xKey="normalX"
              caption={copy.earningsNormal}
              scale={scale}
              recommendedOption={recommendedOption}
            />
          )}
        </View>
      </View>

      {recommendedOption !== null && (
        <View style={s.legendRow}>
          <LegendItem color={Colors.accent} label={copy.profitChartBetter(optionNames[recommendedOption])} />
          <LegendItem color={Colors.danger} label={copy.profitChartBetter(optionNames[1 - recommendedOption])} />
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 15, fontWeight: '800', color: Colors.ink, marginBottom: 6 },
  description: { fontSize: 12, lineHeight: 20, color: Colors.inkMuted, marginBottom: 14 },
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
    minHeight: BUBBLE_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: Colors.ink,
  },
  bubbleText: { fontSize: 12, fontWeight: '700', color: Colors.onDark, fontVariant: ['tabular-nums'] },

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

  legendRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginTop: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 999 },
  legendText: { fontSize: 12, color: Colors.inkMuted },
  chartFrame: { width: '80%', alignSelf: 'center' },
});
