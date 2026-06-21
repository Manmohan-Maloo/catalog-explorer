import type { ReactNode } from "react";

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <main className="w-full px-3 py-6 sm:px-5 xl:px-8 2xl:px-12">
      {children}
    </main>
  );
}
