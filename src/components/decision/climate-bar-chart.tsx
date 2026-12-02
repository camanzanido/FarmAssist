import { Text } from '@/src/components/ui/text';
import { Colors, ForecastColors } from '@/src/constants/colors';
import { useCopy } from '@/src/i18n/LanguageContext';
import type { ClimateBarChartData, ClimateBarDistribution } from '@/src/rcda/summary';
import React, { useId, useState } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import Svg, { ClipPath, Defs, G, Line, Rect } from 'react-native-svg';

const BAR_AREA_HEIGHT = 34;
const BAR_HEIGHT = 18;
const BAR_Y = (BAR_AREA_HEIGHT - BAR_HEIGHT) / 2;
const BAR_RADIUS = 6;
const PAD_X = 10;
const X_LABEL_WIDTH = 34;
const BUBBLE_HEIGHT = 26;
const NOTCH_WIDTH_PCT = 2;
const TICKS_WIDE = [0, 20, 40, 60, 80, 100];
const TICKS_NARROW = [0, 25, 50, 75, 100];

const TERCILES = [
  { key: 'dry', color: ForecastColors.dry },
  { key: 'average', color: ForecastColors.average },
  { key: 'wet', color: ForecastColors.wet },
] as const;

interface Props {
  data: ClimateBarChartData;
  showNormal: boolean;
}

function buildRanges({ terciles, segments: widths }: ClimateBarDistribution) {
  let cursor = 0;
  const ranges = TERCILES.map((t, index) => {
    const value = Math.max(0, terciles[index] ?? 0);
    const start = cursor;
    cursor += value;
    return { ...t, index, value, start, end: cursor, mid: start + value / 2 };
  });

  let segCursor = 0;
  const segments = widths.flatMap((width, i) => {
    const seg = {
      id: `${i}`,
      r: ranges[Math.floor(i / 3)],
      isCenter: i % 3 === 1,
      start: segCursor,
      width,
    };
    segCursor += width;
    return width > 0 ? [seg] : [];
  });

  return { ranges, segments, total: cursor || 100 };
}

