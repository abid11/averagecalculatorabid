import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Check,
  Copy,
  History,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { STORAGE_HISTORY_KEY } from '../lib/constants';
import {
  computeStandardStats,
  computeWeightedAverage,
  formatModeSummary,
  formatNumber,
  parseNumberInput,
  WeightedRow,
} from '../lib/statistics';
import { DataVisualizer } from './Visualizer';

type CalculatorMode = 'standard' | 'weighted';
type SortOrder = 'asc' | 'desc' | 'original';

interface HistoryEntry {
  id: string;
  input: string;
  mean: number;
  median: number;
  count: number;
  timestamp: string;
}

const SAMPLES: Array<{ label: string; value: string }> = [
  { label: '10, 20, 30, 40', value: '10, 20, 30, 40' },
  { label: '2, 4, 4, 6', value: '2, 4, 4, 6' },
  { label: 'Exam Scores', value: '72, 85, 88, 91, 79, 88, 94, 82, 76, 90' },
  { label: 'Skewed Salaries', value: '42000, 45000, 48000, 50000, 52000, 55000, 195000' },
];

const DEFAULT_WEIGHTED_ROWS: WeightedRow[] = [
  { id: 'w-1', label: 'Homework', value: '92', weight: '20' },
  { id: 'w-2', label: 'Midterm Exam', value: '84', weight: '30' },
  { id: 'w-3', label: 'Lab Project', value: '90', weight: '15' },
  { id: 'w-4', label: 'Final Exam', value: '88', weight: '35' },
];

function loadHistory(): HistoryEntry[] {
  try {
    const raw = (typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_HISTORY_KEY) : null);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
  } catch {
    return [];
  }
}

