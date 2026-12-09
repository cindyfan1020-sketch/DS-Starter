import { useState, Fragment } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import airbnbLogo from "../../../my-assets/images/airbnb-logo.png";
import searchBtnIcon from "../../../my-assets/images/header-search-btn.svg";
import menuIcon from "../../../my-assets/images/header-menu.svg";
import avatarIcon from "../../../my-assets/images/header-avatar.svg";

const meta = {
  title: "Components/Navigation",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── MainNavigation — Figma Top Bar (239:2831), 1440×81 ── */
export const MainNavigation: Story = {
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: function MainNavigationRender() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
      <div style={{ width: "100%", maxWidth: 1440, margin: "0 auto" }}>
        <nav
          aria-label="Main navigation"
          style={{
            width: "100%",
            height: 81,
            boxSizing: "border-box",
            background: "var(--color-bg)",
            border: "1px solid var(--color-border)",
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Zone 1: Logo */}
          <img
            src={airbnbLogo}
            alt="Airbnb"
            style={{
              position: "absolute",
              left: 79,
              top: "50%",
              transform: "translateY(-50%)",
              width: 102,
              height: 32,
              objectFit: "contain",
              flexShrink: 0,
            }}
          />

          {/* Zone 2: Search pill (centered) */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Search"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 24,
              padding: "8px 8px 8px 28px",
              borderRadius: 500,
              border: "1px solid var(--color-neutral-02)",
              background: "var(--color-bg)",
              boxShadow: "0px 4px 2px 0px rgba(0,0,0,0.04)",
              cursor: "pointer",
              margin: "0 auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  color: "var(--color-text)",
                  whiteSpace: "nowrap",
                }}
              >
                Anywhere
              </span>

              <div
                style={{
                  width: 1,
                  height: 24,
                  background: "var(--color-border)",
                  flexShrink: 0,
                }}
              />

              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  color: "var(--color-text)",
                  whiteSpace: "nowrap",
                }}
              >
                Any week
              </span>

              <div
                style={{
                  width: 1,
                  height: 24,
                  background: "var(--color-border)",
                  flexShrink: 0,
                }}
              />

              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  color: "var(--color-neutral-08)",
                  whiteSpace: "nowrap",
                }}
              >
                Add guests
              </span>
            </div>

            <img
              src={searchBtnIcon}
              alt=""
              aria-hidden
              style={{ width: 32, height: 32, flexShrink: 0 }}
            />
          </div>

          {/* Zone 3: Right actions */}
          <div
            style={{
              position: "absolute",
              right: 80,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 16,
              height: 38,
            }}
          >
            <button
              type="button"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                lineHeight: "100%",
                letterSpacing: 0,
                color: "var(--color-text)",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Become a Host
            </button>

            <button
              type="button"
              aria-label="Choose language"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
                focusable="false"
              >
                <circle cx="8" cy="8" r="7" stroke="var(--color-text)" strokeWidth="1.5" />
                <ellipse cx="8" cy="8" rx="3" ry="7" stroke="var(--color-text)" strokeWidth="1.2" />
                <line x1="1" y1="8" x2="15" y2="8" stroke="var(--color-text)" strokeWidth="1.2" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="User menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                height: 38,
                padding: "0 8px",
                borderRadius: 29,
                border: "1px solid var(--color-neutral-02)",
                background: "var(--color-bg)",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <img
                src={menuIcon}
                alt=""
                aria-hidden
                style={{ width: 14, height: "auto" }}
              />

              <div style={{ position: "relative", width: 30, height: 30 }}>
                <img
                  src={avatarIcon}
                  alt=""
                  aria-hidden
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: -2,
                    right: -2,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    border: "2px solid var(--color-bg)",
                  }}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* UserMenu dropdown */}
        {menuOpen && (
          <div
            style={{
              position: "absolute",
              right: 80,
              top: 76,
              zIndex: 50,
            }}
          >
            <div
              style={{
                width: 243,
                borderRadius: 16,
                overflow: "hidden",
                background: "var(--color-bg)",
                boxShadow: "var(--shadow-lg)",
              }}
              role="menu"
              aria-label="User menu"
            >
              {[
                { label: "Sign up", bold: true },
                { label: "Log in", bold: false },
              ].map((item, i) => (
                <div
                  key={`a-${i}`}
                  role="menuitem"
                  tabIndex={0}
                  style={{
                    padding: "12px 24px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: item.bold ? 600 : 400,
                    lineHeight: "100%",
                    color: "var(--color-text)",
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </div>
              ))}
              <div
                role="separator"
                style={{
                  height: 1,
                  background: "var(--color-border)",
                }}
              />
              {["Host your home", "Host an experience", "Help"].map(
                (label, i) => (
                  <div
                    key={`b-${i}`}
                    role="menuitem"
                    tabIndex={0}
                    style={{
                      padding: "12px 24px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: 400,
                      lineHeight: "100%",
                      color: "var(--color-text)",
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </div>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation");
    await expect(nav).toBeInTheDocument();
    await expect(canvas.getByAltText("Airbnb")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /search/i })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /user menu/i })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /choose language/i })).toBeInTheDocument();
  },
};

/* ── StaysNavigation — Figma Stays Navigation (239:2832), 352×48 ── */

type Segment = { label: string; placeholder?: string };

type StaysNavigationProps = {
  logoSrc?: string;
  segments: Segment[];
  onSegmentClick?: (index: number) => void;
  onSearch?: () => void;
};

function StaysNavigationPill({
  segments,
  onSegmentClick,
  onSearch,
}: StaysNavigationProps) {
  return (
    <div
      data-testid="ds-stays-navigation"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 24,
        padding: "8px 8px 8px 28px",
        borderRadius: 500,
        border: "1px solid var(--color-neutral-02)",
        background: "var(--color-bg)",
        boxShadow: "0px 4px 2px 0px rgba(0,0,0,0.04)",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {segments.map((seg, i) => (
          <Fragment key={seg.label}>
            {i > 0 && (
              <div
                style={{
                  width: 1,
                  height: 24,
                  background: "var(--color-border)",
                  flexShrink: 0,
                }}
                aria-hidden
              />
            )}
            <button
              type="button"
              onClick={() => onSegmentClick?.(i)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: i < 2 ? 600 : 400,
                lineHeight: "normal",
                letterSpacing: 0,
                color: i < 2 ? "var(--color-text)" : "var(--color-neutral-08)",
                whiteSpace: "nowrap",
                background: "transparent",
                border: "none",
                padding: "4px 8px",
                borderRadius: 4,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "var(--color-neutral-01)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "transparent";
              }}
            >
              {seg.label}
            </button>
          </Fragment>
        ))}
      </div>

      <button
        type="button"
        aria-label="Search"
        onClick={onSearch}
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "var(--color-primary)",
          border: "none",
          padding: 0,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
          focusable="false"
        >
          <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
          <circle cx="15" cy="15" r="4" stroke="white" strokeWidth="2" />
          <line
            x1="21.2929"
            y1="21.7071"
            x2="17.0503"
            y2="17.4645"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      </button>
    </div>
  );
}

