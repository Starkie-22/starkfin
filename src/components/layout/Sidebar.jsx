import { useApp } from "../../context/AppContext";
import { LogoMark } from "../../assets/icons";
import "./Sidebar.css";
import { NAV_ITEMS } from "../../data/layout";

export default function Sidebar() {
  const { activePage, setActivePage } = useApp();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <LogoMark size={28} aria-label="StarkFin logo" />
        <span className="sidebar-logo-name">StarkFin</span>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <ul role="list">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                className={`sidebar-nav-item${activePage === id ? " active" : ""}`}
                onClick={() => setActivePage(id)}
                aria-current={activePage === id ? "page" : undefined}
              >
                <span className="sidebar-nav-icon">
                  <Icon size={18} />
                </span>
                <span className="sidebar-nav-label">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
