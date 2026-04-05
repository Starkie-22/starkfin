import { CATEGORIES } from "./mockData";

const today = () => new Date().toISOString().slice(0, 10);

export const EMPTY = {
  description: "",
  category: "Food & Dining",
  type: "expense",
  amount: "",
  date: today(),
};

export const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }));

export const MONTHS = [
  { value: "all", label: "All Months" },
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

export const TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "income", label: "Income" },
  { value: "expense", label: "Expense" },
];

export const CATEGORY_OPTIONS_WITH_ICONS = [
  { value: "all", label: "All Categories" },
  ...CATEGORIES.map((c) => ({ value: c, label: c })),
];
