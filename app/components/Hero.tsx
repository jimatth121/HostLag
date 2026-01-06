"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { useState } from "react";

const registerUrl =
  "https://hostlag.com/client/cart.php?a=add&domain=register";

const buildRegisterUrl = (value: string) => {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) {
    return registerUrl;
  }

  const sanitized = trimmed
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/\s+/g, "");
  const parts = sanitized.split(".").filter(Boolean);

  if (parts.length >= 2) {
    const sld = parts[0];
    const tld = `.${parts.slice(1).join(".")}`;
    return `${registerUrl}&sld=${encodeURIComponent(
      sld
    )}&tld=${encodeURIComponent(tld)}`;
  }

  return `${registerUrl}&sld=${encodeURIComponent(sanitized)}`;
};

export default function Hero() {
  const [domainQuery, setDomainQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targetUrl = buildRegisterUrl(domainQuery);
    window.location.href = targetUrl;
  };

  return (
    <section className="relative overflow-hidden bg-[#0a0b24] text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/carousel01.jpg"
          alt="Hostlag hero background 1"
          fill
          className="hero-slide hero-slide-one object-cover"
          priority
          sizes="100vw"
        />
        <Image
          src="/images/carousel02.jpg"
          alt="Hostlag hero background 2"
          fill
          className="hero-slide hero-slide-two object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-5xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/75">
          Domain Names | Hosting | SSL &amp; More
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Boost your <span className="text-[#d7ff00]">online presence</span>{" "}
          with Hostlag&apos;s expert web design and{" "}
          <span className="text-[#d7ff00]">hosting services</span>.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
          Hostlag provides reliable domain and hosting solutions for websites
          of all sizes, ensuring seamless performance and exceptional support.
        </p>

        <form
          className="mt-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-md bg-white shadow-lg sm:flex-row"
          onSubmit={handleSubmit}
        >
          <label className="sr-only" htmlFor="domain-search">
            Find your domain
          </label>
          <input
            id="domain-search"
            type="text"
            placeholder="Find your domain"
            value={domainQuery}
            onChange={(event) => setDomainQuery(event.target.value)}
            className="w-full border-0 px-6 py-4 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#0b0b2e] px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#12124a]"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
