export const CHART_COLORS = {
  light: {
    balance: "#01696f",
    income: "#437a22",
    expense: "#c0392b",
    categories: [
      "#01696f",
      "#e67e22",
      "#8e44ad",
      "#2980b9",
      "#27ae60",
      "#f39c12",
      "#c0392b",
      "#16a085",
    ],
    grid: "#d4d1ca",
    axisText: "#6b6860",
  },
  dark: {
    balance: "#4f98a3",
    income: "#6daa45",
    expense: "#e05a4a",
    categories: [
      "#4f98a3",
      "#fdab43",
      "#a86fdf",
      "#5591c7",
      "#6daa45",
      "#e8af34",
      "#e05a4a",
      "#3ec9b0",
    ],
    grid: "#363533",
    axisText: "#7a7876",
  },
};

export const defaultContextFilters = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date",
  sortDir: "desc",
  month: "all",
};
