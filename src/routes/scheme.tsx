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
  Coins,
  ShieldCheck,
  Calculator,
  ArrowRight,
  Gift,
  Clock,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
  MessageCircle,
} from "lucide-react";
import { fmtCurrency } from "@/components/LiveRatesTicker";

export const Route = createFileRoute("/scheme")({
  head: () => ({
    meta: [
      { title: "Gold Schemes & Swarna Nidhi — Lalitha Jewellers" },
      {
        name: "description",
        content:
          "Invest in the Lalitha Swarna Nidhi 11-Month Gold Scheme. Pay for 11 months, receive 1-month bonus, and enjoy zero making charges on pure 22K hallmark gold jewellery.",
      },
      { property: "og:title", content: "Gold Savings Schemes — Lalitha Jewellers" },
      {
        property: "og:description",
        content:
          "Save monthly in gold, get free bonus installment, and redeem in timeless heirloom jewellery.",
      },
    ],
  }),
  component: SchemePage,
});

const SCHEMES = [
  {
    id: "swarna-nidhi",
    badge: "Most Popular",
    title: "Lalitha Swarna Nidhi (11 Months)",
    subtitle: "Pay 11 Months · 1 Month Free Bonus",
    desc: "Deposit a fixed amount every month for 11 months. On maturity, Lalitha Jewellers contributes the 12th installment as a special bonus gift, with zero making charges up to 18%.",
    tenure: "11 Months + 1 Month Bonus",
    minAmount: "₹1,000 / month",
    bonus: "100% of 1 Monthly Installment",
    makingBenefit: "0% Wastage / Value Addition (up to 18%)",
    highlight: true,
  },
  {
    id: "dhanvarsha",
    badge: "Inflation Hedge",
    title: "Dhanvarsha Gold Accumulation",
    subtitle: "Daily/Monthly Gold Gram Locker",
    desc: "Convert your monthly savings into physical 22K gold grams at the prevailing live bullion rate on each payment day. Protects your purchase against market price surges.",
    tenure: "Flexible (6 to 24 Months)",
    minAmount: "₹2,000 / month",
    bonus: "Special Discount on Diamond Jewellery",
    makingBenefit: "Fixed Gold Weight Guarantee",
    highlight: false,
  },
  {
    id: "bridal-trousseau",
    badge: "Wedding Reserve",
    title: "Royal Bridal Trousseau Reserve",
    subtitle: "Advance Wedding Planning",
    desc: "An exclusive installment plan designed for upcoming marriages. Lock in master artisan crafting dates and receive custom design consultations with dedicated concierge service.",
    tenure: "12 to 18 Months",
    minAmount: "₹10,000 / month",
    bonus: "Free 925 Sterling Silver Puja Article",
    makingBenefit: "Dedicated Artisan Bench Priority",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "How does the Lalitha Swarna Nidhi 11-Month Scheme work?",
    a: "You pay an agreed fixed monthly installment (e.g. ₹5,000) for 11 consecutive months. At the end of the term, Lalitha Jewellers contributes a bonus installment of ₹5,000. You can then select pure 22K gold jewellery worth ₹60,000 with 0% making charges / VA up to 18%.",
  },
  {
    q: "How can I pay my monthly installments online?",
    a: "You can pay easily from home using our official Payment page via UPI QR code (Google Pay, PhonePe, Paytm) or NEFT/IMPS bank transfer, and instantly receive receipt verification on WhatsApp.",
  },
  {
    q: "Can I redeem the scheme for diamonds or silver articles?",
    a: "Yes! Swarna Nidhi can be redeemed against all 22K gold jewellery, VVS solitaire diamonds, and 925 sterling silver objects at any Lalitha Jewellers boutique.",
  },
  {
    q: "What documents are required to enroll in a scheme?",
    a: "A valid Government ID (Aadhaar Card or PAN Card) and your mobile number. Enrollment can be completed online in under 2 minutes.",
  },
];

