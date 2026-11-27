"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Headphones, Phone } from "lucide-react";
import { asset } from "@/lib/catalog";
import { BrandLogo } from "./brand-logo";
export function AuthPage() {
  const router = useRouter();
  return (
    <main className="auth-page">
      <Link href="/" className="auth-logo">
        <BrandLogo className="wordmark" />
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
          <BrandLogo variant="mark" className="auth-emblem" />
          <h1>Hey there, feeling hungry?</h1>
          <p>Let’s enjoy your food with Cheezy Bites!</p>
          <Link className="yellow gradient" href="/auth/login/phone-number">
            <Phone size={21} fill="currentColor" />
            CONTINUE WITH PHONE
          </Link>
          <button
            className="outlined orange-outline"
            onClick={() => {
              sessionStorage.setItem("cheezious-guest", "true");
              router.push("/");
            }}
          >
            CONTINUE AS A GUEST
          </button>
        </div>
      </section>
      <aside
        className="auth-art"
        style={{ backgroundImage: `url(${asset("deliveryMan.d3a61025.jpg")})` }}
      />
    </main>
  );
}
