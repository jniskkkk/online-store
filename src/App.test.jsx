import { render, screen, waitFor, within } from "@testing-library/react";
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

  it("asks a visitor to log in before checkout and keeps the cart", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "cart",
      JSON.stringify([{ id: 1, name: "Item A", price: 10, quantity: 1 }])
    );
    render(<App />);

    await user.click(document.querySelector(".cart-nav-button"));
    await user.click(screen.getByText("Checkout"));

    expect(window.alert).toHaveBeenCalledWith(
      "Please log in to place your order."
    );
    expect(JSON.parse(localStorage.getItem("cart"))).toHaveLength(1);
  });

  it("sends the order when logged in, then clears the cart", async () => {
    const user = userEvent.setup();
    localStorage.setItem("token", "test-token");
    localStorage.setItem("user", JSON.stringify({ name: "A", email: "a@x.com" }));
    localStorage.setItem(
      "address",
      JSON.stringify({ name: "A", phone: "1", city: "C", fullAddress: "Street" })
    );
    localStorage.setItem(
      "cart",
      JSON.stringify([{ id: 1, name: "Item A", price: 10, quantity: 2 }])
    );
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (url) =>
      new Response(
        JSON.stringify(String(url).endsWith("/api/orders") ? { id: 7, total: 110 } : [])
      )
    );
    render(<App />);

    await user.click(document.querySelector(".cart-nav-button"));
    await user.click(screen.getByText("Checkout"));

    const [, options] = fetchMock.mock.calls.find(([url]) =>
      String(url).endsWith("/api/orders")
    );
    expect(options.headers.Authorization).toBe("Bearer test-token");
    expect(JSON.parse(options.body).items).toEqual([{ id: 1, quantity: 2 }]);
    await waitFor(() =>
      expect(JSON.parse(localStorage.getItem("cart"))).toEqual([])
    );
    fetchMock.mockRestore();
  });
});

describe("Login", () => {
  it("logs in and shows the user's name", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (url) =>
      new Response(
        JSON.stringify(
          String(url).endsWith("/api/auth/login")
            ? { token: "t", user: { name: "Jen", email: "j@x.com" } }
            : []
        )
      )
    );
    render(<App />);

    await user.type(screen.getByLabelText("Email"), "j@x.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByText("Hi, Jen")).toBeInTheDocument();
    fetchMock.mockRestore();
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