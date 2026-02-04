"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSentientFlowStore } from "@/lib/sentientflow/store";

function formatDuration(hours: number): string {
  if (hours >= 1000) return `${(hours / 1000).toFixed(1)}kh`;
  return `${hours.toFixed(0)}h`;
}

function ParetoChart() {
  const { dashboardData, setSelectedNodeId, processGraph, setActiveTab } =
    useSentientFlowStore();

  if (!dashboardData) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleBarClick = (data: any) => {
    const activity = data?.activity ?? data?.payload?.activity;
    if (!processGraph || !activity) return;
    const node = processGraph.nodes.find(
      (n: { activity: string }) => n.activity === activity
    );
    if (node) {
      setSelectedNodeId(node.id);
      setActiveTab("visualizer");
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-900">
        Pareto Analysis of Process Delays
      </h3>
      <p className="mt-0.5 text-xs text-gray-500">
        Identify the 20% of steps causing 80% of delay (click bars to navigate)
      </p>
      <div className="mt-3 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={dashboardData.paretoItems}
            margin={{ top: 5, right: 20, bottom: 50, left: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="activity"
              tick={{ fontSize: 10, fill: "#6b7280" }}
              angle={-35}
              textAnchor="end"
              height={60}
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 10, fill: "#6b7280" }}
              tickFormatter={formatDuration}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: "#6b7280" }}
              tickFormatter={(v: number) => `${v}%`}
            />
            <Tooltip
              formatter={(value, name) => {
                const v = Number(value);
                if (name === "Total Duration") return formatDuration(v);
                return `${v}%`;
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar
              yAxisId="left"
              dataKey="totalDuration"
              name="Total Duration"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              cursor="pointer"
              onClick={handleBarClick}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="cumulativePercent"
              name="Cumulative %"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ r: 3, fill: "#ef4444" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ThroughputGauge() {
  const { dashboardData } = useSentientFlowStore();
  if (!dashboardData) return null;

  const { throughput, totalCases, avgCycleTime, completionRate } =
    dashboardData;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="rounded-lg border border-gray-200 bg-white p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
          Throughput
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          {throughput.casesPerHour}
        </p>
        <p className="text-xs text-gray-500">cases/hour</p>
        <span
          className={`mt-1 inline-block text-xs font-medium ${
            throughput.trend >= 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {throughput.trend >= 0 ? "+" : ""}
          {throughput.trend}%
        </span>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
          Takt Time
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          {throughput.taktTime}
        </p>
        <p className="text-xs text-gray-500">min/case</p>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
          Avg Cycle Time
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          {avgCycleTime}h
        </p>
        <p className="text-xs text-gray-500">{totalCases.toLocaleString()} cases</p>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
          Completion
        </p>
        <p className="mt-1 text-2xl font-bold text-green-600">
          {completionRate}%
        </p>
        <p className="text-xs text-gray-500">of all cases</p>
      </div>
    </div>
  );
}

function CorrelationInsights() {
  const { dashboardData } = useSentientFlowStore();
  if (!dashboardData) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-900">
        Correlation Insights
      </h3>
      <p className="mt-0.5 text-xs text-gray-500">
        Top statistical correlations between case attributes and delays
      </p>
      <div className="mt-3 space-y-3">
        {dashboardData.correlations.map((c, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-100 bg-gray-50 p-3"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                  {c.attribute} = &quot;{c.value}&quot;
                </span>
                <span className="text-xs text-gray-400">
                  r = {c.correlation.toFixed(2)}
                </span>
              </div>
              <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
                +{c.impactPercent}%
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-gray-600">
              {c.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RootCauseDashboard() {
  const { dashboardData } = useSentientFlowStore();

  if (!dashboardData) {
    return (
      <div className="flex h-[400px] items-center justify-center text-gray-400">
        Run analysis to view the dashboard.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ThroughputGauge />
      <ParetoChart />
      <CorrelationInsights />
    </div>
  );
}
