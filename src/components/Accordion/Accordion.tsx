import { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./Accordion.css";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items?: AccordionItem[];
  /** Whether only one item can be open at a time. By default, several can be open at once. */
  single?: boolean;
  defaultOpen?: string[];
  children?: ReactNode;
}

/**
 * A stack of titled sections that open and close.
 *
 * Follows the WAI-ARIA accordion pattern. Each title is a **button**, so Enter and Space just work;
 * only moving between titles is added on top (↑↓ Home End).
 * `aria-expanded` and `aria-controls` tie each title to its panel.
 *
 * Figma: node 208:3237 — State=Open / State=Closed.
 * Chevron always points down (no rotation). Title 22px, content 18px.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { items = [], single = false, defaultOpen = [], className, children, ...rest },
  ref,
) {
  const base = useId();
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const headers = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (id: string) => {
    setOpen((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return single ? [id] : [...prev, id];
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
    if (!usable.length) return;
    const at = usable.indexOf(index);
    let next: number | undefined;
    if (e.key === "ArrowDown") next = usable[(at + 1) % usable.length];
    else if (e.key === "ArrowUp") next = usable[(at - 1 + usable.length) % usable.length];
    else if (e.key === "Home") next = usable[0];
    else if (e.key === "End") next = usable[usable.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    headers.current[next]?.focus();
  };

  return (
    <div ref={ref} className={`ds-accordion${className ? ` ${className}` : ""}`} data-testid="ds-accordion" {...rest}>
      {items.map((item, i) => {
        const expanded = open.includes(item.id);
        const off = item.disabled;
        const headerId = `${base}-h-${item.id}`;
        const panelId = `${base}-p-${item.id}`;
        return (
          <div key={item.id} className="ds-accordion__item">
            <h3 className="ds-accordion__heading">
              <button
                type="button"
                id={headerId}
                ref={(node) => {
                  headers.current[i] = node;
                }}
                className="ds-accordion__trigger"
                aria-expanded={expanded}
                aria-controls={panelId}
                disabled={off}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="ds-accordion__title">{item.title}</span>
                <svg className="ds-accordion__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
                  <path d="M2.66667 6L8 11.3333L13.3333 6" strokeWidth="1.77778" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={headerId} className="ds-accordion__panel" hidden={!expanded}>
              <div className="ds-accordion__content">{item.content}</div>
            </div>
            <div className="ds-accordion__divider" aria-hidden />
          </div>
        );
      })}
      {children}
    </div>
  );
});
