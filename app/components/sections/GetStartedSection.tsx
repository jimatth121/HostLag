import Image from "next/image";

export default function GetStartedSection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid min-h-[520px] max-w-6xl items-center gap-12 px-6 lg:min-h-[520px] lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="text-4xl font-semibold leading-tight text-[#0b0b2e] sm:text-5xl">
            Get started with us, grow with{" "}
            <span className="text-[#3b3bdc]">Hostlag</span>.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Hostlag offers a comprehensive range of web hosting solutions
            designed to meet the diverse needs of individuals and businesses
            alike. With Hostlag, you can expect reliable performance,
            exceptional support, and a seamless hosting experience that
            empowers you to focus on what matters most ƒ?" growing your online
            presence.
          </p>
          <button
            type="button"
            className="mt-10 inline-flex rounded-md bg-[#0b0b2e] px-10 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-sm"
          >
            Know More
          </button>
        </div>
        <div className="relative lg:ml-auto lg:w-[520px] xl:w-[600px]">
          <div className="absolute -bottom-6 -right-6 hidden h-full w-full rounded-[22px] bg-[#3b3bdc] lg:block" />
          <div className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/hostlagimage01.jpg"
              alt="Professional using a tablet in a modern office"
              width={1200}
              height={780}
              className="h-[320px] w-full object-cover sm:h-[380px] lg:h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
