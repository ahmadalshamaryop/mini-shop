import { describe, it, expect, vi } from "vitest";
import { ProductI } from "../../interfaces/product.interface";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "./productCard";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom/vitest";

const mockProduct: ProductI = {
  id: 1,
  title: "iPhone 15",
  price: 1000,
  discountPercentage: 10,
  stock: 5,
  thumbnail: "iphone.jpg",
  images: ["iphone-2.jpg"],
  rating: 4.5,
} as ProductI;

describe("productCard component test", () => {
  const onAddToCart = vi.fn();

  it("should display product thumbnail", () => {
    render(
      <MemoryRouter>
        <ProductCard
          key={1}
          product={mockProduct}
          cartQuantity={0}
          onAddToCart={onAddToCart}
        />
        ,
      </MemoryRouter>,
    );

    const images = screen.getByRole("img");

    expect(images).toHaveAttribute("src", "iphone.jpg");
  });
  //   --------------

  it("should expect the product raiting", () => {
    render(
      <MemoryRouter>
        <ProductCard
          key={1}
          product={mockProduct}
          cartQuantity={0}
          onAddToCart={onAddToCart}
        />
        ,
      </MemoryRouter>,
    );

    const rating = document.querySelector(".product-rating");

    expect(rating?.innerHTML).toBe("★4.5");
  });
  //   --------------

  it("should expect the discounted price for the product", () => {
    render(
      <MemoryRouter>
        <ProductCard
          key={1}
          product={mockProduct}
          cartQuantity={0}
          onAddToCart={onAddToCart}
        />
        ,
      </MemoryRouter>,
    );

    const oldPrice = document.getElementsByClassName("old-price");
    expect(oldPrice[0]).toBeInTheDocument();
  });

  it("navigates to the product details page when button is clicked", () => {
    render(
      <MemoryRouter>
        <ProductCard
          key={1}
          product={mockProduct}
          cartQuantity={0}
          onAddToCart={onAddToCart}
        />
        ,
      </MemoryRouter>,
    );
    const productCard = document.querySelector("product-card") as HTMLElement;

    const navigateToDetails = document.querySelector(
      "#product-image",
    ) as HTMLElement;
    fireEvent.click(navigateToDetails);

    expect(productCard).not.toBeInTheDocument();
  });
});
