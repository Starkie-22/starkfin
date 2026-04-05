import { useApp } from "../../context/AppContext";
import { LogoMark, SunIcon, MoonIcon } from "../../assets/icons";
import Dropdown from "../ui/Dropdown";
import "./Header.css";
import { MOBILE_NAV_ITEMS, PAGE_TITLES, ROLE_OPTIONS } from "../../data/layout";

export default function Header() {
  const { activePage, role, setRole, theme, toggleTheme, setActivePage } =
    useApp();

  return (
    <header className="header">
      <div className="header-left">
        <LogoMark
          size={22}
          className="header-logo-mark"
          aria-label="Starkfin logo"
        />
        <h1 className="header-page-title">{PAGE_TITLES[activePage]}</h1>
      </div>

      <div className="header-right">
        <Dropdown
          label="View as"
          value={role}
          onChange={setRole}
          options={ROLE_OPTIONS}
          size="sm"
          className="header-role-dropdown"
        />

        <span className={`header-role-badge header-role-badge--${role}`}>
          {role === "admin" ? "✦ Admin" : "☺ Viewer"}
        </span>

        <button
          className="header-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>
      </div>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {MOBILE_NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`mobile-nav-item${activePage === id ? " active" : ""}`}
            onClick={() => setActivePage(id)}
            aria-current={activePage === id ? "page" : undefined}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
