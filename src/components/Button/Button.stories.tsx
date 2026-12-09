/* @ds-generated — `pnpm ds:gen` produced file.
   Baseline: Button (Figma 232:1522)
   Do not edit directly — next generation will flag conflicts. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=232-1522";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that initiates an action. Primary (gradient), Secondary (dark), Tertiary (bordered)." } },
  },
  args: { variant: "primary", size: "full", children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["full", "small"] },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const Small: Story = {
  args: { size: "small" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Loading: Story = {
  args: { isLoading: true },
};

/** Every Figma variant side by side — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 320 }}>
      {(["primary", "secondary", "tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 8 }}>
          <Button {...args} variant={variant} size="full" />
          <Button {...args} variant={variant} size="small" style={{ width: "auto" }} />
        </div>
      ))}
    </div>
  ),
};

/* Figma State variants (hover, pressed, disabled) are handled by CSS pseudo-classes and the disabled attribute. */
