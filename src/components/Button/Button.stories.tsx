import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, type ButtonVariant } from "./Button";

const VARIANTS: ButtonVariant[] = ["default", "save", "danger", "warning", "info", "success", "muted", "ghost", "solid"];

const meta = {
  title: "Fields/Button",
  component: Button,
  args: { children: "Salvar", variant: "default", disabled: false },
  argTypes: {
    variant: { control: "select", options: VARIANTS },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {VARIANTS.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  ...AllVariants,
  args: { disabled: true },
};
