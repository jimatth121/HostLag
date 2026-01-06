import { FiDollarSign, FiSettings, FiTrendingUp } from "react-icons/fi";

const whyChooseCards = [
  {
    title: "Expert Support",
    text: "Our team of hosting experts is available 24/7 to assist you with any questions or concerns, ensuring that you always have the support you need when you need it.",
    icon: FiSettings,
    color: "text-[#ff4b3e]",
    borderAccent: "hover:[border-left-color:#ff4b3e]",
  },
  {
    title: "Affordable Pricing",
    text: "Quality web hosting shouldn't break the bank. With Hostlag, you get top-notch hosting solutions at prices that are affordable for businesses of all sizes.",
    icon: FiDollarSign,
    color: "text-[#2fe5d6]",
    borderAccent: "hover:[border-left-color:#2fe5d6]",
  },
  {
    title: "Scalability",
    text: "As your business grows, your hosting needs may change. With Hostlag, you can easily upgrade your hosting plan to accommodate your growing needs.",
    icon: FiTrendingUp,
    color: "text-[#b7ff1a]",
    borderAccent: "hover:[border-left-color:#b7ff1a]",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      className="relative overflow-hidden py-20 text-white md:py-24"
      style={{
        backgroundImage: "url('/images/lady-hostlag02.png')",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative mx-auto min-h-[620px] max-w-6xl px-6 lg:min-h-[500px]">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-semibold leading-tight sm:text-6xl">
            Why choose <span className="text-[#d7ff00]">Hostlag?</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/80">
            Discover the Hostlag advantage and unlock the power of reliable,
            affordable, domains and scalable web hosting solutions.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {whyChooseCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className={`rounded-2xl border border-white/10 border-l-[10px] border-l-transparent bg-black/70 p-7 shadow-[0_25px_60px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 ${card.borderAccent}`}
              >
                <Icon className={`h-9 w-9 ${card.color}`} aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-semibold">{card.title}</h3>
                <p className="mt-3 text-base leading-7 text-white/80  decoration-white/40 underline-offset-4">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
