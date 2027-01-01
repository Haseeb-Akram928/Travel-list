import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import PackingList from "./Components/PackingList";

let user;

beforeEach(() => {
  user = userEvent.setup();
});

const stats = () => screen.getByRole("contentinfo");
const itemInput = () => screen.getByRole("textbox", { name: "Item" });
const checkbox = (item) =>
  screen.getByRole("checkbox", { name: `Packed: ${item}` });
const listedItems = () =>
  screen
    .queryAllByRole("listitem")
    .map((li) => li.querySelector("span").textContent);

async function addItems(...items) {
  for (const item of items) {
    await user.type(itemInput(), `${item}{Enter}`);
  }
}

describe("items", () => {
  it("adds an item with its quantity and resets the form", async () => {
    render(<App />);
    const quantity = screen.getByRole("combobox", { name: "Quantity" });
    await user.selectOptions(quantity, "3");
    await user.type(itemInput(), "Socks");
    await user.click(screen.getByRole("button", { name: "Add" }));

    expect(listedItems()).toEqual(["3 Socks"]);
    expect(itemInput()).toHaveValue("");
    expect(quantity).toHaveValue("1");
  });

  it("packs, unpacks and deletes an item", async () => {
    render(<App />);
    await addItems("Socks", "Passport");

    await user.click(checkbox("Socks"));
    expect(checkbox("Socks")).toBeChecked();
    expect(checkbox("Passport")).not.toBeChecked();
    await user.click(checkbox("Socks"));
    expect(checkbox("Socks")).not.toBeChecked();

    await user.click(screen.getByRole("button", { name: "Delete Socks" }));
    expect(listedItems()).toEqual(["1 Passport"]);
  });

  it("shows an item that is already packed as checked", () => {
    const items = [{ id: 1, description: "Socks", quantity: 1, packed: true }];
    render(<PackingList items={items} />);
    expect(checkbox("Socks")).toBeChecked();
  });

  it("sorts by description and by packed status", async () => {
    render(<App />);
    await addItems("Socks", "Passport", "Camera");
    await user.click(checkbox("Socks"));
    const sort = screen.getByRole("combobox", { name: "Sort items" });

    await user.selectOptions(sort, "Sort by description");
    expect(listedItems()).toEqual(["1 Camera", "1 Passport", "1 Socks"]);

    await user.selectOptions(sort, "Sort by packed status");
    expect(listedItems()).toEqual(["1 Passport", "1 Camera", "1 Socks"]);

    await user.selectOptions(sort, "Sort by input order");
    expect(listedItems()).toEqual(["1 Socks", "1 Passport", "1 Camera"]);
  });
});

describe("stats", () => {
  it("invites to add items while the list is empty", () => {
    render(<App />);
    expect(stats()).toHaveTextContent(
      "Start adding some items to your packing list"
    );
  });
});
