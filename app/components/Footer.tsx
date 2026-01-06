import Image from "next/image";

const footerLinks = {
  "Popular Services": [
    "Register a Domain",
    "Transfer a domain",
    "Shared Hosting",
    "Reseller Hosting",
    "VPS Hosting",
  ],
  "Other Services": [
    "Site Builder",
    "Email Marketing",
    "SEO Tools",
    "Site Backup",
    "Site Security",
  ],
  "Quick Links": [
    "Home",
    "About us",
    "Knowledgebase",
    "Privacy Policy",
    "Contact us",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/images/hostlag-logo.png"
            alt="Hostlag logo"
            width={160}
            height={48}
            className="h-auto w-[150px]"
          />
          <p className="mt-4 text-sm leading-7 text-slate-600">
            At Hostlag, we are more than just a web hosting company. We are your
            dedicated partner in building and strengthening your online
            presence.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0b0b2e]">
              {title}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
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
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0b0b2e]">
            Address
          </h3>
          <div className="mt-5 space-y-5 text-sm text-slate-600">
            <p>56, Opebi Road, Salvation Bus Stop, Opebi, Ikeja</p>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0b2e]">
                Email
              </p>
              <p>hostlagsupport@hostlag.com</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0b2e]">
                Phone
              </p>
              <p>+234 913 9168 118</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-xs text-white/80">
          <span>© 2024 Hostlag | All Rights Reserved.</span>
          <div className="flex items-center gap-4 text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.4 2.9H3.6A1.6 1.6 0 0 0 2 4.5v15A1.6 1.6 0 0 0 3.6 21h9v-6.4H10.5V12h2.1V9.8c0-2.1 1.2-3.4 3.2-3.4.9 0 1.7.1 1.9.1v2.3h-1.3c-1 0-1.2.5-1.2 1.2V12h2.4l-.3 2.6h-2.1V21h4.1a1.6 1.6 0 0 0 1.6-1.6v-15a1.6 1.6 0 0 0-1.6-1.6Z" />
              </svg>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 4a5 5 0 1 0 0 10a5 5 0 0 0 0-10Zm6-1a1 1 0 1 0 0 2a1 1 0 0 0 0-2Z" />
              </svg>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22.5 6.6c-.8.4-1.6.6-2.5.7.9-.5 1.6-1.3 1.9-2.3-.8.5-1.8.9-2.8 1.1A4.4 4.4 0 0 0 16 4c-2.4 0-4.3 2-4.3 4.4 0 .3 0 .7.1 1A12.6 12.6 0 0 1 3 5.2a4.4 4.4 0 0 0 1.4 5.9c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.4.1-.8.2-1.3.2-.3 0-.6 0-.8-.1.6 1.8 2.2 3.2 4.2 3.2A8.9 8.9 0 0 1 2 20c2 1.3 4.4 2 6.9 2 8.3 0 12.9-7 12.9-13 0-.2 0-.4 0-.6.9-.7 1.6-1.4 2.2-2.4Z" />
              </svg>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.5 9.5H3.2V21h3.3V9.5Zm-1.6-1.5a1.9 1.9 0 1 0-1.9-1.9 1.9 1.9 0 0 0 1.9 1.9Zm16.1 5.9c0-3.3-1.7-4.9-4.1-4.9a3.6 3.6 0 0 0-3.2 1.7v-1.2h-3.3V21h3.3v-6.2c0-1.6.3-3.2 2.2-3.2s1.9 1.8 1.9 3.3V21H21v-7.1Z" />
              </svg>
            </span>
          </div>
          <button
            type="button"
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white/80 md:inline-flex"
            aria-label="Back to top"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 6 4 14l1.4 1.4L12 8.8l6.6 6.6L20 14Z" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
