import { useMemo } from "react";
import { useApp } from "../../context/AppContext";
import KPICard from "../../components/ui/KPICard";
import Badge from "../../components/ui/Badge";
import BalanceTrendChart from "../../components/charts/BalanceTrendChart";
import SpendingBreakdownChart from "../../components/charts/SpendingBreakdownChart";
import {
  CreditCardIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DollarIcon,
} from "../../assets/icons";
import {
  computeBalanceTrend,
  computeCategorySpend,
  CATEGORY_ICONS,
} from "../../data/mockData";
import "./Dashboard.css";

const fmt = (n) => n.toLocaleString("en-IN");

export default function Dashboard() {
  const { transactions, setActivePage } = useApp();

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    const balance = 50000 + income - expenses;
    const savings = income > 0 ? ((income - expenses) / income) * 100 : 0;
    return { income, expenses, balance, savings };
  }, [transactions]);

  const trendData = useMemo(
    () => computeBalanceTrend(transactions),
    [transactions],
  );
  const spendData = useMemo(
    () => computeCategorySpend(transactions),
    [transactions],
  );
  const recentTxns = useMemo(
    () =>
      [...transactions]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 6),
    [transactions],
  );

  return (
    <div className="dashboard">
      <section className="dashboard-kpis" aria-label="Financial summary">
        <KPICard
          title="Total Balance"
          value={stats.balance}
          delta={8.2}
          deltaLabel="vs last month"
          color="primary"
          icon={<CreditCardIcon size={16} />}
        />
        <KPICard
          title="Total Income"
          value={stats.income}
          delta={12.5}
          deltaLabel="vs last month"
          color="income"
          icon={<ArrowUpIcon size={16} />}
        />
        <KPICard
          title="Total Expenses"
          value={stats.expenses}
          delta={-3.1}
          deltaLabel="vs last month"
          color="expense"
          icon={<ArrowDownIcon size={16} />}
        />
        <KPICard
          title="Savings Rate"
          value={parseFloat(stats.savings.toFixed(1))}
          delta={2.4}
          deltaLabel="vs last month"
          color="savings"
          prefix=""
          icon={<DollarIcon size={16} />}
        />
      </section>

      <section className="dashboard-charts" aria-label="Charts">
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h2 className="chart-card-title">Balance Trend</h2>
              <p className="chart-card-subtitle">
                Monthly balance, income &amp; expense overview
              </p>
            </div>
          </div>
          <BalanceTrendChart data={trendData} />
        </div>

        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h2 className="chart-card-title">Spending Breakdown</h2>
              <p className="chart-card-subtitle">
                Expense distribution by category
              </p>
            </div>
          </div>
          <SpendingBreakdownChart data={spendData} />
        </div>
      </section>

      <section className="dashboard-recent" aria-label="Recent transactions">
        <div className="section-header">
          <h2 className="section-title">Recent Transactions</h2>
          <button
            className="link-btn"
            onClick={() => setActivePage("transactions")}
          >
            View all →
          </button>
        </div>

        <div className="recent-list">
          {recentTxns.length === 0 ? (
            <div className="empty-inline">No transactions yet.</div>
          ) : (
            recentTxns.map((txn) => (
              <div className="recent-item" key={txn.id}>
                <div className="recent-item-icon">
                  <span>{CATEGORY_ICONS[txn.category] || "📦"}</span>
                </div>
                <div className="recent-item-info">
                  <p className="recent-item-desc">{txn.description}</p>
                  <p className="recent-item-meta">
                    {txn.category} ·{" "}
                    {new Date(txn.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
                <div className="recent-item-right">
                  <p className={`recent-item-amount tabular ${txn.type}`}>
                    {txn.type === "income" ? "+" : "−"}₹{fmt(txn.amount)}
                  </p>
                  <Badge variant={txn.type}>{txn.type}</Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
