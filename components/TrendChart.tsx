"use client";

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

interface Point {
  date: string;
  value: number;
}

export default function TrendChart({
  data,
  unit,
  formatX,
}: {
  data: Point[];
  unit: string;
  formatX: (d: string) => string;
}) {
  if (data.length < 2) {
    return (
      <div className="h-40 flex items-center justify-center text-sm text-fg-faint">
        Log a few more entries to see a trend.
      </div>
    );
  }

  return (
    <div className="h-40 -ml-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <XAxis
            dataKey="date"
            tickFormatter={formatX}
            stroke="#2e2e2e"
            tick={{ fill: "#6b6b6b", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#1f1f1f" }}
            minTickGap={24}
          />
          <YAxis
            stroke="#2e2e2e"
            tick={{ fill: "#6b6b6b", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            width={34}
            domain={["dataMin - 1", "dataMax + 1"]}
          />
          <Tooltip
            contentStyle={{
              background: "#131313",
              border: "1px solid #2e2e2e",
              borderRadius: 10,
              fontSize: 12,
            }}
            labelStyle={{ color: "#a3a3a3" }}
            itemStyle={{ color: "#ffffff" }}
            formatter={(v) => [`${v}${unit}`, ""]}
            labelFormatter={(d) => formatX(d as string)}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#ffffff"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#ffffff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