function formatPct(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}%`;
}

function ClimateBarPlot({ distribution, caption }: { distribution: ClimateBarDistribution; caption: string }) {
  const { resultCopy: copy } = useCopy();
  const [plotWidth, setPlotWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [bubbleWidth, setBubbleWidth] = useState(0);
  const clipId = `climate-bar-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  const { ranges, segments, total } = buildRanges(distribution);
  const innerW = Math.max(plotWidth - PAD_X * 2, 0);
  const wFor = (pct: number) => (pct / total) * innerW;
  const xFor = (pct: number) => PAD_X + wFor(pct);

  const ticks = plotWidth < 210 ? TICKS_NARROW : TICKS_WIDE;
  const sel = selected !== null ? segments[selected] : undefined;
  const selStart = sel?.start ?? 0;
  const selEnd = sel ? sel.start + sel.width : 0;
  const bubbleLeft = sel
    ? Math.min(
        Math.max(xFor((selStart + selEnd) / 2) - bubbleWidth / 2, 0),
        Math.max(plotWidth - bubbleWidth, 0)
      )
    : 0;

  const onPlotLayout = (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    if (w !== plotWidth) setPlotWidth(w);
  };

  const onPressBar = (e: GestureResponderEvent) => {
    if (innerW <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.nativeEvent.locationX - PAD_X) / innerW));
    const pct = ratio * total;
    const idx = segments.findIndex(seg => pct <= seg.start + seg.width);
    if (idx >= 0) setSelected(prev => (prev === idx ? null : idx));
  };

  const a11ySummary = ranges
    .map(r => `${copy.normalYearLegend[r.key]} ${formatPct(r.value)}`)
    .join(', ');

  return (
    <View>
      <View style={s.groupCaption}>
        <Text style={s.groupCaptionText}>{caption}</Text>
      </View>

      <View style={s.plotWrap} onLayout={onPlotLayout}>
        <Pressable
          onPress={onPressBar}
          style={s.barArea}
          accessible
          accessibilityRole="button"
          accessibilityLabel={`${caption}. ${a11ySummary}.`}
          accessibilityHint={copy.climateBarA11yHint}
        >
          {plotWidth > 0 && (
            <Svg width={plotWidth} height={BAR_AREA_HEIGHT}>
              <Defs>
                <ClipPath id={clipId}>
                  <Rect x={PAD_X} y={BAR_Y} width={innerW} height={BAR_HEIGHT} rx={BAR_RADIUS} ry={BAR_RADIUS} />
                </ClipPath>
              </Defs>

              {ticks.map(t => (
                <Line
                  key={t}
                  x1={xFor(t)}
                  y1={2}
                  x2={xFor(t)}
                  y2={BAR_AREA_HEIGHT - 2}
                  stroke={Colors.divider}
                  strokeWidth={1}
                />
              ))}

              <G clipPath={`url(#${clipId})`}>
                {segments.map((seg, i) => (
                  <G key={seg.id} opacity={sel && selected !== i ? 0.35 : 1}>
                    <Rect x={xFor(seg.start)} y={BAR_Y} width={wFor(seg.width)} height={BAR_HEIGHT} fill={seg.r.color} />
                    {seg.isCenter && (
                      <Rect
                        x={xFor(seg.start)}
                        y={BAR_Y}
                        width={wFor(seg.width)}
                        height={BAR_HEIGHT}
                        fill={Colors.surface}
                        fillOpacity={0.55}
                      />
                    )}
                  </G>
                ))}
              </G>

             {sel && (
                <Line
                  x1={xFor(selStart)}
                  y1={BAR_Y + BAR_HEIGHT + 3}
                  x2={xFor(selEnd)}
                  y2={BAR_Y + BAR_HEIGHT + 3}
                  stroke={Colors.ink}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              )}
            </Svg>
          )}
        </Pressable>

        <View style={s.xAxisRow} pointerEvents="none">
          {plotWidth > 0 &&
            ticks.map(t => (
              <Text key={t} style={[s.xLabel, { left: xFor(t) - X_LABEL_WIDTH / 2 }]}>
                {t}%
              </Text>
            ))}
        </View>

        {sel && (
          <View
            pointerEvents="none"
            onLayout={e => setBubbleWidth(Math.round(e.nativeEvent.layout.width))}
            style={[s.bubble, { left: bubbleLeft, top: BAR_Y + BAR_HEIGHT + 6, opacity: bubbleWidth ? 1 : 0 }]}
          >
            <View style={[s.bubbleDot, { backgroundColor: sel.r.color }]} />
            <Text style={s.bubbleText} numberOfLines={1}>
              {copy.normalYearLegend[sel.r.key]} · {formatPct(sel.width)} ({formatPct(selStart)}–{formatPct(selEnd)})
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

export function ClimateBarChart({ data, showNormal }: Props) {
  const { resultCopy: copy } = useCopy();

  return (
    <View>
      <Text style={s.title}>{copy.climateBarTitle}</Text>
      <Text style={s.description}>{copy.climateBarDesc}</Text>

      <View style={s.chartFrame}>
        <View style={s.plots}>
          <ClimateBarPlot
            distribution={data.forecast}
            caption={showNormal ? copy.earningsForecast : copy.earningsSameAsNormal}
          />
          {showNormal && <ClimateBarPlot distribution={data.normal} caption={copy.earningsNormal} />}
        </View>
      </View>

      <View style={s.legendRow}>
        {TERCILES.map(t => (
          <View key={t.key} style={s.legendItem}>
            <View style={[s.legendDot, { backgroundColor: t.color }]} />
            <Text style={s.legendText}>{copy.normalYearLegend[t.key]}</Text>
          </View>
        ))}
        <View style={s.legendItem}>
          <View style={s.centerSwatch}>
            <View style={s.centerSwatchNotch} />
          </View>
          <Text style={s.legendText}>{copy.climateBarCenter}</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 15, fontWeight: '800', color: Colors.ink, marginBottom: 6 },
  description: { fontSize: 12, lineHeight: 20, color: Colors.inkMuted, marginBottom: 14 },

  chartFrame: { width: '80%', alignSelf: 'center' },
  plots: { gap: 16 },

  groupCaption: {
    alignSelf: 'center',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 8,
  },
  groupCaptionText: { fontSize: 12, fontWeight: '700', color: Colors.inkSoft, textAlign: 'center' },

  plotWrap: { position: 'relative' },

  xAxisRow: { height: 18, marginTop: 4, position: 'relative' },
  xLabel: {
    position: 'absolute',
    width: X_LABEL_WIDTH,
    textAlign: 'center',
    fontSize: 10,
    color: Colors.inkFaint,
    fontVariant: ['tabular-nums'],
  },

  bubble: {
    position: 'absolute',
    minHeight: BUBBLE_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    borderRadius: 8,
    backgroundColor: Colors.ink,
  },
  bubbleDot: { width: 7, height: 7, borderRadius: 999 },
  bubbleText: { fontSize: 11, fontWeight: '700', color: Colors.onDark, fontVariant: ['tabular-nums'] },

  legendRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, marginTop: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 3 },
  centerSwatch: {
    width: 14,
    height: 10,
    borderRadius: 3,
    backgroundColor: Colors.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  centerSwatchNotch: {
    width: 4,
    height: '100%',
    backgroundColor: Colors.surface,
    opacity: 0.7,
  },
  legendText: { fontSize: 12, color: Colors.inkMuted },
  barArea: { height: BAR_AREA_HEIGHT },
});