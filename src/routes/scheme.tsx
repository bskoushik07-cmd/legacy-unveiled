import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageHeader } from "@/components/PageHeader";
import {
  Sparkles,
  Calculator,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  CheckCircle2,
  Copy,
  Check,
  Phone,
  Mail,
  Building2,
  ShieldCheck,
  CreditCard,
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

const WHY_CHOOSE_POINTS = [
  {
    title: "Wide Ready Collection / Custom-Made Jewellery",
    desc: "Choose from thousands of ready-to-wear pieces or custom design your jewellery to match your taste & preferences.",
  },
  {
    title: "Flexible Tenure",
    desc: "Opt for a 12-month or 18-month plan depending on your long-term jewellery goals.",
  },
  {
    title: "Affordable Installments",
    desc: "Start with as little as ₹1,000 per month (and in multiples of ₹1,000).",
  },
  {
    title: "Option to Choose Average Rate Purchase",
    desc: "The gold rate is recorded each month when your instalment is paid, helping you protect against market fluctuations and rising gold prices.",
  },
  {
    title: "Exclusive Discounts on Completion",
    desc: "On completion of full instalments of 12/18 months, you can redeem your accumulated amount plus discount to purchase Gold, Diamond Jewellery or silver articles.",
  },
  {
    title: "Flexible Payments",
    desc: "Instalment amounts can be paid anytime between the 1st and last day of each month, giving you complete flexibility.",
  },
  {
    title: "Multiple Payment Options",
    desc: "UPI, NEFT, RTGS, Post-Dated Cheques, or Cash. (Cash Payments: Always collect a valid receipt. Post-Dated Cheques: In favour of Lalitha Jewellery Mart).",
  },
];

const TERMS_AND_CONDITIONS = [
  {
    title: "Payment Record Card",
    desc: "Every member will receive a payment record card at the time of enrolment and the same must be returned while redeeming jewellery at maturity.",
  },
  {
    title: "Redemption Value",
    desc: "Jewellery will be provided at the prevailing market rate on the maturity date. If the Average Rate Option was chosen at the start, the final rate will be based on the average gold price recorded monthly. Taxes, wastage, making charges and stone charges are applicable.",
  },
  {
    title: "Plan Discontinuation",
    desc: "If the plan is stopped in the middle before completing 12 or 18 months, the member will not be eligible for any discounts under this plan. For the accumulated amount, jewellery will be given as per the prevailing metal rates, even if the Average Gold Rate Option was selected at the beginning. Bullions & Gold Coins cannot be purchased / redeemed under this plan.",
  },
  {
    title: "Monthly Installments Rule",
    desc: "Only one instalment can be made per month. Advance payments for future months are not allowed.",
  },
  {
    title: "No Cash Refunds",
    desc: "Amounts paid cannot be refunded in cash under any circumstances.",
  },
  {
    title: "Terms Revision & Legal Jurisdiction",
    desc: "Lalitha Jewellery Mart reserves the right to amend or revise the terms of the plan. Any disputes will be subject to Mysore City Court jurisdiction.",
  },
];

function SchemePage() {
  const { settings } = useStoreSettings();
  const rate22k = settings.rates?.gold22k?.ratePerGram || 8016;

  // Calculator State
  const [calcTenure, setCalcTenure] = useState<12 | 18>(12);
  const [monthlyAmount, setMonthlyAmount] = useState<number>(5000);
  const [tableFilter, setTableFilter] = useState<"all" | "12" | "18">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Computed values for calculator
  const totalPaid = monthlyAmount * calcTenure;
  const discountAmount = calcTenure === 12 ? monthlyAmount * 1 : monthlyAmount * 2;
  const redemptionValue = totalPaid + discountAmount;
  const approxGoldGrams = (redemptionValue / rate22k).toFixed(2);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <PageHeader
        badge="Lalitha Jewellery Mart · Mysore (Since 1956)"
        title="ADVANCE PURCHASE"
        highlightedTitle="PLAN"
        subtitle="A Smart & Flexible Way to Buy Gold, Diamond and Silver Jewellery with Attractive Completion Discounts & Average Rate Protection"
        backgroundImage={schemeHeroImg}
        imageOpacity="opacity-100"
      >
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3.5 font-sans text-xs font-bold tracking-wider text-maroon-ink uppercase shadow-xl transition-all hover:bg-gold-deep hover:text-white"
        >
          <FileText className="h-4 w-4" />
          <span>Apply Online (Google Form)</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <a
          href={SCHEME_PDF_URL}
          download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-6 py-3.5 font-sans text-xs font-semibold tracking-wider text-ivory backdrop-blur-md uppercase transition-colors hover:bg-white/20"
        >
          <Download className="h-4 w-4 text-gold" />
          <span>Download Scheme PDF</span>
        </a>

        <a
          href="#calculator"
          className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-5 py-3.5 font-sans text-xs font-medium tracking-wider text-ivory backdrop-blur-md uppercase transition-colors hover:bg-white/10"
        >
          <Calculator className="h-4 w-4 text-gold" />
          <span>Calculate Benefits</span>
        </a>
      </PageHeader>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        {/* =========================================================================
            TOP HERO BROCHURE BANNER
            ========================================================================= */}
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-maroon-deep via-maroon to-maroon-deep p-8 text-ivory shadow-2xl md:p-12 lg:p-16">
          {/* Subtle decorative crest watermark */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.25em] text-gold uppercase">
                Lalitha Jewellery Mart · Advance Purchase Plan
              </span>
            </div>

            <h1 className="mt-5 font-serif text-3xl font-light leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Start Your Journey to Owning
              <br />
              <span className="italic font-normal text-gold-brush">
                Exquisite Jewellery Today!
              </span>
            </h1>

            <p className="mt-5 font-sans text-sm font-light leading-relaxed text-ivory/85 sm:text-base md:max-w-3xl">
              At Lalitha Jewellery Mart, we bring you an exclusive and beneficial Advance Purchase
              Plan to help you own exquisite Gold and Diamond Jewellery and Silver Articles
              effortlessly. With our easy instalment options, you can plan your jewellery purchase
              without financial strain while enjoying attractive discounts and benefits.
            </p>

            {/* Quick Action CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3.5 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase shadow-lg transition-all hover:bg-gold-deep hover:text-white"
              >
                <FileText className="h-4 w-4" />
                <span>Fill Online Application Form</span>
                <ExternalLink className="h-3.5 w-3.5 ml-0.5" />
              </a>

              <a
                href={SCHEME_PDF_URL}
                download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 font-sans text-xs font-semibold tracking-wider text-ivory backdrop-blur-md uppercase transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-gold" />
                <span>Download Scheme PDF</span>
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 font-sans text-xs font-medium tracking-wider text-ivory/90 uppercase transition-colors hover:bg-white/10"
              >
                <Calculator className="h-4 w-4 text-gold" />
                <span>Calculator</span>
              </a>

              <Link
                to="/payment"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/20 px-5 py-3.5 font-sans text-xs font-semibold tracking-wider text-gold uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
              >
                <CreditCard className="h-4 w-4" />
                <span>Pay Online</span>
              </Link>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SCHEME TIERS OVERVIEW CARDS (12 Months vs 18 Months vs Average Rate)
            ========================================================================= */}
        <div className="mt-16 md:mt-24">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Choose Your Plan
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
              Available Advance Purchase Plans
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
              Tailored installment tenures with guaranteed discounts on completion of all monthly
              payments.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: 12-Month Plan */}
            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[11px] font-semibold text-maroon uppercase">
                    1-Year Scheme
                  </span>
                  <span className="font-sans text-xs font-bold text-emerald-700">
                    +1 Month Discount
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-maroon">
                  12-Month Advance Plan
                </h3>
                <p className="mt-1 font-sans text-xs font-semibold text-gold-deep uppercase">
                  Pay 12 Months · Get 1 Month Discount Value
                </p>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Pay monthly installments starting from ₹1,000 for 12 months. Upon completing all
                  12 installments, you receive an attractive 1-month installment discount when
                  redeeming jewellery.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-gold/20 pt-5 font-sans text-xs">
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Tenure:</span>
                    <span className="font-semibold text-maroon-ink">12 Months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Monthly Installment:</span>
                    <span className="font-semibold text-maroon-ink">
                      From ₹1,000 (multiples of ₹1,000)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Discount on Completion:</span>
                    <span className="font-bold text-emerald-700">
                      1 Month Free (e.g. ₹5,000 on ₹5k/mo)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Redeemable Against:</span>
                    <span className="font-semibold text-gold-deep">
                      Gold, Diamond & Silver Jewellery
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gold/20 pt-5">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                >
                  <span>Apply for 12 Months</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: 18-Month Plan (Highlighted) */}
            <div className="relative flex flex-col justify-between rounded-3xl border-2 border-gold bg-white p-7 shadow-xl ring-2 ring-gold/30 sm:p-8">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 font-sans text-[10px] font-bold tracking-widest text-maroon-ink uppercase shadow-md">
                Maximum Benefits
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 font-sans text-[11px] font-bold text-emerald-800 uppercase">
                    1.5-Year Scheme
                  </span>
                  <span className="font-sans text-xs font-bold text-emerald-700">
                    +2 Months Discount
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-maroon">
                  18-Month Advance Plan
                </h3>
                <p className="mt-1 font-sans text-xs font-semibold text-gold-deep uppercase">
                  Pay 18 Months · Get 2 Months Discount Value
                </p>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Ideal for grand wedding planning and larger investments. Deposit your fixed
                  monthly installment for 18 months, and Lalitha Jewellery Mart grants a massive
                  2-month discount on completion!
                </p>

                <div className="mt-6 space-y-2.5 border-t border-gold/20 pt-5 font-sans text-xs">
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Tenure:</span>
                    <span className="font-semibold text-maroon-ink">18 Months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Monthly Installment:</span>
                    <span className="font-semibold text-maroon-ink">
                      From ₹1,000 (multiples of ₹1,000)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Discount on Completion:</span>
                    <span className="font-bold text-emerald-700">
                      2 Months Free (e.g. ₹10,000 on ₹5k/mo)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Redeemable Against:</span>
                    <span className="font-semibold text-gold-deep">
                      Gold, Diamond & Silver Jewellery
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gold/20 pt-5">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold py-3 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase shadow-md transition-all hover:bg-maroon hover:text-ivory"
                >
                  <span>Apply for 18 Months</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Card 3: Average Rate Purchase Option */}
            <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-xl sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[11px] font-semibold text-maroon uppercase">
                    Inflation Hedge
                  </span>
                  <ShieldCheck className="h-5 w-5 text-gold-deep" />
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-maroon">
                  Average Rate Option
                </h3>
                <p className="mt-1 font-sans text-xs font-semibold text-gold-deep uppercase">
                  Monthly Gold Price Protection
                </p>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Protect yourself against gold rate surges. You can choose to have your gold rate
                  recorded each month when your installment is paid. Your final redemption rate will
                  be based on the calculated monthly average!
                </p>

                <div className="mt-6 space-y-2.5 border-t border-gold/20 pt-5 font-sans text-xs">
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Availability:</span>
                    <span className="font-semibold text-maroon-ink">
                      Optional on 12M & 18M Plans
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Rate Calculation:</span>
                    <span className="font-semibold text-maroon-ink">
                      Monthly recorded gold average
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">Market Protection:</span>
                    <span className="font-bold text-emerald-700">Hedges Rate Increases</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/65">How to Opt:</span>
                    <span className="font-semibold text-gold-deep">
                      Select 'Yes' on Application Form
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gold/20 pt-5">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                >
                  <span>Select in Application Form</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            PLAN BENEFIT CHART (Full Table from Brochure)
            ========================================================================= */}
        <div id="benefit-chart" className="mt-16 md:mt-24">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                Official Plan Table
              </span>
              <h2 className="mt-1 font-serif text-3xl font-light text-maroon sm:text-4xl">
                Plan Benefit Chart
              </h2>
              <p className="mt-1 font-sans text-xs text-maroon-ink/70">
                Detailed breakdown of installments, total received, discount amount, and total
                redemption value.
              </p>
            </div>

            {/* Filter Tabs & PDF Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-gold/30 bg-white p-1 shadow-sm">
                <button
                  onClick={() => setTableFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                    tableFilter === "all"
                      ? "bg-maroon text-ivory"
                      : "text-maroon-ink/70 hover:text-maroon"
                  }`}
                >
                  All (12 & 18M)
                </button>
                <button
                  onClick={() => setTableFilter("12")}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                    tableFilter === "12"
                      ? "bg-maroon text-ivory"
                      : "text-maroon-ink/70 hover:text-maroon"
                  }`}
                >
                  12 Months
                </button>
                <button
                  onClick={() => setTableFilter("18")}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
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
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-sandstone px-4 py-2 font-sans text-xs font-semibold text-maroon transition-colors hover:bg-gold hover:text-maroon-ink"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          {/* Benefit Table */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gold/30 bg-maroon text-ivory">
                    <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      Instalment Amount (Rs.)
                    </th>
                    <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      No. of Months
                    </th>
                    <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      Total Amount Received (Rs.)
                    </th>
                    <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      Discount (Rs.)
                    </th>
                    <th className="px-4 py-3.5 font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      Redemption Value (Rs.)
                    </th>
                    <th className="px-4 py-3.5 text-right font-serif text-xs font-semibold uppercase tracking-wider sm:px-6">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15">
                  {PLAN_BENEFIT_CHART.map((row) => {
                    const show12 = tableFilter === "all" || tableFilter === "12";
                    const show18 = tableFilter === "all" || tableFilter === "18";

                    return (
                      <>
                        {show12 && (
                          <tr
                            key={`${row.monthly}-12`}
                            className="transition-colors hover:bg-sandstone/30"
                          >
                            <td className="px-4 py-3.5 font-serif text-sm font-bold text-maroon sm:px-6">
                              {fmtCurrency(row.monthly)}
                            </td>
                            <td className="px-4 py-3.5 text-maroon-ink/80 sm:px-6">
                              <span className="inline-flex rounded-full bg-sandstone px-2.5 py-0.5 font-semibold text-maroon">
                                12 Months
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-medium text-maroon-ink sm:px-6">
                              {fmtCurrency(row.months12.totalPaid)}
                            </td>
                            <td className="px-4 py-3.5 font-bold text-emerald-700 sm:px-6">
                              +{fmtCurrency(row.months12.discount)}
                            </td>
                            <td className="px-4 py-3.5 font-serif text-base font-bold text-maroon sm:px-6">
                              {fmtCurrency(row.months12.redemption)}
                            </td>
                            <td className="px-4 py-3.5 text-right sm:px-6">
                              <a
                                href={GOOGLE_FORM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-sandstone px-3 py-1 font-sans text-[11px] font-semibold text-maroon transition-colors hover:bg-gold hover:text-maroon-ink"
                              >
                                <span>Apply</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </td>
                          </tr>
                        )}
                        {show18 && (
                          <tr
                            key={`${row.monthly}-18`}
                            className="bg-sandstone/15 transition-colors hover:bg-sandstone/40"
                          >
                            <td className="px-4 py-3.5 font-serif text-sm font-bold text-maroon sm:px-6">
                              {fmtCurrency(row.monthly)}
                            </td>
                            <td className="px-4 py-3.5 text-maroon-ink/80 sm:px-6">
                              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                                18 Months
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-medium text-maroon-ink sm:px-6">
                              {fmtCurrency(row.months18.totalPaid)}
                            </td>
                            <td className="px-4 py-3.5 font-bold text-emerald-700 sm:px-6">
                              +{fmtCurrency(row.months18.discount)}
                            </td>
                            <td className="px-4 py-3.5 font-serif text-base font-bold text-maroon sm:px-6">
                              {fmtCurrency(row.months18.redemption)}
                            </td>
                            <td className="px-4 py-3.5 text-right sm:px-6">
                              <a
                                href={GOOGLE_FORM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-gold bg-gold px-3 py-1 font-sans text-[11px] font-semibold text-maroon-ink transition-colors hover:bg-maroon hover:text-ivory"
                              >
                                <span>Apply</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-gold/20 bg-sandstone/20 px-6 py-3 text-center sm:text-left">
              <p className="font-sans text-[11px] text-maroon-ink/70">
                ✦ Higher monthly denominations also available in multiples of ₹1,000. (12 Months = 1
                month discount; 18 Months = 2 months discount).
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            INTERACTIVE BENEFIT & GOLD WEIGHT CALCULATOR
            ========================================================================= */}
        <div
          id="calculator"
          className="mt-16 md:mt-24 rounded-3xl border border-gold/40 bg-sandstone/30 p-6 shadow-sm sm:p-10 md:p-12"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Controls (6 cols) */}
            <div className="lg:col-span-6">
              <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                ✦ Interactive Maturity Estimator
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                Advance Plan Calculator
              </h2>
              <p className="mt-2 font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
                Calculate your exact returns, completion discount benefits, and estimated gold
                weight based on today's live 22K rate ({fmtCurrency(rate22k)}/g).
              </p>

              {/* Tenure Switcher */}
              <div className="mt-6">
                <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                  Select Plan Tenure
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCalcTenure(12)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      calcTenure === 12
                        ? "border-gold bg-maroon text-ivory shadow-md"
                        : "border-gold/30 bg-white text-maroon-ink hover:border-gold"
                    }`}
                  >
                    <div className="font-serif text-lg font-bold">12 Months Plan</div>
                    <div
                      className={`text-xs ${calcTenure === 12 ? "text-gold" : "text-emerald-700"}`}
                    >
                      +1 Month Discount Benefit
                    </div>
                  </button>

                  <button
                    onClick={() => setCalcTenure(18)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      calcTenure === 18
                        ? "border-gold bg-maroon text-ivory shadow-md"
                        : "border-gold/30 bg-white text-maroon-ink hover:border-gold"
                    }`}
                  >
                    <div className="font-serif text-lg font-bold">18 Months Plan</div>
                    <div
                      className={`text-xs ${calcTenure === 18 ? "text-gold" : "text-emerald-700"}`}
                    >
                      +2 Months Discount Benefit
                    </div>
                  </button>
                </div>
              </div>

              {/* Monthly Installment Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label className="font-sans text-xs font-semibold text-maroon-ink uppercase">
                    Monthly Installment Amount
                  </label>
                  <span className="font-serif text-2xl font-bold text-maroon">
                    {fmtCurrency(monthlyAmount)}
                  </span>
                </div>

                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={1000}
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                  className="mt-3 w-full accent-maroon"
                />

                {/* Preset Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {[1000, 2000, 5000, 10000, 15000, 25000, 50000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setMonthlyAmount(amt)}
                      className={`rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                        monthlyAmount === amt
                          ? "bg-maroon text-ivory shadow-sm"
                          : "border border-gold/40 bg-white text-maroon-ink hover:bg-sandstone"
                      }`}
                    >
                      {fmtCurrency(amt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Results Card (6 cols) */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div>
                    <span className="font-sans text-xs font-semibold text-maroon-ink/70 uppercase">
                      Maturity Overview ({calcTenure} Months Plan)
                    </span>
                    <h3 className="font-serif text-lg font-bold text-maroon">
                      {fmtCurrency(monthlyAmount)} / Month
                    </h3>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 font-sans text-[11px] font-bold text-emerald-800">
                    {calcTenure === 12 ? "+1 Month Free" : "+2 Months Free"}
                  </span>
                </div>

                <div className="mt-6 space-y-4 font-sans text-sm">
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/70">
                      Total Amount Received ({calcTenure} Months):
                    </span>
                    <span className="font-semibold text-maroon-ink">{fmtCurrency(totalPaid)}</span>
                  </div>

                  <div className="flex justify-between text-emerald-700">
                    <span className="font-medium">
                      Lalitha Completion Discount ({calcTenure === 12 ? "1 Month" : "2 Months"}):
                    </span>
                    <span className="font-bold">+{fmtCurrency(discountAmount)}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gold/20 pt-4">
                    <div>
                      <span className="block font-serif text-base font-semibold text-maroon">
                        Total Redemption Value:
                      </span>
                      <span className="text-[11px] text-maroon-ink/60">
                        (Accumulated Amount + Discount)
                      </span>
                    </div>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                      {fmtCurrency(redemptionValue)}
                    </span>
                  </div>

                  {/* Gold Weight Card */}
                  <div className="rounded-2xl border border-gold/30 bg-sandstone/40 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="block text-[11px] font-medium text-maroon-ink/70 uppercase">
                          Approx. 22K Gold Weight
                        </span>
                        <span className="text-[10px] text-maroon-ink/50">
                          (Calculated at live rate ₹{rate22k.toLocaleString("en-IN")}/g)
                        </span>
                      </div>
                      <span className="font-serif text-2xl font-bold text-gold-deep">
                        {approxGoldGrams} Grams
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Action CTAs */}
                <div className="mt-8 space-y-3">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold py-3.5 font-sans text-xs font-bold tracking-wider text-maroon-ink uppercase shadow-md transition-all hover:bg-maroon hover:text-ivory"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Apply for this Scheme Online</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Link
                      to="/payment"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      <span>Pay 1st Instalment</span>
                    </Link>

                    <a
                      href={`https://wa.me/918884144441?text=${encodeURIComponent(
                        `Hello Lalitha Jewellery Mart Mysore, I would like to join the Advance Purchase Plan (${calcTenure} Months, ₹${monthlyAmount}/month). Please assist me with enrolment.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 py-3 font-sans text-xs font-semibold tracking-wider text-emerald-800 uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                    >
                      <span>WhatsApp · 8884144441</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            WHY CHOOSE OUR ADVANCE PURCHASE PLAN (7 Key Features from Brochure)
            ========================================================================= */}
        <div className="mt-16 md:mt-24">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Key Advantages
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
              Why Choose Our Advance Purchase Plan?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
              Designed to give you absolute peace of mind, flexibility, and unmatched rewards on
              every rupee saved.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon font-serif text-base font-bold text-gold">
                  0{idx + 1}
                </div>
                <h3 className="mt-4 font-serif text-lg font-medium text-maroon">{item.title}</h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/75">
                  {item.desc}
                </p>
              </div>
            ))}

            {/* Feature 8: Mysore Heritage Guarantee */}
            <div className="rounded-2xl border border-gold bg-gradient-to-br from-sandstone/50 to-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold font-serif text-base font-bold text-maroon">
                ✦
              </div>
              <h3 className="mt-4 font-serif text-lg font-medium text-maroon">
                Trust & Legacy Since 1956
              </h3>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/75">
                Over 68 years of pure trust on Ashoka Road, Mysore. 100% BIS Hallmarked jewellery,
                transparent dealings, and personalized master artisan service.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            APPLICATION FORM SECTION & GOOGLE FORM LINK
            ========================================================================= */}
        <div
          id="application-form"
          className="mt-16 md:mt-24 rounded-3xl border border-gold/40 bg-white p-6 shadow-xl sm:p-10 md:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                Official Enrolment
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                Application Form & Online Registration
              </h2>
              <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80 sm:text-sm">
                Enrol seamlessly in minutes! Fill out our official online Google Application Form or
                download and print the physical application form to submit in person at our Mysore
                showroom.
              </p>

              {/* Form Fields Summary Preview */}
              <div className="mt-6 rounded-2xl border border-gold/20 bg-sandstone/30 p-5 font-sans text-xs">
                <h4 className="font-serif text-sm font-semibold text-maroon">
                  Fields in the Application Form:
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-maroon-ink/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Member Full Name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Father / Spouse Name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Residential Address</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Contact / Mobile Number</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Monthly Instalment Amount (₹)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Scheme Tenure (12 or 18 Months)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Average Rate Option (Yes / No)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>Member Signature / Confirmation</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-8 py-3.5 font-sans text-xs font-bold tracking-wider text-maroon-ink uppercase shadow-lg transition-all hover:bg-maroon hover:text-ivory"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open Online Google Application Form</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={SCHEME_PDF_URL}
                  download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-maroon/30 bg-sandstone px-6 py-3.5 font-sans text-xs font-semibold tracking-wider text-maroon transition-colors hover:bg-gold hover:text-maroon-ink"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Printable Form (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Form Card Mock Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border-2 border-gold/40 bg-sandstone/20 p-6 shadow-inner">
                <div className="text-center border-b border-gold/30 pb-4">
                  <h4 className="font-serif text-lg font-bold text-maroon">APPLICATION FORM</h4>
                  <p className="font-serif text-xs font-semibold text-gold-deep tracking-wider uppercase">
                    Lalitha Advance Payment Plan
                  </p>
                  <p className="font-sans text-[11px] text-maroon-ink/60 mt-1">
                    To, M/s. Lalitha Jewellery Mart, Mysore
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 font-sans text-xs text-maroon-ink/75">
                  <div className="flex justify-between border-b border-gold/15 py-1">
                    <span>Scheme Options:</span>
                    <span className="font-semibold text-maroon">12 Months / 18 Months</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/15 py-1">
                    <span>Average Rate Option:</span>
                    <span className="font-semibold text-maroon">Yes / No</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/15 py-1">
                    <span>Starting Installment:</span>
                    <span className="font-semibold text-maroon">₹1,000 to ₹50,000+</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/15 py-1">
                    <span>Payment Record Card:</span>
                    <span className="font-semibold text-emerald-700">Issued upon Enrolment</span>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-white p-4 text-center border border-gold/30">
                  <p className="font-sans text-xs font-medium text-maroon-ink">
                    Ready to start saving in gold?
                  </p>
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-maroon py-2.5 font-sans text-xs font-semibold text-ivory transition-colors hover:bg-gold hover:text-maroon-ink"
                  >
                    <span>Click Here to Fill Application Form</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            BANK TRANSFER & PAYMENT DETAILS (from Page 2 of Brochure)
            ========================================================================= */}
        <div className="mt-16 md:mt-24 rounded-3xl border border-gold/40 bg-sandstone/40 p-6 shadow-sm sm:p-10 md:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                Official Remittance
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                Bank Transfer & Payment Details
              </h2>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/75 sm:text-sm">
                Pay your monthly advance installments easily via direct Bank Transfer (NEFT/RTGS/IMPS),
                UPI, Post-Dated Cheques, or Cash at showroom.
              </p>

              {/* Bank Account Details Card */}
              <div className="mt-6 space-y-3 rounded-2xl border border-gold/30 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gold-deep" />
                    <span className="font-sans text-xs text-maroon-ink/70 uppercase">Bank Name</span>
                  </div>
                  <span className="font-sans text-sm font-bold text-maroon">HDFC Bank</span>
                </div>

                <div className="flex items-center justify-between border-b border-gold/20 py-2">
                  <div>
                    <span className="block font-sans text-[10px] text-maroon-ink/60 uppercase">
                      Account Number
                    </span>
                    <span className="font-mono text-sm font-bold text-maroon">99998197799994</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard("99998197799994", "acct")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/30 bg-sandstone px-3 py-1 font-sans text-xs font-medium text-maroon hover:bg-gold"
                  >
                    {copiedKey === "acct" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === "acct" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between border-b border-gold/20 py-2">
                  <div>
                    <span className="block font-sans text-[10px] text-maroon-ink/60 uppercase">
                      IFSC Code
                    </span>
                    <span className="font-mono text-sm font-bold text-maroon">HDFC0008105</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard("HDFC0008105", "ifsc")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/30 bg-sandstone px-3 py-1 font-sans text-xs font-medium text-maroon hover:bg-gold"
                  >
                    {copiedKey === "ifsc" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === "ifsc" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="block font-sans text-[10px] text-maroon-ink/60 uppercase">
                      UPI ID
                    </span>
                    <span className="font-mono text-sm font-bold text-maroon">Q63754562@ybl</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard("Q63754562@ybl", "upi")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/30 bg-sandstone px-3 py-1 font-sans text-xs font-medium text-maroon hover:bg-gold"
                  >
                    {copiedKey === "upi" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === "upi" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Payment Verification & WhatsApp note */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="rounded-2xl border border-gold/40 bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-maroon">
                  Payment Slip Verification & Support
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  Please share details of your payment / transfer on WhatsApp along with your
                  enrolment details and also email us for record.
                </p>

                <div className="mt-4 space-y-3">
                  <a
                    href="https://wa.me/918884144441"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-3 text-emerald-800 transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-white">
                      <Phone className="h-4 w-4 fill-current" />
                    </div>
                    <div>
                      <span className="block font-sans text-[10px] uppercase">
                        WhatsApp Payment Verification
                      </span>
                      <span className="font-sans text-sm font-bold">88841 44441</span>
                    </div>
                  </a>

                  <a
                    href="mailto:ljmmysore@gmail.com"
                    className="flex items-center gap-3 rounded-xl border border-gold/30 bg-sandstone/30 p-3 text-maroon transition-colors hover:bg-sandstone"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-maroon text-gold">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block font-sans text-[10px] text-maroon-ink/60 uppercase">
                        Official Scheme Email
                      </span>
                      <span className="font-sans text-sm font-semibold">ljmmysore@gmail.com</span>
                    </div>
                  </a>
                </div>

                <div className="mt-5 rounded-xl border border-gold/20 bg-sandstone/20 p-3 text-[11px] text-maroon-ink/75">
                  <p>
                    <strong>Showroom Address:</strong> #76/1, Ashoka Road, Mysore - 570001
                    <br />
                    <strong>Phones:</strong> +91-821-2442797, 2525891
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            OFFICIAL TERMS AND CONDITIONS (Exact rules from PDF)
            ========================================================================= */}
        <div className="mt-16 md:mt-24">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
              Transparency & Rules
            </span>
            <h2 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
              Terms & Conditions
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-sans text-xs font-light text-maroon-ink/75 sm:text-sm">
              Please read through the official terms governing the Lalitha Advance Purchase Plan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TERMS_AND_CONDITIONS.map((term, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold"
              >
                <div className="flex items-center gap-2 text-gold-deep">
                  <ShieldCheck className="h-4 w-4" />
                  <h3 className="font-serif text-base font-semibold text-maroon">{term.title}</h3>
                </div>
                <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/80">
                  {term.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            BOTTOM CALL TO ACTION
            ========================================================================= */}
        <div className="mt-16 md:mt-24 overflow-hidden rounded-3xl border border-gold bg-gradient-to-r from-maroon via-maroon-deep to-maroon p-8 text-center text-ivory shadow-2xl md:p-14">
          <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
            Start Today · Zero Financial Strain
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light sm:text-4xl md:text-5xl">
            Begin Your Advance Purchase Plan Now
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-xs font-light text-ivory/80 sm:text-sm">
            Join thousands of satisfied families in Mysore who plan their dream gold and diamond
            purchases systematically with Lalitha Jewellery Mart.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-8 py-3.5 font-sans text-xs font-bold tracking-wider text-maroon-ink uppercase shadow-lg transition-all hover:bg-white hover:text-maroon"
            >
              <FileText className="h-4 w-4" />
              <span>Fill Online Application Form</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={SCHEME_PDF_URL}
              download="Lalitha_Jewellery_Advance_Purchase_Plan.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-white/10 px-6 py-3.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase backdrop-blur-md transition-colors hover:bg-white/20"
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
