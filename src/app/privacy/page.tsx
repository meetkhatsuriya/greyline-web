import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Greyline Web collects, uses, stores and protects personal data from this website and from client projects.",
  path: "/privacy",
});

// Template wording, written for a Dubai-based agency with clients in several countries.
// Have it reviewed by a qualified adviser (UAE PDPL, UK GDPR, EU GDPR, India DPDP Act) before relying on it.
export default function PrivacyPage() {
  const contact = site.contact.email ? `by email at ${site.contact.email}` : "through the form on our Contact page";

  const sections: LegalSection[] = [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${site.legalName} (${site.legalName === site.name ? "" : `"${site.name}", `}"we", "us", "our") is a website design, development and digital marketing studio based in ${site.base}. We work with businesses in several countries, including the UAE, India, the United Kingdom, Europe and Australia.`,
        "This policy explains what personal data we collect through this website and while working with clients, why we collect it, and the choices you have. We are the controller of the data described here.",
      ],
    },
    {
      id: "what-we-collect",
      title: "Information we collect",
      body: [
        "Information you give us, for example when you send an enquiry, request a growth audit, message us on WhatsApp or email, or become a client:",
        { list: [
          "Contact details: your name, business email address, phone or WhatsApp number.",
          "Business details: company name, website, country, industry, services you are interested in, budget range and what you would like to achieve.",
          "Project material: content, logins, brand files and other information you share so we can build or market your website.",
          "Billing details: invoicing name, address and tax registration number where relevant. Card and bank payments are processed by the payment provider; we do not store full card numbers.",
        ] },
        "Information collected automatically when you browse:",
        { list: [
          "Technical data such as browser type, device, approximate location (country) and pages visited.",
          "Your country, worked out from your connection, so we can show prices in your local currency.",
          "How you arrived, for example a campaign link or a referring website.",
        ] },
      ],
    },
    {
      id: "how-we-use",
      title: "How we use it",
      body: [
        { list: [
          "To reply to your enquiry and prepare proposals, quotes or audits you ask for.",
          "To deliver the work we agree with you, including design, development, hosting setup, marketing and automation.",
          "To send invoices, take payment and keep business and tax records.",
          "To show prices in your local currency and keep the website working well.",
          "To understand how the site is used and improve it.",
          "To send occasional updates about our services, only where you have agreed or where the law allows. You can opt out at any time.",
        ] },
        "We do not sell your personal data, and we do not use it for automated decisions that have legal effects on you.",
      ],
    },
    {
      id: "legal-basis",
      title: "Legal basis",
      body: [
        "Where the law asks us to name a legal basis, we rely on: your consent (for example when you submit a form); the steps needed to enter into or perform a contract with you; our legitimate interest in running and growing our business, balanced against your rights; and legal obligations such as keeping tax records.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and local storage",
      body: [
        "We keep cookies to a minimum:",
        { list: [
          "gl_country: a cookie that stores your country code for up to 30 days so prices appear in the right currency.",
          "gl_currency: saved in your browser if you choose a currency yourself, so the choice is remembered.",
          "Analytics cookies (Google Analytics or Google Tag Manager), only if analytics is switched on, and only with your consent where the law requires it.",
        ] },
        "You can clear or block cookies in your browser settings. The site will still work, although prices may show in US dollars.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "We share personal data only with providers that help us run the business, and only as much as they need:",
        { list: [
          "Website hosting and form delivery providers.",
          "Email, CRM and messaging tools (for example Google Workspace, WhatsApp Business).",
          "Analytics and advertising platforms such as Google and Meta, when you have agreed or when we run campaigns for you as a client.",
          "Payment and invoicing providers.",
          "Platforms used to build client sites, such as Shopify, Framer, Webflow or WordPress hosts, for client project data.",
          "Professional advisers, and authorities where the law requires it.",
        ] },
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      body: [
        "Because we and our providers work across several countries, your data may be stored or processed outside the country where you live. Where the law requires it, we use appropriate safeguards such as standard contractual clauses.",
      ],
    },
    {
      id: "client-data",
      title: "Data in client projects",
      body: [
        "When we build or manage a website for a client, the client decides what personal data their site collects from its own customers. For that data, the client is the controller and we act on their instructions as a processor. We keep client logins and files confidential, use them only for the agreed work, and remove our access when the work ends or when the client asks.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        { list: [
          "Enquiries that do not lead to a project: up to 24 months, then deleted.",
          "Client project and billing records: for as long as the law requires for accounting and tax, usually 5 to 7 years.",
          "Analytics data: according to the retention settings of the analytics tool, at most 26 months.",
        ] },
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use secure (HTTPS) connections, access controls and reputable providers to protect your data. No system is completely secure, so we cannot guarantee absolute security, but we will tell you and the relevant authority about a serious breach where the law requires it.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Depending on where you live, you may have the right to:",
        { list: [
          "Ask for a copy of the personal data we hold about you.",
          "Ask us to correct or delete it.",
          "Object to, or ask us to restrict, how we use it.",
          "Withdraw consent at any time, without affecting what we did before.",
          "Receive your data in a portable format.",
          "Complain to your local data protection authority.",
        ] },
        `To use any of these rights, contact us ${contact}. We reply within 30 days.`,
      ],
    },
    {
      id: "children",
      title: "Children",
      body: ["This website and our services are for businesses. We do not knowingly collect personal data from anyone under 18."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed. Significant changes will be highlighted on the website."],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`Questions about this policy or your data? Contact ${site.legalName}, ${site.base}, ${contact}.`],
    },
  ];

  return (
    <LegalPage
      title="Privacy Policy"
      intro="How we collect, use and protect your information, in plain language."
      updated="December 2026"
      sections={sections}
    />
  );
}
