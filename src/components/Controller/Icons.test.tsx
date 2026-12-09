import { render, screen } from "@testing-library/react";
import { Size } from "../../constants/size";
import { Platform } from "../Platform/Platform";
import { Controller } from "./Controller";

describe("Controller", () => {
  it("shows an icon with the default Portuguese alt", () => {
    render(<Controller controller="WHEEL" />);
    expect(screen.getByRole("img", { name: "Volante" }).className).toBe("icon ml3 s30");
  });

  it("uses the given labels and size", () => {
    render(<Controller controller="CONTROLLER" size={Size.LARGE} labels={{ controller: "Gamepad" }} className="opacity-50" />);
    expect(screen.getByRole("img", { name: "Gamepad" }).className).toBe("icon ml5 s32x40 opacity-50");
  });

  it("falls back to the raw value for devices without an icon", () => {
    render(<Controller controller="KEYBOARD" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("KEYBOARD")).toBeInTheDocument();
  });
});

describe("Platform", () => {
  it.each([
    ["PC", "PC", "s25"],
    ["PS4", "PlayStation", "s25"],
    ["PS5", "PlayStation", "s25"],
    ["XBOX ONE", "Xbox", "s30"],
    ["XBOX SERIES", "Xbox", "s30"],
  ])("maps %s to its icon", (platform, alt, sizeClass) => {
    render(<Platform platform={platform} />);
    expect(screen.getByRole("img", { name: alt })).toHaveClass(sizeClass);
  });

  it("falls back to the raw value", () => {
    render(<Platform platform="SWITCH" />);
    expect(screen.getByText("SWITCH")).toBeInTheDocument();
  });
});
