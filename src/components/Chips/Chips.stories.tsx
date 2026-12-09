import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chips } from "./Chips";

const meta = {
  title: "Components/Chips",
  component: Chips,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "1",
    variant: "chips",
    size: "md",
    isSelected: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["chips", "map"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    isSelected: { control: "boolean" },
    icon: { control: false },
  },
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "chips" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chips");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Map: Story = {
  args: { variant: "map", children: "$99" },
};

export const Selected: Story = {
  args: { variant: "chips", isSelected: true },
};

export const MapSelected: Story = {
  args: { variant: "map", children: "$99", isSelected: true },
};

export const WithIcon: Story = {
  args: {
    variant: "map",
    children: "$99",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M8 14s-5.5-3.5-5.5-7.5C2.5 4.5 4 3 5.5 3c1 0 2 .5 2.5 1.5C8.5 3.5 9.5 3 10.5 3c1.5 0 3 1.5 3 3.5C13.5 10.5 8 14 8 14z"
          fill="var(--color-warning)"
        />
      </svg>
    ),
  },
};

export const Disabled: Story = {
  args: { variant: "chips", disabled: true },
};

export const MapDisabled: Story = {
  args: { variant: "map", children: "$99", disabled: true },
};

/** All variants × sizes side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {(["chips", "map"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ minWidth: 48, fontWeight: 600 }}>{variant}</span>
          {(["sm", "md", "lg"] as const).map((size) => (
            <Chips key={size} {...args} variant={variant} size={size}>
              {variant === "map" ? "$99" : "1"}
            </Chips>
          ))}
          {(["sm", "md", "lg"] as const).map((size) => (
            <Chips key={`sel-${size}`} {...args} variant={variant} size={size} isSelected>
              {variant === "map" ? "$99" : "1"}
            </Chips>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Click behavior: onClick fires when chip is clicked. */
export const ClickBehavior: Story = {
  args: { variant: "chips", isSelected: false },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chips");
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

/** Focus ring visible on Tab key. */
export const FocusRing: Story = {
  args: { variant: "chips" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chips");
    await userEvent.tab();
    await expect(chip).toHaveFocus();
  },
};
