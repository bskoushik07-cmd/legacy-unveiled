import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { initSmoothScroll } from "@/lib/smooth-scroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { LogoMark } from "@/components/Logo";
import {
  FileText,
  Printer,
  Download,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  QrCode,
  Eye,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

import schemeHeroImg from "@/assets/scheme-hero.jpg";

export const Route = createFileRoute("/scheme-flyer")({
  head: () => ({
    meta: [
      {
        title:
          "Advance Purchase Plan Flyer & Benefit Brochure | Lalitha Jewellery Mart Since 1956",
      },
      {
        name: "description",
        content:
          "Official Lalitha Jewellery Mart Gold Savings Scheme brochure: Complete Plan Benefit Chart, Terms & Conditions, Bank Transfer details, and Enrolment Application Form.",
      },
      {
        property: "og:title",
        content: "Gold Saving Scheme Flyer & Plan Chart — Lalitha Jewellery Mart",
      },
    ],
  }),
  component: SchemeFlyerPage,
});

const PLAN_CHART_DATA = [
  {
    instalment: 1000,
    months: "12 / 18 Months",
    total12: "₹12,000",
    total18: "₹18,000",
    discount12: "₹1,000",
    discount18: "₹2,000",
    redemption12: "₹13,000",
    redemption18: "₹20,000",
  },
  {
    instalment: 2000,
    months: "12 / 18 Months",
    total12: "₹24,000",
    total18: "₹36,000",
    discount12: "₹2,000",
    discount18: "₹4,000",
    redemption12: "₹26,000",
    redemption18: "₹40,000",
  },
  {
    instalment: 5000,
    months: "12 / 18 Months",
    total12: "₹60,000",
    total18: "₹90,000",
    discount12: "₹5,000",
    discount18: "₹10,000",
    redemption12: "₹65,000",
    redemption18: "₹1,00,000",
  },
  {
    instalment: 10000,
    months: "12 / 18 Months",
    total12: "₹1,20,000",
    total18: "₹1,80,000",
    discount12: "₹10,000",
    discount18: "₹20,000",
    redemption12: "₹1,30,000",
    redemption18: "₹2,00,000",
  },
  {
    instalment: 15000,
    months: "12 / 18 Months",
    total12: "₹1,80,000",
    total18: "₹2,70,000",
    discount12: "₹15,000",
    discount18: "₹30,000",
    redemption12: "₹1,95,000",
    redemption18: "₹3,00,000",
  },
  {
    instalment: 25000,
    months: "12 / 18 Months",
    total12: "₹3,00,000",
    total18: "₹4,50,000",
    discount12: "₹25,000",
    discount18: "₹50,000",
    redemption12: "₹3,25,000",
    redemption18: "₹5,00,000",
  },
  {
    instalment: 50000,
    months: "12 / 18 Months",
    total12: "₹6,00,000",
    total18: "₹9,00,000",
    discount12: "₹50,000",
    discount18: "₹1,00,000",
    redemption12: "₹6,50,000",
    redemption18: "₹10,00,000",
  },
];

function SchemeFlyerPage() {
  const [activeTab, setActiveTab] = useState<"interactive" | "original">("interactive");

  // Application form fields
  const [monthlyAmount, setMonthlyAmount] = useState("5000");
  const [amountWords, setAmountWords] = useState("Five Thousand");
  const [applicantName, setApplicantName] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [address, setAddress] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [tenure, setTenure] = useState<"12" | "18">("12");
  const [averageRateOption, setAverageRateOption] = useState<"Yes" | "No">("Yes");
  const [enrolmentSent, setEnrolmentSent] = useState(false);

  useEffect(() => {
    initSmoothScroll();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `✦ *LALITHA JEWELLERY MART — ADVANCE PURCHASE PLAN ENROLMENT*\n\n` +
        `• *Applicant Name:* ${applicantName || "—"}\n` +
        `• *Father / Spouse Name:* ${guardianName || "—"}\n` +
        `• *Contact Number:* ${contactNo || "—"}\n` +
        `• *Residential Address:* ${address || "—"}\n` +
        `• *Monthly Instalment:* ₹${monthlyAmount} (${amountWords} Rupees)\n` +
        `• *Selected Plan:* ${tenure} Months Plan\n` +
        `• *Average Rate Option:* ${averageRateOption}\n` +
        `• *Date:* ${new Date().toLocaleDateString("en-IN")}\n\n` +
        `I have read and agree to abide by the terms and conditions of the Advance Purchase Plan. Kindly confirm my enrolment.`,
    );

    window.open(`https://wa.me/918884144441?text=${text}`, "_blank");
    setEnrolmentSent(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      {/* Top Controls Toolbar */}
      <div className="relative md:sticky md:top-[69px] z-30 border-b border-gold/30 bg-[#FAF7F0]/95 px-4 py-3 backdrop-blur-md shadow-sm sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Link
              to="/scheme"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold/40 bg-white px-3.5 py-1.5 font-sans text-xs font-semibold text-maroon transition-all hover:bg-gold hover:text-maroon-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Schemes</span>
            </Link>

            <span className="hidden h-5 w-px bg-gold/30 sm:block" />

            <div className="flex flex-wrap items-center rounded-2xl sm:rounded-full border border-gold/40 bg-sandstone/40 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("interactive")}
                className={cn(
                  "min-h-[36px] rounded-full px-3 sm:px-3.5 py-1 font-sans text-xs font-semibold transition-all",
                  activeTab === "interactive"
                    ? "bg-maroon text-ivory shadow-sm"
                    : "text-maroon hover:text-maroon-deep",
                )}
              >
                Interactive Brochure
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("original")}
                className={cn(
                  "min-h-[36px] rounded-full px-3 sm:px-3.5 py-1 font-sans text-xs font-semibold transition-all",
                  activeTab === "original"
                    ? "bg-maroon text-ivory shadow-sm"
                    : "text-maroon hover:text-maroon-deep",
                )}
              >
                Original Flyer View
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold/40 bg-white px-3.5 py-1.5 font-sans text-xs font-semibold text-maroon shadow-sm transition-all hover:bg-gold hover:text-maroon-ink"
            >
              <Printer className="h-3.5 w-3.5 text-gold-deep" />
              <span>Print / Save PDF</span>
            </button>

            <a
              href="/Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
              download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-maroon bg-maroon px-4 py-1.5 font-sans text-xs font-semibold text-ivory shadow-sm transition-all hover:bg-maroon-deep"
            >
              <Download className="h-3.5 w-3.5 text-gold" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
        {/* =========================================================================
            TAB 1: INTERACTIVE DIGITAL FLYER
            ========================================================================= */}
        {activeTab === "interactive" ? (
          <div className="space-y-12">
            {/* Header Banner */}
            <div className="rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-maroon-deep via-maroon to-maroon-deep p-8 text-ivory shadow-2xl sm:p-12">
              <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
                <div className="max-w-2xl">
                  <span className="font-sans text-[11px] font-bold tracking-[0.35em] text-gold uppercase">
                    ✦ LALITHA JEWELLERY MART · SINCE 1956 ✦
                  </span>
                  <h1 className="mt-2 font-serif text-3xl font-light text-ivory sm:text-5xl">
                    Advance Purchase <span className="italic text-gold-brush">Plan</span>
                  </h1>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-ivory/90 sm:text-base">
                    Start Your Journey to Owning Exquisite Jewellery Today! Join our Advance Purchase
                    Plan and make your jewellery dreams come true effortlessly.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-4 font-sans text-xs text-gold md:justify-start">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4" /> 100% Secure &amp; Verified
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" /> 1 to 2 Months Bonus Discount
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Building2 className="h-4 w-4" /> Mysore Flagship Atelier
                    </span>
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl border border-gold/40 bg-sandstone/20 p-5 text-center text-ivory backdrop-blur-sm">
                  <LogoMark tone="light" className="mx-auto h-16 w-16" />
                  <p className="mt-2 font-display text-sm tracking-wider uppercase text-ivory">
                    Lalitha Jewellery Mart
                  </p>
                  <p className="font-sans text-[11px] text-gold">Ashoka Road, Mysuru</p>
                  <p className="font-sans text-[11px] text-ivory/70">Ph: 0821-2442797 / 2525891</p>
                </div>
              </div>
            </div>

            {/* SIDE 1: Plan Benefit Chart Panel */}
            <section className="overflow-hidden rounded-3xl border border-gold/40 bg-white p-6 shadow-md sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-gold/25 pb-6 lg:flex-row lg:items-center">
                <div>
                  <span className="font-sans text-[11px] font-bold tracking-widest text-gold-deep uppercase">
                    ✦ Side 1 of Flyer ✦
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-light text-maroon sm:text-3xl">
                    Plan Benefit Chart
                  </h2>
                  <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                    (Average rate benefit is not shown in the chart as it varies according to the stock market)
                  </p>
                </div>

                {/* WhatsApp Notification QR Callout */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-600/30 bg-emerald-50/60 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 ring-1 ring-emerald-200">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>
                  <div className="text-left font-sans text-xs">
                    <p className="font-semibold text-emerald-800">
                      WhatsApp Transfer Proof:{" "}
                      <a
                        href="https://wa.me/918884144441"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        8884144441
                      </a>
                    </p>
                    <p className="text-[11px] text-maroon-ink/70">
                      Scan or message this number to send payment receipts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Flyer Table */}
              <div className="mt-8 overflow-x-auto rounded-2xl border border-gold/30">
                <table className="w-full min-w-[720px] text-left font-sans text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-gold/30 bg-maroon text-ivory">
                      <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider">
                        Instalment Amount (Rs.)
                      </th>
                      <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider text-center">
                        No. of Months
                      </th>
                      <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider text-center">
                        Total Amount Received (Rs.)
                        <span className="block font-sans text-[10px] font-normal text-gold-light">
                          (12M / 18M)
                        </span>
                      </th>
                      <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider text-center">
                        Discount (Rs.)
                        <span className="block font-sans text-[10px] font-normal text-gold-light">
                          (1 Mo / 2 Mos Bonus)
                        </span>
                      </th>
                      <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider text-right">
                        Redemption Value (Rs.)
                        <span className="block font-sans text-[10px] font-normal text-gold-light">
                          (Total + Discount)
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/15 bg-sandstone/10">
                    {PLAN_CHART_DATA.map((row, idx) => (
                      <tr
                        key={row.instalment}
                        className={cn(
                          "transition-colors hover:bg-gold/10",
                          idx % 2 === 1 ? "bg-sandstone/25" : "bg-white",
                        )}
                      >
                        <td className="px-4 py-3.5 font-serif text-sm font-semibold text-maroon sm:text-base">
                          ₹{row.instalment.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3.5 text-center text-maroon-ink/80">
                          <span className="inline-flex rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[11px] font-semibold text-maroon">
                            {row.months}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono text-xs text-maroon-ink sm:text-sm">
                          {row.total12} <span className="text-gold-deep font-semibold">/</span>{" "}
                          {row.total18}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono text-xs font-bold text-emerald-700 sm:text-sm">
                          +{row.discount12} <span className="text-maroon-ink font-normal">/</span> +
                          {row.discount18}
                        </td>
                        <td className="px-4 py-3.5 text-right font-serif text-sm font-bold text-maroon sm:text-base">
                          {row.redemption12} <span className="text-gold-deep font-semibold">/</span>{" "}
                          {row.redemption18}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* SIDE 2: 3-Column Tri-fold Flyer Layout */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Column 1: Why Choose Our Plan & Bank Details (4 Cols) */}
              <div className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-gold/30 bg-white p-6 shadow-sm sm:p-7">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                    Flyer Interior · Panel 1
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-light text-maroon">
                    A Smart &amp; Flexible Way to Buy Gold, Diamond &amp; Silver Jewellery
                  </h3>
                  <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                    At Lalitha Jewellery Mart, we bring you an exclusive and beneficial Advance Purchase
                    Plan to help you own exquisite jewellery and silver articles effortlessly.
                  </p>

                  <h4 className="mt-5 font-serif text-sm font-semibold text-maroon">
                    Why Choose Our Advance Purchase Plan?
                  </h4>
                  <ul className="mt-3 space-y-2.5 font-sans text-xs text-maroon-ink/85">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Wide Ready Collection / Custom-Made:</strong> Thousands of ready pieces
                        or bespoke designs.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Flexible Tenure:</strong> Opt for a 12-month or 18-month plan.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Affordable Installments:</strong> Start from as little as ₹1,000 per
                        month (in multiples of ₹1,000).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Average Rate Option:</strong> Monthly gold rate locking protecting against
                        market price increases.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Completion Discounts:</strong> 1 month bonus (12M) or 2 months bonus
                        (18M) on gold/diamond/silver redemption.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Flexible Payments:</strong> Pay anytime between the 1st and last day of
                        each month.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>
                        <strong>Multiple Modes:</strong> UPI, NEFT, RTGS, Post-Dated Cheques, or Cash.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Bank Transfer Card from Flyer */}
                <div className="rounded-3xl border border-gold/30 bg-[#FAF7F0] p-6 shadow-sm">
                  <h4 className="font-serif text-sm font-semibold text-maroon">
                    Bank Transfer &amp; UPI Remittance
                  </h4>
                  <div className="mt-3 divide-y divide-gold/15 font-sans text-xs">
                    <div className="py-2 flex justify-between">
                      <span className="text-maroon-ink/70">Bank:</span>
                      <strong className="text-maroon">HDFC Bank</strong>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-maroon-ink/70">Account No:</span>
                      <strong className="font-mono text-maroon">99998197799994</strong>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-maroon-ink/70">IFSC Code:</span>
                      <strong className="font-mono text-maroon">HDFC0008105</strong>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-maroon-ink/70">UPI ID:</span>
                      <strong className="font-mono text-maroon">Q63754562@ybl</strong>
                    </div>
                  </div>
                  <p className="mt-3 font-sans text-[11px] leading-relaxed text-maroon-ink/75">
                    Please share details of transfer on WhatsApp{" "}
                    <strong className="text-emerald-700">88841 44441</strong> and also e-mail us on{" "}
                    <strong>ljmmysore@gmail.com</strong>
                  </p>
                </div>
              </div>

              {/* Column 2: Terms and Conditions (4 Cols) */}
              <div className="rounded-3xl border border-gold/30 bg-white p-6 shadow-sm sm:p-7 lg:col-span-4">
                <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon uppercase">
                  Flyer Interior · Panel 2
                </span>
                <h3 className="mt-3 font-serif text-xl font-light text-maroon">
                  Terms and Conditions
                </h3>

                <div className="mt-5 space-y-4 font-sans text-xs leading-relaxed text-maroon-ink/85">
                  <div>
                    <h5 className="font-semibold text-maroon">Payment Record Card:</h5>
                    <p className="mt-1 text-maroon-ink/75">
                      Every member will receive a payment record card at the time of enrolment and the
                      same must be returned while redeeming jewellery at maturity.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-semibold text-maroon">Redemption Value:</h5>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-maroon-ink/75">
                      <li>Jewellery will be provided at the prevailing market rate on maturity date.</li>
                      <li>
                        If the Average Rate Option was chosen at the start, the final rate will be based on
                        the average gold price recorded monthly.
                      </li>
                      <li>Taxes, wastage, making charges and stone charges are applicable.</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-maroon">Plan Discontinuation:</h5>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-maroon-ink/75">
                      <li>
                        If the plan is stopped in the middle before completing 12 or 18 months, the member
                        will not be eligible for any discounts under this plan.
                      </li>
                      <li>
                        For the accumulated amount jewellery will be given as per prevailing metal rates,
                        even if Average Rate was selected at beginning.
                      </li>
                      <li>
                        <strong>Bullions &amp; Gold Coins cannot be purchased / redeemed</strong> under this
                        plan.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-maroon">Instalment Schedule &amp; Cash Refunds:</h5>
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-maroon-ink/75">
                      <li>
                        Only one instalment can be made per month. Advance payments for future months are
                        not allowed.
                      </li>
                      <li>Amounts paid cannot be refunded in cash under any circumstances.</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-maroon">Jurisdiction:</h5>
                    <p className="mt-1 text-maroon-ink/75">
                      Lalitha Jewellery Mart reserves the right to amend or revise terms. Any disputes will
                      be subject to <strong>Mysore City Court jurisdiction</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Column 3: Application Form (4 Cols) */}
              <div className="rounded-3xl border-2 border-gold/50 bg-[#FAF6EE] p-6 shadow-md sm:p-7 lg:col-span-4">
                <div className="border-b border-gold/30 pb-3 text-center">
                  <span className="font-sans text-[10px] font-bold tracking-widest text-gold-deep uppercase">
                    Flyer Interior · Panel 3
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-maroon">
                    APPLICATION FORM
                  </h3>
                  <p className="font-sans text-[11px] text-maroon-ink/70 uppercase tracking-wider">
                    Lalitha Advance Payment Plan
                  </p>
                </div>

                <form onSubmit={handleApplicationSubmit} className="mt-4 space-y-3.5">
                  <div className="text-[11px] text-maroon-ink/75">
                    <strong>To:</strong> M/s. Lalitha Jewellery Mart
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Monthly Contribution (₹)
                    </label>
                    <input
                      type="number"
                      required
                      value={monthlyAmount}
                      onChange={(e) => setMonthlyAmount(e.target.value)}
                      placeholder="e.g. 5000"
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Amount in Words
                    </label>
                    <input
                      type="text"
                      value={amountWords}
                      onChange={(e) => setAmountWords(e.target.value)}
                      placeholder="e.g. Five Thousand Rupees"
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Applicant Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Father / Spouse Name
                    </label>
                    <input
                      type="text"
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="Father / Spouse Name"
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Address
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Residential address"
                      className="mt-1 w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Contact Mobile / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactNo}
                      onChange={(e) => setContactNo(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-gold/40 bg-white px-3 py-2 font-sans text-base sm:text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  {/* Scheme Tenure Radios */}
                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Scheme Tenure
                    </label>
                    <div className="mt-1 flex flex-wrap gap-3 sm:gap-4 font-sans text-xs">
                      <label className="flex min-h-[36px] items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="tenure"
                          value="12"
                          checked={tenure === "12"}
                          onChange={() => setTenure("12")}
                          className="accent-maroon"
                        />
                        <span>12 Months (1 Mo Bonus)</span>
                      </label>
                      <label className="flex min-h-[36px] items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="tenure"
                          value="18"
                          checked={tenure === "18"}
                          onChange={() => setTenure("18")}
                          className="accent-maroon"
                        />
                        <span>18 Months (2 Mos Bonus)</span>
                      </label>
                    </div>
                  </div>

                  {/* Average Rate Option Radios */}
                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      Opt for Average Rate Option?
                    </label>
                    <div className="mt-1 flex flex-wrap gap-3 sm:gap-4 font-sans text-xs">
                      <label className="flex min-h-[36px] items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="avgRate"
                          value="Yes"
                          checked={averageRateOption === "Yes"}
                          onChange={() => setAverageRateOption("Yes")}
                          className="accent-maroon"
                        />
                        <span>Yes (Grams Accumulation)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="avgRate"
                          value="No"
                          checked={averageRateOption === "No"}
                          onChange={() => setAverageRateOption("No")}
                          className="accent-maroon"
                        />
                        <span>No (Amount Value)</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-bold text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep"
                  >
                    <Send className="h-3.5 w-3.5 text-gold" />
                    <span>Submit via WhatsApp (8884144441)</span>
                  </button>

                  {enrolmentSent && (
                    <p className="mt-2 text-center font-sans text-[11px] text-emerald-700">
                      Enrolment details pre-filled and sent to WhatsApp. Our team will verify and issue
                      your passbook!
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        ) : (
          /* =========================================================================
             TAB 2: ORIGINAL HIGH-RESOLUTION PRINTED FLYER GALLERY
             ========================================================================= */
          <div className="space-y-12">
            <div className="text-center">
              <span className="font-sans text-xs font-bold tracking-widest text-gold-deep uppercase">
                ✦ High-Resolution Scans ✦
              </span>
              <h2 className="mt-1 font-serif text-2xl font-light text-maroon sm:text-4xl">
                Official Tri-Fold Print Flyer
              </h2>
              <p className="mx-auto mt-2 max-w-xl font-sans text-xs text-maroon-ink/75 sm:text-sm">
                Complete two-sided promotional brochure printed for Lalitha Jewellery Mart showroom
                patrons and scheme subscribers.
              </p>
            </div>

            {/* Page 1 (Front & Benefit Chart) */}
            <div className="rounded-3xl border border-gold/40 bg-white p-4 shadow-lg sm:p-6">
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-xs font-bold text-maroon">
                    Page 1: Outer Panels (Plan Benefit Chart &amp; Front Cover)
                  </span>
                </div>
                <a
                  href="/scheme-flyer-page1.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-gold-deep hover:underline"
                >
                  <span>View Full Size</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-gold/30 bg-black/5">
                <img
                  src="/scheme-flyer-page1.png"
                  alt="Lalitha Jewellery Mart Advance Purchase Plan Flyer Page 1"
                  className="w-full object-contain shadow-inner"
                />
              </div>
            </div>

            {/* Page 2 (Interior Panels - Terms, Benefits, Application Form) */}
            <div className="rounded-3xl border border-gold/40 bg-white p-4 shadow-lg sm:p-6">
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-xs font-bold text-maroon">
                    Page 2: Inner Panels (Benefits, Terms &amp; Conditions, Application Form)
                  </span>
                </div>
                <a
                  href="/scheme-flyer-page2.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-gold-deep hover:underline"
                >
                  <span>View Full Size</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-gold/30 bg-black/5">
                <img
                  src="/scheme-flyer-page2.png"
                  alt="Lalitha Jewellery Mart Advance Purchase Plan Flyer Page 2"
                  className="w-full object-contain shadow-inner"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

