import {
  FiCloud,
  FiDatabase,
  FiGlobe,
  FiMail,
  FiShield,
} from "react-icons/fi";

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

export default function ItSolutionsSection() {
  return (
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
              <span className="text-[#3b3bdc]">Hostlag</span> provides reliable
              IT solutions.
            </h3>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Experience unparalleled performance and unwavering support for
              your online presence.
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
                <h3 className="mt-4 text-xl font-semibold">{card.title}</h3>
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
                <h3 className="mt-4 text-xl font-semibold">{card.title}</h3>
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
  );
}
