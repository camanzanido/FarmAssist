import { climatology, cltlgy } from './constants';
import { buildDecisionTree, DecisionTree, OutcomeKey, RcdaComputation } from './decisionTree';
import { getcltlgyRevised, getDifference } from './financials';
import { remapToForecast } from './interpolations';


export const CLIMATE_LABELS = ['V. Dry', 'Dry', 'Average', 'Wet', 'V. Wet'] as const;

const SAMPLE_INDICES = [9, 29, 49, 69, 89];

export interface OutcomeFavor {
  key: OutcomeKey;
  result: 'winner' | 'loser' | 'tie';
}

function compareOutcome(winner: number, loser: number): OutcomeFavor['result'] {
  const a = Math.round(winner);
  const b = Math.round(loser);
  return a === b ? 'tie' : a > b ? 'winner' : 'loser';
}

export interface DecileDiffPoint {
  normalX: number;
  forecastX: number;
  difference: number;
}

export interface RcdaCharts {
  profitByDecile: DecileDiffPoint[];
  interpolation: InterpolationChartData;
  climatologyBar: ClimateBarChartData;
}


export interface InterpolationSeries {
  points: [number, number][];
  thresholds: number[];
}

export interface InterpolationChartData {
  forecast: InterpolationSeries;
  normal: InterpolationSeries;
}

export interface ClimatologyBarData {
  normal: number[];
  forecast: number[];
}

export interface ClimateBarDistribution {
  terciles: [number, number, number];
  segments: number[];
}

export interface ClimateBarChartData {
  forecast: ClimateBarDistribution;
  normal: ClimateBarDistribution;
}

function buildBarDistribution(terciles: [number, number, number]): ClimateBarDistribution {
  const segments = terciles.flatMap((value) => {
    const safe = Math.max(0, value);
    if (safe === 0) return [0, 0, 0];
    const center = Math.min(2, safe);
    const flank = (safe - center) / 2;
    return [flank, center, flank];
  });

  return { terciles, segments };
}

function buildClimateBar(climate: number[]): ClimateBarChartData {
  const forecastTerciles: [number, number, number] =
    climate.length === 3 ? [climate[0], climate[1], climate[2]] : [0, 0, 0];
  const normalTerciles: [number, number, number] = [
    climatology.Driest,
    climatology.Mid,
    climatology.Wetest,
  ];

  return {
    forecast: buildBarDistribution(forecastTerciles),
    normal: buildBarDistribution(normalTerciles),
  };
}

export interface RcdaSummary {
  optionNames: string[];
  recommendedOption: 0 | 1;
  bothNegative: boolean;
  scores: number[];
  profitIncrease: number;
  breakdown: number[][];
  outcomeFavors: OutcomeFavor[];
  tree: DecisionTree;
  charts: RcdaCharts;
}

function buildProfitByDecile(profit: number[][], climate: number[]): DecileDiffPoint[] {
  const differences = getDifference(profit);
  const revised = getcltlgyRevised(climate);
  if (differences.length !== cltlgy.length || revised.length !== cltlgy.length) return [];
  return differences.map((difference, i) => ({
    normalX: cltlgy[i],
    forecastX: revised[i],
    difference,
  }));
}

function buildInterpolation(profitWalk: number[][], climate: number[]): InterpolationChartData {
  const revised = getcltlgyRevised(climate);
  const normal = profitWalk as [number, number][];
  return {
    normal: { points: normal, thresholds: [...cltlgy] },
    forecast: { points: remapToForecast(normal, revised), thresholds: revised },
  };
}

export function summarizeRcda(
  computation: RcdaComputation,
  optionNames: string[],
  climate: number[]
): RcdaSummary {
  const { profitWalk, averages, recommendedOption } = computation;
  const bothNegative = averages[0] <= 0 && averages[1] <= 0;
  const scores = [Math.round(averages[0]), Math.round(averages[1])];
  const breakdown = [0, 1].map((oi) =>
    SAMPLE_INDICES.map((pi) => Math.round(profitWalk[pi]?.[oi] ?? 0))
  );

  const tree = buildDecisionTree(computation, climate, optionNames);
  if (bothNegative) {
    tree.branches.forEach((b) => { b.recommended = false; });
  }

  const winner = tree.branches[recommendedOption].outcomes;
  const loser = tree.branches[1 - recommendedOption].outcomes;
  const outcomeFavors = winner.flatMap((o, t): OutcomeFavor[] =>
    o.value === null ? [] : [{ key: o.key, result: compareOutcome(o.value, loser[t].value!) }]
  );

  return {
    optionNames,
    recommendedOption,
    bothNegative,
    scores,
    profitIncrease: bothNegative ? 0 : Math.round(Math.abs(averages[0] - averages[1])),
    breakdown,
    outcomeFavors,
    tree,
    charts: {
      climatologyBar: buildClimateBar(climate),
      interpolation: buildInterpolation(computation.profitWalk, climate),
      profitByDecile: buildProfitByDecile(computation.profit, climate),
    },
  };
}
