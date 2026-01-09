const hostingPlans = [
  {
    name: "Startup",
    desc: "For static and basic websites",
    price: "20000",
    period: "/yr",
    featured: false,
    cta: "Order Now",
    ctaHref:
      "https://hostlag.com/client/index.php?rp=/store/shared-hosting/startup",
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
    ctaHref:
      "https://hostlag.com/client/index.php?rp=/store/shared-hosting/medium",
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
    ctaHref:
      "https://hostlag.com/client/index.php?rp=/store/shared-hosting/established",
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
    ctaHref:
      "https://hostlag.com/client/index.php?rp=/store/shared-hosting/corporation",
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
    ctaHref:
      "https://hostlag.com/client/index.php?rp=/store/shared-hosting/bluechip",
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

export default function HostingPlansSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">
            Our Shared Hosting Plans
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-[#0b0b2e] sm:text-3xl">
            <span className="text-[#2d2df5]">Secure</span> your corner of the web
            and <span className="text-[#2d2df5]">kickstart</span> your online
            journey.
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
                  <h3 className={`text-base font-semibold `}>{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{plan.desc}</p>
                </div>
                <div
                  className={`mt-6 inline-flex w-[calc(100%+1.5rem)] -mr-6 items-baseline justify-start gap-3 rounded-l-full rounded-r-none px-8 py-4 text-lg font-semibold transition ${pillClass}`}
                >
                  <span className="text-sm font-semibold">&#8358;</span>
                  <span className="text-3xl font-semibold">{plan.price}</span>
                  <span className={`text-xs font-semibold ${periodClass}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-8 space-y-4 text-[13px] text-slate-500">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={plan.ctaHref}
                  className={`mt-10 self-center rounded-full border px-8 py-3 text-sm font-semibold transition ${buttonClass}`}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
