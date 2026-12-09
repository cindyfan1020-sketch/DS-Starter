/* @ds-generated — `pnpm ds:gen` produced file.
   Baseline: Link (Figma 232:1522)
   Do not edit directly — next generation will flag conflicts. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { href: "#", children: "Show more", hasIcon: true, disabled: false },
  argTypes: {
    hasIcon: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Cleaning fee" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const WithIcon: Story = {
  args: { children: "Show more", hasIcon: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Focus: Story = {
  args: { children: "Show more", hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    link.focus();
  },
};
