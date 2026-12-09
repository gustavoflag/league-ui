import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputField } from "./InputField";
import { SelectField } from "./SelectField";
import { SwitchField } from "./SwitchField";

describe("InputField", () => {
  it("renders the label with its default class unless one is given", () => {
    const { rerender } = render(<InputField label="Nome" />);
    expect(screen.getByText("Nome")).toHaveClass("label");

    rerender(<InputField label="Nome" labelClassName="text-xs" />);
    expect(screen.getByText("Nome").className).toBe("text-xs");
  });

  it("uses the compact class for checkboxes and the dark scheme for pickers", () => {
    const { container, rerender } = render(<InputField type="checkbox" />);
    expect(container.querySelector("input")!.className).toBe("checkable");

    rerender(<InputField type="datetime-local" className="mt-2" />);
    expect(container.querySelector("input")!.className).toBe("control darkScheme mt-2");
  });

  it("forwards the ref and typing", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<InputField ref={ref} aria-label="nome" />);

    await userEvent.type(screen.getByLabelText("nome"), "Ayrton");
    expect(ref.current!.value).toBe("Ayrton");
  });
});

describe("SelectField", () => {
  it("renders options from the shorthand", () => {
    render(<SelectField aria-label="plataforma" options={[{ value: "PC", label: "PC" }, { value: 2, label: "PS" }]} />);

    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["PC", "PS"]);
  });

  it("falls back to children", () => {
    render(
      <SelectField aria-label="plataforma">
        <option value="x">X</option>
      </SelectField>
    );

    expect(screen.getByRole("option", { name: "X" })).toBeInTheDocument();
  });
});

describe("SwitchField", () => {
  it("is a keyboard-toggleable switch", async () => {
    const onChange = vi.fn();
    render(<SwitchField aria-label="notificações" onChange={onChange} />);

    const control = screen.getByRole("switch", { name: "notificações" });
    control.focus();
    await userEvent.keyboard(" ");

    expect(control).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("does not toggle when disabled", async () => {
    render(<SwitchField aria-label="notificações" disabled />);

    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).not.toBeChecked();
  });
});
