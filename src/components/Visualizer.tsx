import { useState } from 'react';
import { formatNumber, StandardStats } from '../lib/statistics';

interface VisualizerProps {
  stats: StandardStats;
  rawValues: number[];
}

type ChartMode = 'bar' | 'dot';

export function DataVisualizer({ stats, rawValues }: VisualizerProps) {
  const [chartMode, setChartMode] = useState<ChartMode>('bar');

  const displayValues = rawValues.slice(0, 60);
  const isTruncated = rawValues.length > displayValues.length;
  const outlierSet = new Set(stats.outliers);

  const minVal = stats.min;
  const maxVal = stats.max;
  const span = maxVal - minVal;

  // Bar chart baseline handles negative values cleanly
  const barMin = Math.min(0, minVal);
  const barMax = Math.max(0, maxVal);
  const barSpan = barMax - barMin || 1;
  const zeroY = (barMax / barSpan) * 180 + 20;

  const meanBarY = ((barMax - stats.mean) / barSpan) * 180 + 20;
  const medianBarY = ((barMax - stats.median) / barSpan) * 180 + 20;

  // Dot plot x position along [min, max]
  const svgW = 680;
  const padL = 44;
  const padR = 24;
  const plotW = svgW - padL - padR;

  const mapDotX = (v: number) => {
    if (span === 0) return padL + plotW / 2;
    return padL + ((v - minVal) / span) * plotW;
  };

  // Stack duplicate/nearby dots vertically
  const dotPoints = stats.sortedAsc.slice(0, 120).reduce<Array<{ x: number; y: number; value: number; isOutlier: boolean }>>(
    (acc, val) => {
      const x = mapDotX(val);
      const nearbyCount = acc.filter((pt) => Math.abs(pt.x - x) < 9).length;
      acc.push({
        x,
        y: Math.max(24, 156 - nearbyCount * 13),
        value: val,
        isOutlier: outlierSet.has(val),
      });
      return acc;
    },
    []
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A]">Distribution Visualisation</h3>
          <p className="text-xs text-[#64748B]">
            {chartMode === 'bar'
              ? 'Values plotted against arithmetic mean and median reference lines.'
              : 'Number-line dot plot showing clustering, median, mean, and quartile spread.'}
            {isTruncated && chartMode === 'bar' ? ` Showing first 60 of ${rawValues.length} values.` : ''}
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart type"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F1F4F8] p-1"
        >
          <button
            type="button"
            onClick={() => setChartMode('bar')}
            aria-pressed={chartMode === 'bar'}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartMode === 'bar'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Bar Chart
          </button>
          <button
            type="button"
            onClick={() => setChartMode('dot')}
            aria-pressed={chartMode === 'dot'}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartMode === 'dot'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Dot Plot
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-3">
        {chartMode === 'bar' ? (
          <svg
            viewBox={`0 0 ${svgW} 236`}
            className="w-full h-auto min-w-[320px] max-h-[260px]"
            role="img"
            aria-label={`Bar chart of ${displayValues.length} numbers with mean ${formatNumber(stats.mean)} and median ${formatNumber(stats.median)}`}
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = 20 + t * 180;
              const labelVal = barMax - t * barSpan;
              return (
                <g key={t}>
                  <line x1={padL} x2={svgW - padR} y1={y} y2={y} stroke="#E2E6EC" strokeWidth="1" />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {formatNumber(labelVal, 1)}
                  </text>
                </g>
              );
            })}

            {/* Zero axis */}
            <line x1={padL} x2={svgW - padR} y1={zeroY} y2={zeroY} stroke="#94A3B8" strokeWidth="1.2" />

            {/* Bars */}
            {displayValues.map((val, idx) => {
              const slotW = plotW / displayValues.length;
              const gap = Math.min(8, slotW * 0.24);
              const bw = Math.max(3, slotW - gap);
              const x = padL + idx * slotW + gap / 2;
              const valY = ((barMax - val) / barSpan) * 180 + 20;
              const y = Math.min(valY, zeroY);
              const h = Math.max(2, Math.abs(zeroY - valY));
              const isOutlier = outlierSet.has(val);
              const isMode = stats.hasMode && stats.modes.includes(val);

              let fill = '#0B57D0';
              if (isOutlier) fill = '#B45309';
              else if (isMode) fill = '#0284C7';

              return (
                <g key={`${idx}-${val}`}>
                  <rect x={x} y={y} width={bw} height={h} rx={Math.min(3, bw / 3)} fill={fill} opacity={isOutlier ? 0.92 : 0.82}>
                    <title>{`Value #${idx + 1}: ${formatNumber(val)}${isOutlier ? ' (Outlier)' : ''}${isMode ? ' (Mode)' : ''}`}</title>
                  </rect>
                  {displayValues.length <= 16 && (
                    <text
                      x={x + bw / 2}
                      y={val >= 0 ? y - 4 : y + h + 12}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#334155"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {formatNumber(val, 1)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Mean reference line */}
            <line
              x1={padL}
              x2={svgW - padR}
              y1={meanBarY}
              y2={meanBarY}
              stroke="#047857"
              strokeWidth="1.75"
              strokeDasharray="6 4"
            />
            <text
              x={svgW - padR}
              y={Math.max(13, meanBarY - 5)}
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fill="#047857"
              fontFamily="IBM Plex Mono, monospace"
            >
              Mean {formatNumber(stats.mean, 2)}
            </text>

            {/* Median reference line (offset label if very close to mean) */}
            <line
              x1={padL}
              x2={svgW - padR}
              y1={medianBarY}
              y2={medianBarY}
              stroke="#0F172A"
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
            <text
              x={padL + 4}
              y={Math.abs(medianBarY - meanBarY) < 14 ? Math.min(220, medianBarY + 13) : Math.max(13, medianBarY - 5)}
              textAnchor="start"
              fontSize="10"
              fontWeight="600"
              fill="#0F172A"
              fontFamily="IBM Plex Mono, monospace"
            >
              Median {formatNumber(stats.median, 2)}
            </text>
          </svg>
        ) : (
          <svg
            viewBox={`0 0 ${svgW} 214`}
            className="w-full h-auto min-w-[320px] max-h-[240px]"
            role="img"
            aria-label={`Dot plot from ${formatNumber(stats.min)} to ${formatNumber(stats.max)} with mean ${formatNumber(stats.mean)} and median ${formatNumber(stats.median)}`}
          >
            {/* IQR shaded band */}
            {stats.q1 !== null && stats.q3 !== null && (
              <rect
                x={mapDotX(stats.q1)}
                y={28}
                width={Math.max(2, mapDotX(stats.q3) - mapDotX(stats.q1))}
                height={140}
                fill="#EEF4FF"
                stroke="#BFDBFE"
                strokeWidth="1"
              />
            )}

            {/* Mean line */}
            <line
              x1={mapDotX(stats.mean)}
              x2={mapDotX(stats.mean)}
              y1={24}
              y2={170}
              stroke="#047857"
              strokeWidth="1.75"
              strokeDasharray="5 3"
            />
            <text
              x={mapDotX(stats.mean)}
              y={16}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#047857"
              fontFamily="IBM Plex Mono, monospace"
            >
              Mean ({formatNumber(stats.mean, 2)})
            </text>

            {/* Median line */}
            <line
              x1={mapDotX(stats.median)}
              x2={mapDotX(stats.median)}
              y1={36}
              y2={172}
              stroke="#0F172A"
              strokeWidth="1.75"
            />

            {/* Baseline axis */}
            <line x1={padL} x2={svgW - padR} y1={170} y2={170} stroke="#64748B" strokeWidth="1.2" />

            {/* Tick marks */}
            {[stats.min, stats.q1, stats.median, stats.q3, stats.max].map((val, i) => {
              if (val === null) return null;
              const x = mapDotX(val);
              const names = ['Min', 'Q1', 'Med', 'Q3', 'Max'];
              return (
                <g key={`${names[i]}-${i}`}>
                  <line x1={x} x2={x} y1={170} y2={176} stroke="#475569" strokeWidth="1" />
                  <text
                    x={x}
                    y={190}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#334155"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {formatNumber(val, 2)}
                  </text>
                  <text x={x} y={203} textAnchor="middle" fontSize="9" fill="#64748B">
                    {names[i]}
                  </text>
                </g>
              );
            })}

            {/* Stacked Dots */}
            {dotPoints.map((pt, idx) => (
              <circle
                key={`${idx}-${pt.value}`}
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                fill={pt.isOutlier ? '#B45309' : '#0B57D0'}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              >
                <title>{`${formatNumber(pt.value)}${pt.isOutlier ? ' (Outlier)' : ''}`}</title>
              </circle>
            ))}
          </svg>
        )}
      </div>

      {/* Explicit text legend (no hue-only signaling) */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#475569]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0B57D0]" aria-hidden="true" />
          Data value
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 bg-[#047857]" aria-hidden="true" />
          Mean ({formatNumber(stats.mean)})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 bg-[#0F172A]" aria-hidden="true" />
          Median ({formatNumber(stats.median)})
        </span>
        {stats.outliers.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#B45309]" aria-hidden="true" />
            Outlier ({stats.outliers.length})
          </span>
        )}
      </div>
    </div>
  );
}
