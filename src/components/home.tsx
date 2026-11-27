"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Dialog } from "./dialog";
import { asset, categories } from "@/lib/catalog";
import banners from "@/data/banners.json";
import { Shell } from "./shell";
import { useSite } from "./site-context";
import { BrandLogo } from "./brand-logo";
export function Home() {
  const [slide, setSlide] = useState(0),
    [start, setStart] = useState(0),
    [visible, setVisible] = useState(4),
    [promotion, setPromotion] = useState(false);
  const reduce = useReducedMotion();
  const { notify } = useSite();
  const [email, setEmail] = useState("");
  const touched = useRef(false);
  const dismissPromotion = useCallback(() => {
    setPromotion(false);
    sessionStorage.setItem("promotion-dismissed", "true");
  }, []);
  useEffect(() => {
    if (sessionStorage.getItem("promotion-dismissed")) return;
    const timer = setTimeout(() => {
      if (!document.querySelector("[role=dialog]")) setPromotion(true);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    const resize = () =>
      setVisible(
        window.innerWidth < 600 ? 1 : window.innerWidth < 1000 ? 3 : 4,
      );
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      if (!touched.current) setSlide((s) => (s + 1) % banners.length);
    }, 5500);
    return () => clearInterval(t);
  }, [reduce]);
  const features = [
    ["e1.1d85fdc1.webp", "Delivering cheezy khushiyan"],
    ["e22.91d447bb.webp", "Fastest Growing Brand of the Year"],
    ["e3.b5726675.webp", "Made with fresh, local ingredients and love"],
  ];
  return (
    <Shell>
      <main>
        <section className="hero" aria-label="Special offers">
          <Link href="/menu">
            <Image
              src={banners[slide].desktop}
              alt={banners[slide].name}
              width={3040}
              height={920}
              priority
              className="hero-image"
            />
            {slide === 0 && (
              <span className="hero-brand" aria-label="Cheezy Bites">
                <BrandLogo />
              </span>
            )}
          </Link>
          <div className="hero-dots">
            {banners.map((b, i) => (
              <button
                key={b.name}
                aria-label={`Show banner ${i + 1}`}
                aria-current={slide === i}
                onClick={() => {
                  setSlide(i);
                  touched.current = true;
                }}
                className={slide === i ? "active" : ""}
              />
            ))}
          </div>
        </section>
        <section className="home-explore home-width">
          <div className="section-title">
            <h2>Explore Menu</h2>
            <Link href="/menu">VIEW ALL</Link>
          </div>
          <div className="category-carousel">
            <button
              className="carousel-arrow previous"
              aria-label="Previous menu categories"
              onClick={() =>
                setStart((start - 1 + categories.length) % categories.length)
              }
            >
              <ChevronLeft size={20} />
            </button>
            <div className="category-track">
              {Array.from(
                { length: visible },
                (_, i) => categories[(start + i) % categories.length],
              ).map((c) => (
                <Link
                  key={c.id}
                  href={"/menu?category=" + c.id}
                  className="category-card"
                >
                  <Image src={c.image} alt={c.name} width={190} height={165} />
                  <strong>{c.name.toUpperCase()}</strong>
                </Link>
              ))}
            </div>
            <button
              className="carousel-arrow next"
              aria-label="Next menu categories"
              onClick={() => setStart((start + 1) % categories.length)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </section>
        <section className="brand-features home-width">
          {features.map(([src, text]) => (
            <article key={src}>
              <Image src={asset(src)} width={348} height={348} alt={text} />
              <h3>{text}</h3>
            </article>
          ))}
        </section>
        <section className="app-promotion home-width">
          <Image
            className="app-background"
            src={asset("mobileapp.136ee6c2.png")}
            width={2468}
            height={1110}
              alt="Cheezy Bites mobile app"
          />
          <Image
            className="app-phone"
            src={asset("mobile.b53e6af2.png")}
            width={500}
            height={800}
              alt="Cheezy Bites mobile app preview"
          />
          <div className="app-copy">
            <h3>Download Our Mobile App</h3>
            <p className="desktop-app-copy">
              Elevate your experience by downloading our mobile app for
              <br /> Seamless ordering experience.
            </p>
            <p className="mobile-app-copy">
              Elevate your experience by downloading our mobile app for seamless
              access to endless features.
            </p>
            <div className="app-links">
              <Image
                src={asset("avatar.c9105258.png")}
                width={280}
                height={53}
                alt="Our community"
              />
              <div>
                <a
                  href="https://play.google.com/store/search?q=Cheezy+Bites&c=apps"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get Cheezy Bites on Google Play"
                >
                  <img
                    src={asset("google.9b9b10ed.svg")}
                    alt="Get it on Google Play"
                  />
                </a>
                <a
                  href="https://apps.apple.com/pk/search?term=Cheezy+Bites"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download Cheezy Bites on the App Store"
                >
                  <img
                    src={asset("apple.50cebbed.svg")}
                    alt="Download on the App Store"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="home-blogs home-width">
          <div className="section-title">
            <h2>Blogs</h2>
            <Link href="/blog">VIEW ALL</Link>
          </div>
        </section>
        <section className="newsletter">
          <img
            className="offer-art"
            src={asset("offer.1a1809b0.svg")}
            alt="Let's talk CHEEZY"
          />
          <div className="newsletter-content">
            <h2>
              Special Offers &<br />
              News
            </h2>
            <p>
              Subscribe now for news, promotions and more
              <br className="desktop-break" /> delivered right to your inbox
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                notify(
                  "Newsletter delivery is unavailable: no subscription service is configured.",
                );
              }}
            >
              <input
                aria-label="Email address"
                type="email"
                required
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <motion.button
                whileTap={reduce ? {} : { scale: 0.98 }}
                className="yellow gradient"
              >
                SUBSCRIBE
              </motion.button>
            </form>
          </div>
        </section>
      </main>
      <Dialog
        open={promotion}
        onClose={dismissPromotion}
        title="Chicken Strips promotion"
        className="promotion-dialog"
      >
        <Link href="/menu" onClick={dismissPromotion}>
          <img
            src={asset("chicken-strips-promotion.jpeg")}
            alt="Chicken Strips with Chilli Lime, Santa Fe, Honey Mustard, Ranch and Chipotle. Order now."
          />
        </Link>
      </Dialog>
    </Shell>
  );
}
