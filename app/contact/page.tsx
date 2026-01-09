import Image from "next/image";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import ContactMap from "../components/ContactMap";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-[#02020e] text-white">
          <div className="absolute inset-0">
            <Image
              src="/images/contact-us.jpg"
              alt="Hostlag support team"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="relative z-10 mx-auto flex min-h-[420px] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center md:min-h-[480px]">
            <h1 className="text-3xl font-semibold uppercase tracking-[0.2em] sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-6 text-medium font-semibold text-white/90">
              Need help fast?
            </p>
            <p className="mt-3 max-w-3xl text-medium leading-7 text-white/80">
              Our support team responds quickly. Whether you&apos;re migrating,
              troubleshooting, or setting up a new domain, we&apos;re always
              available to assist.
            </p>
          </div>
        </section>

        <section className="relative -mt-14 px-6 pb-12">
          <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0b0b2e]">
                    <FiMapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b2e]">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      56, Opebi Road, Salvation Busstop, Ikeja.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0b0b2e]">
                    <FiPhone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b2e]">
                      Phone
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      +234 913 9168 118
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0b0b2e]">
                    <FiMail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b2e]">
                      Email
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      support@hostlag.ng
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <FaFacebookF className="text-[#0b0b2e]" />
                    Facebook
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaInstagram className="text-[#0b0b2e]" />
                    Instagram
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaTwitter className="text-[#0b0b2e]" />
                    Twitter
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaLinkedinIn className="text-[#0b0b2e]" />
                    LinkedIn
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <ContactMap />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
