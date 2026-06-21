import type { Metadata } from "next";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Catalog Explorer — what it is, how it works, and the technology behind it.",
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">

        <div className="mb-10 overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(120deg, #e8f4fd 0%, #f0f8ff 50%, #dceefa 100%)" }}>
          <div className="px-8 py-12">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/70 text-2xl shadow-card backdrop-blur-sm mb-4">
              🛍️
            </span>
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">About Catalog Explorer</h1>
            <p className="mt-3 text-lg text-foreground-subtle max-w-xl">
              A modern, fast, and beautiful product catalog built to showcase the best of what
              a shopping experience can feel like.
            </p>
          </div>
        </div>

        <div className="space-y-10">

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">What is Catalog Explorer?</h2>
            <p className="text-foreground-subtle leading-relaxed">
              Catalog Explorer is a full-featured product browsing experience — search, filter, sort,
              save favourites, and manage a cart, all without ever leaving one app. It&apos;s designed to be
              fast, accessible, and a pleasure to use on any device.
            </p>
            <p className="mt-3 text-foreground-subtle leading-relaxed">
              Products are sourced live from{" "}
              <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80">
                DummyJSON
              </a>
              {" "}— a free, open API with realistic product data across dozens of categories.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">Features</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: "🔍", title: "Smart search", desc: "Find products instantly with live search across titles and descriptions." },
                { icon: "🏷️", title: "Filter & sort", desc: "Filter by category, rating, veg/non-veg, and sort by price or popularity." },
                { icon: "❤️", title: "Favourites", desc: "Save any product to your favourites. Persisted locally so they survive refreshes." },
                { icon: "🛒", title: "Cart", desc: "Add to cart, manage quantities, and see your order summary in real time." },
                { icon: "₹", title: "INR pricing", desc: "All prices shown in Indian Rupees for a locally relevant experience." },
                { icon: "🌿", title: "Veg filter", desc: "Instantly filter out non-vegetarian products from food & grocery categories." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-4 rounded-xl border border-border bg-surface p-5 shadow-card">
                  <span className="text-2xl shrink-0">{icon}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">{title}</h3>
                    <p className="mt-1 text-sm text-foreground-subtle">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">Tech stack</h2>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4",
                "Zustand 5", "Radix UI", "DummyJSON API",
              ].map((tech) => (
                <span key={tech}
                  className="rounded-full border border-border bg-surface-raised px-3 py-1 text-sm text-foreground-subtle">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="flex items-center gap-4 pt-2">
            <Link href="/"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90">
              Browse catalog
            </Link>
            <Link href="/contact"
              className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-raised">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
