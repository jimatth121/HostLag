export default function CtaSection() {
  return (
    <section className="bg-[#0b0b2e] py-16 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.4fr_1fr_auto]">
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
          Elevate Your Online Presence with Hostlag
        </h2>
        <p className="text-base leading-7 text-white/80">
          Take the first step towards success. Get started today and experience
          the difference.
        </p>
        <button
          type="button"
          className="w-full rounded-md bg-[#d7df00] px-10 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#0b0b2e] md:w-auto"
        >
          Contact Us
        </button>
      </div>
    </section>
  );
}
