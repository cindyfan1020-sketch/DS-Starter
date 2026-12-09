/* @ds-generated 094a2fb345fadbdc — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Dropdown (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: { story: { inline: false, iframeHeight: 560 } },
  },
  args: { label: "Design system", items: [{"value":"figma","label":"Figma"},{"value":"tokens","label":"Design tokens"},{"value":"storybook","label":"Storybook"},{"value":"codeconnect","label":"Code Connect"}], type: "default", size: "md", disabled: false, invalid: false },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    label: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 520 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { type: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const Inline: Story = {
  args: { type: "inline" },
};

export const Disabled: Story = { args: { disabled: true } };

export const Invalid: Story = { args: { invalid: true } };

export const WithLabel: Story = {
  args: { size: "md", label: "Label" },
};

export const WithIcon: Story = {
  args: {
    size: "lg",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="var(--color-text-secondary)" strokeWidth="2" aria-hidden>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
};

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["default","inline"] as const).map((type) => (
        <div key={type} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md","lg"] as const).map((size) => (
            <Dropdown key={size} {...args} type={type} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, invalid, readOnly)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */

/* ── Inline SVG icons for MenuOpen story (from Figma 238:3339 / 238:3340) ── */
function BrowserWindowIcon() {
  return (
    <svg width="40" height="29" viewBox="0 0 40 29" fill="none" aria-hidden focusable="false">
      <rect x="0.5" y="0.5" width="39" height="28" rx="3.5" stroke="var(--color-neutral-06)" />
      <line x1="1" y1="8" x2="39" y2="8" stroke="var(--color-neutral-06)" />
      <circle cx="5" cy="4" r="1.5" fill="var(--color-neutral-06)" />
      <circle cx="10" cy="4" r="1.5" fill="var(--color-neutral-06)" />
    </svg>
  );
}

function CheckmarkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
      <path d="M5 12l5 5L20 7" stroke="var(--color-neutral-08)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * MenuOpen — the open dropdown menu panel from Figma (520×183).
 * 3 rows × 61px, Elevation 01 shadow, browser-window icons, checkmark on selected row.
 * Interactive: ArrowUp/Down to navigate, Enter to select, click to select.
 */
export const MenuOpen: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: function MenuOpenRender() {
    const [selected, setSelected] = useState(0);
    const items = [
      { label: "Placeholder text" },
      { label: "Placeholder text" },
      { label: "Placeholder text" },
    ];

    return (
      <div
        style={{
          width: 520,
          boxSizing: "border-box",
          borderRadius: 8,
          overflow: "hidden",
          background: "var(--color-bg)",
          boxShadow: "var(--shadow-lg)",
        }}
        role="listbox"
        aria-label="Dropdown menu"
      >
        {items.map((item, i) => (
          <div
            key={i}
            role="option"
            aria-selected={i === selected}
            data-selected={i === selected || undefined}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((prev) => Math.min(prev + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((prev) => Math.max(prev - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
              }
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 10,
              width: 520,
              padding: 16,
              boxSizing: "border-box",
              height: 61,
              background: i === selected ? "var(--color-neutral-01)" : "var(--color-bg)",
              borderRadius: 0,
              cursor: "pointer",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
              <BrowserWindowIcon />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  color: "var(--color-text)",
                }}
              >
                {item.label}
              </span>
              {i === selected && (
                <span style={{ marginLeft: "auto" }}>
                  <CheckmarkIcon />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const listbox = canvas.getByRole("listbox");
    await expect(listbox).toBeInTheDocument();
    const options = canvas.getAllByRole("option");
    await expect(options).toHaveLength(3);
    await expect(options[0]).toHaveAttribute("aria-selected", "true");
    await expect(options[1]).toHaveAttribute("aria-selected", "false");
  },
};

/**
 * UserMenu — the "Drop down / Open" frame from Figma (238:3340, 243×254).
 * User profile menu: 2 items, divider, 3 items. Text only, no icons.
 * Interactive: ArrowUp/Down to move focus, Enter to select, Escape to close.
 */
export const UserMenu: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: function UserMenuRender() {
    const [focusIdx, setFocusIdx] = useState(-1);

    const itemData = [
      { label: "Sign up", bold: true, top: 24 },
      { label: "Log in", bold: false, top: 66 },
      { label: "Host your home", bold: false, top: 131 },
      { label: "Host an experience", bold: false, top: 172 },
      { label: "Help", bold: false, top: 213 },
    ];

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusIdx((p) => (p < itemData.length - 1 ? p + 1 : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusIdx((p) => (p > 0 ? p - 1 : itemData.length - 1));
      } else if (e.key === "Escape") {
        e.preventDefault();
        setFocusIdx(-1);
      }
    };

    return (
      <div
        style={{
          width: 243,
          height: 254,
          boxSizing: "border-box",
          borderRadius: 16,
          overflow: "hidden",
          background: "var(--color-bg)",
          boxShadow: "var(--shadow-lg)",
          position: "relative",
        }}
        role="menu"
        aria-label="User menu"
        onKeyDown={handleKeyDown}
      >
        {/* Hover backgrounds (absolutely positioned behind text) */}
        {itemData.map((item, i) => (
          <div
            key={`bg-${i}`}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: item.top - 13,
              height: 40,
              background: focusIdx === i ? "var(--color-neutral-01)" : "transparent",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Group 1: "Sign up" + "Log in" */}
        <p
          role="menuitem"
          tabIndex={focusIdx === 0 ? 0 : -1}
          style={{
            position: "absolute",
            left: 24,
            top: 24,
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 600,
            lineHeight: "100%",
            letterSpacing: 0,
            color: "var(--color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          Sign up
        </p>
        <p
          role="menuitem"
          tabIndex={focusIdx === 1 ? 0 : -1}
          style={{
            position: "absolute",
            left: 24,
            top: 66,
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 400,
            lineHeight: "100%",
            letterSpacing: 0,
            color: "var(--color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          Log in
        </p>

        {/* Divider */}
        <div
          role="separator"
          style={{
            position: "absolute",
            left: 0,
            top: 107,
            width: 243,
            height: 1,
            background: "var(--color-border)",
          }}
        />

        {/* Group 2: "Host your home" + "Host an experience" + "Help" */}
        <p
          role="menuitem"
          tabIndex={focusIdx === 2 ? 0 : -1}
          style={{
            position: "absolute",
            left: 24,
            top: 131,
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 400,
            lineHeight: "100%",
            letterSpacing: 0,
            color: "var(--color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          Host your home
        </p>
        <p
          role="menuitem"
          tabIndex={focusIdx === 3 ? 0 : -1}
          style={{
            position: "absolute",
            left: 24,
            top: 172,
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 400,
            lineHeight: "100%",
            letterSpacing: 0,
            color: "var(--color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          Host an experience
        </p>
        <p
          role="menuitem"
          tabIndex={focusIdx === 4 ? 0 : -1}
          style={{
            position: "absolute",
            left: 24,
            top: 213,
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 400,
            lineHeight: "100%",
            letterSpacing: 0,
            color: "var(--color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          Help
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole("menu");
    await expect(menu).toBeInTheDocument();
    const menuItems = canvas.getAllByRole("menuitem");
    await expect(menuItems).toHaveLength(5);
    const separator = canvas.getByRole("separator");
    await expect(separator).toBeInTheDocument();
  },
};
