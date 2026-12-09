import type { Meta, StoryObj } from "@storybook/react-vite";
import { InputField } from "./InputField";
import { SelectField } from "./SelectField";
import { SwitchField } from "./SwitchField";

const meta = {
  title: "Fields/Inputs",
  component: InputField,
  args: { label: "Nome", placeholder: "Max Verstappen" },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {};

export const DateTime: Story = {
  args: { label: "Data da corrida", type: "datetime-local", placeholder: undefined },
};

export const Checkbox: Story = {
  args: { label: "Confirmado", type: "checkbox", placeholder: undefined },
};

export const Disabled: Story = {
  args: { disabled: true, value: "Somente leitura", readOnly: true },
};

export const Select: Story = {
  render: () => (
    <SelectField
      label="Plataforma"
      defaultValue="PC"
      options={[
        { value: "PC", label: "PC" },
        { value: "PS5", label: "PlayStation 5" },
        { value: "XBOX SERIES", label: "Xbox Series" },
      ]}
    />
  ),
};

export const Switch: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24 }}>
      <SwitchField label="Desligado" />
      <SwitchField label="Ligado" defaultChecked />
      <SwitchField label="Desabilitado" disabled defaultChecked />
    </div>
  ),
};
