import "./KPICard.css";

export default function KPICard({
  title,
  value,
  delta,
  deltaLabel,
  icon,
  color = "primary",
  prefix = "₹",
}) {
  const isPositive = delta > 0;
  const isNeutral = delta === 0 || delta === undefined;

  return (
    <div className={`kpi-card kpi-card--${color}`}>
      <div className="kpi-card-header">
        <span className="kpi-card-title">{title}</span>
        {icon && <span className="kpi-card-icon">{icon}</span>}
      </div>
      <div className="kpi-card-value tabular">
        <span className="kpi-prefix">{prefix}</span>
        {value.toLocaleString("en-IN")}
      </div>
      {!isNeutral && (
        <div
          className={`kpi-card-delta ${isPositive ? "positive" : "negative"}`}
        >
          <span className="kpi-delta-arrow">{isPositive ? "↑" : "↓"}</span>
          <span className="kpi-delta-pct">{Math.abs(delta).toFixed(1)}%</span>
          {deltaLabel && <span className="kpi-delta-label">{deltaLabel}</span>}
        </div>
      )}
    </div>
  );
}
