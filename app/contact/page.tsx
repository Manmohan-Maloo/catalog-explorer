import type { Metadata } from "next";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Catalog Explorer team.",
};

export default function ContactPage() {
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
          <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Contact Us</h1>
          <p className="mt-2 text-foreground-subtle">
            Have a question, suggestion, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">

          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {[
              {
                icon: (
                  <svg className="size-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Email",
                desc: "For general enquiries and feedback.",
                value: "hello@catalogexplorer.in",
              },
              {
                icon: (
                  <svg className="size-5 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Response time",
                desc: "We typically reply within 24 hours on business days.",
                value: "Mon – Fri, 9am – 6pm IST",
              },
              {
                icon: (
                  <svg className="size-5 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Location",
                desc: "We&apos;re based in India.",
                value: "India 🇮🇳",
              },
            ].map(({ icon, title, desc, value }) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-4 shadow-card">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-raised">
                    {icon}
                  </div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                </div>
                <p className="text-xs text-muted">{desc}</p>
                <p className="mt-1 text-sm text-foreground">{value}</p>
              </div>
            ))}

            <div className="rounded-xl border border-border bg-surface p-4 shadow-card">
              <h3 className="font-semibold text-foreground mb-2">Quick links</h3>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: "Browse catalog", href: "/" },
                  { label: "Privacy Policy", href: "/privacy" },
                  { label: "Terms of Use", href: "/terms" },
                  { label: "About us", href: "/about" },
                ].map(({ label, href }) => (
                  <Link key={href} href={href}
                    className="text-sm text-foreground-subtle transition-colors hover:text-primary">
                    → {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
