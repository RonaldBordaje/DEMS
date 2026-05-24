import { useState, lazy, Suspense } from 'react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { formatPeso } from '../../utils/formatters.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-cyber rounded-sm px-3 py-2 text-xs font-mono-custom">
      <p className="text-neon-red mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.name.includes('cost') || p.name.includes('Cost')
            ? formatPeso(p.value)
            : `${p.value} ${p.name.includes('kWh') ? 'kWh' : 'W'}`}
        </p>
      ))}
    </div>
  );
};

export function UsageGraph({ hourlyData, monthlyData }) {
  const [activeChart, setActiveChart] = useState('hourly');

  const tabs = [
    { key: 'hourly', label: 'Hourly Wattage' },
    { key: 'monthly', label: 'Monthly Cost' },
  ];

  return (
    <div className="card-cyber rounded-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-bold text-neon-text">Usage Profile</h3>
        <div className="flex gap-2" role="tablist">
          {tabs.map(t => (
            <button
              key={t.key}
              role="tab"
              aria-selected={activeChart === t.key}
              onClick={() => setActiveChart(t.key)}
              className={`font-mono-custom text-xs px-3 py-1 border rounded-sm transition-all ${activeChart === t.key ? 'border-neon-red text-neon-red bg-neon-red/10' : 'border-neon-border text-neon-muted'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: 220 }} role="tabpanel">
        {activeChart === 'hourly' ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
              <defs>
                <linearGradient id="wattGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF0033" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FF0033" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#FF003315" />
              <XAxis
                dataKey="hour"
                tick={{ fill: '#882233', fontSize: 9, fontFamily: 'Share Tech Mono' }}
                tickLine={false}
                axisLine={{ stroke: '#FF003330' }}
                interval={3}
              />
              <YAxis
                tick={{ fill: '#882233', fontSize: 9, fontFamily: 'Share Tech Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={v => `${v}W`}
                width={42}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="watts"
                name="Power draw"
                stroke="#FF0033"
                strokeWidth={2}
                fill="url(#wattGrad)"
                dot={false}
                activeDot={{ r: 4, fill: '#FF0033', stroke: '#FF003350' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FF003315" />
              <XAxis
                dataKey="month"
                tick={{ fill: '#882233', fontSize: 9, fontFamily: 'Share Tech Mono' }}
                tickLine={false}
                axisLine={{ stroke: '#FF003330' }}
              />
              <YAxis
                tick={{ fill: '#882233', fontSize: 9, fontFamily: 'Share Tech Mono' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={v => `₱${v}`}
                width={50}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="cost" name="Monthly Cost" fill="#FF0033" opacity={0.8} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <p className="font-mono-custom text-xs text-neon-muted/60 mt-3">
        {activeChart === 'hourly'
          ? '* Hourly profile simulates typical daily usage pattern (sleep, work, peak, idle)'
          : '* Monthly projection includes Philippine seasonal variance factors'}
      </p>
    </div>
  );
}
