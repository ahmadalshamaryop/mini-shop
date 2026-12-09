import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import "./checkoutDialog.css";

interface CheckoutDialogProps {
  isOpen: boolean;
  subtotal: number;
  onClose: () => void;
  /** Called when the user closes the success screen (clear the cart here) */
  onOrderComplete?: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getErrors(name: string, email: string, address: string) {
  return {
    name: name.trim().length < 2 ? "Enter your full name" : "",
    email: EMAIL_PATTERN.test(email.trim())
      ? ""
      : "Enter a valid email address",
    address: address.trim().length < 5 ? "Enter your address" : "",
  };
}

export default function CheckoutDialog({
  isOpen,
  subtotal,
  onClose,
  onOrderComplete,
}: CheckoutDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [placed, setPlaced] = useState(false);

  const errors = getErrors(name, email, address);
  const isValid = !errors.name && !errors.email && !errors.address;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const handleClose = () => {
    if (placed) onOrderComplete?.();
    setName("");
    setEmail("");
    setAddress("");
    setPlaced(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isValid) setPlaced(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
    >
      {placed ? (
        <div className="checkout-success">
          <div className="checkout-check">✓</div>
          <h2>Order placed</h2>
          <p>
            Thanks, {name.trim()}! Your total of ${subtotal.toFixed(2)} is
            confirmed.
          </p>
          <button className="checkout-submit" onClick={handleClose}>
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="checkout-header">
            <h2>Checkout</h2>
            <button
              type="button"
              className="checkout-close"
              onClick={handleClose}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <label>
            Full name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!name && !!errors.name}
            />
            {name && errors.name && <small>{errors.name}</small>}
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!email && !!errors.email}
            />
            {email && errors.email && <small>{errors.email}</small>}
          </label>

          <label>
            Address
            <input
              placeholder="Street, city"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              aria-invalid={!!address && !!errors.address}
            />
            {address && errors.address && <small>{errors.address}</small>}
          </label>

          <button className="checkout-submit" disabled={!isValid}>
            Place order • ${subtotal.toFixed(2)}
          </button>
        </form>
      )}
    </dialog>
  );
}
