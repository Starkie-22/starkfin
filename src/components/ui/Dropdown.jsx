import { useState, useRef, useEffect, useCallback, useId } from "react";
import "./Dropdown.css";

export default function Dropdown({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select…",
  size = "md",
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const wrapperRef = useRef(null);
  const menuRef = useRef(null);
  const uid = useId();

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption ? selectedOption.label : placeholder;

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || focusedIndex < 0 || !menuRef.current) return;
    const el = menuRef.current.children[focusedIndex];
    el?.scrollIntoView({ block: "nearest" });
  }, [focusedIndex, isOpen]);

  const open = useCallback(() => {
    const idx = options.findIndex((o) => o.value === value);
    setFocusedIndex(idx >= 0 ? idx : 0);
    setIsOpen(true);
  }, [options, value]);

  const close = useCallback(() => {
    setIsOpen(false);
    setFocusedIndex(-1);
  }, []);

  const select = useCallback(
    (val) => {
      onChange(val);
      close();
    },
    [onChange, close],
  );

  const handleTriggerKeyDown = (e) => {
    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        isOpen ? close() : open();
        break;
      case "ArrowDown":
        e.preventDefault();
        isOpen
          ? setFocusedIndex((i) => Math.min(i + 1, options.length - 1))
          : open();
        break;
      case "ArrowUp":
        e.preventDefault();
        isOpen ? setFocusedIndex((i) => Math.max(i - 1, 0)) : open();
        break;
      case "Escape":
        close();
        break;
      default:
        break;
    }
  };

  const handleMenuKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0) select(options[focusedIndex].value);
        break;
      case "Escape":
        close();
        break;
      default:
        break;
    }
  };

  return (
    <div
      className={["dropdown", `dropdown--${size}`, className]
        .filter(Boolean)
        .join(" ")}
      ref={wrapperRef}
    >
      {label && (
        <span id={`${uid}-label`} className="dropdown-label">
          {label}
        </span>
      )}

      <div className="dropdown-group">
        <button
          type="button"
          className={`dropdown-trigger${isOpen ? " open" : ""}`}
          onClick={() => (isOpen ? close() : open())}
          onKeyDown={handleTriggerKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? `${uid}-label` : undefined}
        >
          <span className="dropdown-value">{displayLabel}</span>
          <svg
            className={`dropdown-chevron${isOpen ? " rotated" : ""}`}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {isOpen && (
          <ul
            className="dropdown-menu"
            role="listbox"
            ref={menuRef}
            aria-labelledby={label ? `${uid}-label` : undefined}
            onKeyDown={handleMenuKeyDown}
            tabIndex={-1}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                className={[
                  "dropdown-option",
                  option.value === value ? "selected" : "",
                  focusedIndex === index ? "focused" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onMouseEnter={() => setFocusedIndex(index)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  select(option.value);
                }}
              >
                <svg
                  className={`dropdown-check${option.value === value ? " visible" : ""}`}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{option.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
