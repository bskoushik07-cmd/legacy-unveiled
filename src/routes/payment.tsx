import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageHeader } from "@/components/PageHeader";
import {
  QrCode,
  Copy,
  Check,
  Building2,
  Lock,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import paymentHeroImg from "@/assets/payment-hero.jpg";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "Official Payment & Remittance Portal — Lalitha Jewellery Mart" },
      {
        name: "description",
        content:
          "Pay securely via UPI QR Code, Google Pay, PhonePe, or direct NEFT/RTGS bank transfer for bullion orders and monthly gold savings schemes.",
      },
      { property: "og:title", content: "Official Payment & Remittance Portal — Lalitha Jewellery Mart" },
      {
        property: "og:description",
        content: "Scan UPI QR code or transfer directly to verified atelier bank accounts.",
      },
    ],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  const { settings } = useStoreSettings();
  const { payment } = settings;

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [orderSchemeNumber, setOrderSchemeNumber] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentPurpose, setPaymentPurpose] = useState(
    "Advance Purchase Plan Monthly Instalment (12 Months)",
  );

  const verificationNumber =
    payment.whatsappNumber &&
    payment.whatsappNumber !== "918884448400" &&
    payment.whatsappNumber !== "8884448400"
      ? payment.whatsappNumber.replace(/\D/g, "").replace(/^91/, "")
      : "8197799994";
  const whatsappNum = `91${verificationNumber}`;

  const handleWhatsAppVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `✦ *LALITHA JEWELLERY MART — PAYMENT / ADVANCE PURCHASE PLAN VERIFICATION*\n\n` +
        `• *Member / Customer Name:* ${customerName || "Valued Customer"}\n` +
        (orderSchemeNumber ? `• *Order / Scheme Number:* ${orderSchemeNumber}\n` : "") +
        `• *Plan / Purpose:* ${paymentPurpose}\n` +
        `• *Amount Paid:* ₹${paymentAmount || "—"}\n` +
        `• *Transaction Ref / UTR:* ${transactionRef || "—"}\n` +
        `• *Date:* ${new Date().toLocaleDateString("en-IN")}\n\n` +
        `Kindly verify my payment and issue the official confirmation. Thank you.`,
    );
    window.open(`https://wa.me/${whatsappNum}?text=${text}`, "_blank");
  };

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2500);
  };

  // Generic fallback QR code if admin has not uploaded a custom QR image yet
  const fallbackQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=${encodeURIComponent(
    payment.upiId,
  )}&pn=${encodeURIComponent(payment.accountName)}&cu=INR`;

  const activeQrCodeUrl = payment.qrCodeUrl || fallbackQrUrl;

  return (
    <div className="min-h-screen bg-ivory text-maroon-ink grain">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <PageHeader
        title="SECURE PAYMENT"
        highlightedTitle="PORTAL"
        subtitle="Instant UPI QR Code, Net Banking & RTGS/NEFT Transfers for Bullion, Jewellery, and Advance Purchase Plan Installments"
        backgroundImage={paymentHeroImg}
        imageOpacity="opacity-100"
      />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
        {/* Why Choose Our Advance Purchase Plan? */}
        <section className="mb-12 rounded-3xl border border-gold/40 bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EE] to-[#F5EFE0] p-6 shadow-sm transition-all sm:p-9">
          <div className="flex flex-col gap-4 border-b border-gold/25 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-sans text-[11px] font-bold tracking-widest text-gold-deep uppercase">
                ✦ Advance Purchase Plan Features ✦
              </span>
              <h2 className="mt-1 font-serif text-2xl font-light text-maroon sm:text-3xl">
                Why Choose Our Advance Purchase Plan?
              </h2>
            </div>
            <a
              href="/scheme"
              className="inline-flex self-start items-center gap-2 rounded-full border border-gold/60 bg-white/80 px-4 py-2 font-sans text-xs font-semibold text-maroon transition-all hover:bg-gold hover:text-maroon-ink sm:self-auto"
            >
              <span>View Plan Benefit Chart</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Wide Ready Collection / Custom-Made Jewellery :
                </strong>{" "}
                Choose from thousands of ready-to-wear pieces or design your jewellery to match your taste &amp; preferences.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Flexible Tenure :
                </strong>{" "}
                Opt for a 12-month or 18-month plan.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Affordable Installments :
                </strong>{" "}
                Start with as little as ₹1,000 per month (in multiples of ₹1,000).
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Option to Choose Average Rate Purchase :
                </strong>{" "}
                The gold rate is recorded each month when your instalment is paid, helping you protect against market fluctuations and rising gold prices.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Exclusive Discounts on Completion :
                </strong>{" "}
                On completion of full instalments of 12/18 months, you can redeem your accumulated amount plus discount to purchase Gold, Diamond Jewellery or silver articles. (See the Plan Benefit Chart for discount details)
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Flexible Payments :
                </strong>{" "}
                Instalment amounts can be paid anytime between the 1st and last day of each month, giving you complete flexibility.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Multiple Payment Options :
                </strong>{" "}
                UPI, NEFT, RTGS, Post-Dated Cheques, or Cash.
                <p className="mt-1 font-sans text-xs font-medium text-maroon-ink/75">
                  <span className="font-semibold text-maroon">Cash Payments:</span> Always collect a valid receipt.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <div className="font-sans text-xs leading-relaxed text-maroon-ink/85 sm:text-sm">
                <strong className="font-serif font-semibold text-maroon">
                  Post-Dated Cheques :
                </strong>{" "}
                In favour of Lalitha Jewellery Mart.
              </div>
            </li>
          </ul>
        </section>

        {/* Recommended Online Gateway: Qfix Portal */}
        <div className="mb-12 overflow-hidden rounded-3xl border-2 border-gold/60 bg-gradient-to-br from-maroon-deep via-maroon to-maroon-deep p-8 text-ivory shadow-2xl sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-gold/20 px-3 py-1 font-sans text-[10px] font-bold tracking-widest text-gold uppercase">
                  ✦ Direct Online Gateway
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-emerald-300">
                  Instant Confirmation
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-light text-ivory sm:text-4xl">
                Pay Online via <span className="italic text-gold-brush">Qfix Portal</span>
              </h2>
              <p className="mt-3 font-sans text-sm font-light leading-relaxed text-ivory/90">
                Use this Payments to pay to Lalitha Jewellery Mart.
              </p>
              <p className="mt-1 font-sans text-xs font-light leading-relaxed text-ivory/80">
                Instantly settle payments for Jewellery Purchase &amp; Advance payment for orders using NetBanking.
              </p>
              <p className="mt-2 font-sans text-xs font-light leading-relaxed text-ivory/80">
                After payments pls send a Screenshot to{" "}
                <a
                  href="https://wa.me/918884144441"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-gold underline decoration-gold/50 hover:text-white"
                >
                  8884144441
                </a>{" "}
                on WhatsApp for confirmation.
              </p>
              <div className="mt-3 space-y-1">
                <p className="font-sans text-xs font-semibold text-amber-300">
                  Note: Pay only through NetBanking
                </p>
                <p className="font-sans text-xs font-bold tracking-wider text-amber-300">
                  This link is NOT VALID FOR SCHEME PAYMENTS
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 font-sans text-xs text-gold">
                <span className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> 256-Bit SSL Encrypted
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" /> Net Banking
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" /> Direct Merchant Clearance
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={payment.onlinePortalUrl || "https://form.qfixonline.com/laithamart"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border-2 border-gold bg-gold px-8 py-4 font-sans text-xs font-bold tracking-[0.2em] text-maroon-ink uppercase shadow-xl transition-all duration-300 hover:bg-transparent hover:text-gold hover:shadow-gold/20"
              >
                <span>Proceed to Qfix Portal</span>
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Two-Column Payment Layout */}
        <div id="upi-qr-section" className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: QR Code & UPI (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-gold/30 bg-white p-8 shadow-xl">
              <div className="text-center">
                <span className="font-sans text-xs font-semibold tracking-wide text-gold-deep">
                  For Scheme Payments, Order Advances or for Purchases
                </span>
                <h2 className="mt-2 font-serif text-2xl font-light text-maroon sm:text-3xl">
                  Scan &amp; Pay via UPI
                </h2>
                <p className="mt-2 font-sans text-xs font-light text-maroon-ink/75">
                  Scan with Google Pay, PhonePe, Paytm, BHIM, or any banking app.
                </p>
              </div>

              {/* QR Code Container */}
              <div className="relative mx-auto mt-6 aspect-square max-w-[280px] overflow-hidden rounded-2xl border-2 border-gold/50 bg-sandstone/30 p-4 shadow-inner">
                <img
                  src={activeQrCodeUrl}
                  alt="Lalitha Jewellery Mart Official Payment QR Code"
                  className="h-full w-full object-contain rounded-xl"
                />
                <span className="pointer-events-none absolute inset-2 rounded-xl border border-gold/40" />
              </div>

              {/* UPI ID Pill with Copy */}
              <div className="mt-6 rounded-xl border border-gold/30 bg-sandstone/40 p-3.5">
                <span className="block font-sans text-[10px] font-semibold text-maroon-ink/60 uppercase tracking-wider">
                  Official UPI ID
                </span>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-maroon">
                    {payment.upiId}
                  </span>
                  <button
                    onClick={() => copyToClipboard(payment.upiId, "upi")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/50 bg-white px-3 py-1 font-sans text-[11px] font-medium text-maroon-ink transition-colors hover:bg-gold hover:text-maroon-ink"
                  >
                    {copiedField === "upi" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile Deep Link */}
              <div className="mt-4 text-center">
                <a
                  href={`upi://pay?pa=${encodeURIComponent(payment.upiId)}&pn=${encodeURIComponent(
                    payment.accountName,
                  )}&cu=INR`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow-md transition-colors hover:bg-maroon-deep md:hidden"
                >
                  <Smartphone className="h-4 w-4 text-gold" />
                  <span>Open in UPI App</span>
                </a>
              </div>

              {/* WhatsApp Notification Note & Direct Link */}
              <div className="mt-4 rounded-2xl border border-emerald-600/30 bg-emerald-50/60 p-4 text-center">
                <p className="font-sans text-xs leading-relaxed text-maroon-ink/90">
                  Please share details of transfer on WhatsApp{" "}
                  <a
                    href="https://wa.me/918884144441"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-700 underline decoration-emerald-500/50 hover:text-emerald-800"
                  >
                    8884144441
                  </a>
                  . Also share the payment UPI receipt in the chat.
                </p>
                <a
                  href="https://wa.me/918884144441?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20have%20completed%20a%20UPI%20transfer.%20Sharing%20my%20payment%20details%20and%20receipt%20here."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] py-2.5 font-sans text-xs font-bold text-white shadow-sm transition-all hover:bg-[#1EBE5D] hover:shadow"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>Share Receipt on WhatsApp (8884144441)</span>
                </a>
              </div>

              <div className="mt-6 border-t border-gold/20 pt-4 text-center">
                <span className="font-sans text-[10px] text-maroon-ink/60">
                  Beneficiary: {payment.accountName}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bank NEFT/RTGS & Verification (7 Cols) */}
          <div className="space-y-8 lg:col-span-7">
            {/* Bank Details Card */}
            <div className="rounded-3xl border border-gold/30 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-gold-deep" />
                  <div>
                    <h3 className="font-serif text-2xl font-light text-maroon">
                      Bank Transfer (NEFT / RTGS / IMPS)
                    </h3>
                    <p className="font-sans text-xs text-maroon-ink/70">
                      Recommended for high-value purchases, bullion bars, and advance bookings.
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-block rounded-full bg-sandstone px-3 py-1 font-sans text-[10px] font-semibold text-maroon uppercase">
                  Direct Bank Remittance
                </span>
              </div>

              <div className="mt-6 divide-y divide-gold/15">
                {/* Account Name */}
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <span className="font-sans text-[11px] text-maroon-ink/60 uppercase">
                      Account Name
                    </span>
                    <p className="font-serif text-base font-semibold text-maroon-ink">
                      {payment.accountName}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(payment.accountName, "name")}
                    className="rounded p-2 text-maroon-ink/60 hover:bg-sandstone hover:text-maroon"
                    title="Copy Account Name"
                  >
                    {copiedField === "name" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Bank Name & Branch */}
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <span className="font-sans text-[11px] text-maroon-ink/60 uppercase">
                      Bank & Branch
                    </span>
                    <p className="font-serif text-base font-semibold text-maroon-ink">
                      {payment.bankName} — {payment.branch}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(`${payment.bankName}, ${payment.branch}`, "bank")
                    }
                    className="rounded p-2 text-maroon-ink/60 hover:bg-sandstone hover:text-maroon"
                    title="Copy Bank"
                  >
                    {copiedField === "bank" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Account Number */}
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <span className="font-sans text-[11px] text-maroon-ink/60 uppercase">
                      Account Number
                    </span>
                    <p className="font-mono text-lg font-bold text-maroon">
                      {payment.accountNumber}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(payment.accountNumber, "acc")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/50 bg-sandstone/60 px-3 py-1.5 font-sans text-xs font-semibold text-maroon hover:bg-gold"
                  >
                    {copiedField === "acc" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Acc No</span>
                      </>
                    )}
                  </button>
                </div>

                {/* IFSC Code */}
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <span className="font-sans text-[11px] text-maroon-ink/60 uppercase">
                      IFSC Code
                    </span>
                    <p className="font-mono text-lg font-bold text-maroon">{payment.ifscCode}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(payment.ifscCode, "ifsc")}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/50 bg-sandstone/60 px-3 py-1.5 font-sans text-xs font-semibold text-maroon hover:bg-gold"
                  >
                    {copiedField === "ifsc" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy IFSC</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Account Type */}
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <span className="font-sans text-[11px] text-maroon-ink/60 uppercase">
                      Account Type
                    </span>
                    <p className="font-serif text-base font-semibold text-maroon-ink">
                      {(payment as any).accountType || "Current A/c"}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Notification Note & Direct Link for Bank Transfer */}
              <div className="mt-6 rounded-2xl border border-emerald-600/30 bg-emerald-50/60 p-4 text-center">
                <p className="font-sans text-xs leading-relaxed text-maroon-ink/90">
                  Please share details of transfer/transaction receipt on WhatsApp{" "}
                  <a
                    href="https://wa.me/918884144441"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-700 underline decoration-emerald-500/50 hover:text-emerald-800"
                  >
                    8884144441
                  </a>{" "}
                  along with the reason of payment in the same chat.
                </p>
                <a
                  href="https://wa.me/918884144441?text=Hello%20Lalitha%20Jewellery%20Mart%2C%20I%20have%20completed%20a%20Bank%20Transfer.%20Sharing%20my%20transaction%20receipt%20and%20payment%20details%20here."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] py-2.5 font-sans text-xs font-bold text-white shadow-sm transition-all hover:bg-[#1EBE5D] hover:shadow"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>Share Transfer Receipt on WhatsApp (8884144441)</span>
                </a>
              </div>

              {payment.instructions && (
                <div className="mt-6 rounded-xl border border-gold/30 bg-amber-50/50 p-4 text-xs text-maroon-ink/80">
                  <span className="font-semibold text-maroon">Important Note: </span>
                  {payment.instructions}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================================
            INSTANT RECEIPT & VERIFICATION VIA WHATSAPP
            ========================================================================= */}
        <div className="mt-14 md:mt-20">
          <div className="mx-auto max-w-3xl rounded-3xl border border-gold/40 bg-white p-6 shadow-md transition-all hover:border-gold sm:p-8">
            <div className="flex items-center gap-3.5 border-b border-gold/20 pb-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#25D366] ring-1 ring-emerald-200">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-light text-maroon sm:text-3xl">
                  Payment Verification via WhatsApp ({verificationNumber})
                </h3>
                <p className="mt-1 font-sans text-xs font-light text-maroon-ink/70 sm:text-sm">
                  After completing your payment, submit your transaction details below to receive an official confirmation, also mention the reason of payment in the same chat with your Order Number.
                </p>
              </div>
            </div>

            <form onSubmit={handleWhatsAppVerify} className="mt-6 space-y-4 sm:mt-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    Order / Scheme Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Order # or Scheme Passbook No."
                    value={orderSchemeNumber}
                    onChange={(e) => setOrderSchemeNumber(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    Amount Paid (₹)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 5000"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                    Transaction Reference / UTR Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="12-digit UTR or UPI Ref ID"
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink placeholder:text-maroon-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wider">
                  Payment Purpose
                </label>
                <select
                  value={paymentPurpose}
                  onChange={(e) => setPaymentPurpose(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gold/40 bg-sandstone/20 px-4 py-3 font-sans text-sm text-maroon-ink focus:border-gold focus:bg-white focus:outline-none"
                >
                  <option value="Advance Purchase Plan Monthly Instalment (12 Months)">
                    Advance Purchase Plan Monthly Instalment (12 Months)
                  </option>
                  <option value="Advance Purchase Plan Monthly Instalment (18 Months)">
                    Advance Purchase Plan Monthly Instalment (18 Months)
                  </option>
                  <option value="Advance Purchase Plan New Enrolment">
                    Advance Purchase Plan New Enrolment
                  </option>
                  <option value="Average Rate Option Monthly Payment">
                    Average Rate Option Monthly Payment
                  </option>
                  <option value="Gold Bullion / Coins Purchase">
                    Gold Bullion / Coins Purchase
                  </option>
                  <option value="Silver Articles / Utensils Purchase">
                    Silver Articles / Utensils Purchase
                  </option>
                  <option value="Bridal / Custom Jewellery Advance">
                    Bridal / Custom Jewellery Advance
                  </option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] py-3.5 font-sans text-xs font-bold tracking-widest text-white uppercase shadow-md transition-all hover:bg-[#1EBE5D] hover:shadow-lg"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>Send Confirmation to WhatsApp ({verificationNumber})</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
