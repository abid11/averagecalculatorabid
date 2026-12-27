export interface ParsedInput {
  values: number[];
  invalidTokens: string[];
  rawTokens: string[];
}

export interface FrequencyEntry {
  value: number;
  count: number;
}

export interface StandardStats {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  modeFrequency: number;
  hasMode: boolean;
  min: number;
  max: number;
  range: number;
  q1: number | null;
  q2: number;
  q3: number | null;
  iqr: number | null;
  lowerFence: number | null;
  upperFence: number | null;
  outliers: number[];
  geometricMean: number | null;
  geometricMeanNote: string | null;
  harmonicMean: number | null;
  harmonicMeanNote: string | null;
  populationVariance: number;
  populationStdDev: number;
  sampleVariance: number | null;
  sampleStdDev: number | null;
  sortedAsc: number[];
  sortedDesc: number[];
  frequencies: FrequencyEntry[];
}

export interface WeightedRow {
  id: string;
  label: string;
  value: string;
  weight: string;
}

export interface WeightedResult {
  weightedMean: number;
  totalWeight: number;
  weightedSum: number;
  unweightedMean: number;
  validRows: Array<{ label: string; value: number; weight: number; product: number; share: number }>;
  invalidRows: Array<{ index: number; reason: string }>;
}

const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

export function parseNumberInput(raw: string): ParsedInput {
  const rawTokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  const values: number[] = [];
  const invalidTokens: string[] = [];

  for (const token of rawTokens) {
    // Allow optional trailing/leading unicode minus sign normalization
    const normalized = token.replace(/\u2212/g, '-');
    if (NUMBER_PATTERN.test(normalized)) {
      const parsed = Number(normalized);
      if (Number.isFinite(parsed)) {
        values.push(parsed);
      } else {
        invalidTokens.push(token);
      }
    } else {
      invalidTokens.push(token);
    }
  }

  return { values, invalidTokens, rawTokens };
}