export function Calculator() {
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [rawInput, setRawInput] = useState<string>('10, 20, 30, 40');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [weightedRows, setWeightedRows] = useState<WeightedRow[]>(DEFAULT_WEIGHTED_ROWS);
  const [weightedCopied, setWeightedCopied] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const parsed = useMemo(() => parseNumberInput(rawInput), [rawInput]);
  const stats = useMemo(() => computeStandardStats(parsed.values), [parsed.values]);
  const weightedResult = useMemo(() => computeWeightedAverage(weightedRows), [weightedRows]);

  const sortedDisplay = useMemo(() => {
    if (!stats) return [];
    if (sortOrder === 'asc') return stats.sortedAsc;
    if (sortOrder === 'desc') return stats.sortedDesc;
    return parsed.values;
  }, [stats, sortOrder, parsed.values]);

  const saveCurrentToHistory = () => {
    if (!stats) return;
    const normalized = rawInput.trim().slice(0, 180);
    if (!normalized) return;

    setHistory((prev) => {
      const filtered = prev.filter((item) => item.input !== normalized);
      const entry: HistoryEntry = {
        id: `${Date.now()}`,
        input: normalized,
        mean: stats.mean,
        median: stats.median,
        count: stats.count,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      const next = [entry, ...filtered].slice(0, 10);
      try {
        window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_HISTORY_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyStandard = async () => {
    if (!stats) return;
    const text = [
      `Dataset (${stats.count} values): ${stats.sortedAsc.map((v) => formatNumber(v)).join(', ')}`,
      `Mean (Average): ${formatNumber(stats.mean)}`,
      `Median: ${formatNumber(stats.median)}`,
      `Mode: ${formatModeSummary(stats)}${stats.hasMode ? ` (freq ${stats.modeFrequency})` : ''}`,
      `Range: ${formatNumber(stats.range)}`,
      `Sum: ${formatNumber(stats.sum)}`,
      `Count: ${stats.count}`,
      `Min: ${formatNumber(stats.min)}`,
      `Max: ${formatNumber(stats.max)}`,
      `Q1: ${formatNumber(stats.q1)} | Q3: ${formatNumber(stats.q3)} | IQR: ${formatNumber(stats.iqr)}`,
      `Geometric Mean: ${stats.geometricMean !== null ? formatNumber(stats.geometricMean) : stats.geometricMeanNote}`,
      `Harmonic Mean: ${stats.harmonicMean !== null ? formatNumber(stats.harmonicMean) : stats.harmonicMeanNote}`,
      `Sample Std Dev: ${formatNumber(stats.sampleStdDev)}`,
      `Calculated at https://averagecalculatorabid.vercel.app`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      saveCurrentToHistory();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyWeighted = async () => {
    if (!weightedResult) return;
    const lines = [
      `Weighted Average: ${formatNumber(weightedResult.weightedMean)}`,
      `Unweighted Mean: ${formatNumber(weightedResult.unweightedMean)}`,
      `Total Weight: ${formatNumber(weightedResult.totalWeight)}`,
      `Sum of (Value × Weight): ${formatNumber(weightedResult.weightedSum)}`,
      ...weightedResult.validRows.map(
        (r) => `- ${r.label}: ${formatNumber(r.value)} × ${formatNumber(r.weight)} = ${formatNumber(r.product)} (${formatNumber(r.share, 1)}%)`
      ),
      `Calculated at https://averagecalculatorabid.vercel.app`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setWeightedCopied(true);
      window.setTimeout(() => setWeightedCopied(false), 1800);
    } catch {
      setWeightedCopied(false);
    }
  };

  const updateWeightedRow = (id: string, field: keyof WeightedRow, value: string) => {
    setWeightedRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const addWeightedRow = () => {
    setWeightedRows((prev) => [
      ...prev,
      { id: `w-${Date.now()}`, label: '', value: '', weight: '1' },
    ]);
  };

  const removeWeightedRow = (id: string) => {
    setWeightedRows((prev) => (prev.length > 1 ? prev.filter((row) => row.id !== id) : prev));
  };

  const clearWeightedRows = () => {
    setWeightedRows([
      { id: `w-${Date.now()}-1`, label: '', value: '', weight: '' },
      { id: `w-${Date.now()}-2`, label: '', value: '', weight: '' },
    ]);
  };

  return (
    <section
      id="calculator"
      aria-label="Interactive average calculator"
      className="rounded-xl border border-[#E2E6EC] bg-white shadow-sm overflow-hidden"
    >
      {/* Top toolbar with mode switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6EC] bg-[#FAFBFC] px-4 sm:px-6 py-3">
        <div
          role="tablist"
          aria-label="Calculator mode"
          className="inline-flex items-center gap-1 rounded-lg bg-[#E9EDF3] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'standard'}
            onClick={() => setMode('standard')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'standard'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Standard Average
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'weighted'}
            onClick={() => setMode('weighted')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'weighted'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Weighted Average
          </button>
        </div>

        <div className="flex items-center gap-2">
          {mode === 'standard' ? (
            <>
              <button
                type="button"
                onClick={saveCurrentToHistory}
                disabled={!stats}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F4F8] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <History className="h-3.5 w-3.5" aria-hidden="true" />
                Save
              </button>
              <button
                type="button"
                onClick={handleCopyStandard}
                disabled={!stats}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0B57D0] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0842A0] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy Results'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleCopyWeighted}
              disabled={!weightedResult}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0B57D0] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0842A0] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {weightedCopied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {weightedCopied ? 'Copied' : 'Copy Results'}
            </button>
          )}
        </div>
      </div>

      {mode === 'standard' ? (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Primary input + headline metrics grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="calculator-input" className="text-sm font-semibold text-[#0F172A]">
                  Enter numbers
                </label>
                <button
                  type="button"
                  onClick={() => setRawInput('')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              </div>

              <textarea
                id="calculator-input"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                onBlur={() => {
                  if (stats && rawInput.trim()) saveCurrentToHistory();
                }}
                rows={5}
                spellCheck={false}
                placeholder="Paste numbers separated by commas, spaces, or new lines..."
                className="w-full flex-1 min-h-[126px] rounded-lg border border-[#CBD3DF] bg-[#FAFBFC] px-3.5 py-3 font-mono text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0B57D0] transition-colors resize-y"
              />

              <div className="space-y-1.5">
                <span className="text-xs text-[#64748B]">Try sample data:</span>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => setRawInput(sample.value)}
                      className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#334155] hover:border-[#0B57D0] hover:bg-[#EEF4FF] hover:text-[#0B57D0] transition-colors cursor-pointer"
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {parsed.invalidTokens.length > 0 && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-[#F59E0B]/40 bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold">
                      Ignored {parsed.invalidTokens.length} non-numeric {parsed.invalidTokens.length === 1 ? 'token' : 'tokens'}:
                    </span>{' '}
                    <span className="font-mono">{parsed.invalidTokens.slice(0, 8).join(', ')}{parsed.invalidTokens.length > 8 ? '…' : ''}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Live Primary KPI Readout */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              {stats ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-lg bg-[#EEF4FF] px-4 py-3.5 border border-[#C7DCFF]">
                      <div className="text-xs font-medium text-[#0842A0]">Mean (Average)</div>
                      <div
                        data-testid="result-mean"
                        className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums truncate"
                        title={String(stats.mean)}
                      >
                        {formatNumber(stats.mean)}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] px-4 py-3.5 border border-[#E2E6EC]">
                      <div className="text-xs font-medium text-[#475569]">Median</div>
                      <div
                        data-testid="result-median"
                        className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums truncate"
                        title={String(stats.median)}
                      >
                        {formatNumber(stats.median)}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] px-4 py-3.5 border border-[#E2E6EC]">
                      <div className="text-xs font-medium text-[#475569]">
                        Mode{stats.hasMode ? ` (×${stats.modeFrequency})` : ''}
                      </div>
                      <div
                        data-testid="result-mode"
                        className="mt-1 font-mono text-xl font-semibold text-[#0F172A] tabular-nums truncate"
                        title={formatModeSummary(stats)}
                      >
                        {formatModeSummary(stats)}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] px-4 py-3.5 border border-[#E2E6EC]">
                      <div className="text-xs font-medium text-[#475569]">Range</div>
                      <div
                        data-testid="result-range"
                        className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums truncate"
                        title={String(stats.range)}
                      >
                        {formatNumber(stats.range)}
                      </div>
                    </div>
                  </div>

                  {/* Secondary core stats table */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4 border-t border-b border-[#E2E6EC] py-3.5 text-sm">
                    <div>
                      <div className="text-xs text-[#64748B]">Sum (Σx)</div>
                      <div className="font-mono font-medium text-[#0F172A] tabular-nums">{formatNumber(stats.sum)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#64748B]">Count (n)</div>
                      <div className="font-mono font-medium text-[#0F172A] tabular-nums">{stats.count}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#64748B]">Min</div>
                      <div className="font-mono font-medium text-[#0F172A] tabular-nums">{formatNumber(stats.min)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#64748B]">Max</div>
                      <div className="font-mono font-medium text-[#0F172A] tabular-nums">{formatNumber(stats.max)}</div>
                    </div>
                  </div>

                  {/* Extended metrics: Quartiles, Geometric, Harmonic, Std Dev */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">Quartiles (Q1 / Q2 / Q3)</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {formatNumber(stats.q1)} / {formatNumber(stats.q2)} / {formatNumber(stats.q3)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">IQR (Q3 − Q1)</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums">{formatNumber(stats.iqr)}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">Geometric Mean</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums text-right">
                        {stats.geometricMean !== null ? formatNumber(stats.geometricMean) : (
                          <span className="font-sans text-[#64748B] font-normal">{stats.geometricMeanNote}</span>
                        )}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">Harmonic Mean</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums text-right">
                        {stats.harmonicMean !== null ? formatNumber(stats.harmonicMean) : (
                          <span className="font-sans text-[#64748B] font-normal">{stats.harmonicMeanNote}</span>
                        )}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">Std. Dev. (Sample / Pop.)</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {formatNumber(stats.sampleStdDev)} / {formatNumber(stats.populationStdDev)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 py-1 border-b border-[#F1F4F8]">
                      <span className="text-[#475569]">Tukey Outliers</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums text-right">
                        {stats.outliers.length > 0
                          ? stats.outliers.map((o) => formatNumber(o)).join(', ')
                          : 'None'}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[180px] rounded-lg border border-dashed border-[#CBD3DF] bg-[#FAFBFC] flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-sm font-medium text-[#0F172A]">Enter at least one valid number</p>
                  <p className="mt-1 text-xs text-[#64748B] max-w-xs">
                    Separate values with commas, spaces, semicolons, or line breaks. Results update immediately as you type.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Visualisation */}
          {stats && (
            <div className="pt-6 border-t border-[#E2E6EC]">
              <DataVisualizer stats={stats} rawValues={parsed.values} />
            </div>
          )}

          {/* Sorted data + Step-by-step explanation */}
          {stats && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#E2E6EC]">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#0F172A]">Sorted Data ({stats.count})</h3>
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#F1F4F8] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setSortOrder('asc')}
                      aria-pressed={sortOrder === 'asc'}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded font-medium cursor-pointer ${
                        sortOrder === 'asc' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
                      }`}
                    >
                      <ArrowUpNarrowWide className="h-3 w-3" aria-hidden="true" />
                      Asc
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortOrder('desc')}
                      aria-pressed={sortOrder === 'desc'}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded font-medium cursor-pointer ${
                        sortOrder === 'desc' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
                      }`}
                    >
                      <ArrowDownWideNarrow className="h-3 w-3" aria-hidden="true" />
                      Desc
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortOrder('original')}
                      aria-pressed={sortOrder === 'original'}
                      className={`px-2 py-1 rounded font-medium cursor-pointer ${
                        sortOrder === 'original' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
                      }`}
                    >
                      Input
                    </button>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-3 font-mono text-xs leading-relaxed text-[#0F172A] max-h-40 overflow-y-auto tabular-nums break-words">
                  {sortedDisplay.map((v) => formatNumber(v)).join(', ')}
                </div>

                {/* History inside localStorage */}
                {history.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-[#475569]">Recent History (saved locally)</h4>
                      <button
                        type="button"
                        onClick={clearHistory}
                        className="text-xs text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
                      >
                        Clear history
                      </button>
                    </div>
                    <ul className="divide-y divide-[#E2E6EC] rounded-lg border border-[#E2E6EC] bg-white max-h-44 overflow-y-auto">
                      {history.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setRawInput(item.input)}
                            className="w-full text-left px-3 py-2 hover:bg-[#F7F8FA] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="font-mono text-xs text-[#0F172A] truncate">{item.input}</span>
                            <span className="text-xs text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
                              Mean {formatNumber(item.mean, 2)} · {item.timestamp}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A]">Step-by-Step Explanation</h3>
                <ol className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
                  <li className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] px-4 py-3">
                    <span className="font-semibold text-[#0F172A]">1. Mean (Arithmetic Average):</span> Add all {stats.count} values to get{' '}
                    <span className="font-mono text-[#0F172A] tabular-nums">{formatNumber(stats.sum)}</span>, then divide by the count{' '}
                    <span className="font-mono text-[#0F172A] tabular-nums">{stats.count}</span>.{' '}
                    <span className="font-mono text-[#0B57D0] font-medium tabular-nums">
                      {formatNumber(stats.sum)} ÷ {stats.count} = {formatNumber(stats.mean)}
                    </span>
                  </li>
                  <li className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] px-4 py-3">
                    <span className="font-semibold text-[#0F172A]">2. Median (Middle Value):</span> Sort values ascending.{' '}
                    {stats.count % 2 === 1 ? (
                      <>
                        Since {stats.count} is odd, the median is the #{Math.floor(stats.count / 2) + 1} value:{' '}
                        <span className="font-mono text-[#0B57D0] font-medium tabular-nums">{formatNumber(stats.median)}</span>.
                      </>
                    ) : (
                      <>
                        Since {stats.count} is even, average the two middle values (#{stats.count / 2} ={' '}
                        <span className="font-mono tabular-nums">{formatNumber(stats.sortedAsc[stats.count / 2 - 1])}</span> and #{stats.count / 2 + 1} ={' '}
                        <span className="font-mono tabular-nums">{formatNumber(stats.sortedAsc[stats.count / 2])}</span>):{' '}
                        <span className="font-mono text-[#0B57D0] font-medium tabular-nums">{formatNumber(stats.median)}</span>.
                      </>
                    )}
                  </li>
                  <li className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] px-4 py-3">
                    <span className="font-semibold text-[#0F172A]">3. Mode (Most Frequent):</span>{' '}
                    {stats.hasMode ? (
                      <>
                        The {stats.modes.length > 1 ? 'values' : 'value'}{' '}
                        <span className="font-mono text-[#0B57D0] font-medium tabular-nums">{formatModeSummary(stats)}</span>{' '}
                        {stats.modes.length > 1 ? 'appear' : 'appears'} most frequently ({stats.modeFrequency} times).
                      </>
                    ) : (
                      'All values appear with the same frequency, so this dataset has no mode.'
                    )}
                  </li>
                  <li className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] px-4 py-3">
                    <span className="font-semibold text-[#0F172A]">4. Range &amp; Quartiles:</span> Subtract the minimum from the maximum:{' '}
                    <span className="font-mono text-[#0B57D0] font-medium tabular-nums">
                      {formatNumber(stats.max)} − ({formatNumber(stats.min)}) = {formatNumber(stats.range)}
                    </span>
                    .{' '}
                    {stats.q1 !== null && stats.q3 !== null && (
                      <>
                        Using the exclusive Tukey method (median of lower and upper halves), Q1 ={' '}
                        <span className="font-mono tabular-nums">{formatNumber(stats.q1)}</span>, Q3 ={' '}
                        <span className="font-mono tabular-nums">{formatNumber(stats.q3)}</span>, and IQR ={' '}
                        <span className="font-mono tabular-nums">{formatNumber(stats.iqr)}</span>.
                      </>
                    )}
                  </li>
                </ol>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Weighted Average Mode */
        <div className="p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Value &amp; Weight Rows</h2>
                  <p className="text-xs text-[#64748B]">Ideal for course grades, GPA, portfolio returns, or survey weights.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWeightedRows(DEFAULT_WEIGHTED_ROWS)}
                    className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#334155] hover:border-[#0B57D0] hover:text-[#0B57D0] transition-colors cursor-pointer"
                  >
                    Sample Grades
                  </button>
                  <button
                    type="button"
                    onClick={clearWeightedRows}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Clear
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E6EC] text-[#64748B]">
                      <th className="py-2 pr-2 font-medium">Label (optional)</th>
                      <th className="py-2 px-2 font-medium">Value</th>
                      <th className="py-2 px-2 font-medium">Weight</th>
                      <th className="py-2 pl-2 font-medium text-right">Share</th>
                      <th className="py-2 pl-2 w-9" aria-label="Remove row" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F4F8]">
                    {weightedRows.map((row, idx) => {
                      const matched = weightedResult?.validRows.find(
                        (r) => r.label === (row.label.trim() || `Item ${idx + 1}`) && String(r.value) === String(Number(row.value))
                      );
                      return (
                        <tr key={row.id}>
                          <td className="py-2 pr-2">
                            <input
                              type="text"
                              value={row.label}
                              onChange={(e) => updateWeightedRow(row.id, 'label', e.target.value)}
                              placeholder={`Item ${idx + 1}`}
                              aria-label={`Label for row ${idx + 1}`}
                              className="w-full min-w-[110px] rounded-md border border-[#CBD3DF] bg-[#FAFBFC] px-2.5 py-2 text-xs text-[#0F172A] focus:bg-white focus:border-[#0B57D0]"
                            />
                          </td>
                          <td className="py-2 px-2">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={row.value}
                              onChange={(e) => updateWeightedRow(row.id, 'value', e.target.value)}
                              placeholder="0"
                              aria-label={`Value for row ${idx + 1}`}
                              className="w-full min-w-[78px] rounded-md border border-[#CBD3DF] bg-[#FAFBFC] px-2.5 py-2 font-mono text-xs text-[#0F172A] tabular-nums focus:bg-white focus:border-[#0B57D0]"
                            />
                          </td>
                          <td className="py-2 px-2">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={row.weight}
                              onChange={(e) => updateWeightedRow(row.id, 'weight', e.target.value)}
                              placeholder="1"
                              aria-label={`Weight for row ${idx + 1}`}
                              className="w-full min-w-[78px] rounded-md border border-[#CBD3DF] bg-[#FAFBFC] px-2.5 py-2 font-mono text-xs text-[#0F172A] tabular-nums focus:bg-white focus:border-[#0B57D0]"
                            />
                          </td>
                          <td className="py-2 pl-2 text-right font-mono text-[#64748B] tabular-nums whitespace-nowrap">
                            {matched ? `${formatNumber(matched.share, 1)}%` : '—'}
                          </td>
                          <td className="py-2 pl-2 text-right">
                            <button
                              type="button"
                              onClick={() => removeWeightedRow(row.id)}
                              disabled={weightedRows.length <= 1}
                              aria-label={`Remove row ${idx + 1}`}
                              className="inline-flex items-center justify-center rounded p-1.5 text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-30 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={addWeightedRow}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#EEF4FF] hover:border-[#0B57D0] hover:text-[#0B57D0] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Row
              </button>

              {weightedResult && weightedResult.invalidRows.length > 0 && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-[#F59E0B]/40 bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                  <ul className="space-y-0.5">
                    {weightedResult.invalidRows.map((err, i) => (
                      <li key={i}>{err.reason}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              {weightedResult ? (
                <>
                  <div className="rounded-lg bg-[#EEF4FF] border border-[#C7DCFF] p-5">
                    <div className="text-xs font-medium text-[#0842A0]">Weighted Average</div>
                    <div
                      data-testid="result-weighted-mean"
                      className="mt-1 font-mono text-3xl font-semibold text-[#0F172A] tabular-nums"
                    >
                      {formatNumber(weightedResult.weightedMean)}
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#C7DCFF]/80 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[#475569] block">Unweighted Mean</span>
                        <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                          {formatNumber(weightedResult.unweightedMean)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#475569] block">Total Weight</span>
                        <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                          {formatNumber(weightedResult.totalWeight)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-4 space-y-2.5 text-xs leading-relaxed text-[#334155]">
                    <h3 className="font-semibold text-[#0F172A] text-sm">Formula Breakdown</h3>
                    <p className="font-mono text-[11px] bg-white border border-[#E2E6EC] rounded p-2.5 text-[#0F172A] overflow-x-auto">
                      Weighted Mean = Σ(value × weight) ÷ Σ(weight)
                    </p>
                    <ul className="space-y-1 font-mono text-[11px] tabular-nums">
                      {weightedResult.validRows.map((r, i) => (
                        <li key={i} className="flex justify-between gap-2">
                          <span className="font-sans text-[#475569] truncate">{r.label}</span>
                          <span className="text-[#0F172A] shrink-0">
                            {formatNumber(r.value)} × {formatNumber(r.weight)} = {formatNumber(r.product)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-[#E2E6EC] font-mono text-[#0B57D0] font-semibold tabular-nums">
                      {formatNumber(weightedResult.weightedSum)} ÷ {formatNumber(weightedResult.totalWeight)} ={' '}
                      {formatNumber(weightedResult.weightedMean)}
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-lg border border-dashed border-[#CBD3DF] bg-[#FAFBFC] p-6 text-center text-xs text-[#64748B]">
                  Enter valid numeric values and positive weights to compute the weighted average.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
