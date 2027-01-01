import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

const stats = () => screen.getByRole("contentinfo");

describe("stats", () => {
  it("invites to add items while the list is empty", () => {
    render(<App />);
    expect(stats()).toHaveTextContent(
      "Start adding some items to your packing list"
    );
  });
});
