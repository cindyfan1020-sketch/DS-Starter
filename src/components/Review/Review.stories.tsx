import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

/* ── RatingBar — 104×4px track + fill, rx 2 ── */

type RatingBarProps = {
  rating: number;
  max?: number;
  label: string;
};

function RatingBar({ rating, max = 5, label }: RatingBarProps) {
  const fillWidth = (rating / max) * 104;

  return (
    <div
      style={{
        position: "relative",
        width: 104,
        height: 4,
        flexShrink: 0,
      }}
      role="meter"
      aria-label={`${label} rating`}
      aria-valuenow={rating}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      {/* Track */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 104,
          height: 4,
          borderRadius: 2,
          background: "var(--color-neutral-04)",
        }}
        aria-hidden
      />
      {/* Fill */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: fillWidth,
          height: 4,
          borderRadius: 2,
          background: "var(--color-text)",
        }}
        aria-hidden
      />
    </div>
  );
}

/* ── ReviewScale component — Figma Review, variant "Review Scale" (239:2900), 309×196 ── */

type ReviewItem = { label: string; rating: number };

export type ReviewScaleProps = {
  items: ReviewItem[];
  max?: number;
};

function ReviewScaleComponent({ items, max = 5 }: ReviewScaleProps) {
  return (
    <div
      data-testid="ds-review-scale"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
      }}
    >
      {items.map((item) => (
        <div
          key={item.label}
          style={{
            display: "flex",
            alignItems: "center",
            height: 26,
            width: 309,
          }}
        >
          {/* Label */}
          <span
            style={{
              width: 174,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 400,
              lineHeight: "normal",
              color: "var(--color-text)",
              whiteSpace: "nowrap",
            }}
          >
            {item.label}
          </span>

          {/* Bar + Score group */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <RatingBar rating={item.rating} max={max} label={item.label} />

            {/* Score */}
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                lineHeight: "26px",
                color: "var(--color-text)",
                whiteSpace: "nowrap",
                minWidth: 19,
                textAlign: "right",
              }}
            >
              {item.rating.toFixed(1)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: "Patterns/Review",
  component: ReviewScaleComponent,
  tags: ["autodocs"],
} satisfies Meta<typeof ReviewScaleComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReviewScale: Story = {
  parameters: {
    layout: "centered",
  },
  args: {
    items: [
      { label: "Cleanliness", rating: 4.8 },
      { label: "Accuracy", rating: 4.8 },
      { label: "Communication", rating: 4.8 },
      { label: "Location", rating: 4.8 },
      { label: "Check-in", rating: 4.8 },
      { label: "Value", rating: 4.8 },
    ],
    max: 5,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const scale = canvas.getByTestId("ds-review-scale");
    await expect(scale).toBeInTheDocument();

    const meters = canvas.getAllByRole("meter");
    await expect(meters).toHaveLength(6);

    const labels = ["Cleanliness", "Accuracy", "Communication", "Location", "Check-in", "Value"];
    for (const label of labels) {
      await expect(canvas.getByText(label)).toBeInTheDocument();
    }
  },
};

/* ── Review component — Figma Review, variant "Review" (239:2899), 567×102 ── */

export type ReviewProps = {
  avatarSrc?: string;
  name?: string;
  date?: string;
  body?: string;
};

function ReviewComponent({
  avatarSrc,
  name = "Hanna",
  date = "January 2023",
  body = "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
}: ReviewProps) {
  return (
    <div
      data-testid="ds-review"
      style={{
        width: 567,
        height: 102,
        position: "relative",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: avatarSrc ? undefined : "var(--color-neutral-03)",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {avatarSrc && (
          <img
            src={avatarSrc}
            alt=""
            style={{ width: 40, height: 40, objectFit: "cover" }}
          />
        )}
      </div>

      {/* Reviewer Name */}
      <span
        style={{
          position: "absolute",
          left: 52,
          top: 0,
          fontFamily: "'Inter', sans-serif",
          fontSize: 16,
          fontWeight: 600,
          lineHeight: "normal",
          color: "var(--color-text)",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>

      {/* Date */}
      <span
        style={{
          position: "absolute",
          left: 52,
          top: 21,
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 400,
          lineHeight: "normal",
          color: "var(--color-text-secondary)",
          whiteSpace: "nowrap",
        }}
      >
        {date}
      </span>

      {/* Body Text */}
      <p
        style={{
          position: "absolute",
          left: 0,
          top: 50,
          width: 567,
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 400,
          lineHeight: "normal",
          color: "var(--color-text)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

export const Review: StoryObj<ReviewProps> = {
  parameters: {
    layout: "centered",
  },
  args: {
    name: "Hanna",
    date: "January 2023",
    body: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  argTypes: {
    avatarSrc: {
      control: "text",
      description: "Optional image URL for avatar. Leave empty for solid circle.",
    },
  },
  render: function ReviewRender(args) {
    return <ReviewComponent {...args} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const review = canvas.getByTestId("ds-review");
    await expect(review).toBeInTheDocument();
    await expect(canvas.getByText("Hanna")).toBeInTheDocument();
    await expect(canvas.getByText("January 2023")).toBeInTheDocument();
    await expect(
      canvas.getByText(/We had a delightful stay/),
    ).toBeInTheDocument();
  },
};
