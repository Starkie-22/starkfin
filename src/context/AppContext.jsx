import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { initialTransactions, generateId } from "../data/mockData";
import { CHART_COLORS, defaultContextFilters } from "../data/context";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );
  const [role, setRole] = useState("admin");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filters, setFilters] = useState(defaultContextFilters);
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );

  const chartColors = useMemo(() => CHART_COLORS[theme], [theme]);

  const addTransaction = useCallback(
    (txn) => setTransactions((p) => [{ ...txn, id: generateId() }, ...p]),
    [],
  );
  const editTransaction = useCallback(
    (id, upd) =>
      setTransactions((p) =>
        p.map((t) => (t.id === id ? { ...t, ...upd } : t)),
      ),
    [],
  );
  const deleteTransaction = useCallback(
    (id) => setTransactions((p) => p.filter((t) => t.id !== id)),
    [],
  );

  const updateFilter = useCallback(
    (k, v) => setFilters((f) => ({ ...f, [k]: v })),
    [],
  );
  const resetFilters = useCallback(() => setFilters(defaultFilters), []);

  const value = {
    theme,
    toggleTheme,
    chartColors,
    role,
    setRole,
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    filters,
    updateFilter,
    resetFilters,
    activePage,
    setActivePage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
