import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "../Button/Button";
import { ConfirmModal } from "./ConfirmModal";
import { Modal } from "./Modal";

const meta = {
  title: "Overlays/Modal",
  component: Modal,
  args: {
    open: true,
    onClose: fn(),
    contentClassName: undefined,
    children: null,
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Content styling (size, border, background) is the caller's; this one is inline for the demo. */
export const Basic: Story = {
  render: (args) => (
    <Modal {...args}>
      <div style={{ width: 360, background: "rgb(47, 48, 49)", borderRadius: 7, padding: 16 }}>
        <h3 style={{ marginTop: 0 }}>Piloto</h3>
        <p>Qualquer conteúdo vai aqui.</p>
      </div>
    </Modal>
  ),
};

const InteractiveModal = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={{ width: 360, background: "rgb(47, 48, 49)", borderRadius: 7, padding: 16 }}>
          Clique fora ou no × para fechar.
        </div>
      </Modal>
    </>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveModal />,
};

export const Confirm: StoryObj<typeof ConfirmModal> = {
  render: (args) => <ConfirmModal {...args} />,
  args: {
    open: true,
    title: "Excluir corrida",
    message: "Os resultados desta corrida serão apagados. Esta ação não pode ser desfeita.",
    confirmLabel: "Excluir",
    confirmVariant: "danger",
    isBusy: false,
    onConfirm: fn(),
    onClose: fn(),
  },
};
