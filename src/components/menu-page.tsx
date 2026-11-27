"use client";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/catalog";
import { Shell } from "./shell";
import { ProductCard } from "./product-card";
import { Basket } from "./shopping";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function MenuPage() {
  const [search, setSearch] = useState(""),
    [active, setActive] = useState(categories[0].id);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const timer = setTimeout(() => {
      if (params.has("search")) setSearch(params.get("search") || "");
      const id = params.get("category");
      if (id) {
        setActive(id);
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      }
    }, 0);
    const listener = (e: Event) => setSearch((e as CustomEvent<string>).detail);
    window.addEventListener("menu-search", listener);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("menu-search", listener);
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-160px 0px -65% 0px" },
    );
    document
      .querySelectorAll(".menu-section")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [search]);
  const filtered = categories
    .map((c) => ({
      ...c,
      products: c.products.filter((p) =>
        (p.name + " " + p.description + " " + c.name)
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    }))
    .filter((c) => c.products.length);
  return (
    <Shell>
      <main className="menu-page">
        <nav className="category-nav" aria-label="Menu categories">
          <button
            aria-label="Previous categories"
            onClick={() =>
              rail.current?.scrollBy({ left: -350, behavior: "smooth" })
            }
          >
            <ChevronLeft />
          </button>
          <div ref={rail}>
            {categories.map((c) => (
              <button
                key={c.id}
                className={active === c.id ? "active" : ""}
                onClick={() => {
                  setActive(c.id);
                  document
                    .getElementById(c.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
          <button
            aria-label="Next categories"
            onClick={() =>
              rail.current?.scrollBy({ left: 350, behavior: "smooth" })
            }
          >
            <ChevronRight />
          </button>
        </nav>
        <div className="menu-columns">
          <div className="menu-products">
            {search && (
              <p className="search-status">
                Search results for “{search}”{" "}
                <button
                  onClick={() => {
                    setSearch("");
                    history.replaceState(null, "", "/menu");
                  }}
                >
                  Clear
                </button>
              </p>
            )}
            {filtered.map((c) => (
              <section className="menu-section" id={c.id} key={c.id}>
                <h2>{c.name}</h2>
                <div className="product-grid">
                  {c.products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </section>
            ))}
            {!filtered.length && (
              <div className="no-results">
                <h2>No products found</h2>
                <p>Try another dish or category.</p>
              </div>
            )}
          </div>
          <aside className="menu-basket">
            <Basket compact />
          </aside>
        </div>
      </main>
    </Shell>
  );
}
