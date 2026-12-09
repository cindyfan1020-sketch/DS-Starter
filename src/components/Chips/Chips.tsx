import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./Chips.css";

export type ChipsVariant = "chips" | "map";
export type ChipsSize = "sm" | "md" | "lg";

export interface ChipsProps extends HTMLAttributes<HTMLButtonElement> {
  /** Figma: variant row — "chips" (border-based pagination) or "map" (shadow-based price labels) */
  variant?: ChipsVariant;
  /** Figma: Size */
  size?: ChipsSize;
  /** Whether this chip is the selected/active one. Sets aria-current="true". */
  isSelected?: boolean;
  /** Optional icon rendered inside the chip (e.g. a heart SVG for favorited map chips). */
  icon?: ReactNode;
  /** Called when the chip is clicked. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Native disabled — no click, not in Tab order. */
  disabled?: boolean;
  /** Chip label content (e.g. "1", "$99"). */
  children?: ReactNode;
}

/**
 * Pagination / price-label chips.
 *
 * Two visual variants:
 * - "chips": border-based styling for page numbers (1, 2, 3…).
 * - "map": shadow-based styling for map price labels ($99).
 *
 * Hover/Focus/Pressed are CSS pseudo-classes. Selected is controlled via `isSelected`.
 * Renders a native button element with aria-current for accessibility.
 */
export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  {
    variant = "chips",
    size = "md",
    isSelected = false,
    icon,
    onClick,
    children,
    className,
    disabled,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-chips",
    `ds-chips--${variant}`,
    `ds-chips--${size}`,
    isSelected ? "ds-chips--selected" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chips"
      aria-current={isSelected ? "true" : undefined}
      aria-pressed={isSelected}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
      {icon && <span className="ds-chips__icon">{icon}</span>}
    </button>
  );
});
