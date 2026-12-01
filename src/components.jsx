import { useEffect, useId, useRef, useState } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const safeVariant = ["primary", "secondary"].includes(variant) ? variant : "primary";
  return (
    <button
      className={cx("ui-button", `ui-button--${safeVariant}`, `ui-button--${size}`, className)}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({ label, children, size = "md", className = "", ...props }) {
  return (
    <button
      className={cx("ui-icon-button", `ui-icon-button--${size}`, className)}
      type="button"
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ label, helper, error, className = "", id, ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <label className={cx("ui-field", error && "is-error", className)} htmlFor={inputId}>
      {label && <span className="ui-field__label">{label}</span>}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={helper || error ? `${inputId}-message` : undefined}
        {...props}
      />
      {(helper || error) && (
        <small id={`${inputId}-message`} className="ui-field__message">
          {error || helper}
        </small>
      )}
    </label>
  );
}

export function Textarea({ label, helper, error, className = "", id, ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <label className={cx("ui-field", error && "is-error", className)} htmlFor={inputId}>
      {label && <span className="ui-field__label">{label}</span>}
      <textarea
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={helper || error ? `${inputId}-message` : undefined}
        {...props}
      />
      {(helper || error) && (
        <small id={`${inputId}-message`} className="ui-field__message">
          {error || helper}
        </small>
      )}
    </label>
  );
}

export function Select({ label, children, helper, error, className = "", id, ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <label className={cx("ui-field", error && "is-error", className)} htmlFor={inputId}>
      {label && <span className="ui-field__label">{label}</span>}
      <select
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={helper || error ? `${inputId}-message` : undefined}
        {...props}
      >
        {children}
      </select>
      {(helper || error) && (
        <small id={`${inputId}-message`} className="ui-field__message">
          {error || helper}
        </small>
      )}
    </label>
  );
}

export function DatePicker(props) {
  return <Input type="date" {...props} />;
}

export function Checkbox({ label, className = "", ...props }) {
  return (
    <label className={cx("ui-choice", className)}>
      <input type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function Radio({ label, className = "", ...props }) {
  return (
    <label className={cx("ui-choice", className)}>
      <input type="radio" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function Switch({ label, className = "", ...props }) {
  return (
    <label className={cx("ui-switch", className)}>
      <input type="checkbox" role="switch" {...props} />
      <span className="ui-switch__track" aria-hidden="true">
        <span />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}

export function AutoSelect({ label, options, listId = "autocomplete-options", ...props }) {
  return (
    <label className="ui-field">
      <span className="ui-field__label">{label}</span>
      <input type="text" list={listId} autoComplete="off" {...props} />
      <datalist id={listId}>
        {options.map((option) => (
          <option value={option} key={option} />
        ))}
      </datalist>
    </label>
  );
}

export function MultiSelect({ label = "Select items", options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const toggle = (option) =>
    onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option]);
  return (
    <div className="ui-field ui-multi-select">
      <span className="ui-field__label">{label}</span>
      <button type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <span>{value.length ? value.join(", ") : "Choose team members"}</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <div className="ui-multi-select__menu">
          {options.map((option) => (
            <Checkbox
              key={option}
              label={option}
              checked={value.includes(option)}
              onChange={() => toggle(option)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ButtonGroup({ options, value, onChange, label, disabled = false }) {
  return (
    <div
      className={cx("ui-button-group", disabled && "is-disabled")}
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <button
          className={value === option.value ? "is-active" : ""}
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          disabled={disabled}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Badge({ children, tone = "neutral", className = "" }) {
  return <span className={cx("ui-badge", `ui-badge--${tone}`, className)}>{children}</span>;
}

export function Avatar({ name, src, size = "md", className = "" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className={cx("ui-avatar", `ui-avatar--${size}`, className)} aria-label={name}>
      {src ? <img src={src} alt="" /> : initials}
    </span>
  );
}

export function Tooltip({ content, children = "?" }) {
  return (
    <button className="ui-tooltip" type="button" data-tooltip={content} aria-label={content}>
      {children}
    </button>
  );
}

export function Progress({ label, value, tone = "primary", success = false }) {
  const safeTone = ["primary", "success", "warning", "error"].includes(tone) ? tone : "primary";
  return (
    <div className="ui-progress">
      <div>
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <progress className={`is-${success ? "success" : safeTone}`} value={value} max="100">
        {value}%
      </progress>
    </div>
  );
}

export function Slider({ label, value, ...props }) {
  const id = useId();
  return (
    <label className="ui-field ui-slider" htmlFor={id}>
      <span className="ui-field__label">
        {label}
        <output>{value}</output>
      </span>
      <input id={id} type="range" value={value} {...props} />
    </label>
  );
}

export function Skeleton({ className = "", animate = true }) {
  return (
    <div className={cx("ui-skeleton", !animate && "is-static", className)} aria-hidden="true" />
  );
}

export function Card({ children, className = "" }) {
  return <article className={cx("ui-card", className)}>{children}</article>;
}

export function Divider({ label }) {
  return (
    <div className="ui-divider" role="separator">
      {label && <span>{label}</span>}
    </div>
  );
}

export function Alert({ tone = "info", title, children, onClose }) {
  return (
    <div className={`ui-alert ui-alert--${tone}`} role={tone === "error" ? "alert" : "status"}>
      <span className="ui-alert__icon" aria-hidden="true">
        {tone === "success" ? "✓" : tone === "error" ? "!" : "i"}
      </span>
      <div>
        {title && <strong>{title}</strong>}
        <p>{children}</p>
      </div>
      {onClose && (
        <button type="button" aria-label="Dismiss alert" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}

export function Toast({
  message,
  tone = "success",
  position = "bottom-right",
  inline = false,
  duration = 0,
  onClose,
}) {
  const icon = tone === "error" ? "!" : tone === "warning" ? "!" : "✓";
  useEffect(() => {
    if (!duration || !onClose) return undefined;
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [duration, onClose, message]);
  return (
    <div
      className={cx(
        inline ? "inline-toast" : "toast",
        `toast--${tone}`,
        inline || message ? "is-visible" : "",
        !inline && `toast--${position}`,
      )}
      role={tone === "error" ? "alert" : "status"}
      aria-live="polite"
    >
      <span aria-hidden="true">{icon}</span>
      <div>
        <strong>
          {tone === "success" ? "Completed" : tone === "error" ? "Needs attention" : "Notice"}
        </strong>
        <p>{message}</p>
      </div>
      {onClose && (
        <button type="button" aria-label="Dismiss notification" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}

function useOverlayDismiss(open, onClose, containerRef) {
  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [
        ...(containerRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? []),
      ].filter((element) => !element.disabled);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!containerRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    window.setTimeout(() => containerRef.current?.focus(), 0);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [containerRef, onClose, open]);
}

export function Popover({
  trigger = "Open popover",
  children,
  position = "bottom-start",
  tone = "neutral",
  open: controlledOpen,
  onOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const rootRef = useRef(null);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="ui-popover" ref={rootRef}>
      <Button
        variant="secondary"
        size="sm"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </Button>
      {open && (
        <div
          className={`ui-popover__panel ui-popover--${position} ui-popover--${tone}`}
          role="dialog"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function Modal({
  open,
  title,
  children,
  onClose,
  position = "center",
  size = "md",
  footer,
}) {
  const titleId = useId();
  const dialogRef = useRef(null);
  useOverlayDismiss(open, onClose, dialogRef);
  if (!open) return null;
  return (
    <div
      className={`ui-modal-backdrop ui-modal-backdrop--${position}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`ui-modal ui-modal--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="ui-modal__header">
          <div>
            <span className="ui-modal__eyebrow">Modal</span>
            <h2 id={titleId}>{title}</h2>
          </div>
          <IconButton label="Close modal" onClick={onClose}>
            ×
          </IconButton>
        </div>
        <div className="ui-modal__body">{children}</div>
        {footer && <div className="ui-modal__footer">{footer}</div>}
      </section>
    </div>
  );
}

export function Drawer({
  open,
  title,
  children,
  onClose,
  position = "right",
  size = "md",
  footer,
}) {
  const titleId = useId();
  const drawerRef = useRef(null);
  useOverlayDismiss(open, onClose, drawerRef);
  if (!open) return null;
  return (
    <div
      className="ui-drawer-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className={`ui-drawer ui-drawer--${position} ui-drawer--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={drawerRef}
      >
        <div className="ui-drawer__header">
          <div>
            <span>Drawer</span>
            <h2 id={titleId}>{title}</h2>
          </div>
          <IconButton label="Close drawer" onClick={onClose}>
            ×
          </IconButton>
        </div>
        <div className="ui-drawer__body">{children}</div>
        {footer && <div className="ui-drawer__footer">{footer}</div>}
      </aside>
    </div>
  );
}

export function Grid({ items, renderItem, className = "" }) {
  return <div className={cx("ui-grid", className)}>{items.map(renderItem)}</div>;
}

export function Accordion({ items }) {
  return (
    <div className="ui-accordion">
      {items.map((item, index) => (
        <details key={item.title} open={index === 0}>
          <summary>
            {item.title}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{item.body}</p>
        </details>
      ))}
    </div>
  );
}

export function Tabs({ items, value, onChange, label = "Tabs" }) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          className={value === item.value ? "is-active" : ""}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Pagination({ count, page, onPageChange, className = "" }) {
  const totalPages = Math.max(1, Number(count) || 1);
  const currentPage = Math.min(totalPages, Math.max(1, Number(page) || 1));
  const goTo = (nextPage) => {
    const safePage = Math.min(totalPages, Math.max(1, nextPage));
    if (safePage !== currentPage) onPageChange(safePage);
  };
  return (
    <nav className={cx("ui-pagination", className)} aria-label="Pagination">
      <button
        type="button"
        className="ui-pagination__previous"
        disabled={currentPage === 1}
        onClick={() => goTo(currentPage - 1)}
        aria-label="Go to previous page"
      >
        <span aria-hidden="true">←</span>
        Previous
      </button>
      <div className="ui-pagination__pages">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
          <button
            type="button"
            key={number}
            className={number === currentPage ? "is-active" : ""}
            aria-current={number === currentPage ? "page" : undefined}
            aria-label={`Go to page ${number}`}
            onClick={() => goTo(number)}
          >
            {number}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="ui-pagination__next"
        disabled={currentPage === totalPages}
        onClick={() => goTo(currentPage + 1)}
        aria-label="Go to next page"
      >
        Next
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="ui-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={item}>
            {index > 0 && <span aria-hidden="true">/</span>}
            <span aria-current={index === items.length - 1 ? "page" : undefined}>{item}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function DataTable({ columns, rows, rowKey = "id", emptyMessage = "No matching records." }) {
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th scope="col" key={column.key}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row) => (
              <tr key={row[rowKey]}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="ui-table__empty">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Dialog({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div
      className="ui-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="ui-dialog__heading">
          <h2 id="dialog-title">{title}</h2>
          <IconButton label="Close dialog" onClick={onClose}>
            ×
          </IconButton>
        </div>
        {children}
      </section>
    </div>
  );
}
