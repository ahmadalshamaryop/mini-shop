import { useEffect, useState } from "react";
import ProductCard from "../../components/productCard/productCard";
import type { ProductI } from "../../interfaces/product.interface";
import "./products.css";

interface ProductsResponse {
  products: ProductI[];
  total: number;
  skip: number;
  limit: number;
}

interface ProductsProps {
  products: ProductI[];
  totalCartItems: number;
  cart: Record<number, number>;

  onProductsLoaded: (products: ProductI[]) => void;
  onAddToCart: (product: ProductI) => void;
  onToggleCart: () => void;
}

export default function Products({
  products,
  cart,
  onProductsLoaded,
  onAddToCart,
  onToggleCart,
  totalCartItems,
}: ProductsProps) {
  const [search, setSearch] = useState("");
  const [totalProducts, setTotalProducts] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const searchValue = search.trim();

        let url = "https://dummyjson.com/products?limit=24";

        if (searchValue !== "") {
          url = `https://dummyjson.com/products/search?q=${searchValue}&limit=24`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: ProductsResponse = await response.json();

        onProductsLoaded(data.products);
        setTotalProducts(data.total);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    }, 700);
  }, [search, onProductsLoaded]);

  return (
    <div className="page">
      <header className="header">
        <h1 className="logo">MiniShop</h1>

        <div className="actionsContainer">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button className="cartButton" onClick={onToggleCart}>
            Cart
            <span className="cartCount">{totalCartItems}</span>
          </button>
        </div>
      </header>

      <main className="main">
        <p className="resultsCount">
          {loading
            ? "Searching products..."
            : error
              ? error
              : `Showing ${products.length} of ${totalProducts} products`}
        </p>

        {loading ? (
          <div className="productsLoader">
            <div className="loader"></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <p className="error">{error}</p>
        ) : products.length === 0 ? (
          <p className="emptyMessage">No products found.</p>
        ) : (
          <div className="productsGrid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartQuantity={cart[product.id] || 0}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
