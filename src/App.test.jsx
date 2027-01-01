import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import PackingList from "./Components/PackingList";
import Stats from "./Components/Stats";

let user;

beforeEach(() => {
  user = userEvent.setup();
});

afterEach(() => {
  vi.restoreAllMocks();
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

  it("trims the description and ignores a blank one", async () => {
    render(<App />);
    await addItems("   ");
    expect(listedItems()).toEqual([]);

    await user.clear(itemInput());
    await addItems("  Socks  ");
    expect(listedItems()).toEqual(["1 Socks"]);
  });

  it("keeps items apart that are added at the same moment", async () => {
    vi.spyOn(Date, "now").mockReturnValue(1);
    render(<App />);
    await addItems("Socks", "Passport");

    await user.click(screen.getByRole("button", { name: "Delete Socks" }));
    expect(listedItems()).toEqual(["1 Passport"]);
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

describe("clear list", () => {
  const clearButton = () => screen.getByRole("button", { name: "Clear list" });

  it("is only available when there is something to clear", async () => {
    render(<App />);
    expect(clearButton()).toBeDisabled();

    await addItems("Socks");
    expect(clearButton()).toBeEnabled();
  });

  it("asks for confirmation first", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<App />);
    await addItems("Socks", "Passport");

    await user.click(clearButton());
    expect(listedItems()).toHaveLength(2);

    confirm.mockReturnValue(true);
    await user.click(clearButton());
    expect(listedItems()).toHaveLength(0);
  });
});

describe("stats", () => {
  it("invites to add items while the list is empty", () => {
    render(<App />);
    expect(stats()).toHaveTextContent(
      "Start adding some items to your packing list"
    );
  });

  it("counts the items and the packed ones", async () => {
    render(<App />);
    await addItems("Socks");
    expect(stats()).toHaveTextContent(
      "You have 1 item on your list, and you already packed 0 (0%)"
    );

    await addItems("Passport");
    await user.click(checkbox("Socks"));
    expect(stats()).toHaveTextContent(
      "You have 2 items on your list, and you already packed 1 (50%)"
    );

    await user.click(checkbox("Passport"));
    expect(stats()).toHaveTextContent("You have everything to go");
  });

  it("does not report a nearly packed list as complete", () => {
    const items = Array.from({ length: 200 }, (_, id) => ({
      id,
      packed: id > 0,
    }));
    render(<Stats items={items} />);
    expect(stats()).toHaveTextContent("you already packed 199 (99%)");
  });
});
