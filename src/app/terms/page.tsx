import type { Metadata } from "next";
import { LegalLayout } from "@/components/site/legal-layout";
import { termsSections, legalUpdated } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing your use of the Priyaanshii Tasteworks website and services.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated={legalUpdated}
      intro={termsSections.intro}
      sections={termsSections.sections}
    />
  );
}
