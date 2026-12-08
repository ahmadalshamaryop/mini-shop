import type { ProductI } from "../../interfaces/product.interface";
import CartItem from "../cartItem/cartItem";
import "./shoppingCart.css";

interface ShoppingCartProps {
  isCartOpen: boolean;
  cart: Record<number, number>;
  products: ProductI[];
  cartTotal: number;

  onUpdateQuantity: (productId: number, quantity: number) => void;
  onClose: () => void;
}

export default function ShoppingCart({
  isCartOpen,
  cart,
  products,
  cartTotal,
  onUpdateQuantity,
  onClose,
}: ShoppingCartProps) {
  return (
    <aside className={`cart-sidebar ${isCartOpen ? "open" : ""}`}>
      <div className="cart-sidebar-content">
        <div className="cart-header">
          <div>
            <h2>Your Cart</h2>

            <span>{products.length} different products</span>
          </div>

          <button className="close-cart" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-body">
          {products.length === 0 ? (
            <div className="empty-cart">
              <span>🛒</span>
              <p>Your cart is empty.</p>
              <small>Add some products to get started!</small>
            </div>
          ) : (
            products.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={cart[product.id]}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total</span>

            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <button className="checkout-button" disabled={products.length === 0}>
            Proceed to checkout
          </button>
        </div>
      </div>
    </aside>
  );
}
