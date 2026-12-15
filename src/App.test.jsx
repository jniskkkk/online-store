import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

// jsdom does not implement scrolling
window.scrollTo = vi.fn();
Element.prototype.scrollIntoView = vi.fn();

const productCards = () => document.querySelectorAll(".product-card");

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, "alert").mockImplementation(() => {});
});

describe("Products", () => {
  it("shows the product list", () => {
    render(<App />);
    expect(screen.getByText("Headphones")).toBeInTheDocument();
    expect(productCards().length).toBeGreaterThan(5);
  });

  it("filters products when searching", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText(/search products/i), "hoodie");

    expect(productCards()).toHaveLength(1);
    expect(screen.getByText("Hoodie")).toBeInTheDocument();
  });

  it("shows a message when nothing matches", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByPlaceholderText(/search products/i),
      "zzzznothing"
    );

    expect(screen.getByText("No products found.")).toBeInTheDocument();
  });

  it("filters by category", async () => {
    const user = userEvent.setup();
    render(<App />);
    const total = productCards().length;

    await user.click(screen.getByRole("button", { name: /shoes/i }));

    expect(productCards().length).toBeGreaterThan(0);
    expect(productCards().length).toBeLessThan(total);
    expect(screen.getByText("Nike Blazer Mid '77")).toBeInTheDocument();
  });

  it("opens the product details popup", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByText("View Details")[0]);

    expect(document.querySelector(".details-box")).toBeInTheDocument();
  });
});

describe("Cart", () => {
  it("adds a product and shows the cart count", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByText("Add to Cart")[0]);
    await user.click(screen.getAllByText("Add to Cart")[0]);

    expect(document.querySelector(".cart-badge")).toHaveTextContent("2");
  });

  it("saves the cart in localStorage", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByText("Add to Cart")[0]);

    const saved = JSON.parse(localStorage.getItem("cart"));
    expect(saved).toHaveLength(1);
    expect(saved[0].quantity).toBe(1);
  });

  it("restores the cart after a refresh", () => {
    localStorage.setItem(
      "cart",
      JSON.stringify([{ id: 99, name: "Saved item", price: 10, quantity: 3 }])
    );

    render(<App />);

    expect(document.querySelector(".cart-badge")).toHaveTextContent("3");
  });

  it("shows the correct total and removes items", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "cart",
      JSON.stringify([
        { id: 1, name: "Item A", price: 10, quantity: 2 },
        { id: 2, name: "Item B", price: 5, quantity: 1 },
      ])
    );
    render(<App />);

    await user.click(document.querySelector(".cart-nav-button"));
    const cartBox = document.querySelector(".cart-box");
    const total = () => document.querySelector(".cart-total");

    expect(total()).toHaveTextContent("$25.00");

    await user.click(within(cartBox).getAllByText("Remove")[0]);
    expect(within(cartBox).queryByText("Item A")).not.toBeInTheDocument();
    expect(total()).toHaveTextContent("$5.00");
  });

  it("clears the cart after checkout", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "cart",
      JSON.stringify([{ id: 1, name: "Item A", price: 10, quantity: 1 }])
    );
    render(<App />);

    await user.click(document.querySelector(".cart-nav-button"));
    await user.click(screen.getByText("Checkout"));

    expect(window.alert).toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem("cart"))).toEqual([]);
  });
});

describe("Mobile menu", () => {
  it("opens and closes with the hamburger button", async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = document.querySelector(".nav-links");

    expect(nav).not.toHaveClass("open");
    await user.click(screen.getByLabelText("Menu"));
    expect(nav).toHaveClass("open");
    await user.click(screen.getByLabelText("Menu"));
    expect(nav).not.toHaveClass("open");
  });
});