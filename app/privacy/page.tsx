import type { Metadata } from "next";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Catalog Explorer handles your data and respects your privacy.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-2 text-foreground-subtle leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link href="/" aria-label="Back"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to catalog
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-muted">Last updated: June 2026</p>
        </div>

        <div className="space-y-8">
          <Section title="Overview">
            <p>
              Catalog Explorer is a demo application. We take privacy seriously and are committed to
              being transparent about our minimal data practices. This policy explains what (very little)
              data we collect and how we use it.
            </p>
          </Section>

          <Section title="Data we collect">
            <p>
              <strong className="text-foreground">Locally stored data only.</strong> Catalog Explorer
              stores your favourites and cart items in your browser&apos;s{" "}
              <code className="rounded bg-surface-raised px-1 py-0.5 text-xs font-mono text-foreground">localStorage</code>.
              This data never leaves your device and is never sent to any server.
            </p>
            <p>We do <strong className="text-foreground">not</strong> collect:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>Personal information (name, email, phone number)</li>
              <li>Payment information of any kind</li>
              <li>Browsing history or analytics</li>
              <li>Device identifiers or IP addresses</li>
              <li>Cookies of any kind</li>
            </ul>
          </Section>

          <Section title="Third-party services">
            <p>
              Product data is fetched from{" "}
              <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80">
                DummyJSON
              </a>{" "}
              (an open, public API). Your requests to fetch product data may be logged by DummyJSON
              as standard server logs. Please refer to their privacy policy for details.
            </p>
          </Section>

          <Section title="Data retention">
            <p>
              Your favourites and cart data are stored in your browser until you clear your
              browser storage or explicitly remove items. We have no access to this data.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              You can clear all stored data at any time by clearing your browser&apos;s localStorage
              for this site. On most browsers: Settings → Privacy → Clear browsing data → Cached
              images and files + Local storage.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about privacy?{" "}
              <Link href="/contact" className="text-primary underline underline-offset-2 hover:opacity-80">
                Contact us
              </Link>{" "}
              and we&apos;ll respond as soon as possible.
            </p>
          </Section>
        </div>
      </div>
    </PageWrapper>
  );
}
