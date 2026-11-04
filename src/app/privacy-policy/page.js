import Link from "next/link";
import Footer from "@/components/common/Footer";
import { headingFont, textFont } from "@/lib/fonts";
import {
  ShieldCheck,
  Lock,
  FileText,
  UserCheck,
  Database,
  Eye,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Globe,
  Bell,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy | SBD Commercial Avenue — DHA Multan",
  description:
    "Official Privacy Policy of SBD Commercial Avenue by Nawaz Group of Companies, DHA Multan. Learn how we collect, protect, and handle your personal and investment inquiry data.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | SBD Commercial Avenue — DHA Multan",
    description:
      "Official Privacy Policy of SBD Commercial Avenue by Nawaz Group of Companies, DHA Multan. Learn how we protect your personal and investment inquiry information.",
    url: "/privacy-policy",
    type: "website",
  },
};

const policyHighlights = [
  {
    icon: Lock,
    title: "100% Confidential Inquiries",
    desc: "Your contact details and unit preferences are strictly confidential and handled only by authorized Nawaz Group advisors.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Third-Party Data Selling",
    desc: "We never sell, rent, or trade investor phone numbers, WhatsApp contacts, or emails to external brokers or agencies.",
  },
  {
    icon: UserCheck,
    title: "Full Control & Opt-Out",
    desc: "You can request access, updates, or complete removal of your inquiry record at any time via email or WhatsApp.",
  },
];

