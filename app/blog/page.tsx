import BlogGrid from "../components/BlogGrid";
import Footer from "../components/Footer";
import Header from "../components/Header";

const blogPosts = [
  {
    title:
      "Nigeria Internet Infrastructure in 2025: What Businesses Need to Know",
    date: "October 27, 2025",
    excerpt:
      "Nigeria's internet infrastructure is evolving rapidly, shaping the way businesses operate and grow in digital space.",
    image: "/images/blog-placeholder-1.svg",
  },
  {
    title:
      "Why Hostlag Is More Than Just Hosting — We Are Your Partner in Building Online",
    date: "October 24, 2025",
    excerpt:
      "Getting online shouldn't feel overwhelming. At Hostlag, we guide you from setup to growth with human support.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title:
      "The Real Cost of Cheap Hosting in Nigeria — Why Cutting Corners Could Cost You Everything",
    date: "October 23, 2025",
    excerpt:
      "Many Nigerian businesses fall for cheap hosting that promises the world but delivers downtime and hidden risks.",
    image: "/images/blog-placeholder-3.svg",
  },
  {
    title: "How to Find the Right Keywords for Your Content",
    date: "October 23, 2025",
    excerpt:
      "Practical, Nigeria-focused steps to discover high-value keywords that drive traffic and conversions.",
    image: "/images/blog-placeholder-4.svg",
  },
  {
    title:
      "Local Web Hosting in Nigeria: Why Hostlag Is the Smart Choice for 2025",
    date: "October 21, 2025",
    excerpt:
      "In 2025, local web hosting isn't just a good idea — it is a competitive advantage for Nigerian businesses.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title:
      "Shared vs VPS vs Cloud Hosting in Nigeria (2025 Comparison Guide)",
    date: "October 20, 2025",
    excerpt:
      "Compare shared, VPS, and cloud hosting in Nigeria. Discover which plan fits your website and budget.",
    image: "/images/blog-placeholder-3.svg",
  },
  {
    title:
      "Web Hosting in Nigeria: The 2025 Guide to Choosing the Perfect Hosting Plan",
    date: "October 18, 2025",
    excerpt:
      "In 2025, web hosting in Nigeria has evolved. Learn how to choose a solid foundation for success.",
    image: "/images/blog-placeholder-1.svg",
  },
  {
    title: "Why securing your website is important",
    date: "April 24, 2025",
    excerpt:
      "Let's start with the basics: what is SSL and why it matters for trust and security online.",
    image: "/images/blog-placeholder-4.svg",
  },
  {
    title:
      "Why You Need a Website for Your Business in This Social Media Age",
    date: "April 24, 2025",
    excerpt:
      "Social platforms are great, but your website is the one place you fully control your brand and data.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title: "Building Trust Online: The Power of HTTPS in 2025",
    date: "April 12, 2025",
    excerpt:
      "A secure website builds customer confidence and improves rankings. Learn why HTTPS is essential.",
    image: "/images/blog-placeholder-1.svg",
  },
  {
    title: "Email Hosting Essentials for Nigerian Businesses",
    date: "April 5, 2025",
    excerpt:
      "Professional email addresses make your brand credible. Explore options that scale with your team.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title: "Uptime Matters: Choosing Reliable Hosting Providers",
    date: "March 28, 2025",
    excerpt:
      "Downtime costs more than you think. Learn what to check when evaluating hosting performance.",
    image: "/images/blog-placeholder-3.svg",
  },
  {
    title: "Speed Optimization Tips for WordPress Sites",
    date: "March 18, 2025",
    excerpt:
      "Simple speed wins that improve SEO and user experience without heavy development work.",
    image: "/images/blog-placeholder-4.svg",
  },
  {
    title: "Domain Name Strategy: Picking a Brandable Name",
    date: "March 9, 2025",
    excerpt:
      "Your domain name is a first impression. Here is how to choose a name that sticks.",
    image: "/images/blog-placeholder-1.svg",
  },
  {
    title: "Ecommerce Hosting Checklist for 2025",
    date: "March 1, 2025",
    excerpt:
      "Planning to sell online? Use this hosting checklist to ensure a smooth checkout experience.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title: "Choosing the Right SSL Certificate for Your Site",
    date: "February 21, 2025",
    excerpt:
      "Not all SSL certificates are the same. Learn which option best fits your website needs.",
    image: "/images/blog-placeholder-3.svg",
  },
  {
    title: "The Beginner's Guide to Website Backups",
    date: "February 12, 2025",
    excerpt:
      "Backups save businesses from costly downtime. Here is how to set up a reliable plan.",
    image: "/images/blog-placeholder-4.svg",
  },
  {
    title: "How to Prepare Your Website for High Traffic",
    date: "February 4, 2025",
    excerpt:
      "Planning a big campaign? Make sure your hosting can handle spikes without slowing down.",
    image: "/images/blog-placeholder-1.svg",
  },
  {
    title: "Email Deliverability Tips for Business Owners",
    date: "January 28, 2025",
    excerpt:
      "Keep your emails out of spam and improve open rates with these proven deliverability tips.",
    image: "/images/blog-placeholder-2.svg",
  },
  {
    title: "How to Order a Domain Name and Hosting",
    date: "January 20, 2025",
    excerpt:
      "The first thing to consider when trying to get a new domain name is availability and brand fit.",
    image: "/images/blog-placeholder-3.svg",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-6">
            <h1 className="text-center text-3xl font-semibold text-[#0b0b2e] sm:text-4xl">
              Our Blog
            </h1>

            <BlogGrid posts={blogPosts} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
