import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("applies the variant and keeps the caller's classes after it", () => {
    render(<Button variant="danger" className="w-full">Excluir</Button>);

    const button = screen.getByRole("button", { name: "Excluir" });
    expect(button.className).toBe("button danger w-full");
  });

  it("defaults to the default variant", () => {
    render(<Button>Ok</Button>);

    expect(screen.getByRole("button").className).toBe("button default");
  });

  it("forwards the ref and the native props", async () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(<Button ref={ref} type="submit" onClick={onClick}>Ok</Button>);

    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
    expect(ref.current).toBe(screen.getByRole("button"));
    expect(ref.current).toHaveAttribute("type", "submit");
  });

  it("does not fire when disabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Ok</Button>);

    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
