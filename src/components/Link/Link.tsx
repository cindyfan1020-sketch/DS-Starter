import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  /** Show a chevron-right icon after the text. */
  hasIcon?: boolean;
  /** Disabled — removes `href` so the link does not go anywhere. */
  disabled?: boolean;
}

/**
 * A text link with optional chevron icon.
 *
 * Figma: node 232:1522 — Links section.
 * Font: Inter 14px Semibold (600), color #222222.
 * Optional 16×16 chevron-right icon.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { className, children, hasIcon = false, disabled = false, href, ...rest },
  ref,
) {
  const classes = ["ds-link", hasIcon && "ds-link--hasicon", disabled && "ds-link--disabled", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      <span className="ds-link__text">{children}</span>
      {hasIcon && (
        <svg className="ds-link__icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
});
