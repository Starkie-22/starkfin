import { DollarIcon, GridIcon, PulseIcon } from "../assets/icons";

export const PAGE_TITLES = {
  dashboard: "Dashboard",
  transactions: "Transactions",
  insights: "Insights",
};

export const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "viewer", label: "Viewer" },
];

export const MOBILE_NAV_ITEMS = [
  { id: "dashboard", label: "Home", Icon: GridIcon },
  { id: "transactions", label: "Txns", Icon: DollarIcon },
  { id: "insights", label: "Insights", Icon: PulseIcon },
];

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: GridIcon },
  { id: "transactions", label: "Transactions", Icon: DollarIcon },
  { id: "insights", label: "Insights", Icon: PulseIcon },
];
