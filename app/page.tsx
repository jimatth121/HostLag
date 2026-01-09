import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import CtaSection from "./components/sections/CtaSection";
import GetStartedSection from "./components/sections/GetStartedSection";
import HostingPlansSection from "./components/sections/HostingPlansSection";
import ItSolutionsSection from "./components/sections/ItSolutionsSection";
import WhyChooseSection from "./components/sections/WhyChooseSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <Hero />
        <HostingPlansSection />
        <GetStartedSection />
        <ItSolutionsSection />
        <WhyChooseSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
