"use client";
import Image from "next/image";
import { Heart } from "lucide-react";
import { type Product, money } from "@/lib/catalog";
import { useSite } from "./site-context";
export function ProductCard({ product: p }: { product: Product }) {
  const { favorites, toggleFavorite, selectProduct } = useSite();
  const favorite = favorites.includes(p.id);
  return (
    <article className="product-card">
      <div className="product-image">
        <button
          className="product-photo"
          onClick={() => selectProduct(p)}
          aria-label={`View ${p.name}`}
        >
          <Image src={p.image} alt={p.name} width={600} height={600} />
        </button>
        <button
          className={`favorite ${favorite ? "is-favorite" : ""}`}
          aria-label={`${favorite ? "Remove" : "Add"} ${p.name} ${favorite ? "from" : "to"} favorites`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart size={17} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <h3 title={p.name}>
          <button onClick={() => selectProduct(p)}>{p.name}</button>
        </h3>
        <p>{p.description || "-"}</p>
        <div className="product-price">
          <strong>{money(p.price)}</strong>
          {p.options.length > 0 && <span>Starting Price</span>}
        </div>
        <button className="add-to-cart" onClick={() => selectProduct(p)}>
          + ADD TO CART
        </button>
      </div>
    </article>
  );
}
