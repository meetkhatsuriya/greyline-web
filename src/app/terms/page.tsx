import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description: "The terms for using the Greyline Web website and for website, store and marketing projects with Greyline Web.",
  path: "/terms",
});

// Template wording. Commercial points (deposit, revisions, support window, cancellation) are defaults:
// confirm them with the owner and have the page reviewed by a qualified adviser before relying on it.
export default function TermsPage() {
  const contact = site.contact.email ? `by email at ${site.contact.email}` : "through the form on our Contact page";

  const sections: LegalSection[] = [
    {
      id: "about",
      title: "About these terms",
      body: [
        `These terms and conditions apply when you use this website and when you hire ${site.legalName} (${site.legalName === site.name ? "" : `"${site.name}", `}"we", "us") for website design, development, e-commerce, digital marketing, lead generation or automation work.`,
        "If you and we sign a written proposal or agreement for a project, that document applies together with these terms. If the two disagree, the signed proposal or agreement wins.",
      ],
    },
    {
      id: "website-use",
      title: "Using this website",
      body: [
        "You may browse and share this website for lawful purposes. You must not copy our designs or content for commercial use, try to break or overload the site, or use it to send spam or harmful code.",
        "Content on this site is general information. Project timelines and prices shown are typical guides, not offers. Prices may appear in your local currency for convenience; the amount in your written quote is the one that applies.",
      ],
    },
    {
      id: "quotes",
      title: "Quotes and starting a project",
      body: [
        "We send a written quote or proposal that sets out the scope, deliverables, timeline and price. Quotes are valid for 30 days unless they say otherwise.",
        "A project starts when you accept the quote in writing (email or WhatsApp is fine) and we receive the first payment.",
      ],
    },
    {
      id: "payments",
      title: "Payments",
      body: [
        { list: [
          "Unless your quote says otherwise, we take 50% of the project fee before work starts and the remaining 50% before the website goes live or files are handed over.",
          "Monthly services such as marketing, ads management, maintenance or automation are billed in advance each month.",
          "Invoices are due within 7 days. We may pause work, or keep a site offline, while a payment is overdue.",
          "Prices do not include taxes such as VAT, which are added where they apply.",
          "Bank, card or transfer fees charged by your bank or payment provider are paid by you.",
        ] },
      ],
    },
    {
      id: "third-party-costs",
      title: "Third-party costs",
      body: [
        "Unless your quote includes them, the following are paid by you, directly to the provider, and stay in your name:",
        { list: [
          "Domain names, hosting and email accounts.",
          "Platform plans, themes, apps and plugins (for example Shopify, Framer, Webflow or WordPress hosting).",
          "Advertising budgets on Google, Meta and other platforms.",
          "Stock photos, fonts or other licensed material you ask for.",
        ] },
        "These providers set their own prices and terms, and we are not responsible for their outages, price changes or policy decisions.",
      ],
    },
    {
      id: "your-part",
      title: "What we need from you",
      body: [
        "To deliver on time we need your content (text, images, product details), logins and feedback when we ask for them. Our timelines start once we have the content needed for that stage.",
        "If feedback or content is delayed for more than 14 days, the launch date moves back accordingly. If a project is on hold for more than 60 days because we are waiting on you, we may close it and invoice for the work done so far.",
        "You confirm that you own, or have permission to use, everything you give us, and that it does not break any law or anyone else's rights.",
      ],
    },
    {
      id: "revisions",
      title: "Revisions and changes in scope",
      body: [
        "Each project includes two rounds of revisions on the design and two rounds on the built website, unless your quote says otherwise. A round means one combined list of changes.",
        "Anything outside the agreed scope, such as new pages, new features or a new design direction, is a change in scope. We will quote it before doing it.",
      ],
    },
    {
      id: "timelines",
      title: "Timelines",
      body: [
        "Typical timelines shown on this site (for example 3 to 5 days for a landing page or 7 days for a business website) are estimates for standard projects. Your quote gives the timeline for your project. We will tell you quickly if anything puts it at risk.",
      ],
    },
    {
      id: "launch-support",
      title: "Launch and support",
      body: [
        "Before launch we test the site on current versions of major browsers and on mobile. After launch we fix bugs caused by our work free of charge for 30 days.",
        "Ongoing updates, new content, platform changes or problems caused by someone else editing the site are covered by a maintenance plan or billed separately.",
      ],
    },
    {
      id: "ownership",
      title: "Ownership",
      body: [
        "Once you have paid in full, you own the final website design, content we wrote for you and the files we deliver. Your own content, logo and brand remain yours throughout.",
        "Third-party themes, apps, plugins, fonts and code libraries stay under their own licences. Our own internal tools, templates and know-how remain ours, and you receive the right to use them as part of your website.",
        "Until full payment, everything we create stays ours.",
      ],
    },
    {
      id: "portfolio",
      title: "Showing our work",
      body: [
        "We may show the finished website, its name and logo, and results you have agreed to share, in our portfolio and marketing. If you would prefer we did not, tell us in writing and we will respect it.",
      ],
    },
    {
      id: "marketing-results",
      title: "Marketing results",
      body: [
        "We work hard to grow traffic, leads and sales, and we share honest reports. Results depend on many things outside our control, such as your product, prices, market, competition and platform algorithms, so we do not guarantee specific rankings, leads, sales or returns on ad spend. Results shown on this site are from past projects and are not a promise of future results.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation and refunds",
      body: [
        { list: [
          "You can cancel a project at any time by telling us in writing.",
          "If you cancel before design work starts, we refund the deposit minus any third-party costs already paid.",
          "Once design work has started, the deposit is not refundable, and work completed beyond the deposit value is invoiced.",
          "Monthly services can be cancelled with 30 days' written notice. Fees already paid for the current month are not refunded.",
        ] },
        "We may end a project if you seriously break these terms, for example by not paying or by asking for unlawful content. Work completed up to that point is still payable.",
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality",
      body: [
        "We keep your business information, logins and data confidential and use them only for your project. You keep our pricing, proposals and working files confidential too. How we handle personal data is explained in our Privacy Policy.",
      ],
    },
    {
      id: "liability",
      title: "Liability",
      body: [
        "To the extent the law allows, our total liability for any project is limited to the amount you paid us for that project (or, for monthly services, the fees paid in the last three months). We are not liable for indirect losses such as lost profits, lost data or lost business opportunities.",
        "Nothing in these terms limits liability that cannot be limited by law.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates. We will first try to settle any disagreement by talking. If that fails, the courts of Dubai have jurisdiction, unless the law where you live says otherwise.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The version on this page applies to new projects from the date shown at the top. Projects already under way continue on the terms agreed when they started.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`Questions about these terms? Contact ${site.legalName}, ${site.base}, ${contact}.`],
    },
  ];

  return (
    <LegalPage
      title="Terms and Conditions"
      intro="The terms for using this website and for working with Greyline Web."
      updated="December 2026"
      sections={sections}
    />
  );
}
