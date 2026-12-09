import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import CartItem from "./cartItem";
import type { ProductI } from "../../interfaces/product.interface";

const mockProduct: ProductI = {
  id: 1,
  title: "iPhone 15",
  price: 1000,
  discountPercentage: 10,
  stock: 5,
  thumbnail: "iphone.jpg",
  images: ["iphone-2.jpg"],
} as ProductI;

describe("CartItem Component", () => {
  const onUpdateQuantity = vi.fn();

  it("should display the product title", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    expect(screen.getByText("iPhone 15")).toBeInTheDocument();
  });
  // -------------------

  it("should display the product image", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    const image = screen.getByAltText("iPhone 15");

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "iphone.jpg");
  });
  // -------------------

  it("should calculate and display the discounted price", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    expect(screen.getByText("$900.00")).toBeInTheDocument();
  });
  // -------------------

  it("should calculate the subtotal correctly", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    expect(screen.getByText("$1800.00")).toBeInTheDocument();
  });
  // -------------------

  it("should display the current quantity", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    expect(screen.getByText("2")).toBeInTheDocument();
  });
  // -------------------

  it("should increase quantity when clicking +", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const increaseButton = buttons[1];

    fireEvent.click(increaseButton);

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 3);
  });
  // -------------------

  it("should decrease quantity when clicking -", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const decreaseButton = buttons[0];

    fireEvent.click(decreaseButton);

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 1);
  });
  // -------------------

  it("should disable the + button when quantity reaches stock", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={5}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const increaseButton = buttons[1];

    expect(increaseButton).toBeDisabled();
  });
  // -------------------

  it("should remove the product when clicking Remove", () => {
    render(
      <CartItem
        product={mockProduct}
        quantity={2}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    fireEvent.click(screen.getByText("Remove"));

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 0);
  });
});
