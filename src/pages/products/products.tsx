import { useEffect, useState } from "react";
import ProductCard from "../../components/productCard/productCard";
import type { ProductI } from "../../interfaces/product.interface";
import "./products.css";
import { useDebounce } from "../../hooks/useDebounce";
import { getProducts } from "../../api/products.api";
import Pagination from "../../components/shared/pagination";
import CategoryFilter from "../../components/categoriesFilter/categoriesFilter";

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
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const debouncedSearch = useDebounce(search.trim(), 500);
  const limit = 24;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts(
          debouncedSearch,
          page,
          limit,
          controller.signal,
          category,
        );

        onProductsLoaded(data.products);
        setTotalProducts(data.total);
        setLoading(false);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;

        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
        setLoading(false);
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [debouncedSearch, page, category]);

  return (
    <div className="page">
      <header className="header">
        <h1 className="logo">MiniShop</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCategory("");
            setPage(1);
          }}
        />

        <button className="cartButton" onClick={onToggleCart}>
          Cart
          <span className="cartCount">{totalCartItems}</span>
        </button>
      </header>

      <CategoryFilter
        selected={category}
        onChange={(slug) => {
          setCategory(slug);
          setSearch("");
          setPage(1);
        }}
      />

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
          <div>
            <p className="emptyMessage">No products found.</p>
            <p className="emptyMessage">
              Nothing matchs "{search}" for search.
            </p>
          </div>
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

        <Pagination
          currentPage={page}
          totalPages={Math.ceil(totalProducts / limit)}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
}
