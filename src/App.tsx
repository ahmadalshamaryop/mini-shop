import "./App.css";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./pages/product-details/productDetails";
import Products from "./pages/products/products";
import ShoppingCart from "./components/shppingCart/shoppingCart";
import { useState } from "react";
import type { ProductI } from "./interfaces/product.interface";

function App() {
  const [products, setProducts] = useState<ProductI[]>([]);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  let totalCartItems = 0;
  for (const id in cart) {
    totalCartItems += cart[id];
  }

  const cartProducts = products.filter((p) => cart[p.id] > 0);

  let cartTotal = 0;
  for (const p of cartProducts) {
    const price = p.price - (p.price * p.discountPercentage) / 100;
    cartTotal += price * cart[p.id];
  }

  function addToCart(product: ProductI) {
    const current = cart[product.id] || 0;
    if (current >= product.stock) {
      return;
    }
    setCart({ ...cart, [product.id]: current + 1 });
  }

  function updateCartQuantity(productId: number, quantity: number) {
    const product = products.find((p) => p.id === productId);
    if (product && quantity > product.stock) {
      quantity = product.stock;
    }

    const newCart = { ...cart };
    if (quantity <= 0) {
      delete newCart[productId];
    } else {
      newCart[productId] = quantity;
    }
    setCart(newCart);
  }

  function toggleCart() {
    setIsCartOpen(!isCartOpen);
  }

  const productsPage = (
    <Products
      products={products}
      cart={cart}
      onProductsLoaded={setProducts}
      onAddToCart={addToCart}
      onToggleCart={toggleCart}
      totalCartItems={totalCartItems}
    />
  );

  return (
    <div className="app-layout">
      <main className="app-content">
        <Routes>
          <Route path="/products" element={productsPage} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="*" element={productsPage} />
        </Routes>
      </main>

      <ShoppingCart
        isCartOpen={isCartOpen}
        cart={cart}
        products={cartProducts}
        cartTotal={cartTotal}
        onUpdateQuantity={updateCartQuantity}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}

export default App;
