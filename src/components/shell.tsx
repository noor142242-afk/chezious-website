"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  MapPin,
  Store,
  Search,
  UserRound,
  Navigation,
  ChevronRight,
  Grid2X2,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { useSite } from "./site-context";
import { Dialog } from "./dialog";
import branchData from "@/data/branches.json";
import { asset } from "@/lib/catalog";
import { BrandLogo } from "./brand-logo";
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, "") || "/";
  return (
    <>
      <Header />
      {children}
      <Footer />
      {path !== "/menu" && (
        <Link className="order-now" href="/menu">
          ORDER NOW
        </Link>
      )}
      <LocationDialog />
    </>
  );
}
export function Header() {
  const [drawer, setDrawer] = useState(false),
    [search, setSearch] = useState("");
  const { count, mode, setMode, address, openLocation } = useSite();
  const router = useRouter();
  const path = usePathname().replace(/\/$/, "") || "/";
  const close = useCallback(() => setDrawer(false), []);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/menu?search=" + encodeURIComponent(search));
  };
  return (
    <>
      <header
        className={`site-header ${path === "/menu" ? "menu-header" : ""}`}
      >
        <button
          className="hamburger icon-button"
          aria-label="Open navigation"
          onClick={() => setDrawer(true)}
        >
          <img src={asset("stack.54881ee4.png")} alt="" />
        </button>
        <Link href="/" className="brand" aria-label="Cheezy Bites home">
          <BrandLogo className="wordmark" />
        </Link>
        <div className="fulfillment">
          <button
            className={mode === "DELIVERY" ? "selected" : ""}
            onClick={() => {
              setMode("DELIVERY");
              openLocation();
            }}
          >
            <MapPin fill="currentColor" />
            <span>DELIVERY</span>
          </button>
          <button
            className={mode === "PICK-UP" ? "selected" : ""}
            onClick={() => {
              setMode("PICK-UP");
              openLocation();
            }}
          >
            <Store />
            <span>PICK-UP</span>
          </button>
        </div>
        <form className="header-search" onSubmit={submit}>
          <Search size={20} />
          <input
            aria-label="Find in Cheezy Bites"
            placeholder="Find in Cheezy Bites"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (path === "/menu")
                window.dispatchEvent(
                  new CustomEvent("menu-search", { detail: e.target.value }),
                );
            }}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setSearch("");
                window.dispatchEvent(
                  new CustomEvent("menu-search", { detail: "" }),
                );
              }}
            >
              ×
            </button>
          )}
        </form>
        <button className="location-control" onClick={openLocation}>
          <Navigation size={19} fill="currentColor" />
          <span>
            {address ||
              (mode === "PICK-UP"
                ? "Select a Pickup"
                : "Enter the Delivery Address")}
          </span>
          <ChevronRight size={16} />
        </button>
        <Link href="/cart" className="header-cart yellow">
          <img src={asset("cart.7ceb24dc.svg")} alt="" />
          <span>CART</span>
          <b>{count}</b>
        </Link>
        <Link href="/auth/login" className="header-login yellow">
          <img src={asset("user.5fb6c6b7.svg")} alt="" />
          <span>LOGIN</span>
        </Link>
      </header>
      <Dialog
        open={drawer}
        onClose={close}
        title="Navigation"
        className="nav-drawer"
      >
        <div className="drawer-account">
          <div>
            <UserRound size={30} />
          </div>
          <p>
            Login to explore<strong>World of flavors</strong>
          </p>
        </div>
        <Link
          className="outlined drawer-login"
          href="/auth/login"
          onClick={close}
        >
          LOGIN
        </Link>
        <div className="drawer-main">
          <Link href="/menu" onClick={close}>
            <Grid2X2 size={22} />
            Explore Menu
          </Link>
          <Link href="/branches" onClick={close}>
            <Store size={22} />
            Branch Locator
          </Link>
        </div>
        <Link className="drawer-link" href="/blog" onClick={close}>
          Blog
        </Link>
        <Link className="drawer-link" href="/privacy-policy" onClick={close}>
          Privacy Policy
        </Link>
        <a className="drawer-hotline" href="tel:051111446699">
          <BrandLogo variant="mark" className="drawer-mark" />
          Cheezy Bites Hotline
          <Phone size={24} />
        </a>
      </Dialog>
    </>
  );
}
export function Footer() {
  const path = usePathname();
  return (
    <footer className="site-footer">
      <p>
        {path !== "/" && <BrandLogo variant="mark" className="footer-mark" />}
        Cheezy Bites Copyright © 2026. All Rights Reserved.
      </p>
      <div>
        <Link href="/privacy-policy">TERMS & CONDITIONS</Link>
        <i /> <Link href="/privacy-policy">PRIVACY POLICY</Link>
      </div>
    </footer>
  );
}
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="page-title">
      <Link href="/" aria-label="Back to home">
        <ArrowLeft />
      </Link>
      {children}
    </h1>
  );
}
function LocationDialog() {
  const { locationOpen, closeLocation, mode, setAddress, notify } = useSite();
  const [query, setQuery] = useState(""),
    [location, setLocation] = useState(""),
    [map, setMap] = useState(false);
  const list = branchData.filter((b) =>
    (b.name + " " + b.city).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Dialog
      open={locationOpen}
      onClose={closeLocation}
      title={mode === "PICK-UP" ? "Select a Pickup Branch" : "Enter Address"}
      className={mode === "PICK-UP" ? "pickup-dialog" : "address-dialog"}
    >
      {mode === "PICK-UP" ? (
        <div className="pickup-layout">
          <section>
            <div className="input-search">
              <Search />
              <input
                placeholder="Search by Branch"
                aria-label="Search by Branch"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <h2>All Branches</h2>
            <div className="pickup-list">
              {list.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    setAddress(b.name);
                    closeLocation();
                  }}
                >
                  <Store />
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.address}</small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
              {!list.length && <p>No branches found.</p>}
            </div>
          </section>
          <div className="map-space">
            <a
              href="https://www.google.com/maps/search/Cheezy+Bites/"
              target="_blank"
              rel="noreferrer"
            >
              Open branch map
            </a>
          </div>
        </div>
      ) : (
        <>
          <h2>Enter Address</h2>
          <p>
            Please allow location for free delivery and good food experience.
          </p>
          {!map ? (
            <div className="location-required">
              <MapPin size={38} />
              <h3>Location is required</h3>
              <p>
                Location access is blocked. Allow it in your browser settings,
                then reopen this dialog, or choose your location on the map.
              </p>
              <button className="yellow" onClick={() => setMap(true)}>
                CHOOSE LOCATION ON MAP
              </button>
            </div>
          ) : (
            <form
              className="address-form"
              onSubmit={(e) => {
                e.preventDefault();
                setAddress(location);
                closeLocation();
                notify("Delivery address saved locally");
              }}
            >
              <label>
                Delivery address
                <input
                  required
                  minLength={8}
                  placeholder="Enter your complete delivery address"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>
              <p className="service-note">
                Live map search and delivery coverage require a configured map
                service. This address is saved on this device.
              </p>
              <button className="yellow">CONFIRM LOCATION</button>
            </form>
          )}
        </>
      )}
    </Dialog>
  );
}