export function medianOfSorted(sorted: number[]): number {
  const len = sorted.length;
  if (len === 0) return NaN;
  const mid = Math.floor(len / 2);
  if (len % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

export function computeStandardStats(values: number[]): StandardStats | null {
  if (values.length === 0) return null;

  const sortedAsc = [...values].sort((a, b) => a - b);
  const sortedDesc = [...sortedAsc].reverse();
  const count = sortedAsc.length;
  const sum = sortedAsc.reduce((acc, v) => acc + v, 0);
  const mean = sum / count;
  const median = medianOfSorted(sortedAsc);
  const min = sortedAsc[0];
  const max = sortedAsc[count - 1];
  const range = max - min;

  // Frequency distribution & mode(s)
  const freqMap = new Map<number, number>();
  for (const v of sortedAsc) {
    const key = Object.is(v, -0) ? 0 : v;
    freqMap.set(key, (freqMap.get(key) ?? 0) + 1);
  }
  const frequencies: FrequencyEntry[] = Array.from(freqMap.entries())
    .map(([value, c]) => ({ value, count: c }))
    .sort((a, b) => a.value - b.value);

  const maxFreq = Math.max(...frequencies.map((f) => f.count));
  const minFreq = Math.min(...frequencies.map((f) => f.count));
  const hasMode = count > 1 && maxFreq > 1 && maxFreq !== minFreq;
  const modes = hasMode
    ? frequencies.filter((f) => f.count === maxFreq).map((f) => f.value)
    : [];

  // Quartiles using exclusive median-of-halves (Moore & McCabe / Tukey)
  let q1: number | null = null;
  let q3: number | null = null;
  let iqr: number | null = null;
  let lowerFence: number | null = null;
  let upperFence: number | null = null;
  let outliers: number[] = [];

  if (count >= 2) {
    const mid = Math.floor(count / 2);
    const lowerHalf = sortedAsc.slice(0, mid);
    const upperHalf = count % 2 === 0 ? sortedAsc.slice(mid) : sortedAsc.slice(mid + 1);
    if (lowerHalf.length > 0 && upperHalf.length > 0) {
      q1 = medianOfSorted(lowerHalf);
      q3 = medianOfSorted(upperHalf);
      iqr = q3 - q1;
      lowerFence = q1 - 1.5 * iqr;
      upperFence = q3 + 1.5 * iqr;
      outliers = sortedAsc.filter((v) => v < lowerFence! || v > upperFence!);
    }
  }

  // Geometric mean: strictly positive numbers only
  let geometricMean: number | null = null;
  let geometricMeanNote: string | null = null;
  if (sortedAsc.every((v) => v > 0)) {
    const logSum = sortedAsc.reduce((acc, v) => acc + Math.log(v), 0);
    const gm = Math.exp(logSum / count);
    if (Number.isFinite(gm)) {
      geometricMean = gm;
    } else {
      geometricMeanNote = 'Overflow — values too large';
    }
  } else {
    geometricMeanNote = 'Requires all positive numbers (> 0)';
  }

  // Harmonic mean: standard positive values check
  let harmonicMean: number | null = null;
  let harmonicMeanNote: string | null = null;
  if (sortedAsc.some((v) => v === 0)) {
    harmonicMeanNote = 'Undefined because dataset contains 0';
  } else if (sortedAsc.some((v) => v < 0)) {
    harmonicMeanNote = 'Requires all positive numbers (> 0)';
  } else {
    const reciprocalSum = sortedAsc.reduce((acc, v) => acc + 1 / v, 0);
    if (reciprocalSum !== 0) {
      const hm = count / reciprocalSum;
      if (Number.isFinite(hm)) {
        harmonicMean = hm;
      } else {
        harmonicMeanNote = 'Overflow — reciprocal sum invalid';
      }
    } else {
      harmonicMeanNote = 'Undefined (sum of reciprocals is 0)';
    }
  }

  // Variance & Standard Deviation
  const squaredDiffSum = sortedAsc.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const populationVariance = squaredDiffSum / count;
  const populationStdDev = Math.sqrt(populationVariance);
  const sampleVariance = count > 1 ? squaredDiffSum / (count - 1) : null;
  const sampleStdDev = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;

  return {
    count,
    sum,
    mean,
    median,
    modes,
    modeFrequency: hasMode ? maxFreq : 0,
    hasMode,
    min,
    max,
    range,
    q1,
    q2: median,
    q3,
    iqr,
    lowerFence,
    upperFence,
    outliers,
    geometricMean,
    geometricMeanNote,
    harmonicMean,
    harmonicMeanNote,
    populationVariance,
    populationStdDev,
    sampleVariance,
    sampleStdDev,
    sortedAsc,
    sortedDesc,
    frequencies,
  };
}

export function computeWeightedAverage(rows: WeightedRow[]): WeightedResult | null {
  const validRows: WeightedResult['validRows'] = [];
  const invalidRows: WeightedResult['invalidRows'] = [];

  rows.forEach((row, index) => {
    const rawVal = row.value.trim();
    const rawWeight = row.weight.trim();
    if (!rawVal && !rawWeight) return;

    const normVal = rawVal.replace(/\u2212/g, '-');
    const normWeight = rawWeight.replace(/\u2212/g, '-');

    if (!NUMBER_PATTERN.test(normVal)) {
      invalidRows.push({ index: index + 1, reason: `Row ${index + 1}: value "${rawVal || 'empty'}" is not a number.` });
      return;
    }
    if (!NUMBER_PATTERN.test(normWeight)) {
      invalidRows.push({ index: index + 1, reason: `Row ${index + 1}: weight "${rawWeight || 'empty'}" is not a number.` });
      return;
    }

    const value = Number(normVal);
    const weight = Number(normWeight);
    if (!Number.isFinite(value) || !Number.isFinite(weight)) {
      invalidRows.push({ index: index + 1, reason: `Row ${index + 1}: numbers must be finite.` });
      return;
    }
    if (weight < 0) {
      invalidRows.push({ index: index + 1, reason: `Row ${index + 1}: weight cannot be negative.` });
      return;
    }

    validRows.push({
      label: row.label.trim() || `Item ${index + 1}`,
      value,
      weight,
      product: value * weight,
      share: 0,
    });
  });

  if (validRows.length === 0) return null;

  const totalWeight = validRows.reduce((acc, r) => acc + r.weight, 0);
  if (totalWeight <= 0) {
    return null;
  }

  const weightedSum = validRows.reduce((acc, r) => acc + r.product, 0);
  const weightedMean = weightedSum / totalWeight;
  const unweightedMean = validRows.reduce((acc, r) => acc + r.value, 0) / validRows.length;

  for (const row of validRows) {
    row.share = (row.weight / totalWeight) * 100;
  }

  return {
    weightedMean,
    totalWeight,
    weightedSum,
    unweightedMean,
    validRows,
    invalidRows,
  };
}

export function formatNumber(value: number | null | undefined, maxDecimals = 4): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  const cleaned = Object.is(value, -0) ? 0 : value;
  const abs = Math.abs(cleaned);
  if (abs !== 0 && (abs >= 1e9 || abs < 1e-6)) {
    return cleaned.toExponential(4).replace(/\.?0+e/, 'e');
  }
  const rounded = Number(cleaned.toFixed(maxDecimals));
  return rounded.toLocaleString('en-US', { maximumFractionDigits: maxDecimals });
}

export function formatModeSummary(stats: StandardStats): string {
  if (!stats.hasMode) return 'None';
  return stats.modes.map((m) => formatNumber(m)).join(', ');
}
