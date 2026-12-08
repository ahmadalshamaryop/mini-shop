import { ProductI } from "../../interfaces/product.interface";
import { useNavigate } from "react-router-dom";
import "./productCard.css";

export interface ProductCardProps {
  product: ProductI;
  cartQuantity: number;
  onAddToCart: (product: ProductI) => void;
}

export default function ProductCard({
  product,
  cartQuantity,
  onAddToCart,
}: ProductCardProps) {
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const hasDiscount = product.discountPercentage > 0;
  const navigate = useNavigate();

  function navigateToDetails() {
    navigate(`/product/${product.id}`, { replace: true });
  }

  return (
    <div className="product-card">
      {hasDiscount && (
        <span className="discount-badge">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      <div onClick={navigateToDetails} className="product-image">
        <img src={product.thumbnail || product.images[0]} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3 className="product-title">{product.title}</h3>

        <div className="product-details">
          <div className="product-price">
            <span className="current-price">${discountedPrice.toFixed(2)}</span>

            {hasDiscount && (
              <span className="old-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <span className="product-rating">★ {product.rating.toFixed(1)}</span>
        </div>

        <button
          className={`cart-button ${cartQuantity > 0 ? "in-cart" : ""}`}
          onClick={() => onAddToCart(product)}
          disabled={product.stock <= 0}
        >
          {product.stock <= 0
            ? "Out of stock"
            : cartQuantity > 0
              ? `In cart · ${cartQuantity}`
              : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
