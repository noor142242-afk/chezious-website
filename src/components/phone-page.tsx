"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Headphones, MessageSquare } from "lucide-react";
import { asset } from "@/lib/catalog";
export function PhonePage() {
  const [phone, setPhone] = useState(""),
    [message, setMessage] = useState("");
  return (
    <main className="auth-page phone-page">
      <Link href="/auth/login" className="phone-back">
        <ArrowLeft />
        Back
      </Link>
      <a
        className="auth-help"
        href="tel:051111446699"
        aria-label="Cheezy Bites hotline"
      >
        <Headphones size={23} />
      </a>
      <section className="auth-left">
        <div className="auth-content">
          <h1>Enter Your Phone Number</h1>
          <p>We will send you the code to confirm it.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMessage(
                "SMS verification is unavailable. No authentication service is configured; no code has been sent.",
              );
            }}
          >
            <label className="phone-input">
              <span>+92</span>
              <input
                type="tel"
                required
                pattern="3[0-9]{9}"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="301xxxxxxx"
                aria-label="Phone number"
                autoComplete="tel-national"
              />
            </label>
            <button className="yellow gradient">
              <MessageSquare size={20} fill="currentColor" />
              SEND CODE
            </button>
            {message && (
              <p role="alert" className="service-note">
                {message}
              </p>
            )}
          </form>
        </div>
      </section>
      <aside
        className="auth-art"
        style={{ backgroundImage: `url(${asset("deliveryMan.d3a61025.jpg")})` }}
      />
    </main>
  );
}
