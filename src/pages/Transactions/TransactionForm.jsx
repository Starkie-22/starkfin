import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import Dropdown from "../../components/ui/Dropdown";
import { CloseIcon } from "../../assets/icons";
import "./Transactions.css";
import { CATEGORY_OPTIONS, EMPTY } from "../../data/transactions";

export default function TransactionForm({ onClose, editingTxn }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(
      editingTxn ? { ...editingTxn, amount: String(editingTxn.amount) } : EMPTY,
    );
  }, [editingTxn]);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = "Enter a valid positive amount";
    if (!form.date) e.date = "Date is required";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    const payload = { ...form, amount: Number(form.amount) };
    if (editingTxn) editTransaction(editingTxn.id, payload);
    else addTransaction(payload);
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
      >
        <div className="modal-header">
          <h2 id="form-title" className="modal-title">
            {editingTxn ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <span className="form-label">Type</span>
            <div className="form-type-toggle">
              {["expense", "income"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`type-btn type-btn--${t}${form.type === t ? " active" : ""}`}
                  onClick={() => set("type", t)}
                >
                  {t === "income" ? "↑ Income" : "↓ Expense"}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="f-desc">
              Description
            </label>
            <input
              id="f-desc"
              className={`form-input${errors.description ? " error" : ""}`}
              type="text"
              placeholder="e.g. Grocery Store"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
            {errors.description && (
              <p className="form-error">{errors.description}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="f-amount">
              Amount (₹)
            </label>
            <input
              id="f-amount"
              className={`form-input${errors.amount ? " error" : ""}`}
              type="number"
              min="0"
              step="0.01"
              placeholder="0"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
            />
            {errors.amount && <p className="form-error">{errors.amount}</p>}
          </div>

          <div className="form-field">
            <Dropdown
              label="Category"
              value={form.category}
              onChange={(v) => set("category", v)}
              options={CATEGORY_OPTIONS}
              size="md"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="f-date">
              Date
            </label>
            <input
              id="f-date"
              className={`form-input${errors.date ? " error" : ""}`}
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
            {errors.date && <p className="form-error">{errors.date}</p>}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingTxn ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
