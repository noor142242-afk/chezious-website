"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Product } from "@/lib/catalog";
import { money } from "@/lib/catalog";
import { Dialog } from "./dialog";
import { Minus, Plus } from "lucide-react";
export type CartItem = {
  key: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  choices: string[];
  note: string;
};
type SiteState = {
  cart: CartItem[];
  favorites: string[];
  mode: "DELIVERY" | "PICK-UP";
  address: string;
  setMode: (s: "DELIVERY" | "PICK-UP") => void;
  setAddress: (s: string) => void;
  openLocation: () => void;
  locationOpen: boolean;
  closeLocation: () => void;
  selectProduct: (p: Product) => void;
  toggleFavorite: (id: string) => void;
  quantity: (key: string, delta: number) => void;
  notify: (text: string) => void;
  total: number;
  count: number;
  clearCart: () => void;
};
const Context = createContext<SiteState | null>(null);
export function useSite() {
  const c = useContext(Context);
  if (!c) throw Error("SiteProvider required");
  return c;
}
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]),
    [favorites, setFavorites] = useState<string[]>([]),
    [mode, setMode] = useState<"DELIVERY" | "PICK-UP">("DELIVERY"),
    [address, setAddress] = useState(""),
    [locationOpen, setLocationOpen] = useState(false),
    [selected, setSelected] = useState<Product | null>(null),
    [choices, setChoices] = useState<Record<string, string[]>>({}),
    [qty, setQty] = useState(1),
    [note, setNote] = useState(""),
    [toast, setToast] = useState(""),
    [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const s = JSON.parse(localStorage.getItem("cheezious-local") || "null");
        if (s) {
          setCart(s.cart || []);
          setFavorites(s.favorites || []);
          setMode(s.mode || "DELIVERY");
          setAddress(s.address || "");
        }
      } catch {}
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready)
      localStorage.setItem(
        "cheezious-local",
        JSON.stringify({ cart, favorites, mode, address }),
      );
  }, [cart, favorites, mode, address, ready]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);
  const closeProduct = useCallback(() => setSelected(null), []);
  const closeLocation = useCallback(() => setLocationOpen(false), []);
  const selectProduct = (p: Product) => {
    setSelected(p);
    setChoices({});
    setQty(1);
    setNote("");
  };
  const picked =
    selected?.options.flatMap((o) =>
      o.variations.filter((v) => (choices[o.title] || []).includes(v.name)),
    ) || [];
  const unitPrice =
    picked.find((p) => p.price > 0)?.price ?? selected?.price ?? 0;
  const add = () => {
    if (!selected) return;
    const missing = selected.options.find(
      (o) => o.isRequired && !choices[o.title]?.length,
    );
    if (missing) {
      setToast(`Please select ${missing.title}`);
      return;
    }
    const names = Object.values(choices).flat();
    const key = selected.id + JSON.stringify(names) + note;
    setCart((old) => {
      const found = old.find((i) => i.key === key);
      return found
        ? old.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + qty } : i,
          )
        : [
            ...old,
            {
              key,
              product: selected,
              quantity: qty,
              unitPrice,
              choices: names,
              note,
            },
          ];
    });
    setSelected(null);
    setToast("Added to your basket");
  };
  return (
    <Context.Provider
      value={{
        cart,
        favorites,
        mode,
        address,
        setMode,
        setAddress,
        locationOpen,
        closeLocation,
        openLocation: () => setLocationOpen(true),
        selectProduct,
        toggleFavorite: (id) =>
          setFavorites((old) =>
            old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
          ),
        quantity: (key, delta) =>
          setCart((old) =>
            old
              .map((i) =>
                i.key === key ? { ...i, quantity: i.quantity + delta } : i,
              )
              .filter((i) => i.quantity > 0),
          ),
        notify: setToast,
        total: cart.reduce((n, i) => n + i.unitPrice * i.quantity, 0),
        count: cart.reduce((n, i) => n + i.quantity, 0),
        clearCart: () => setCart([]),
      }}
    >
      {children}
      <Dialog
        open={!!selected}
        onClose={closeProduct}
        title={selected?.name || "Product"}
        className="product-dialog"
      >
        {selected && (
          <>
            <img
              className="product-detail-image"
              src={selected.image}
              alt={selected.name}
            />
            <div className="product-detail-content">
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <strong className="orange">{money(unitPrice)}</strong>
              {selected.options.map((o) => (
                <fieldset key={o.title}>
                  <legend>
                    {o.title} {o.isRequired && <small>Required</small>}
                  </legend>
                  {o.variations
                    .filter((v) => v.isAvailable !== false)
                    .map((v) => (
                      <label className="option-row" key={v.name}>
                        <input
                          type={o.isMultiSelectable ? "checkbox" : "radio"}
                          name={o.title}
                          checked={(choices[o.title] || []).includes(v.name)}
                          onChange={() =>
                            setChoices((prev) => ({
                              ...prev,
                              [o.title]: o.isMultiSelectable
                                ? (prev[o.title] || []).includes(v.name)
                                  ? prev[o.title].filter((x) => x !== v.name)
                                  : [...(prev[o.title] || []), v.name]
                                : [v.name],
                            }))
                          }
                        />
                        <span>{v.name}</span>
                        {v.price > 0 && <span>{money(v.price)}</span>}
                      </label>
                    ))}
                </fieldset>
              ))}
              <label className="note-label">
                Special Instructions
                <textarea
                  placeholder="Add your special instructions"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={300}
                />
              </label>
              <div className="add-row">
                <div className="stepper">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <span>{qty}</span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setQty(qty + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button className="yellow" onClick={add}>
                  ADD TO CART · {money(unitPrice * qty)}
                </button>
              </div>
            </div>
          </>
        )}
      </Dialog>
      {toast && (
        <div className="toast" role="status">
          {toast}
          <button
            onClick={() => setToast("")}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}
    </Context.Provider>
  );
}
