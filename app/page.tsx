import Image from "next/image";
import {
  FiCloud,
  FiDatabase,
  FiDollarSign,
  FiGlobe,
  FiMail,
  FiSettings,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";
import Header from "./components/Header";
import Hero from "./components/Hero";

const hostingPlans = [
  {
    name: "Startup",
    desc: "For static and basic websites",
    price: "20000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    features: [
      "5GB SSD",
      "10GB Bandwidth",
      "20 Email Accounts",
      "5 Subdomains",
      "5 SQL Databases",
      "2 FTP Accounts",
      "Free SSL",
    ],
  },
  {
    name: "Medium",
    desc: "For SMEs and small traffic blogs",
    price: "30000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    features: [
      "12GB SSD",
      "50GB Bandwidth",
      "80 Email Accounts",
      "10 Subdomains",
      "10 SQL Databases",
      "2 Addon Domains",
      "Free SSL",
    ],
  },
  {
    name: "Established",
    desc: "For eCommerce & good traffic blogs",
    price: "40000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    features: [
      "20GB SSD",
      "100GB Bandwidth",
      "100 Email Accounts",
      "20 Subdomains",
      "10 SQL Databases",
      "5 Addon Domains",
      "Free SSL",
    ],
  },
  {
    name: "Corporation",
    desc: "For commercial & large traffic blogs",
    price: "50000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    features: [
      "30GB SSD",
      "Unlimited Bandwidth",
      "Unlimited Email Accounts",
      "Unlimited Subdomains",
      "Unlimited SQL Database",
      "7 Addon Domains",
      "Free SSL",
    ],
  },
  {
    name: "Bluechip",
    desc: "Multiple websites under one hosting",
    price: "70000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    features: [
      "40GB SSD",
      "Unlimited Bandwidth",
      "Unlimited Email Accounts",
      "Unlimited Subdomains",
      "Unlimited SQL Database",
      "10 Addon Domains",
      "Free SSL",
    ],
  },
];

const solutionTopCards = [
  {
    title: "Domain Name",
    text: "With a diverse selection and effortless registration process, find your ideal domain name hassle-free.",
    icon: FiGlobe,
    variant: "light",
  },
  {
    title: "Web Hosting",
    text: "The perfect solution for cost-effective and reliable website hosting. Enjoy high-performance servers and expert support.",
    icon: FiCloud,
    variant: "dark",
  },
];

const solutionBottomCards = [
  {
    title: "Security",
    text: "Safeguard sensitive information and ensure secure connections for your visitors.",
    icon: FiShield,
    variant: "light",
  },
  {
    title: "Backup",
    text: "Enjoy peace of mind knowing that your website files, databases, and emails are securely backed up and readily accessible.",
    icon: FiDatabase,
    variant: "highlight",
  },
  {
    title: "Email Security",
    text: "Complementary words: streamline your correspondence, optimize email management, boost productivity.",
    icon: FiMail,
    variant: "light",
  },
];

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

