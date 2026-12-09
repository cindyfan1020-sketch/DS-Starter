import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=232-1780";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    discountedPrice: "$240",
    priceUnit: "night",
    rating: "4.91",
    reviewCount: "484",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    discount: "-$300",
    cleaningFee: "$200",
    serviceFee: "$0",
    total: "$2,400",
    onFavorite: fn(),
    onReserve: fn(),
    onClose: fn(),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "sleep", "reservation", "reservation-confirmation", "discount", "map"],
    },
    title: { control: "text" },
    subtitle: { control: "text" },
    dates: { control: "text" },
    price: { control: "text" },
    discountedPrice: { control: "text" },
    priceUnit: { control: "text" },
    rating: { control: "text" },
    reviewCount: { control: "text" },
    checkIn: { control: "text" },
    checkOut: { control: "text" },
    guests: { control: "text" },
    discount: { control: "text" },
    cleaningFee: { control: "text" },
    serviceFee: { control: "text" },
    total: { control: "text" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  args: {
    variant: "default",
    title: "Glacier Pines Cabin",
    subtitle: "Entire cabin",
    dates: "Feb 6 - 11",
    price: "$500",
    rating: "4.66",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const heartBtn = card.querySelector("button");
    if (heartBtn && args.onFavorite) {
      await userEvent.click(heartBtn);
      await expect(args.onFavorite).toHaveBeenCalled();
    }
  },
};

export const SleepCard: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 1",
    subtitle: "1 queen bed",
  },
};

export const ReservationCard: Story = {
  args: {
    variant: "reservation",
    price: "$500",
    discountedPrice: "$440",
    discount: "-$300",
    rating: "4.99",
    reviewCount: "337",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    cleaningFee: "$200",
    serviceFee: "$0",
    total: "$2,400",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const reserveBtn = card.querySelector(".ds-card__reserve-btn");
    if (reserveBtn && args.onReserve) {
      await userEvent.click(reserveBtn);
      await expect(args.onReserve).toHaveBeenCalled();
    }
  },
};

export const ReservationConfirmationCard: Story = {
  args: {
    variant: "reservation-confirmation",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    subtitle: "Entire cabin",
    rating: "4.66",
    reviewCount: "110",
    price: "$500",
    discount: "-$300",
    cleaningFee: "$200",
    serviceFee: "$0",
    total: "$2,400",
  },
};

export const DiscountCard: Story = {
  args: {
    variant: "discount",
    title: "Glacier Pines Cabin",
    subtitle: "Entire cabin",
    price: "$500",
    discount: "$120 total",
    reviewCount: "484",
    rating: "4.91",
    dates: "Feb 6 - 11",
    total: "Superhost",
  },
};

export const MapCard: Story = {
  args: {
    variant: "map",
    title: "Groveland, California",
    price: "$289",
    dates: "Apr 17-22",
    rating: "4.91",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
  },
};

/** All 6 Card variants side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, maxWidth: 1200 }}>
      <Card {...args} variant="default" title="Glacier Pines Cabin" subtitle="Entire cabin" dates="Feb 6 - 11" price="$500" rating="4.66" />
      <Card {...args} variant="sleep" title="Bedroom 1" subtitle="1 queen bed" />
      <Card
        {...args}
        variant="reservation"
        price="$500"
        discountedPrice="$440"
        discount="-$300"
        rating="4.99"
        reviewCount="337"
        checkIn="2/6/2023"
        checkOut="2/11/2023"
        guests="1 guest"
        cleaningFee="$200"
        serviceFee="$0"
        total="$2,400"
      />
      <Card
        {...args}
        variant="reservation-confirmation"
        title="Glacier Pines Cabin (New Hot Tub Installed!)"
        subtitle="Entire cabin"
        rating="4.66"
        reviewCount="110"
        price="$500"
        discount="-$300"
        cleaningFee="$200"
        serviceFee="$0"
        total="$2,400"
      />
      <Card
        {...args}
        variant="discount"
        title="Glacier Pines Cabin"
        subtitle="Entire cabin"
        price="$500"
        discount="$120 total"
        reviewCount="484"
        rating="4.91"
        dates="Feb 6 - 11"
        total="Superhost"
      />
      <Card {...args} variant="map" title="Groveland, California" price="$289" dates="Apr 17-22" rating="4.91" />
    </div>
  ),
};
