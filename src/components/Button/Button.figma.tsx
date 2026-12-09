/* @ds-generated — `pnpm ds:gen` produced file.
   Figma: Button (232:1522)
   Do not edit directly — next generation will flag conflicts. */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=232-1522", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
      "Secondary": "secondary",
      "Tertiary": "tertiary",
    }),
    size: figma.enum("Size", {
      "Full Width": "full",
      "Small": "small",
    }),
    children: figma.string("Label"),
  },
  example: ({ variant, size, children }) => (
    <Button variant={variant} size={size}>{children}</Button>
  ),
});