export const StaysNavigation: Story = {
  parameters: {
    controls: { disable: true },
    layout: "centered",
  },
  render: function StaysNavigationRender() {
    return (
      <StaysNavigationPill
        segments={[
          { label: "Anywhere" },
          { label: "Any week" },
          { label: "Add guests" },
        ]}
        onSegmentClick={(i: number) => console.log("Segment clicked:", i)}
        onSearch={() => console.log("Search clicked")}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pill = canvas.getByTestId("ds-stays-navigation");
    await expect(pill).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Anywhere" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Any week" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Add guests" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Search" })).toBeInTheDocument();
  },
};

/* ── ExpandedStaysNavigation — Figma Navigation, variant "Expanded Stays Navigation" (239:2833), ~745×66 ── */

type ExpandedSegment = { label: string; placeholder: string; value?: string };

type ExpandedStaysNavigationProps = {
  segments: ExpandedSegment[];
  onSegmentClick?: (index: number) => void;
  onSearch?: () => void;
};

function SearchCircleLarge({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
    >
      <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
      <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
      <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" stroke="white" strokeWidth="2.97222" />
    </svg>
  );
}

function ExpandedStaysNavigationPill({
  segments,
  onSegmentClick,
  onSearch,
}: ExpandedStaysNavigationProps) {
  return (
    <div
      data-testid="ds-expanded-stays-navigation"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        padding: "0 6px",
        borderRadius: 500,
        border: "1px solid var(--color-neutral-04)",
        background: "var(--color-bg)",
        boxSizing: "border-box",
      }}
    >
      {segments.map((seg, i) => (
        <Fragment key={seg.label}>
          {i > 0 && (
            <div
              style={{
                width: 1,
                height: 25,
                background: "var(--color-neutral-04)",
                flexShrink: 0,
              }}
              aria-hidden
            />
          )}
          <button
            type="button"
            onClick={() => onSegmentClick?.(i)}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: 4,
              padding: "14px 24px",
              background: "var(--color-bg)",
              border: "none",
              cursor: "pointer",
              width: i === 0 || i === segments.length - 1 ? 209 : 129,
              borderRadius: i === 0 ? "500px 0 0 500px" : undefined,
              fontFamily: "'Inter', sans-serif",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "var(--color-neutral-01)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "var(--color-bg)";
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                lineHeight: "normal",
                color: "var(--color-text)",
              }}
            >
              {seg.label}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 400,
                lineHeight: "normal",
                color: "var(--color-text-secondary)",
              }}
            >
              {seg.placeholder}
            </span>
          </button>
        </Fragment>
      ))}

      <button
        type="button"
        aria-label="Search"
        onClick={onSearch}
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: "var(--color-primary)",
          border: "none",
          padding: 0,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <SearchCircleLarge />
      </button>
    </div>
  );
}

export const ExpandedStaysNavigation: Story = {
  parameters: {
    controls: { disable: true },
    layout: "centered",
  },
  render: function ExpandedStaysNavigationRender() {
    return (
      <ExpandedStaysNavigationPill
        segments={[
          { label: "Where", placeholder: "Search destinations" },
          { label: "Check-in", placeholder: "Add dates" },
          { label: "Check-out", placeholder: "Add dates" },
          { label: "Who", placeholder: "Add guests" },
        ]}
        onSegmentClick={(i: number) => console.log("Segment clicked:", i)}
        onSearch={() => console.log("Search clicked")}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pill = canvas.getByTestId("ds-expanded-stays-navigation");
    await expect(pill).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /^Where/ })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /^Check-in/ })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /^Check-out/ })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /^Who/ })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Search" })).toBeInTheDocument();
  },
};
