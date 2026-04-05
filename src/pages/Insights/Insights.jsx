import { useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORY_ICONS } from "../../data/mockData";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  Legend,
} from "recharts";
import "./Insights.css";
import { MONTH_LABELS } from "../../data/insights";

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip-box">
      <p className="ctt-label">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="ctt-row" style={{ color: p.color }}>
          <span>{p.name}:</span>
          <span className="tabular">₹{p.value.toLocaleString("en-IN")}</span>
        </p>
      ))}
    </div>
  );
};


export default function Insights() {
  const { transactions, chartColors } = useApp();

  const data = useMemo(() => {
    const catMap = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        catMap[t.category] = (catMap[t.category] || 0) + t.amount;
      });
    const categorySpend = Object.entries(catMap)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);

    const monthMap = {};
    transactions.forEach((t) => {
      const m = t.date.slice(5, 7);
      if (!monthMap[m])
        monthMap[m] = { month: MONTH_LABELS[m], income: 0, expenses: 0 };
      if (t.type === "income") monthMap[m].income += t.amount;
      else monthMap[m].expenses += t.amount;
    });
    const monthlyData = Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, v]) => v);

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    const netSavings = totalIncome - totalExpenses;

    const savingsData = monthlyData.map((m) => ({
      month: m.month,
      savings: m.income - m.expenses,
    }));

    return {
      categorySpend,
      monthlyData,
      savingsData,
      totalIncome,
      totalExpenses,
      netSavings,
    };
  }, [transactions]);

  const {
    categorySpend,
    monthlyData,
    savingsData,
    totalIncome,
    totalExpenses,
    netSavings,
  } = data;

  const avgMonthlyExpense = monthlyData.length
    ? Math.round(
        monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length,
      )
    : 0;

  const savingsRate =
    totalIncome > 0 ? ((netSavings / totalIncome) * 100).toFixed(1) : 0;
  const topCategory = categorySpend[0] || null;
  const worstMonth = [...monthlyData].sort(
    (a, b) => b.expenses - a.expenses,
  )[0];
  const bestMonth = [...monthlyData].sort(
    (a, b) => b.income - b.expenses - (a.income - a.expenses),
  )[0];
  const maxCatAmt = categorySpend[0]?.amount || 1;

  return (
    <div className="insights-page">
      <section className="insights-summary" aria-label="Key metrics">
        <div className="insight-stat-card">
          <p className="ist-label">Savings Rate</p>
          <p
            className="ist-value tabular"
            style={{ color: "var(--color-primary)" }}
          >
            {savingsRate}%
          </p>
          <p className="ist-sub">of total income saved</p>
        </div>
        <div className="insight-stat-card">
          <p className="ist-label">Net Savings</p>
          <p
            className="ist-value tabular"
            style={{
              color:
                netSavings >= 0
                  ? "var(--color-income)"
                  : "var(--color-expense)",
            }}
          >
            {netSavings >= 0 ? "+" : "−"}₹
            {Math.abs(netSavings).toLocaleString("en-IN")}
          </p>
          <p className="ist-sub">income minus expenses</p>
        </div>
        <div className="insight-stat-card">
          <p className="ist-label">Avg Monthly Spend</p>
          <p
            className="ist-value tabular"
            style={{ color: "var(--color-warning)" }}
          >
            ₹{avgMonthlyExpense.toLocaleString("en-IN")}
          </p>
          <p className="ist-sub">
            across {monthlyData.length} month
            {monthlyData.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="insight-stat-card">
          <p className="ist-label">Top Category</p>
          <p
            className="ist-value"
            style={{ fontSize: "var(--text-base)", marginTop: "4px" }}
          >
            {topCategory ? (
              <>
                {CATEGORY_ICONS[topCategory.name]} {topCategory.name}
              </>
            ) : (
              "—"
            )}
          </p>
          <p className="ist-sub tabular">
            {topCategory ? fmt(topCategory.amount) : "No data"}
          </p>
        </div>
      </section>

      <section className="insights-section" aria-label="Monthly comparison">
        <h2 className="insights-section-title">Monthly Income vs Expenses</h2>
        <p className="insights-section-sub">Side-by-side breakdown per month</p>
        <div className="insights-chart-wrap">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={monthlyData}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              barGap={4}
            >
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
                tickFormatter={(v) =>
                  v >= 1000 ? `₹${(v / 1000).toFixed(0)}K` : `₹${v}`
                }
                tick={{ fontSize: 11, fill: chartColors.axisText }}
                tickLine={false}
                axisLine={false}
                width={58}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <Bar
                dataKey="income"
                name="Income"
                fill={chartColors.income}
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey="expenses"
                name="Expenses"
                fill={chartColors.expense}
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="insights-section" aria-label="Net savings per month">
        <h2 className="insights-section-title">Monthly Net Savings</h2>
        <p className="insights-section-sub">
          Positive = saved, negative = overspent
        </p>
        <div className="insights-chart-wrap">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={savingsData}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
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
                tickFormatter={(v) =>
                  v >= 0
                    ? `+₹${(v / 1000).toFixed(0)}K`
                    : `-₹${(Math.abs(v) / 1000).toFixed(0)}K`
                }
                tick={{ fontSize: 11, fill: chartColors.axisText }}
                tickLine={false}
                axisLine={false}
                width={64}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="savings"
                name="Net Savings"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              >
                {savingsData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={
                      entry.savings >= 0
                        ? chartColors.income
                        : chartColors.expense
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="insights-section" aria-label="Category spending">
        <h2 className="insights-section-title">Spending by Category</h2>
        <p className="insights-section-sub">Ranked highest to lowest</p>
        <div className="category-bars">
          {categorySpend.map((cat, i) => (
            <div className="cat-bar-row" key={cat.name}>
              <div className="cat-bar-label">
                <span className="cat-icon">
                  {CATEGORY_ICONS[cat.name] || "📦"}
                </span>
                <span className="cat-name">{cat.name}</span>
              </div>
              <div className="cat-bar-track">
                <div
                  className="cat-bar-fill"
                  style={{
                    width: `${(cat.amount / maxCatAmt) * 100}%`,
                    background:
                      i === 0 ? chartColors.expense : chartColors.balance,
                    opacity: Math.max(0.4, 1 - i * 0.08),
                  }}
                />
              </div>
              <span className="cat-bar-amount tabular">{fmt(cat.amount)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="insights-section" aria-label="Observations">
        <h2 className="insights-section-title">Key Observations</h2>
        <div className="observations">
          {topCategory && (
            <div className="observation observation--warning">
              <span className="obs-icon">⚠️</span>
              <div>
                <p className="obs-title">Highest spending category</p>
                <p className="obs-body">
                  <strong>{topCategory.name}</strong> accounts for{" "}
                  {fmt(topCategory.amount)} —{" "}
                  {((topCategory.amount / (totalExpenses || 1)) * 100).toFixed(
                    0,
                  )}
                  % of all spending.
                </p>
              </div>
            </div>
          )}
          {worstMonth && (
            <div className="observation observation--info">
              <span className="obs-icon">📅</span>
              <div>
                <p className="obs-title">Highest expense month</p>
                <p className="obs-body">
                  <strong>{worstMonth.month}</strong> had the highest expenses
                  at {fmt(worstMonth.expenses)}.
                  {worstMonth.income < worstMonth.expenses &&
                    " Expenses exceeded income this month."}
                </p>
              </div>
            </div>
          )}
          {bestMonth && (
            <div className="observation observation--success">
              <span className="obs-icon">✅</span>
              <div>
                <p className="obs-title">Best savings month</p>
                <p className="obs-body">
                  <strong>{bestMonth.month}</strong> was your best month — net
                  savings of {fmt(bestMonth.income - bestMonth.expenses)}.
                </p>
              </div>
            </div>
          )}
          <div className="observation observation--info">
            <span className="obs-icon">💡</span>
            <div>
              <p className="obs-title">Overall health</p>
              <p className="obs-body">
                With a savings rate of <strong>{savingsRate}%</strong>, your
                finances are{" "}
                {Number(savingsRate) >= 20
                  ? "in great shape. Keep it up!"
                  : Number(savingsRate) >= 10
                    ? "on track. Aim for 20% to build a stronger cushion."
                    : "below the recommended 20% threshold. Review your top expense categories."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
