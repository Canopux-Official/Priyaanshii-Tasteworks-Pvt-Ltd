import type { Metadata } from "next";
import { LegalLayout } from "@/components/site/legal-layout";
import { privacySections, legalUpdated } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Priyaanshii Tasteworks collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated={legalUpdated}
      intro={privacySections.intro}
      sections={privacySections.sections}
    />
  );
}
