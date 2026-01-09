"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type BlogPost = {
  title: string;
  date: string;
  excerpt: string;
  image: string;
};

type BlogGridProps = {
  posts: BlogPost[];
};

const postsPerPage = 10;

const getCurrentPage = (pageParam: string | null) => {
  const parsed = Number.parseInt(pageParam ?? "1", 10);
  return Number.isNaN(parsed) ? 1 : parsed;
};

export default function BlogGrid({ posts }: BlogGridProps) {
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, getCurrentPage(searchParams.get("page")))
  );
  const startIndex = (currentPage - 1) * postsPerPage;
  const pagePosts = posts.slice(startIndex, startIndex + postsPerPage);
  const prevPage = Math.max(1, currentPage - 1);
  const nextPage = Math.min(totalPages, currentPage + 1);

  return (
    <>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {pagePosts.map((post) => (
          <article
            key={post.title}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
          >
            <div className="relative h-44 w-full">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-1 flex-col px-6 pb-7 pt-5">
              <h2 className="text-base font-semibold leading-snug text-[#0b0b2e]">
                {post.title}
              </h2>
              <p className="mt-2 text-xs text-slate-400">{post.date}</p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {post.excerpt}
              </p>
              <a href="#" className="mt-6 text-xs font-semibold text-[#0b0b2e]">
                Read More &gt;
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-3 text-sm">
        <Link
          href={`/blog?page=${prevPage}`}
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            currentPage === 1
              ? "pointer-events-none text-slate-300"
              : "text-slate-500"
          }`}
        >
          &lt; Prev
        </Link>
        {Array.from({ length: totalPages }).map((_, index) => {
          const pageNumber = index + 1;
          const isActive = pageNumber === currentPage;
          return (
            <Link
              key={`page-${pageNumber}`}
              href={`/blog?page=${pageNumber}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-9 w-9 items-center justify-center rounded-md text-sm transition ${
                isActive
                  ? "bg-[#0b0b2e] text-white shadow"
                  : "border border-slate-200 text-slate-500 hover:border-[#0b0b2e] hover:text-[#0b0b2e]"
              }`}
            >
              {pageNumber}
            </Link>
          );
        })}
        <Link
          href={`/blog?page=${nextPage}`}
          className={`ml-6 text-xs font-semibold uppercase tracking-[0.2em] ${
            currentPage === totalPages
              ? "pointer-events-none text-slate-300"
              : "text-slate-500"
          }`}
        >
          Next &gt;
        </Link>
      </div>
    </>
  );
}
