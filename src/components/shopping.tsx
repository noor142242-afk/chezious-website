"use client";
import Link from "next/link";
import { Minus, Plus, Trash2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useSite } from "./site-context";
import { money, products, asset } from "@/lib/catalog";
import { Shell, PageTitle } from "./shell";
import { ProductCard } from "./product-card";
export function Basket({ compact = false }: { compact?: boolean }) {
  const { cart, total, quantity } = useSite();
  return (
    <div className={`basket ${compact ? "compact-basket" : ""}`}>
      {cart.length === 0 ? (
        <div className="empty-basket">
          <img src={asset("emptycart.e7858caa.svg")} alt="Empty basket" />
          <h3>YOUR CART IS EMPTY</h3>
          <p>Go ahead and explore top categories.</p>
        </div>
      ) : (
        <>
          <h2>Your Basket</h2>
          {cart.map((i) => (
            <div className="basket-line" key={i.key}>
              <img src={i.product.image} alt={i.product.name} />
              <div>
                <strong>{i.product.name}</strong>
                <small>{i.choices.join(", ")}</small>
                {i.note && <small>{i.note}</small>}
                <b>{money(i.unitPrice * i.quantity)}</b>
                <div className="stepper">
                  <button
                    aria-label={`Remove one ${i.product.name}`}
                    onClick={() => quantity(i.key, -1)}
                  >
                    {i.quantity === 1 ? (
                      <Trash2 size={14} />
                    ) : (
                      <Minus size={14} />
                    )}
                  </button>
                  <span>{i.quantity}</span>
                  <button
                    aria-label={`Add one ${i.product.name}`}
                    onClick={() => quantity(i.key, 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="basket-total">
            <strong>Total</strong>
            <strong>{money(total)}</strong>
          </div>
          <Link className="yellow" href={compact ? "/cart" : "/checkout"}>
            {compact ? "VIEW CART" : "CHECKOUT"}
            <ChevronRight size={18} />
          </Link>
        </>
      )}
    </div>
  );
}
export function CartPage() {
  const { total, cart } = useSite();
  const recommended = [
    "Special Roasted Platter",
    "Santa Fe",
    "Ranch",
    "Honey Mustard",
    "Chipotle",
    "Chilli Lime",
    "Chicken Strips",
    "Diet Drink",
    "Beef Pepperoni Pan Crust",
    "Malai Tikka",
  ].flatMap((name) => {
    const p = products.find((p) => p.name === name);
    return p ? [p] : [];
  });
  return (
    <Shell>
      <main className="cart-page">
        <div className="cart-columns">
          <section>
            <PageTitle>Your Basket</PageTitle>
            <Basket />
          </section>
          <section className="bill-summary">
            <h2>Bill Summary</h2>
            {cart.length > 0 ? (
              <>
                <p>
                  <span>Subtotal</span>
                  <strong>{money(total)}</strong>
                </p>
                <p>
                  <span>Total</span>
                  <strong>{money(total)}</strong>
                </p>
                <small>Delivery and tax require branch confirmation.</small>
              </>
            ) : (
              <div
                className="bill-skeleton"
                aria-label="Bill summary is unavailable for an empty basket"
              >
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} />
                ))}
              </div>
            )}
          </section>
        </div>
        <h2 className="recommend-title">More Products You May Love</h2>
        <div className="recommendations">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <Link className="explore-more" href="/menu">
          <strong>Explore Menu</strong>
          <span>Add more items in your cart</span>
          <ChevronRight />
        </Link>
      </main>
    </Shell>
  );
}
export function CheckoutPage() {
  const { cart, total, address, openLocation } = useSite();
  const [message, setMessage] = useState("");
  return (
    <Shell>
      <main className="checkout-page home-width">
        <PageTitle>Checkout</PageTitle>
        {!cart.length ? (
          <>
            <p>Your cart is empty.</p>
            <Link className="yellow" href="/menu">
              EXPLORE MENU
            </Link>
          </>
        ) : (
          <div className="checkout-columns">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMessage(
                  "Ordering and payment are unavailable. This frontend has no connected restaurant checkout service. No order has been placed.",
                );
              }}
            >
              <h2>Contact Details</h2>
              <label>
                Full name
                <input required autoComplete="name" />
              </label>
              <label>
                Phone number
                <input
                  required
                  type="tel"
                  pattern="(\+92|0)3[0-9]{9}"
                  placeholder="03XXXXXXXXX"
                  autoComplete="tel"
                />
              </label>
              <h2>{address ? "Delivery details" : "Choose your location"}</h2>
              <button type="button" className="outlined" onClick={openLocation}>
                {address || "SELECT LOCATION"}
              </button>
              <label>
                Order instructions
                <textarea maxLength={300} />
              </label>
              <p className="service-note">
                Online ordering and payment require the restaurant backend.
              </p>
              <button className="yellow">CONTINUE · {money(total)}</button>
              {message && (
                <p role="alert" className="service-note">
                  {message}
                </p>
              )}
            </form>
            <Basket />
          </div>
        )}
      </main>
    </Shell>
  );
}
