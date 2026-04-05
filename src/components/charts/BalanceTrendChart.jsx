import { useApp } from "../../context/AppContext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import "./Charts.css";

const formatY = (v) =>
  v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${(v / 1000).toFixed(0)}K`;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          className="chart-tooltip-row"
          style={{ color: entry.color }}
        >
          <span className="chart-tooltip-name">{entry.name}:</span>
          <span className="chart-tooltip-value tabular">
            ₹{entry.value.toLocaleString("en-IN")}
          </span>
        </p>
      ))}
    </div>
  );
};

export default function BalanceTrendChart({ data }) {
  const { chartColors } = useApp();

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradBalance" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor={chartColors.balance}
              stopOpacity={0.15}
            />
            <stop
              offset="95%"
              stopColor={chartColors.balance}
              stopOpacity={0}
            />
          </linearGradient>
          <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor={chartColors.income}
              stopOpacity={0.12}
            />
            <stop offset="95%" stopColor={chartColors.income} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={chartColors.grid}
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: chartColors.axisText }}
          tickLine={false}
          axisLine={{ stroke: chartColors.grid }}
        />
        <YAxis
          tickFormatter={formatY}
          tick={{ fontSize: 11, fill: chartColors.axisText }}
          tickLine={false}
          axisLine={false}
          width={58}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
        <Area
          type="monotone"
          dataKey="balance"
          name="Balance"
          stroke={chartColors.balance}
          strokeWidth={2}
          fill="url(#gradBalance)"
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Area
          type="monotone"
          dataKey="income"
          name="Income"
          stroke={chartColors.income}
          strokeWidth={1.5}
          fill="url(#gradIncome)"
          dot={false}
          activeDot={{ r: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
