import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConfirmModal } from "./ConfirmModal";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("renders nothing when closed", () => {
    const { container } = render(<Modal open={false} onClose={vi.fn()}>body</Modal>);
    expect(container).toBeEmptyDOMElement();
  });

  it("closes from the backdrop and the × but not from the content", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose}>body</Modal>);

    await userEvent.click(screen.getByText("body"));
    expect(onClose).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    // The text sits directly in the panel, so its parent is the backdrop.
    await userEvent.click(screen.getByText("body").parentElement!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe("ConfirmModal", () => {
  const props = {
    open: true,
    title: "Excluir",
    message: "Tem certeza?",
    confirmLabel: "Sim",
    onConfirm: vi.fn(),
    onClose: vi.fn(),
  };

  it("confirms and cancels", async () => {
    const onConfirm = vi.fn();
    const onClose = vi.fn();
    render(<ConfirmModal {...props} onConfirm={onConfirm} onClose={onClose} cancelLabel="Cancel" />);

    expect(screen.getByRole("dialog", { name: "Excluir" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Sim" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("disables both actions while busy", () => {
    render(<ConfirmModal {...props} isBusy />);

    expect(screen.getByRole("button", { name: "Sim" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
  });
});