function SchemePage() {
  const { settings } = useStoreSettings();
  const rate22k = settings.rates.gold22k.ratePerGram || 8016;

  // Calculator State
  const [monthlyAmount, setMonthlyAmount] = useState<number>(5000);

  const totalInvested = monthlyAmount * 11;
  const bonusBenefit = monthlyAmount; // 1 month bonus
  const maturityValue = totalInvested + bonusBenefit;
  const estimatedGrams = (maturityValue / rate22k).toFixed(2);
  const estimatedSavings = Math.round(maturityValue * 0.12); // ~12% average making charges saved

  return (
    <div className="min-h-screen bg-ivory text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <PageHeader
        title="Gold Savings Schemes"
        subtitle="Secure Your Family's Gold Legacy with Guaranteed Lalitha Bonus"
        tag="Atelier Wealth"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Gold Schemes", to: "/scheme" },
        ]}
      />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
        {/* Top Hero Banner */}
        <div className="rounded-3xl border border-gold/40 bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep p-8 text-ivory shadow-2xl md:p-12">
          <div className="max-w-3xl">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ Swarna Nidhi Gold Savings Plan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
              Pay for 11 Months.
              <br />
              <span className="italic text-gold-brush">We Pay the 12th Month Free.</span>
            </h2>
            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ivory/80">
              Gold has preserved family prosperity for four generations. With the Lalitha Swarna
              Nidhi plan, invest systematically every month, enjoy our 100% bonus month
              contribution, and purchase exquisite hallmark jewellery with zero making charges.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase transition-all hover:bg-transparent hover:text-gold shadow-md"
              >
                <Calculator className="h-4 w-4" />
                <span>Calculate My Returns</span>
              </a>
              <Link
                to="/payment"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-white/10"
              >
                <span>Pay Installment Online</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Scheme Cards Grid */}
        <div className="mt-16">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
              Curated Saving Plans
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
              Select the Scheme That Fits Your Goal
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {SCHEMES.map((s) => (
              <div
                key={s.id}
                className={`flex flex-col justify-between rounded-3xl border p-8 transition-all duration-300 ${
                  s.highlight
                    ? "border-gold bg-white ring-2 ring-gold/40 shadow-xl"
                    : "border-gold/30 bg-white/80 hover:shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-semibold text-maroon uppercase">
                      {s.badge}
                    </span>
                    {s.highlight && <Sparkles className="h-5 w-5 text-gold-deep" />}
                  </div>

                  <h4 className="mt-4 font-serif text-2xl font-medium text-maroon-ink">
                    {s.title}
                  </h4>
                  <p className="mt-1 font-sans text-xs font-semibold text-gold-deep uppercase">
                    {s.subtitle}
                  </p>
                  <p className="mt-3 font-sans text-xs font-light leading-relaxed text-maroon-ink/75">
                    {s.desc}
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-gold/20 pt-5 font-sans text-xs">
                    <div className="flex justify-between">
                      <span className="text-maroon-ink/60">Tenure:</span>
                      <span className="font-semibold text-maroon-ink">{s.tenure}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-maroon-ink/60">Starting From:</span>
                      <span className="font-semibold text-maroon-ink">{s.minAmount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-maroon-ink/60">Bonus Benefit:</span>
                      <span className="font-bold text-emerald-700">{s.bonus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-maroon-ink/60">Making Charges:</span>
                      <span className="font-semibold text-gold-deep">{s.makingBenefit}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-gold/20 pt-5">
                  <Link
                    to="/payment"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-semibold tracking-widest text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                  >
                    <span>Start This Scheme</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Scheme Maturity Calculator */}
        <div
          id="calculator"
          className="mt-20 rounded-3xl border border-gold/30 bg-sandstone/40 p-8 shadow-sm md:p-12"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Controls (6 cols) */}
            <div className="lg:col-span-6">
              <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                ✦ Interactive Maturity Estimator
              </span>
              <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
                Swarna Nidhi Scheme Calculator
              </h3>
              <p className="mt-2 font-sans text-xs font-light text-maroon-ink/75">
                Adjust your monthly installment to see total maturity value, Lalitha free bonus, and
                estimated gold weight based on today's live 22K rate ({fmtCurrency(rate22k)}/g).
              </p>

              {/* Monthly Installment Slider */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <label className="font-sans text-xs font-semibold text-maroon-ink uppercase">
                    Monthly Installment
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
                  {[2000, 5000, 10000, 15000, 25000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setMonthlyAmount(amt)}
                      className={`rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                        monthlyAmount === amt
                          ? "bg-maroon text-ivory"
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
              <div className="rounded-2xl border border-gold/40 bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <span className="font-sans text-xs font-semibold text-maroon-ink/70 uppercase">
                    Maturity Overview (11+1 Months)
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-sans text-[10px] font-bold text-emerald-800">
                    +1 Month Free
                  </span>
                </div>

                <div className="mt-6 space-y-4 font-sans text-sm">
                  <div className="flex justify-between">
                    <span className="text-maroon-ink/70">Your 11 Months Contribution:</span>
                    <span className="font-semibold text-maroon-ink">
                      {fmtCurrency(totalInvested)}
                    </span>
                  </div>

                  <div className="flex justify-between text-emerald-700">
                    <span className="font-medium">Lalitha 12th Month Bonus (100% Free):</span>
                    <span className="font-bold">+{fmtCurrency(bonusBenefit)}</span>
                  </div>

                  <div className="flex justify-between border-t border-gold/20 pt-4">
                    <span className="font-serif text-base font-semibold text-maroon">
                      Total Jewellery Value to Redeem:
                    </span>
                    <span className="font-serif text-2xl font-bold text-maroon">
                      {fmtCurrency(maturityValue)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl border border-gold/30 bg-sandstone/40 p-3">
                      <span className="block text-[10px] text-maroon-ink/60 uppercase">
                        Approx Gold Accumulated
                      </span>
                      <span className="font-serif text-lg font-bold text-gold-deep">
                        {estimatedGrams} Grams
                      </span>
                    </div>

                    <div className="rounded-xl border border-gold/30 bg-sandstone/40 p-3">
                      <span className="block text-[10px] text-maroon-ink/60 uppercase">
                        Estimated Wastage Savings
                      </span>
                      <span className="font-serif text-lg font-bold text-emerald-700">
                        ~{fmtCurrency(estimatedSavings)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-gold/20 pt-4">
                  <Link
                    to="/payment"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3.5 font-sans text-xs font-semibold tracking-widest text-ivory uppercase shadow-md transition-all hover:bg-gold hover:text-maroon-ink"
                  >
                    <span>Pay 1st Month Installment ({fmtCurrency(monthlyAmount)})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={`https://wa.me/918884448400?text=${encodeURIComponent(
                      `Hello Lalitha Jewellers, I would like to enroll in the Swarna Nidhi Gold Scheme with a monthly installment of ${fmtCurrency(monthlyAmount)}. Please assist me.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 py-3 font-sans text-xs font-semibold tracking-wider text-emerald-800 uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" />
                    <span>Inquire / Enroll on WhatsApp · 8884448400</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it Works Section */}
        <div className="mt-20">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
              Four Easy Steps
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light text-maroon sm:text-4xl">
              How Swarna Nidhi Works
            </h3>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Choose Installment",
                desc: "Select a comfortable monthly budget from ₹1,000 to ₹50,000.",
              },
              {
                step: "02",
                title: "Pay Monthly via UPI/Bank",
                desc: "Pay seamlessly every month through our official payment portal using QR code or Net Banking.",
              },
              {
                step: "03",
                title: "Earn 12th Month Free",
                desc: "Complete 11 installments and Lalitha Jewellers adds your 12th installment automatically.",
              },
              {
                step: "04",
                title: "Redeem Pure Jewellery",
                desc: "Select your dream gold, uncut polki, or solitaire jewellery with 0% making charges.",
              },
            ].map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-gold/30 bg-white p-6 shadow-sm transition-all hover:border-gold"
              >
                <span className="font-display text-2xl font-bold text-gold">{st.step}</span>
                <h4 className="mt-3 font-serif text-lg font-medium text-maroon">{st.title}</h4>
                <p className="mt-2 font-sans text-xs font-light text-maroon-ink/70">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center">
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
              Got Questions?
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light text-maroon">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="mt-8 space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-gold/30 bg-white p-6 shadow-sm">
                <h4 className="font-serif text-base font-semibold text-maroon flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 text-gold-deep shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="mt-2 pl-7 font-sans text-xs font-light leading-relaxed text-maroon-ink/75">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
