import { render, screen } from "@testing-library/react";
import { Loading } from "./Loading";

describe("Loading", () => {
  it("renders an overlay only while loading", () => {
    const { rerender } = render(<Loading isLoading={false} />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    rerender(<Loading isLoading />);
    expect(screen.getByRole("status")).toHaveClass("overlay");
  });
});
