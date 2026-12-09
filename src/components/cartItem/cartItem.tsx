import { discountPrice } from "../../helpers/helper";
import type { ProductI } from "../../interfaces/product.interface";
import "./cartItem.css";

interface CartItemProps {
  product: ProductI;
  quantity: number;
  onUpdateQuantity: (productId: number, quantity: number) => void;
}

export default function CartItem({
  product,
  quantity,
  onUpdateQuantity,
}: CartItemProps) {
  const discountedPrice =
    product.price - discountPrice(product.price, product.discountPercentage);

  const subtotal = discountedPrice * quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={product.thumbnail || product.images[0]} alt={product.title} />
      </div>

      <div className="cart-item-info">
        <h4>{product.title}</h4>

        <span className="cart-item-price">${discountedPrice.toFixed(2)}</span>

        <div className="cart-item-quantity">
          <button onClick={() => onUpdateQuantity(product.id, quantity - 1)}>
            -
          </button>

          <span>{quantity}</span>

          <button
            disabled={quantity >= product.stock}
            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item-actions">
        <strong>${subtotal.toFixed(2)}</strong>

        <button
          className="remove-item"
          onClick={() => onUpdateQuantity(product.id, 0)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
