"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import type { CmsBlogItem } from "@/components/cms/CmsBlog";
import { resolveLink } from "@/lib/cms";

export function BlogExplorer({ posts }: { posts: CmsBlogItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
  ];

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage) || 1;
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  return (
    <>
      {/* Categories Filter */}
      <section className="relative pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "btn-glow-primary text-white shadow-md"
                      : "btn-glass text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
              <article
                key={post.id || post.title}
                className="glass-card-interactive group flex flex-col justify-between overflow-hidden rounded-3xl"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    {post.category && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#05091e]/85 backdrop-blur-md px-3 py-1 text-[10px] font-semibold text-purple-300 border border-white/10">
                        {post.category}
                      </span>
                    )}
                  </div>

                  <div className="p-6 text-start">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-2.5">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.buttonText || "Read"}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors line-clamp-2">
                      <Link href={resolveLink(post.buttonLink)}>{post.title}</Link>
                    </h3>

                    {post.excerpt && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {post.category}
                    </span>
                    <Link
                      href={resolveLink(post.buttonLink)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-300 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <section className="relative py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="btn-glass flex h-10 w-10 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                const isActive = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      isActive
                        ? "btn-glow-primary text-white shadow-md"
                        : "btn-glass text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="btn-glass flex h-10 w-10 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
