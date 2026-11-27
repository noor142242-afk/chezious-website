"use client";
import { useState } from "react";
import { ChevronDown, MapPin, Phone, Store } from "lucide-react";
import branchData from "@/data/branches.json";
import { Shell, PageTitle } from "./shell";
import { Dialog } from "./dialog";
import { BrandLogo } from "./brand-logo";
export function BranchesPage() {
  const [city, setCity] = useState(""),
    [query, setQuery] = useState(""),
    [selected, setSelected] = useState<(typeof branchData)[number] | null>(
      null,
    );
  const cities = [...new Set(branchData.map((b) => b.city))].sort();
  const visible = branchData.filter(
    (b) =>
      (!city || b.city === city) &&
      (b.name + " " + b.address).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Shell>
      <main className="branches-page">
        <PageTitle>Branch Locator</PageTitle>
        <div className="branch-layout">
          <section>
            <div className="branch-filters">
              <div className="select-wrap">
                <select
                  aria-label="Select City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Select City</option>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown />
              </div>
              <input
                aria-label="Search Branch"
                placeholder="Search Branch"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="branch-list">
              {visible.map((b) => (
                <article className="branch-card" key={b.id}>
                  <div>
                    <BrandLogo variant="mark" className="branch-mark" />
                    <div>
                      <h2>{b.name}</h2>
                      <p>{b.address}</p>
                    </div>
                  </div>
                  <button className="yellow" onClick={() => setSelected(b)}>
                    VIEW DETAILS
                  </button>
                </article>
              ))}
              {!visible.length && (
                <p>No branches found. Try another city or search.</p>
              )}
            </div>
          </section>
          <div className="branch-map" aria-label="Branch map region" />
        </div>
      </main>
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Branch Details"
        className="branch-detail"
      >
        {selected && (
          <>
            <h2>{selected.name}</h2>
            <p>
              <MapPin />
              {selected.address}
            </p>
            <p>
              <Store />
              {selected.facilities.join(" · ")}
            </p>
            <a
              className="yellow"
              target="_blank"
              rel="noreferrer"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("Cheezy Bites " + selected.address)
              }
            >
              GET DIRECTIONS
            </a>
            <a className="outlined" href="tel:051111446699">
              <Phone size={18} />
              CALL HOTLINE
            </a>
          </>
        )}
      </Dialog>
    </Shell>
  );
}
