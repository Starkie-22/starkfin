const svgBase = (size, rest) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  ...rest,
});

export function LogoMark({ size = 28, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      {...rest}
    >
      <rect
        x="2"
        y="2"
        width="11"
        height="11"
        rx="2"
        fill="var(--color-primary)"
      />
      <rect
        x="15"
        y="2"
        width="11"
        height="11"
        rx="2"
        fill="var(--color-primary)"
        opacity="0.5"
      />
      <rect
        x="2"
        y="15"
        width="11"
        height="11"
        rx="2"
        fill="var(--color-primary)"
        opacity="0.5"
      />
      <rect
        x="15"
        y="15"
        width="11"
        height="11"
        rx="2"
        fill="var(--color-primary)"
      />
    </svg>
  );
}

export function GridIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

export function DollarIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

export function PulseIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

export function SunIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

export function MoonIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function CreditCardIcon({ size = 16, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 16, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 16, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

export function SearchIcon({ size = 14, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function PlusIcon({ size = 14, ...rest }) {
  return (
    <svg {...svgBase(size, { strokeWidth: "2.5", ...rest })}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function EditIcon({ size = 14, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

export function TrashIcon({ size = 14, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

export function CloseIcon({ size = 18, ...rest }) {
  return (
    <svg {...svgBase(size, rest)}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
