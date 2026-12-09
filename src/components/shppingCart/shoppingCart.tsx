import { useState } from "react";
import type { ProductI } from "../../interfaces/product.interface";
import CartItem from "../cartItem/cartItem";
import "./shoppingCart.css";
import CheckoutDialog from "../checkout/checkoutDialog";

interface ShoppingCartProps {
  isCartOpen: boolean;
  cart: Record<number, number>;
  products: ProductI[];
  cartTotal: number;
  totalDiscount: number;

  onUpdateQuantity: (productId: number, quantity: number) => void;
  onClose: () => void;
  onOrderComplete: React.Dispatch<React.SetStateAction<Record<number, number>>>;
}

export default function ShoppingCart({
  isCartOpen,
  cart,
  products,
  cartTotal,
  totalDiscount,
  onUpdateQuantity,
  onOrderComplete,
  onClose,
}: ShoppingCartProps) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOrderComplete = () => {
    onClose();
    onOrderComplete({});
  };

  return (
    <>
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
              <span>Subtotal</span>

              <strong>${cartTotal.toFixed(2)}</strong>
            </div>

            {totalDiscount > 0 ? (
              <div className="cart-discount">
                <span>Subtotal discount</span>

                <strong>-${totalDiscount.toFixed(2)}</strong>
              </div>
            ) : (
              ""
            )}

            <button
              className="checkout-button"
              disabled={products.length === 0}
              onClick={() => setIsCheckoutOpen(true)}
            >
              Proceed to checkout
            </button>
          </div>
        </div>
      </aside>

      <CheckoutDialog
        isOpen={isCheckoutOpen}
        subtotal={cartTotal}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />
    </>
  );
}
