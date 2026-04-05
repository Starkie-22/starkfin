import { useMemo, useState, useCallback } from "react";
import { useApp } from "../../context/AppContext";
import Badge from "../../components/ui/Badge";
import Dropdown from "../../components/ui/Dropdown";
import TransactionForm from "./TransactionForm";
import {
  SearchIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
  CloseIcon,
} from "../../assets/icons";
import { CATEGORIES, CATEGORY_ICONS } from "../../data/mockData";
import { MONTHS, TYPE_OPTIONS } from "../../data/transactions";
import "./Transactions.css";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  ...CATEGORIES.map((c) => ({ value: c, label: c })),
];

const fmt = (n) => n.toLocaleString("en-IN");

function DeleteConfirmDialog({ description, onConfirm, onCancel }) {
  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        className="modal modal--sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <div className="modal-header">
          <h2 id="confirm-title" className="modal-title">
            Delete Transaction
          </h2>
          <button className="modal-close" onClick={onCancel} aria-label="Close">
            <CloseIcon size={18} />
          </button>
        </div>
        <p className="confirm-body">
          Are you sure you want to delete <strong>"{description}"</strong>? This
          cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Transactions() {
  const {
    transactions,
    filters,
    updateFilter,
    resetFilters,
    role,
    deleteTransaction,
  } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingTxn, setEditingTxn] = useState(null);
  const [deletingTxn, setDeletingTxn] = useState(null);
  const isAdmin = role === "admin";

  const filtered = useMemo(() => {
    let list = [...transactions];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q),
      );
    }
    if (filters.type !== "all")
      list = list.filter((t) => t.type === filters.type);
    if (filters.category !== "all")
      list = list.filter((t) => t.category === filters.category);
    if (filters.month !== "all")
      list = list.filter((t) => t.date.slice(5, 7) === filters.month);

    list.sort((a, b) => {
      if (filters.sortBy === "amount")
        return filters.sortDir === "desc"
          ? b.amount - a.amount
          : a.amount - b.amount;
      return filters.sortDir === "desc"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date);
    });

    return list;
  }, [transactions, filters]);

  const activeCount = [
    filters.search,
    filters.type !== "all",
    filters.category !== "all",
    filters.month !== "all",
  ].filter(Boolean).length;

  const handleEdit = useCallback((txn) => {
    setEditingTxn(txn);
    setShowForm(true);
  }, []);
  const handleDeleteRequest = useCallback((txn) => setDeletingTxn(txn), []);
  const handleDeleteConfirm = useCallback(() => {
    if (deletingTxn) deleteTransaction(deletingTxn.id);
    setDeletingTxn(null);
  }, [deletingTxn, deleteTransaction]);
  const handleFormClose = useCallback(() => {
    setShowForm(false);
    setEditingTxn(null);
  }, []);

  const toggleSort = useCallback(
    (field) => {
      if (filters.sortBy === field)
        updateFilter("sortDir", filters.sortDir === "desc" ? "asc" : "desc");
      else {
        updateFilter("sortBy", field);
        updateFilter("sortDir", "desc");
      }
    },
    [filters.sortBy, filters.sortDir, updateFilter],
  );

  return (
    <div className="transactions-page">
      <div className="txn-toolbar">
        <div className="txn-filters">
          <div className="txn-search-wrap">
            <SearchIcon size={14} className="txn-search-icon" />
            <input
              className="txn-search"
              type="text"
              placeholder="Search transactions…"
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              aria-label="Search transactions"
            />
          </div>

          <Dropdown
            label="Type"
            value={filters.type}
            onChange={(v) => updateFilter("type", v)}
            options={TYPE_OPTIONS}
            size="sm"
          />

          <Dropdown
            label="Category"
            value={filters.category}
            onChange={(v) => updateFilter("category", v)}
            options={CATEGORY_OPTIONS}
            size="sm"
          />

          <Dropdown
            label="Month"
            value={filters.month}
            onChange={(v) => updateFilter("month", v)}
            options={MONTHS}
            size="sm"
          />

          {activeCount > 0 && (
            <button className="txn-reset-btn" onClick={resetFilters}>
              Clear {activeCount} filter{activeCount > 1 ? "s" : ""}
            </button>
          )}
        </div>

        {isAdmin && (
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <PlusIcon size={14} />
            Add Transaction
          </button>
        )}
      </div>

      <p className="txn-count">
        {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
        {activeCount > 0 ? " (filtered)" : ""}
      </p>

      <div className="txn-table-wrap">
        {filtered.length === 0 ? (
          <div className="txn-empty">
            <SearchIcon
              size={40}
              style={{
                color: "var(--color-text-faint)",
                margin: "0 auto 12px",
              }}
            />
            <p>No transactions match your filters.</p>
            <button className="link-btn" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <table className="txn-table" role="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>
                  <button
                    className="sort-btn"
                    onClick={() => toggleSort("date")}
                  >
                    Date{" "}
                    {filters.sortBy === "date"
                      ? filters.sortDir === "desc"
                        ? "↓"
                        : "↑"
                      : "↕"}
                  </button>
                </th>
                <th>Type</th>
                <th>
                  <button
                    className="sort-btn"
                    onClick={() => toggleSort("amount")}
                  >
                    Amount{" "}
                    {filters.sortBy === "amount"
                      ? filters.sortDir === "desc"
                        ? "↓"
                        : "↑"
                      : "↕"}
                  </button>
                </th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((txn) => (
                <tr key={txn.id} className="txn-row">
                  <td>
                    <div className="txn-category-cell">
                      <span className="txn-cat-icon">
                        {CATEGORY_ICONS[txn.category] || "📦"}
                      </span>
                      <span className="txn-cat-name">{txn.category}</span>
                    </div>
                  </td>
                  <td className="txn-desc">{txn.description}</td>
                  <td className="txn-date tabular">
                    {new Date(txn.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td>
                    <Badge variant={txn.type}>{txn.type}</Badge>
                  </td>
                  <td className={`txn-amount tabular ${txn.type}`}>
                    {txn.type === "income" ? "+" : "−"}₹{fmt(txn.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      <div className="txn-actions">
                        <button
                          className="txn-action-btn edit"
                          onClick={() => handleEdit(txn)}
                          aria-label="Edit transaction"
                          title="Edit"
                        >
                          <EditIcon size={14} />
                        </button>
                        <button
                          className="txn-action-btn delete"
                          onClick={() => handleDeleteRequest(txn)}
                          aria-label="Delete transaction"
                          title="Delete"
                        >
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <TransactionForm onClose={handleFormClose} editingTxn={editingTxn} />
      )}

      {deletingTxn && (
        <DeleteConfirmDialog
          description={deletingTxn.description}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingTxn(null)}
        />
      )}
    </div>
  );
}
