import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageHeader } from "@/components/PageHeader";
import {
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { fmtCurrency } from "@/components/LiveRatesTicker";
import schemeHeroImg from "@/assets/scheme-hero.jpg";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd6K2pwhGzDtp8mi1LKf62fdhPM24oKl5JdOxaINvmh22DEmg/viewform";
const SCHEME_PDF_URL = "/Lalitha_Jewellery_Advance_Purchase_Plan.pdf";

export const Route = createFileRoute("/scheme")({
  head: () => ({
    meta: [
      { title: "Advance Purchase Plan & Gold Schemes — Lalitha Jewellery Mart Mysore" },
      {
        name: "description",
        content:
          "Join Lalitha Jewellery Mart's Advance Purchase Plan. Choose 12 or 18-month easy installment options from ₹1,000/month with attractive completion discounts, average rate purchase option, and zero financial strain.",
      },
      {
        property: "og:title",
        content: "Advance Purchase Plan (Gold Schemes) — Lalitha Jewellery Mart Since 1956",
      },
      {
        property: "og:description",
        content:
          "A smart and flexible way to buy Gold, Diamond and Silver Jewellery with exclusive completion discounts and average rate protection.",
      },
    ],
  }),
  component: SchemePage,
});

interface SchemePlanTier {
  monthly: number;
  months12: {
    totalPaid: number;
    discount: number;
    redemption: number;
  };
  months18: {
    totalPaid: number;
    discount: number;
    redemption: number;
  };
}

const PLAN_BENEFIT_CHART: SchemePlanTier[] = [
  {
    monthly: 1000,
    months12: { totalPaid: 12000, discount: 1000, redemption: 13000 },
    months18: { totalPaid: 18000, discount: 2000, redemption: 20000 },
  },
  {
    monthly: 2000,
    months12: { totalPaid: 24000, discount: 2000, redemption: 26000 },
    months18: { totalPaid: 36000, discount: 4000, redemption: 40000 },
  },
  {
    monthly: 5000,
    months12: { totalPaid: 60000, discount: 5000, redemption: 65000 },
    months18: { totalPaid: 90000, discount: 10000, redemption: 100000 },
  },
  {
    monthly: 10000,
    months12: { totalPaid: 120000, discount: 10000, redemption: 130000 },
    months18: { totalPaid: 180000, discount: 20000, redemption: 200000 },
  },
  {
    monthly: 15000,
    months12: { totalPaid: 180000, discount: 15000, redemption: 195000 },
    months18: { totalPaid: 270000, discount: 30000, redemption: 300000 },
  },
  {
    monthly: 25000,
    months12: { totalPaid: 300000, discount: 25000, redemption: 325000 },
    months18: { totalPaid: 450000, discount: 50000, redemption: 500000 },
  },
  {
    monthly: 50000,
    months12: { totalPaid: 600000, discount: 50000, redemption: 650000 },
    months18: { totalPaid: 900000, discount: 100000, redemption: 1000000 },
  },
];



const TERMS_AND_CONDITIONS = [
  {
    title: "Payment Record Card",
    desc: "Every member will receive a payment record card upon enrolment and must return it while redeeming jewellery at maturity.",
  },
  {
    title: "Redemption Value",
    desc: "Jewellery/Articles will be provided according to the accumulated metal weight (or Accumulated amount if rate option is not selected). Completion discount will be given further on. Taxes, wastage, making & stone charges applicable.",
  },
  {
    title: "Plan Discontinuation",
    desc: "If stopped before completing 12/18 months, member is not eligible for discounts. Bullions & coins cannot be purchased under scheme.",
  },
  {
    title: "Single Monthly Installment",
    desc: "Only one instalment permitted per calendar month. Advance payments for future months are not allowed.",
  },
  {
    title: "No Cash Refunds",
    desc: "Amounts paid cannot be refunded in cash under any circumstances.",
  },
  {
    title: "Legal Jurisdiction",
    desc: "Terms subject to revision by Lalitha Jewellery Mart. Disputes subject to Mysore City Court jurisdiction.",
  },
];

function SchemePage() {
  const [tableFilter, setTableFilter] = useState<"all" | "12" | "18">("all");

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      {/* =========================================================================
          HERO SECTION (High-contrast Photography & Direct Action Buttons)
          ========================================================================= */}
      <PageHeader
        title="ADVANCE PURCHASE"
        highlightedTitle="PLAN"
        subtitle="A Smart & Flexible Way to Buy Gold, Diamond and Silver Jewellery with Attractive Completion Discounts & Average Rate Protection"
        backgroundImage={schemeHeroImg}
        imageOpacity="opacity-100"
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* =========================================================================
            PLAN BENEFIT CHART (Official Table from Brochure)
            ========================================================================= */}
        <div>
          <div className="flex flex-col items-start justify-between gap-4 text-left sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-light text-maroon sm:text-4xl">
                Plan Benefit Chart
              </h2>
              <div className="mt-2 space-y-1">
                <p className="font-sans text-xs italic text-maroon-ink/70">
                  (Average rate benefit is not shown in the chart as it varies according to the stock market)
                </p>
                <p className="font-sans text-xs text-maroon-ink/85">
                  If average rate is selected the instalment amount will be accumulated in terms of Gold/Silver grams.
                </p>
              </div>
            </div>

            {/* Filter Tabs & PDF Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-gold/30 bg-white p-1 shadow-sm">
                <button
                  onClick={() => setTableFilter("all")}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs font-semibold transition-colors ${
                    tableFilter === "all"
                      ? "bg-maroon text-ivory"
                      : "text-maroon-ink/70 hover:text-maroon"
                  }`}
                >
                  All (12 & 18M)
                </button>
                <button
                  onClick={() => setTableFilter("12")}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs font-semibold transition-colors ${
                    tableFilter === "12"
                      ? "bg-maroon text-ivory"
                      : "text-maroon-ink/70 hover:text-maroon"
                  }`}
                >
                  12 Months
                </button>
                <button
                  onClick={() => setTableFilter("18")}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs font-semibold transition-colors ${
                    tableFilter === "18"
                      ? "bg-maroon text-ivory"
                      : "text-maroon-ink/70 hover:text-maroon"
                  }`}
                >
                  18 Months
                </button>
              </div>

              <a
                href={SCHEME_PDF_URL}
                download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-sandstone px-4 py-1.5 font-sans text-xs font-semibold text-maroon transition-colors hover:bg-gold hover:text-maroon-ink"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          {/* Benefit Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-md">
            <div className="overflow-x-auto">
              {tableFilter === "all" ? (
                <table className="w-full min-w-[760px] text-left font-sans text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-gold/30 bg-maroon text-ivory">
                      <th
                        rowSpan={2}
                        className="border-r border-gold/20 px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6 align-middle"
                      >
                        Instalment Amount
                      </th>
                      <th
                        colSpan={3}
                        className="border-r border-gold/25 bg-black/20 px-4 py-2.5 text-center font-serif text-xs font-semibold uppercase tracking-wider"
                      >
                        <div className="inline-flex items-center gap-2">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                          <span>12 Months Plan</span>
                          <span className="rounded-full bg-gold/20 px-2 py-0.5 font-sans text-[10px] font-medium normal-case tracking-normal text-gold-light">
                            1 Mo Bonus
                          </span>
                        </div>
                      </th>
                      <th
                        colSpan={3}
                        className="border-r border-gold/25 bg-emerald-950/40 px-4 py-2.5 text-center font-serif text-xs font-semibold uppercase tracking-wider"
                      >
                        <div className="inline-flex items-center gap-2">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>18 Months Plan</span>
                          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-sans text-[10px] font-medium normal-case tracking-normal text-emerald-300">
                            2 Mos Bonus
                          </span>
                        </div>
                      </th>
                      <th
                        rowSpan={2}
                        className="px-4 py-3.5 text-right font-serif text-xs font-semibold uppercase tracking-wider sm:px-6 align-middle"
                      >
                        Action
                      </th>
                    </tr>
                    <tr className="border-b border-gold/30 bg-maroon text-[11px] text-ivory/90">
                      {/* 12 Months Subheaders */}
                      <th className="border-r border-gold/15 bg-black/10 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Total Paid
                      </th>
                      <th className="border-r border-gold/15 bg-black/10 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Discount
                      </th>
                      <th className="border-r border-gold/25 bg-black/10 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Redemption
                      </th>

                      {/* 18 Months Subheaders */}
                      <th className="border-r border-gold/15 bg-emerald-950/25 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Total Paid
                      </th>
                      <th className="border-r border-gold/15 bg-emerald-950/25 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Discount
                      </th>
                      <th className="border-r border-gold/25 bg-emerald-950/25 px-3.5 py-2 text-center font-serif uppercase tracking-wider">
                        Redemption
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/15">
                    {PLAN_BENEFIT_CHART.map((row) => (
                      <tr
                        key={row.monthly}
                        className="transition-colors hover:bg-sandstone/30"
                      >
                        <td className="whitespace-nowrap border-r border-gold/15 px-4 py-3.5 font-serif text-sm font-bold text-maroon sm:px-6">
                          {fmtCurrency(row.monthly)}
                          <span className="ml-1 font-sans text-[11px] font-normal text-maroon-ink/60">
                            /mo
                          </span>
                        </td>

                        {/* 12 Months */}
                        <td className="whitespace-nowrap border-r border-gold/10 px-3.5 py-3.5 text-center font-medium text-maroon-ink">
                          {fmtCurrency(row.months12.totalPaid)}
                        </td>
                        <td className="whitespace-nowrap border-r border-gold/10 px-3.5 py-3.5 text-center font-bold text-emerald-700">
                          +{fmtCurrency(row.months12.discount)}
                        </td>
                        <td className="whitespace-nowrap border-r border-gold/20 bg-sandstone/15 px-3.5 py-3.5 text-center font-serif text-sm font-bold text-maroon">
                          {fmtCurrency(row.months12.redemption)}
                        </td>

                        {/* 18 Months */}
                        <td className="whitespace-nowrap border-r border-gold/10 bg-emerald-50/25 px-3.5 py-3.5 text-center font-medium text-maroon-ink">
                          {fmtCurrency(row.months18.totalPaid)}
                        </td>
                        <td className="whitespace-nowrap border-r border-gold/10 bg-emerald-50/25 px-3.5 py-3.5 text-center font-bold text-emerald-700">
                          +{fmtCurrency(row.months18.discount)}
                        </td>
                        <td className="whitespace-nowrap border-r border-gold/20 bg-emerald-50/40 px-3.5 py-3.5 text-center font-serif text-sm font-bold text-maroon">
                          {fmtCurrency(row.months18.redemption)}
                        </td>

                        {/* Action */}
                        <td className="whitespace-nowrap px-4 py-3.5 text-right sm:px-6">
                          <a
                            href={GOOGLE_FORM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-gold bg-gold px-3.5 py-1.5 font-sans text-[11px] font-semibold text-maroon-ink shadow-sm transition-colors hover:bg-maroon hover:text-ivory"
                          >
                            <span>Apply</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left font-sans text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-gold/30 bg-maroon text-ivory">
                      <th className="px-4 py-3 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Instalment Amount
                      </th>
                      <th className="px-4 py-3 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Tenure
                      </th>
                      <th className="px-4 py-3 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Total Paid
                      </th>
                      <th className="px-4 py-3 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Discount
                      </th>
                      <th className="px-4 py-3 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Redemption Value
                      </th>
                      <th className="px-4 py-3 text-right font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/15">
                    {PLAN_BENEFIT_CHART.map((row) => {
                      const is12 = tableFilter === "12";
                      const plan = is12 ? row.months12 : row.months18;

                      return (
                        <tr
                          key={`${row.monthly}-${tableFilter}`}
                          className="transition-colors hover:bg-sandstone/30"
                        >
                          <td className="px-4 py-3 font-serif text-sm font-bold text-maroon sm:px-6">
                            {fmtCurrency(row.monthly)}
                          </td>
                          <td className="px-4 py-3 text-maroon-ink/80 sm:px-6">
                            {is12 ? (
                              <span className="inline-flex rounded-full bg-sandstone px-2.5 py-0.5 text-[11px] font-semibold text-maroon">
                                12 Months
                              </span>
                            ) : (
                              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                                18 Months
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 font-medium text-maroon-ink sm:px-6">
                            {fmtCurrency(plan.totalPaid)}
                          </td>
                          <td className="px-4 py-3 font-bold text-emerald-700 sm:px-6">
                            +{fmtCurrency(plan.discount)}
                          </td>
                          <td className="px-4 py-3 font-serif text-base font-bold text-maroon sm:px-6">
                            {fmtCurrency(plan.redemption)}
                          </td>
                          <td className="px-4 py-3 text-right sm:px-6">
                            <a
                              href={GOOGLE_FORM_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-sans text-[11px] font-semibold transition-colors ${
                                is12
                                  ? "border-gold/50 bg-sandstone text-maroon hover:bg-gold hover:text-maroon-ink"
                                  : "border-gold bg-gold text-maroon-ink hover:bg-maroon hover:text-ivory"
                              }`}
                            >
                              <span>Apply</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
            <div className="flex flex-col items-center justify-between gap-2 border-t border-gold/20 bg-sandstone/20 px-6 py-2.5 sm:flex-row text-center sm:text-left">
              <p className="font-sans text-[11px] text-maroon-ink/70">
                ✦ Higher monthly amounts also available in multiples of ₹1,000 (12M = 1 month
                discount; 18M = 2 months discount).
              </p>
              {tableFilter === "all" && (
                <p className="font-sans text-[11px] text-maroon-ink/50 sm:hidden">
                  ← Swipe to compare 12M &amp; 18M plans →
                </p>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================================
            TERMS & CONDITIONS (Essential rules from Brochure)
            ========================================================================= */}
        <div className="mt-14 md:mt-20">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-light text-maroon sm:text-4xl">
              Terms & Conditions
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TERMS_AND_CONDITIONS.map((term, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gold/30 bg-white p-5 shadow-sm transition-all hover:border-gold"
              >
                <div className="flex items-center gap-2 text-gold-deep">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <h3 className="font-serif text-sm font-semibold text-maroon">{term.title}</h3>
                </div>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  {term.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            BOTTOM CALL TO ACTION
            ========================================================================= */}
        <div className="mt-14 md:mt-20 overflow-hidden rounded-3xl border border-gold bg-gradient-to-r from-maroon via-maroon-deep to-maroon p-8 text-center text-ivory shadow-xl md:p-12">
          <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
            Ashoka Road, Mysore (Since 1956)
          </span>
          <h2 className="mt-2 font-serif text-2xl font-light sm:text-3xl md:text-4xl">
            Begin Your Advance Purchase Plan Now
          </h2>
          <p className="mx-auto mt-2 max-w-xl font-sans text-xs font-light text-ivory/80">
            Join our Advance Purchase Plan and make your jewellery dreams come true effortlessly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3 font-sans text-xs font-bold tracking-wider text-maroon-ink uppercase shadow-lg transition-all hover:bg-white hover:text-maroon"
            >
              <FileText className="h-4 w-4" />
              <span>Fill Online Application Form</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={SCHEME_PDF_URL}
              download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-white/10 px-6 py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <Download className="h-4 w-4 text-gold" />
              <span>Download Scheme PDF</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