const policySections = [
  {
    id: "introduction",
    number: "01",
    icon: FileText,
    title: "Introduction & Scope",
    content: [
      "Welcome to SBD Commercial Avenue, a flagship commercial and executive residential landmark developed by Nawaz Group of Companies (NGC) at SBD K-73, Main Boulevard Iqbal Gate, Defence Housing Authority (DHA), Multan, Pakistan.",
      "This Privacy Policy explains how Nawaz Group of Companies (\"we\", \"our\", or \"us\") collects, uses, stores, and safeguards your personal information when you visit our official website (sbdcommercialavenue.com), use our live investment estimator, download official brochures or payment plans, or submit an inquiry for commercial retail shops and luxury executive apartments.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    icon: Database,
    title: "Information We Collect",
    content: [
      "We collect only the information necessary to provide accurate property consultation, unit allotment details, and responsive investor support:",
    ],
    bullets: [
      "Direct Inquiry & Consultation Data: Your full name, phone/WhatsApp number, email address, preferred property category (Commercial Retail Showroom, Unfurnished Apartment, Furnished Apartment, or Corner Unit), preferred callback time, and any custom message submitted through our Contact or Book-a-Call forms.",
      "Document Download Records: Non-intrusive logs when official documents (such as the SBD Commercial Avenue Payment Plan PDF or Architectural Floor Plan Blueprints) are downloaded, helping us ensure document availability.",
      "Direct WhatsApp & Telephone Communications: Information you voluntarily share when initiating a conversation with our official sales desk via WhatsApp (+92 307 0100100) or direct telephone call.",
      "Technical & Usage Information: Standard browser type, device category, approximate region, referring page, and interaction metrics collected automatically to maintain smooth 60fps website performance and security.",
    ],
  },
  {
    id: "how-we-use-data",
    number: "03",
    icon: Eye,
    title: "How We Use Your Information",
    content: [
      "Your personal data is used exclusively for legitimate real-estate advisory and client service purposes:",
    ],
    bullets: [
      "Responding to your inquiries regarding unit availability, floor plans, 30% down payment calculations, and 70% possession payment schedules.",
      "Scheduling private site visits at SBD K-73 Main Boulevard Iqbal Gate, DHA Multan, or arranging one-on-one consultations with Senior Investment Advisors.",
      "Sending requested official documentation, booking procedures, construction milestone updates, and allotment confirmations via WhatsApp, phone call, SMS, or email.",
      "Maintaining internal quality assurance, preventing spam or fraudulent submissions, and complying with applicable legal and regulatory requirements in Pakistan.",
    ],
  },
  {
    id: "whatsapp-and-communications",
    number: "04",
    icon: MessageCircle,
    title: "WhatsApp, Telephone & Investor Communications",
    content: [
      "When you submit your phone number through our consultation forms or click any WhatsApp call-to-action button on our website, you expressly consent to receive responses from official Nawaz Group of Companies representatives via telephone call, SMS, or WhatsApp regarding SBD Commercial Avenue.",
      "You may opt out of follow-up communications at any time simply by replying \"STOP\" on WhatsApp or informing our advisor during a call or via email.",
    ],
  },
  {
    id: "data-sharing",
    number: "05",
    icon: ShieldCheck,
    title: "Data Sharing & Non-Disclosure Commitment",
    content: [
      "Nawaz Group of Companies upholds the highest standards of investor trust and discretion. We do not sell, lease, or trade your personal contact information to unauthorized third-party marketers or external real-estate brokers.",
      "Your information is shared strictly on a need-to-know basis with:",
    ],
    bullets: [
      "Authorized in-house sales, booking, and customer relationship teams of Nawaz Group of Companies.",
      "Trusted infrastructure providers (such as secure cloud database hosting and website security services) bound by strict confidentiality obligations.",
      "Regulatory authorities or DHA Multan administration only when required by law or to process official unit booking/allotment documentation requested by you.",
    ],
  },
  {
    id: "cookies-and-maps",
    number: "06",
    icon: Globe,
    title: "Cookies, Analytics & Embedded Services",
    content: [
      "Our website uses essential cookies and lightweight performance metrics to ensure fast page loads, smooth scrolling, and reliable form submissions. You can control or disable cookies at any time through your browser settings.",
      "Our Contact section includes an embedded Google Maps view to help visitors locate our site office at Main Boulevard Iqbal Gate, DHA Multan. Interaction with the embedded map is governed by Google's standard Privacy Policy.",
    ],
  },
  {
    id: "data-security",
    number: "07",
    icon: Lock,
    title: "Data Security & Retention",
    content: [
      "We implement industry-standard technical and organizational safeguards—including encrypted HTTPS/TLS transmission, role-based administrative access controls, and secured database environments—to protect your personal data against unauthorized access, alteration, or disclosure.",
      "Inquiry records are retained only for as long as necessary to fulfill your consultation request, manage active property bookings, or comply with applicable tax and real-estate regulations.",
    ],
  },
  {
    id: "your-rights",
    number: "08",
    icon: UserCheck,
    title: "Your Privacy Rights",
    content: [
      "Regardless of your location (including overseas Pakistanis and international investors), you have the right to:",
    ],
    bullets: [
      "Request confirmation of what personal information we hold about your inquiry.",
      "Request correction or updating of your contact details or unit preferences.",
      "Request complete deletion of your inquiry data from our active sales database.",
      "Withdraw consent for marketing or follow-up communications at any time.",
    ],
  },
  {
    id: "policy-updates",
    number: "09",
    icon: Bell,
    title: "Updates to This Privacy Policy",
    content: [
      "We may update this Privacy Policy periodically to reflect new website features, project phases, or regulatory requirements. Any changes will be posted on this page with an updated effective revision date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#151518] selection:bg-[#d5b45f] selection:text-black">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-black/8">
        {/* Soft Ambient Gold Glow */}
        <div className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-64 w-[700px] rounded-full ambient-gold-glow-soft" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full ambient-gold-glow-soft" />

        <div className="mx-auto max-w-5xl px-4 sm:px-8 relative z-10">
          {/* Back to Home Link */}
          <div className="mb-6">
            <Link
              href="/"
              className={`${textFont.className} inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#55555e] hover:text-[#8c6d1f] transition group`}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 text-[#8c6d1f] group-hover:-translate-x-1 transition duration-200" />
              <span>Back to SBD Commercial Avenue</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-4 shadow-[0_2px_10px_rgba(184,149,66,0.1)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#8c6d1f]" />
            <span
              className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}
            >
              Legal &amp; Investor Data Protection
            </span>
          </div>

          <h1
            className={`${headingFont.className} text-4xl sm:text-6xl font-medium tracking-tight text-[#151518] leading-[1.08]`}
          >
            Privacy <span className="text-[#8c6d1f] italic">Policy</span>
          </h1>

          <p
            className={`${textFont.className} mt-4 text-xs sm:text-sm text-[#55555e] font-normal leading-relaxed max-w-2xl`}
          >
            At <strong className="font-semibold text-[#151518]">Nawaz Group of Companies</strong>, protecting the privacy and financial discretion of our investors, commercial brand partners, and residents at{" "}
            <strong className="font-semibold text-[#151518]">SBD Commercial Avenue, DHA Multan</strong> is our highest priority.
          </p>

          <div
            className={`${textFont.className} mt-6 flex flex-wrap items-center gap-4 text-[11px] text-black/55 pt-5 border-t border-black/8`}
          >
            <span className="inline-flex items-center gap-1.5 font-medium text-[#151518]">
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#8c6d1f]" />
              <span>Effective Date: January 1, 2026</span>
            </span>
            <span>•</span>
            <span>Last Updated: November 2026</span>
            <span>•</span>
            <span>Jurisdiction: Multan, Pakistan</span>
          </div>
        </div>
      </section>

      {/* 3 Trust Pillars */}
      <section className="py-10 sm:py-14 border-b border-black/6 bg-[#fbfaf7]">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {policyHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-black/8 bg-white p-5 sm:p-6 shadow-[0_8px_25px_-12px_rgba(0,0,0,0.05)]"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] mb-3.5">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h2
                    className={`${headingFont.className} text-xl font-semibold text-[#151518] mb-1.5`}
                  >
                    {item.title}
                  </h2>
                  <p
                    className={`${textFont.className} text-xs text-[#55555e] leading-relaxed`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Policy Content + Quick Table of Contents */}
      <main className="mx-auto max-w-5xl px-4 sm:px-8 py-12 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sidebar: Quick Jump Index (4 cols on desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl border border-black/10 bg-white p-5 sm:p-6 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
            <p
              className={`${textFont.className} text-[10px] uppercase tracking-[0.3em] text-[#8c6d1f] font-semibold mb-3`}
            >
              Policy Contents
            </p>
            <nav aria-label="Privacy policy sections">
              <ul className={`${textFont.className} space-y-1.5 text-xs`}>
                {policySections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#44444d] hover:bg-[#fbfaf7] hover:text-[#8c6d1f] transition font-medium"
                    >
                      <span className="font-mono text-[10px] text-[#b89542] font-semibold">
                        {sec.number}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact-privacy-desk"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#44444d] hover:bg-[#fbfaf7] hover:text-[#8c6d1f] transition font-medium"
                  >
                    <span className="font-mono text-[10px] text-[#b89542] font-semibold">
                      10
                    </span>
                    <span className="truncate">Official Contact Desk</span>
                  </a>
                </li>
              </ul>
            </nav>

            <div className="mt-6 pt-5 border-t border-black/8">
              <p
                className={`${textFont.className} text-[11px] text-[#55555e] leading-relaxed mb-3`}
              >
                Need immediate assistance regarding your booking or data preferences?
              </p>
              <a
                href="https://wa.me/923070100100?text=Assalam%20o%20Alaikum,%20I%20have%20a%20question%20regarding%20SBD%20Commercial%20Avenue."
                target="_blank"
                rel="noopener noreferrer"
                className={`${textFont.className} w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition shadow-xs`}
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </aside>

          {/* Right Column: Detailed Policy Clauses (8 cols on desktop) */}
          <div className="lg:col-span-8 space-y-6">
            {policySections.map((section) => {
              const Icon = section.icon;
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-3xl border border-black/8 bg-white p-6 sm:p-8 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] shrink-0">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`${textFont.className} text-[10px] uppercase tracking-[0.3em] text-[#8c6d1f] font-semibold block`}
                      >
                        Section {section.number}
                      </span>
                      <h2
                        className={`${headingFont.className} text-2xl sm:text-3xl font-medium text-[#151518]`}
                      >
                        {section.title}
                      </h2>
                    </div>
                  </div>

                  <div
                    className={`${textFont.className} space-y-3.5 text-xs sm:text-sm text-[#44444d] leading-[1.8]`}
                  >
                    {section.content.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-2.5 pt-2">
                        {section.bullets.map((bullet, j) => (
                          <li key={j} className="flex items-start gap-2.5">
                            <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-[#8c6d1f] shrink-0 mt-1" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}

            {/* Section 10: Official Contact & Data Protection Desk */}
            <article
              id="contact-privacy-desk"
              className="scroll-mt-24 rounded-3xl border border-[#b89542]/40 bg-gradient-to-br from-[#fdfcf9] to-[#f7f3e8] p-6 sm:p-8 shadow-[0_15px_35px_-15px_rgba(184,149,66,0.15)]"
            >
              <span
                className={`${textFont.className} text-[10px] uppercase tracking-[0.3em] text-[#8c6d1f] font-semibold block`}
              >
                Section 10 • Official Contact
              </span>
              <h2
                className={`${headingFont.className} text-2xl sm:text-3xl font-medium text-[#151518] mt-1 mb-3`}
              >
                Contact Our Data &amp; Investor Relations Desk
              </h2>
              <p
                className={`${textFont.className} text-xs sm:text-sm text-[#44444d] leading-relaxed mb-6`}
              >
                If you have any questions about this Privacy Policy, wish to update your contact preferences, or want to request deletion of your inquiry record, please contact Nawaz Group of Companies directly:
              </p>

              <div
                className={`${textFont.className} grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs`}
              >
                <div className="rounded-2xl border border-black/8 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#8c6d1f] font-semibold mb-1">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    <span>UAN / WhatsApp</span>
                  </div>
                  <a
                    href="tel:+923070100100"
                    className="text-[#151518] font-semibold hover:text-[#8c6d1f] transition block"
                  >
                    +92 307 0100100
                  </a>
                </div>

                <div className="rounded-2xl border border-black/8 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#8c6d1f] font-semibold mb-1">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    <span>Official Email</span>
                  </div>
                  <a
                    href="mailto:info@sbdcommercialavenue.com"
                    className="text-[#151518] font-semibold hover:text-[#8c6d1f] transition break-all block"
                  >
                    info@sbdcommercialavenue.com
                  </a>
                </div>

                <div className="rounded-2xl border border-black/8 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#8c6d1f] font-semibold mb-1">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                    <span>Site Sales Office</span>
                  </div>
                  <p className="text-[#151518] font-medium">
                    SBD K-73, Main Blvd Iqbal Gate, DHA Multan
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
