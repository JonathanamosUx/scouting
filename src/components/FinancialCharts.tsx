import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FINANCIAL_PERFORMANCE_DATA } from '../data/fresnilloData';

type ChartMode = 'financial' | 'production';

export function FinancialCharts() {
  const [mode, setMode] = useState<ChartMode>('financial');

  return (
    <div className="bg-white border border-[#AEB8BF]/45 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F3F5F6]">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-[#B69A5A] uppercase">
            Verified Financial & Production Disclosures
          </p>
          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#102D45] mt-1">
            {mode === 'financial'
              ? 'Total Revenue & EBITDA (FY 2023 – FY 2025, US$ Millions)'
              : 'Attributable Silver (moz) & Gold (koz) Production (FY 2023 – FY 2025)'}
          </h3>
        </div>

        <div className="inline-flex items-center bg-[#F3F5F6] p-1 border border-[#AEB8BF]/40 self-start">
          <button
            type="button"
            onClick={() => setMode('financial')}
            className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              mode === 'financial'
                ? 'bg-[#102D45] text-white'
                : 'text-[#20272C]/75 hover:text-[#102D45]'
            }`}
          >
            Revenue & EBITDA
          </button>
          <button
            type="button"
            onClick={() => setMode('production')}
            className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              mode === 'production'
                ? 'bg-[#102D45] text-white'
                : 'text-[#20272C]/75 hover:text-[#102D45]'
            }`}
          >
            Silver & Gold Output
          </button>
        </div>
      </div>

      {/* Chart Viewport */}
      <div className="mt-6 h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'financial' ? (
            <BarChart
              data={FINANCIAL_PERFORMANCE_DATA}
              margin={{ top: 10, right: 16, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fill: '#20272C', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: '#AEB8BF' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#20272C', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                unit="m"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#102D45',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
                formatter={(value) => [`US$${value ?? ''}m`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
              <Bar dataKey="revenueUsdM" name="Total Revenue (US$m)" fill="#102D45" radius={[2, 2, 0, 0]} />
              <Bar dataKey="ebitdaUsdM" name="EBITDA (US$m)" fill="#B69A5A" radius={[2, 2, 0, 0]} />
            </BarChart>
          ) : (
            <BarChart
              data={FINANCIAL_PERFORMANCE_DATA}
              margin={{ top: 10, right: 16, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fill: '#20272C', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: '#AEB8BF' }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tick={{ fill: '#102D45', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                unit=" moz"
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: '#977D42', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                unit=" koz"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#102D45',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
              <Bar
                yAxisId="left"
                dataKey="silverMoz"
                name="Attributable Silver incl. Silverstream (moz)"
                fill="#64748B"
                radius={[2, 2, 0, 0]}
              />
              <Bar
                yAxisId="right"
                dataKey="goldKoz"
                name="Attributable Gold (koz)"
                fill="#B69A5A"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Tabular Summary Strip */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#F3F5F6]">
        {FINANCIAL_PERFORMANCE_DATA.map((row) => (
          <div key={row.year} className="bg-[#F3F5F6] p-4">
            <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-[#102D45]">
              {row.year}
            </p>
            <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#20272C] tabular-nums">
              {mode === 'financial'
                ? `Rev: US$${row.revenueUsdM.toLocaleString()}m · EBITDA: US$${row.ebitdaUsdM.toLocaleString()}m`
                : `Silver: ${row.silverMoz} moz · Gold: ${row.goldKoz} koz`}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#20272C]/65">
        Source reference: Fresnillo plc Full-Year Financial & Production Results (FY 2023–FY 2025).
        Figures should be verified against official audited disclosures at www.fresnilloplc.com.
      </p>
    </div>
  );
}
