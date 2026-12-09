import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "full" | "small";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type — Primary, Secondary, or Tertiary */
  variant?: ButtonVariant;
  /** Figma: Size — Full-width or Small */
  size?: ButtonSize;
  /** Shows a three-dot loading spinner instead of children. Button is also disabled. */
  isLoading?: boolean;
  children?: ReactNode;
}

/**
 * A button that initiates an action.
 *
 * Figma: node 232:1522 — Primary (gradient), Secondary (dark), Tertiary (bordered).
 * Font: Inter 16px Semibold (600). Padding: 14px vertical. Radius: 8px.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "full", className, children, type = "button", isLoading, disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    isLoading ? "ds-button--loading" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-button" disabled={disabled || isLoading} {...rest}>
      {isLoading ? (
        <span className="ds-button__loader" aria-hidden>
          <span className="ds-button__dot" />
          <span className="ds-button__dot" />
          <span className="ds-button__dot" />
        </span>
      ) : (
        children
      )}
    </button>
  );
});
