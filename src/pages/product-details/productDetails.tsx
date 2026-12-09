import { useState, useEffect } from "react";
import type { ProductI } from "../../interfaces/product.interface";
import "./productDetails.css";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { discountPrice } from "../../helpers/helper";

function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<ProductI | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function goBack() {
    navigate(-1);
  }

  useEffect(() => {
    async function findOneProduct(): Promise<void> {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data: ProductI = await response.json();

        setProduct(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    }

    findOneProduct();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <header className="header">
          <h1 className="logo">MiniShop</h1>
        </header>

        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page">
        <header className="header">
          <h1 className="logo">MiniShop</h1>
        </header>

        <div className="error-container">
          <h2>Oops!</h2>
          <p>{error || "Product not found"}</p>
        </div>
      </div>
    );
  }

  const discountedPrice =
    product.price - discountPrice(product.price, product.discountPercentage);

  return (
    <div className="page">
      <header className="header">
        <button onClick={goBack} className="btn">
          Back
        </button>
        <h1 className="logo">MiniShop</h1>
      </header>

      <main className="product-details">
        <div className="details-image">
          <img
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
          />
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>

          <h1 className="details-title">{product.title}</h1>

          <div className="details-price-rating">
            <div className="details-price">
              <span className="current-price">
                ${discountedPrice.toFixed(2)}
              </span>

              {product.discountPercentage > 0 && (
                <span className="original-price">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            <span className="details-rating">
              ★ {product.rating.toFixed(1)}
            </span>
          </div>

          <p className="details-description">{product.description}</p>

          <div className="details-meta">
            <div className="meta-card">
              <span>BRAND</span>
              <strong>{product.brand || "No brand"}</strong>
            </div>

            <div className="meta-card">
              <span>IN STOCK</span>
              <strong>{product.stock}</strong>
            </div>

            <div className="meta-card">
              <span>CATEGORY</span>
              <strong>{product.category}</strong>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProductDetails;
