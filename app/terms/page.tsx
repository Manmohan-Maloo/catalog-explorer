import type { Metadata } from "next";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms and conditions for using Catalog Explorer.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-2 text-foreground-subtle leading-relaxed">{children}</div>
    </section>
  );
}

export default function TermsPage() {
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
          <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Terms of Use</h1>
          <p className="mt-2 text-sm text-muted">Effective: June 2026</p>
        </div>

        <div className="space-y-8">
          <Section title="Acceptance">
            <p>
              By accessing or using Catalog Explorer, you agree to be bound by these Terms of Use.
              If you do not agree, please do not use the application.
            </p>
          </Section>

          <Section title="Nature of the service">
            <p>
              Catalog Explorer is a <strong className="text-foreground">demonstration application</strong>.
              It is not a real e-commerce store. No actual purchases can be made. Products, prices,
              and availability displayed are sourced from DummyJSON, a public mock-data API, and are
              for demonstration purposes only.
            </p>
          </Section>

          <Section title="No real transactions">
            <p>
              The cart and checkout features are UI demonstrations only. No payments are processed,
              no orders are placed, and no goods or services will be delivered. Any displayed prices
              in Indian Rupees (₹) are approximate conversions for illustrative purposes.
            </p>
          </Section>

          <Section title="Intellectual property">
            <p>
              The Catalog Explorer application code, design, and branding are the property of their
              respective creators. Product data and images are provided by DummyJSON and remain subject
              to their respective rights and licenses.
            </p>
          </Section>

          <Section title="Permitted use">
            <p>You may use Catalog Explorer to:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>Browse and search the product catalog</li>
              <li>Save items to your local favourites list</li>
              <li>Explore the cart and filtering features</li>
              <li>Evaluate the application for educational or portfolio purposes</li>
            </ul>
            <p className="pt-1">You may not use Catalog Explorer to scrape data at scale, attempt to hack or exploit the application, or misrepresent it as a real commercial service.</p>
          </Section>

          <Section title="Disclaimer of warranties">
            <p>
              Catalog Explorer is provided &ldquo;as is&rdquo; without warranty of any kind. We make no
              guarantees regarding uptime, accuracy of product data, or fitness for any particular purpose.
            </p>
          </Section>

          <Section title="Limitation of liability">
            <p>
              To the fullest extent permitted by law, Catalog Explorer and its creators shall not be
              liable for any direct, indirect, incidental, or consequential damages arising from your
              use of (or inability to use) the application.
            </p>
          </Section>

          <Section title="Changes">
            <p>
              We may update these terms at any time. Continued use of the application constitutes
              acceptance of the updated terms. The &ldquo;Effective&rdquo; date at the top of this page
              will be updated accordingly.
            </p>
          </Section>

          <Section title="Questions">
            <p>
              Questions about these terms?{" "}
              <Link href="/contact" className="text-primary underline underline-offset-2 hover:opacity-80">
                Contact us
              </Link>.
            </p>
          </Section>
        </div>
      </div>
    </PageWrapper>
  );
}
