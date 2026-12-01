import { getcltlgyRevised, getDifference } from '../../src/rcda/financials';

const profit = [
  [-20000, -30000], [43000, 66000], [110000, 220000], [130000, 300000],
  [690000, 80000], [576666.7, 36666.7], [530000, -30000],
];

it('profit difference matches the Excel Profit by Decile table', () => {
  const expected = [-10000, 23000, 110000, 170000, -610000, -540000, -560000];
  getDifference(profit).forEach((d, i) => expect(d).toBeCloseTo(expected[i], 0));
});

it('revised x-values match Excel for a 75/20/5 forecast', () => {
  const expected = [1, 22.72727273, 75, 85, 95, 98.48484848, 100];
  getcltlgyRevised([75, 20, 5]).forEach((x, i) => expect(x).toBeCloseTo(expected[i], 4));
});

it('revised x-values equal cltlgy for a normal 33/34/33 forecast', () => {
  const normal = [1, 10, 33, 50, 67, 90, 100];
  getcltlgyRevised([33, 34, 33]).forEach((x, i) => expect(x).toBeCloseTo(normal[i], 4));
});