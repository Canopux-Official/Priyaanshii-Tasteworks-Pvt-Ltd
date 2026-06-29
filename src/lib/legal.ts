import type { LegalSection } from "@/components/site/legal-layout";
import { siteConfig } from "./site";

export const legalUpdated = "1 January 2026";

export const privacySections: { intro: string; sections: LegalSection[] } = {
  intro: `This Privacy Policy explains how ${siteConfig.legalName} ("we", "us", or "our") collects, uses, and safeguards your information when you visit our website or engage our hospitality, catering, and event services.`,
  sections: [
    {
      heading: "Information We Collect",
      paragraphs: [
        "We collect information you provide directly to us, as well as limited information gathered automatically as you use our website.",
      ],
      bullets: [
        "Contact details you share through our forms — name, email address, and phone number.",
        "Event and reservation details such as dates, guest numbers, and preferences.",
        "Technical data such as browser type, device, and pages visited, collected through standard analytics.",
      ],
    },
    {
      heading: "How We Use Your Information",
      paragraphs: [
        "Your information is used solely to deliver and improve our services.",
      ],
      bullets: [
        "To respond to enquiries, reservations, and event requests.",
        "To plan, coordinate, and deliver catering and event services.",
        "To improve our website, offerings, and guest experience.",
        "To send important updates relating to a booking you have made.",
      ],
    },
    {
      heading: "Cookies & Analytics",
      paragraphs: [
        "We use a minimal set of cookies and privacy-respecting analytics to understand how our website is used. You can disable cookies through your browser settings; some features may not function as intended if you do.",
      ],
    },
    {
      heading: "Sharing of Information",
      paragraphs: [
        "We do not sell your personal information. We may share information with trusted service providers who help us operate our business — for example, payment processors or vendors directly involved in delivering your event — and only to the extent necessary.",
      ],
    },
    {
      heading: "Data Retention & Security",
      paragraphs: [
        "We retain personal information only as long as necessary to fulfil the purposes described in this policy or as required by law. We apply reasonable organisational and technical measures to protect your information against loss, misuse, or unauthorised access.",
      ],
    },
    {
      heading: "Your Rights",
      paragraphs: [
        "You may request access to, correction of, or deletion of your personal information at any time. To exercise these rights, please contact us using the details below.",
      ],
    },
    {
      heading: "Contact Us",
      paragraphs: [
        `If you have questions about this policy or how we handle your information, please write to us at ${siteConfig.contact.email} or call ${siteConfig.contact.phone}.`,
      ],
    },
  ],
};

export const termsSections: { intro: string; sections: LegalSection[] } = {
  intro: `These Terms & Conditions govern your use of the ${siteConfig.legalName} website and the services we provide across Sukoon Tea Point, Apna Adda, and Priyaanshii Catering & Event Management. By using our website or engaging our services, you agree to these terms.`,
  sections: [
    {
      heading: "Use of Our Website",
      paragraphs: [
        "You may use our website for lawful, personal, and informational purposes. You agree not to misuse the site, attempt to disrupt its operation, or use it in any way that could harm us or other users.",
      ],
    },
    {
      heading: "Bookings & Reservations",
      paragraphs: [
        "Reservation and event requests submitted through our website are requests, not confirmed bookings. A booking is confirmed only once acknowledged by our team in writing. We reserve the right to decline or reschedule a request where necessary.",
      ],
    },
    {
      heading: "Catering & Event Services",
      paragraphs: [
        "Event services are subject to a separate written agreement detailing scope, menus, pricing, timelines, and cancellation terms. In the event of any conflict, that agreement prevails over these general terms.",
      ],
      bullets: [
        "Final guest counts and menus must be confirmed within the timeframe stated in your agreement.",
        "Deposits, payment schedules, and cancellation charges are set out in your event agreement.",
        "We will always endeavour to honour dietary and accessibility requirements communicated in advance.",
      ],
    },
    {
      heading: "Pricing & Payment",
      paragraphs: [
        "Prices for events and catering are provided in individual proposals and may vary based on requirements, season, and availability. All applicable taxes are charged as per prevailing law.",
      ],
    },
    {
      heading: "Intellectual Property",
      paragraphs: [
        "All content on this website — including text, photography, logos, and design — is the property of the company or its licensors and may not be reproduced without prior written permission.",
      ],
    },
    {
      heading: "Limitation of Liability",
      paragraphs: [
        "Our website is provided on an \u201Cas is\u201D basis. To the fullest extent permitted by law, we are not liable for any indirect or consequential loss arising from the use of our website. Nothing in these terms limits liability that cannot be excluded under applicable law.",
      ],
    },
    {
      heading: "Governing Law",
      paragraphs: [
        "These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts of Pune, Maharashtra.",
      ],
    },
    {
      heading: "Contact Us",
      paragraphs: [
        `For any questions regarding these terms, please contact us at ${siteConfig.contact.email} or call ${siteConfig.contact.phone}.`,
      ],
    },
  ],
};
