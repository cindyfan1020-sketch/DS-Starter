/* @ds-generated — `pnpm ds:gen` produced file.
   Baseline: Accordion (Figma 208:3237)
   Do not edit directly — next generation will flag conflicts. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Accordion } from "./Accordion";

const defaultItems = [
  {
    id: "a",
    title: "What is AirCover?",
    content: (
      <>
        <p>
          AirCover is comprehensive protection included for free with every booking. It includes
          protection from Host cancellations, listing inaccuracies, and other issues like trouble
          checking in, as well as a 24-hour safety line.
        </p>
        <p>
          <a href="#" style={{ color: "var(--color-text)", fontWeight: 500, textDecoration: "underline" }}>
            Learn more about how AirCover protects your booking
          </a>
        </p>
      </>
    ),
  },
  {
    id: "b",
    title: "What does AirCover include?",
    content: "Booking protection, check-in guarantee, and 24-hour safety line.",
  },
];

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { items: defaultItems, defaultOpen: [] },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  args: { defaultOpen: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordion = canvas.getByTestId("ds-accordion");
    await expect(accordion).toBeInTheDocument();
    const buttons = accordion.querySelectorAll("button");
    expect(buttons.length).toBe(2);
    buttons.forEach((btn) => expect(btn).toHaveAttribute("aria-expanded", "false"));
  },
};

export const Open: Story = {
  args: { defaultOpen: ["a"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordion = canvas.getByTestId("ds-accordion");
    const firstBtn = accordion.querySelectorAll("button")[0];
    expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    const secondBtn = accordion.querySelectorAll("button")[1];
    expect(secondBtn).toHaveAttribute("aria-expanded", "false");
  },
};

export const ClickToToggle: Story = {
  args: { defaultOpen: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordion = canvas.getByTestId("ds-accordion");
    const buttons = Array.from(accordion.querySelectorAll("button"));
    const firstBtn = buttons[0]!;
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");
  },
};

export const SingleMode: Story = {
  args: { defaultOpen: [], single: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordion = canvas.getByTestId("ds-accordion");
    const buttons = Array.from(accordion.querySelectorAll("button"));
    const btn0 = buttons[0]!;
    const btn1 = buttons[1]!;
    await userEvent.click(btn0);
    expect(btn0).toHaveAttribute("aria-expanded", "true");
    expect(btn1).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(btn1);
    expect(btn0).toHaveAttribute("aria-expanded", "false");
    expect(btn1).toHaveAttribute("aria-expanded", "true");
  },
};

export const Disabled: Story = {
  args: {
    items: [
      { id: "a", title: "What is AirCover?", content: "Content", disabled: true },
      { id: "b", title: "What does it include?", content: "Content" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordion = canvas.getByTestId("ds-accordion");
    const buttons = accordion.querySelectorAll("button");
    expect(buttons[0]).toBeDisabled();
    expect(buttons[1]).not.toBeDisabled();
  },
};