const footerLinks = {
  "Popular Services": ["Domain", "Website Design", "Shared Hosting", "Reseller Hosting", "VPS Hosting"],
  "Other Services": ["SSL Suite", "Email Marketing", "SEO Tools", "Site Backup", "Site Security"],
  "Quick Links": ["Home", "About Us", "Knowledgebase", "Privacy Policy", "Contact Us"],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <Hero />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">
                Our Shared Hosting Plans
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-[#0b0b2e] sm:text-3xl">
                <span className="text-[#2d2df5]">Secure</span> your corner of
                the web and <span className="text-[#2d2df5]">kickstart</span>{" "}
                your online journey.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {hostingPlans.map((plan) => {
                const titleClass = plan.featured
                  ? "text-[#d7ff00]"
                  : "text-[#0b0b2e] group-hover:text-[#d7ff00]";
                const pillClass = plan.featured
                  ? "bg-[#d7ff00] text-[#0b0b2e]"
                  : "bg-[#0b0b2e] text-white group-hover:bg-[#d7ff00] group-hover:text-[#0b0b2e]";
                const periodClass = plan.featured
                  ? "text-[#0b0b2e]/70"
                  : "text-white/80 group-hover:text-[#0b0b2e]/70";
                const buttonClass = plan.featured
                  ? "border-[#d7ff00] bg-[#d7ff00] text-[#0b0b2e]"
                  : "border-[#0b0b2e] text-[#0b0b2e] group-hover:border-[#d7ff00] group-hover:bg-[#d7ff00] group-hover:text-[#0b0b2e]";

                return (
                  <article
                    key={plan.name}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm transition duration-300 hover:shadow-lg"
                  >
                    <div>
                      <h3 className={`text-base font-semibold `}>
                        {plan.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        {plan.desc}
                      </p>
                    </div>
                    <div
                    className={`mt-6 inline-flex w-[calc(100%+1.5rem)] -mr-6 items-baseline justify-start gap-3 rounded-l-full rounded-r-none px-8 py-4 text-lg font-semibold transition ${pillClass}`}
                  >
                      <span className="text-sm font-semibold">&#8358;</span>
                      <span className="text-3xl font-semibold">
                        {plan.price}
                      </span>
                      <span className={`text-xs font-semibold ${periodClass}`}>
                        {plan.period}
                      </span>
                    </div>
                    <ul className="mt-8 space-y-4 text-[13px] text-slate-500">
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={`mt-10 self-center rounded-full border px-8 py-3 text-sm font-semibold transition ${buttonClass}`}
                    >
                      {plan.cta}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-24">
          <div className="mx-auto grid min-h-[560px] max-w-6xl items-center gap-12 px-6 lg:min-h-[500px] lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="text-4xl font-semibold leading-tight text-[#0b0b2e] sm:text-5xl">
                Get started with us, grow with{" "}
                <span className="text-[#3b3bdc]">Hostlag</span>.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Hostlag offers a comprehensive range of web hosting solutions
                designed to meet the diverse needs of individuals and
                businesses alike. With Hostlag, you can expect reliable
                performance, exceptional support, and a seamless hosting
                experience that empowers you to focus on what matters most —
                growing your online presence.
              </p>
              <button
                type="button"
                className="mt-10 inline-flex rounded-md bg-[#0b0b2e] px-10 py-4 text-base font-semibold uppercase tracking-[0.12em] text-white shadow-sm"
              >
                Know More
              </button>
            </div>
            <div className="relative">
              <div className="absolute -bottom-6 -right-6 hidden h-full w-full rounded-[22px] bg-[#3b3bdc] lg:block" />
              <div className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-lg">
                <Image
                  src="/images/hostlagimage01.jpg"
                  alt="Professional using a tablet in a modern office"
                  width={640}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-hidden py-20 md:py-24"
          style={{
            backgroundImage: "url('/images/lady-hostlag.jpg')",
            backgroundAttachment: "fixed",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-white/85" />
          <div className="relative mx-auto min-h-[620px] max-w-6xl px-6 lg:min-h-[550px]">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr_1fr]">
              <div className="max-w-sm text-slate-800">
                <h3 className="text-4xl font-semibold leading-tight text-[#0b0b2e]">
                  <span className="text-[#3b3bdc]">Hostlag</span> provides
                  reliable IT solutions.
                </h3>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  Experience unparalleled performance and unwavering support
                  for your online presence.
                </p>
              </div>
              {solutionTopCards.map((card) => {
                const Icon = card.icon;
                const isDark = card.variant === "dark";
                return (
                  <article
                    key={card.title}
                    className={`rounded-2xl border p-6 shadow-[0_25px_60px_rgba(59,59,220,0.18)] ${
                      isDark
                        ? "border-transparent bg-[#0b0b2e] text-white shadow-[0_25px_60px_rgba(7,10,50,0.45)]"
                        : "border-white/70 bg-white text-slate-800"
                    }`}
                  >
                    <Icon
                      className={`h-8 w-8 ${
                        isDark ? "text-white" : "text-[#0b0b2e]"
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-xl font-semibold">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-7 ${
                        isDark ? "text-white/80" : "text-slate-600"
                      }`}
                    >
                      {card.text}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {solutionBottomCards.map((card) => {
                const Icon = card.icon;
                const isHighlight = card.variant === "highlight";
                return (
                  <article
                    key={card.title}
                    className={`rounded-2xl border p-6 shadow-[0_20px_50px_rgba(59,59,220,0.18)] ${
                      isHighlight
                        ? "border-transparent bg-[#d7df00] text-[#0b0b2e]"
                        : "border-white/70 bg-white text-slate-800"
                    }`}
                  >
                    <Icon
                      className={`h-8 w-8 ${
                        isHighlight ? "text-[#0b0b2e]" : "text-[#0b0b2e]"
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-xl font-semibold">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-7 ${
                        isHighlight ? "text-[#0b0b2e]/80" : "text-slate-600"
                      }`}
                    >
                      {card.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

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
                Discover the Hostlag advantage and unlock the power of
                reliable, affordable, domains and scalable web hosting
                solutions.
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
                    <Icon
                      className={`h-9 w-9 ${card.color}`}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-2xl font-semibold">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-white/80  decoration-white/40 underline-offset-4">
                      {card.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#0b0b2e] py-12 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">
                Elevate Your Online Presence with Hostlag
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Take the first step towards success. Get started today and
                experience the difference.
              </p>
            </div>
            <button
              type="button"
              className="rounded-full bg-[#d7ff00] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0b2e]"
            >
              Contact Us
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_2fr_1.2fr]">
          <div>
            <div className="text-lg font-semibold tracking-[0.4em] text-[#0b0b2e]">
              HOSTLAG
            </div>
            <p className="mt-4 text-sm text-slate-600">
              At Hostlag we are pioneering a new era of dedicated partnership
              in hosting.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  {title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="transition hover:text-[#0b0b2e]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Address
            </h3>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <p>56, Uptown Road, Salvation Bus Stop, United City.</p>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <p>hostlag.support@hostlag.com</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Phone
                </p>
                <p>+234 913 9618 118</p>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M22.5 6.6c-.8.4-1.6.6-2.5.7.9-.5 1.6-1.3 1.9-2.3-.8.5-1.8.9-2.8 1.1A4.4 4.4 0 0 0 16 4c-2.4 0-4.3 2-4.3 4.4 0 .3 0 .7.1 1A12.6 12.6 0 0 1 3 5.2a4.4 4.4 0 0 0 1.4 5.9c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.4.1-.8.2-1.3.2-.3 0-.6 0-.8-.1.6 1.8 2.2 3.2 4.2 3.2A8.9 8.9 0 0 1 2 20c2 1.3 4.4 2 6.9 2 8.3 0 12.9-7 12.9-13 0-.2 0-.4 0-.6.9-.7 1.6-1.4 2.2-2.4Z" />
                  </svg>
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2.2c-5.4 0-9.8 4.4-9.8 9.8 0 4.3 2.9 8.1 7 9.4.5.1.7-.2.7-.5v-1.7c-2.9.6-3.6-1.2-3.6-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 1.8 1.6 2.2.4.1.9 0 1.3-.2.1-.8.4-1.3.7-1.6-2.3-.3-4.7-1.2-4.7-5.2 0-1.1.4-2 1-2.7-.1-.3-.4-1.4.1-2.9 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.8 0c1.9-1.2 2.7-1 2.7-1 .5 1.5.2 2.6.1 2.9.6.7 1 1.6 1 2.7 0 4-2.4 4.9-4.7 5.2.4.3.8 1 .8 2.1v3.1c0 .3.2.6.7.5 4.1-1.3 7-5.1 7-9.4 0-5.4-4.4-9.8-9.8-9.8Z" />
                  </svg>
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.4 2.9H3.6A1.6 1.6 0 0 0 2 4.5v15A1.6 1.6 0 0 0 3.6 21h9v-6.4H10.5V12h2.1V9.8c0-2.1 1.2-3.4 3.2-3.4.9 0 1.7.1 1.9.1v2.3h-1.3c-1 0-1.2.5-1.2 1.2V12h2.4l-.3 2.6h-2.1V21h4.1a1.6 1.6 0 0 0 1.6-1.6v-15a1.6 1.6 0 0 0-1.6-1.6Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-xs text-slate-500">
            <span>© 2026 Hostlag. All Rights Reserved.</span>
            <span>Terms · Privacy · Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
