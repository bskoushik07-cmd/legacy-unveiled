import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import {
  StoreSettings,
  SECTION_DEFINITIONS,
  SectionImageConfig,
  CollectionItem,
  CollectionLayoutType,
  DEFAULT_COLLECTIONS,
} from "@/lib/types";
import {
  getSectionImage,
  getCollectionImage,
  DEFAULT_ASSETS,
} from "@/lib/assets-map";
import { uploadImageToSupabase } from "@/lib/supabase";
import {
  Lock,
  Unlock,
  Save,
  Sparkles,
  Image as ImageIcon,
  EyeOff,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Upload,
  Trash2,
  Link as LinkIcon,
  Filter,
  Loader2,
  QrCode,
  Building2,
  CreditCard,
  Plus,
  ArrowUp,
  ArrowDown,
  Edit3,
  Layers,
  LayoutGrid,
  X,
  ShieldCheck,
  Smartphone,
  KeyRound,
  Copy,
  Check,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";
import {
  verifyTOTP,
  getTotpUri,
  DEFAULT_TOTP_SECRET,
  MASTER_RECOVERY_KEY,
  OWNER_MASTER_PASSPHRASE,
  getTotpRemainingSeconds,
} from "@/lib/totp";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — Live Rates & Section Photos | Lalitha Jewellery Mart" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const DEFAULT_ADMIN_PIN = "LJM@26";

function AdminPage() {
  const { settings, updateSettings } = useStoreSettings();

  // Authentication State
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState<
    "sections" | "rates" | "collections" | "payment"
  >("sections");
  const [pageFilter, setPageFilter] = useState<string>("all");
  const [formData, setFormData] = useState<StoreSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  // Payment Vault Google Authenticator 2FA State
  const [isPaymentUnlocked, setIsPaymentUnlocked] = useState(false);
  const [totpCode, setTotpCode] = useState("");
  const [totpError, setTotpError] = useState("");
  const [totpVerifying, setTotpVerifying] = useState(false);
  const [showTotpSetup, setShowTotpSetup] = useState(false);
  const [totpCopied, setTotpCopied] = useState(false);
  const [totpSecondsLeft, setTotpSecondsLeft] = useState(getTotpRemainingSeconds());

  // Master Owner Passphrase Gate for revealing the pairing QR code
  const [showOwnerPairingPrompt, setShowOwnerPairingPrompt] = useState(false);
  const [ownerPassphraseInput, setOwnerPassphraseInput] = useState("");
  const [ownerPassphraseError, setOwnerPassphraseError] = useState("");
  const [isQrRevealed, setIsQrRevealed] = useState(false);

  const handleRevealQr = (e: React.FormEvent) => {
    e.preventDefault();
    const val = ownerPassphraseInput.trim();
    if (val === OWNER_MASTER_PASSPHRASE || val === MASTER_RECOVERY_KEY) {
      setIsQrRevealed(true);
      setShowOwnerPairingPrompt(false);
      setOwnerPassphraseError("");
      setOwnerPassphraseInput("");
    } else {
      setOwnerPassphraseError(
        "Invalid Master Owner Passphrase. Unauthorized staff cannot view pairing keys."
      );
    }
  };

  const handleHideQr = () => {
    setIsQrRevealed(false);
    setShowOwnerPairingPrompt(false);
    setOwnerPassphraseError("");
    setOwnerPassphraseInput("");
  };

  // Dynamic 30-second rollover countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTotpSecondsLeft(getTotpRemainingSeconds());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlockPayment = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = totpCode.trim();
    if (!clean) {
      setTotpError("Please enter the 6-digit Google Authenticator code.");
      return;
    }
    setTotpVerifying(true);
    setTotpError("");

    try {
      const isValid = await verifyTOTP(clean, DEFAULT_TOTP_SECRET);
      if (isValid) {
        setIsPaymentUnlocked(true);
        setTotpError("");
        setTotpCode("");
      } else {
        setTotpError("Incorrect verification code. Please check your Google Authenticator app and try again.");
      }
    } catch (err) {
      setTotpError("Verification failed. Please try again.");
    } finally {
      setTotpVerifying(false);
    }
  };

  const handleLockPayment = () => {
    setIsPaymentUnlocked(false);
    setTotpCode("");
    setTotpError("");
  };

  // Collections Layouts State
  const [isAddingLayout, setIsAddingLayout] = useState(false);
  const [editingLayoutId, setEditingLayoutId] = useState<string | null>(null);
  const [uploadingColImageId, setUploadingColImageId] = useState<string | null>(null);
  const [uploadingNewLayoutImage, setUploadingNewLayoutImage] = useState(false);
  const [layoutFormData, setLayoutFormData] = useState<Partial<CollectionItem>>({
    name: "",
    title: "",
    subtitle: "",
    detail: "",
    purity: "22K Pure Gold",
    craft: "Handcrafted Heritage",
    pieceCount: "12 Masterpieces",
    theme: "maroon",
    layoutType: "standard",
    badge: "New Edition",
    route: "/collections",
    imageUrl: "",
  });

  // Sync settings when loaded
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === DEFAULT_ADMIN_PIN) {
      setIsAuthenticated(true);
      setFormData(settings);
      setAuthError("");
    } else {
      setAuthError("Invalid admin password. Please try again.");
    }
  };

  const [uploadingSection, setUploadingSection] = useState<string | null>(null);

  // Section Photo Management Helpers
  const handleFileUpload = async (sectionId: string, file: File) => {
    try {
      setUploadingSection(sectionId);
      const url = await uploadImageToSupabase(file, sectionId);
      if (url) {
        setFormData((prev) => ({
          ...prev,
          sectionImages: {
            ...prev.sectionImages,
            [sectionId]: url,
          },
        }));
      }
    } finally {
      setUploadingSection(null);
    }
  };

  const handleUrlChange = (sectionId: string, url: string) => {
    setFormData((prev) => ({
      ...prev,
      sectionImages: {
        ...prev.sectionImages,
        [sectionId]: url.trim() === "" ? null : url,
      },
    }));
  };

  const [uploadingQr, setUploadingQr] = useState(false);

  const handleQrUpload = async (file: File) => {
    try {
      setUploadingQr(true);
      const url = await uploadImageToSupabase(file, "payment-qr");
      if (url) {
        setFormData((prev) => ({
          ...prev,
          payment: {
            ...prev.payment,
            qrCodeUrl: url,
          },
        }));
      }
    } finally {
      setUploadingQr(false);
    }
  };

  // Collection Layout Management Handlers
  const handleStartAddLayout = () => {
    setEditingLayoutId(null);
    setLayoutFormData({
      name: "New Collection",
      title: "The New Collection",
      subtitle: "Bespoke Fine Jewellery",
      detail: "Handcrafted in 22K pure gold with traditional artisanal techniques.",
      purity: "22K Pure Gold",
      craft: "Artisan Bench Craft",
      pieceCount: "12 Pieces",
      theme: "maroon",
      layoutType: "standard",
      badge: "New Arrival",
      route: "/collections",
      imageUrl: "",
    });
    setIsAddingLayout(true);
  };

  const handleStartEditLayout = (item: CollectionItem) => {
    setEditingLayoutId(item.id);
    const existingImg = getCollectionImage(item, settings.sectionImages);
    setLayoutFormData({
      ...item,
      imageUrl: item.imageUrl || existingImg || "",
    });
    setIsAddingLayout(true);
  };

  const handleSaveLayout = () => {
    const collections = formData.collections || DEFAULT_COLLECTIONS;
    if (editingLayoutId) {
      setFormData((prev) => ({
        ...prev,
        collections: (prev.collections || DEFAULT_COLLECTIONS).map((c) =>
          c.id === editingLayoutId
            ? ({
                ...c,
                ...layoutFormData,
              } as CollectionItem)
            : c,
        ),
      }));
    } else {
      const newItem: CollectionItem = {
        id: `col-${Date.now()}`,
        name: layoutFormData.name || "Collection",
        title: layoutFormData.title || "New Collection",
        subtitle: layoutFormData.subtitle || "Fine Jewellery",
        detail: layoutFormData.detail || "Handcrafted heritage pieces.",
        purity: layoutFormData.purity || "22K Pure Gold",
        craft: layoutFormData.craft || "Handmade",
        pieceCount: layoutFormData.pieceCount || "10 Pieces",
        theme: (layoutFormData.theme as any) || "maroon",
        layoutType: (layoutFormData.layoutType as CollectionLayoutType) || "standard",
        badge: layoutFormData.badge || undefined,
        route: layoutFormData.route || "/collections",
        imageUrl: layoutFormData.imageUrl || null,
        order: (collections.length || 0) + 1,
      };
      setFormData((prev) => ({
        ...prev,
        collections: [...(prev.collections || DEFAULT_COLLECTIONS), newItem],
      }));
    }
    setIsAddingLayout(false);
    setEditingLayoutId(null);
  };

  const handleDeleteLayout = (id: string) => {
    if (!confirm("Are you sure you want to remove this collection layout?")) return;
    setFormData((prev) => ({
      ...prev,
      collections: (prev.collections || DEFAULT_COLLECTIONS).filter((c) => c.id !== id),
    }));
  };

  const handleMoveLayout = (index: number, direction: "up" | "down") => {
    const list = [...(formData.collections || DEFAULT_COLLECTIONS)];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= list.length) return;

    const temp = list[index];
    list[index] = list[targetIndex];
    list[targetIndex] = temp;

    setFormData((prev) => ({
      ...prev,
      collections: list,
    }));
  };

  const handleLayoutTypeChange = (id: string, newType: CollectionLayoutType) => {
    setFormData((prev) => ({
      ...prev,
      collections: (prev.collections || DEFAULT_COLLECTIONS).map((c) =>
        c.id === id ? { ...c, layoutType: newType } : c,
      ),
    }));
  };

  const handleColImageUpload = async (file: File, id: string) => {
    try {
      setUploadingColImageId(id);
      const url = await uploadImageToSupabase(file, id);
      if (url) {
        setFormData((prev) => ({
          ...prev,
          collections: (prev.collections || DEFAULT_COLLECTIONS).map((c) =>
            c.id === id ? { ...c, imageUrl: url } : c,
          ),
        }));
      }
    } finally {
      setUploadingColImageId(null);
    }
  };

  const handleNewLayoutImageUpload = async (file: File) => {
    try {
      setUploadingNewLayoutImage(true);
      const url = await uploadImageToSupabase(file, `col-new-${Date.now()}`);
      if (url) {
        setLayoutFormData((prev) => ({
          ...prev,
          imageUrl: url,
        }));
      }
    } finally {
      setUploadingNewLayoutImage(false);
    }
  };

  const handleDeleteImage = (sectionId: string) => {
    setFormData((prev) => ({
      ...prev,
      sectionImages: {
        ...prev.sectionImages,
        [sectionId]: null, // explicitly deleted
      },
    }));
  };

  const handleResetImage = (sectionId: string) => {
    setFormData((prev) => {
      const copy = { ...prev.sectionImages };
      delete copy[sectionId];
      return {
        ...prev,
        sectionImages: copy,
      };
    });
  };

  const [goldBasis, setGoldBasis] = useState<"22k" | "24k">("22k");

  // Sync formData with settings when settings changes
  useEffect(() => {
    if (!saving) {
      setFormData(settings);
    }
  }, [settings]);

  // Single Gold Rate Price Option Handler
  const handleSingleGoldChange = (val: number, basis: "22k" | "24k" = goldBasis) => {
    if (isNaN(val) || val < 0) return;

    let rate24 = 0;
    let rate22 = 0;
    let rate18 = 0;

    if (basis === "22k") {
      rate22 = val;
      rate24 = Math.round((val * 99.9) / 91.6);
      rate18 = Math.round((val * 75.0) / 91.6);
    } else {
      rate24 = val;
      rate22 = Math.round((val * 91.6) / 99.9);
      rate18 = Math.round((val * 75.0) / 99.9);
    }

    setFormData((prev) => ({
      ...prev,
      rates: {
        ...prev.rates,
        gold24k: {
          ...prev.rates.gold24k,
          ratePerGram: rate24,
          ratePer10g: rate24 * 10,
        },
        gold22k: {
          ...prev.rates.gold22k,
          ratePerGram: rate22,
          ratePer10g: rate22 * 10,
        },
        gold18k: {
          ...prev.rates.gold18k,
          ratePerGram: rate18,
          ratePer10g: rate18 * 10,
        },
      },
    }));
  };

  // Single Silver Rate Price Option Handler
  const handleSingleSilverChange = (val: number) => {
    if (isNaN(val) || val < 0) return;
    const rate999 = val;
    const rate925 = Math.round((val * 92.5) / 99.9);

    setFormData((prev) => ({
      ...prev,
      rates: {
        ...prev.rates,
        silver999: {
          ...prev.rates.silver999,
          ratePerGram: rate999,
          ratePerKg: rate999 * 1000,
        },
        silver925: {
          ...prev.rates.silver925,
          ratePerGram: rate925,
          ratePerKg: rate925 * 1000,
        },
      },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedSuccess(false);
    const res = await updateSettings(formData);
    setSaving(false);
    if (res.success) {
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    }
  };

  // Filter sections by page
  const filteredSections = SECTION_DEFINITIONS.filter((sec) => {
    if (pageFilter === "all") return true;
    return sec.page.toLowerCase().includes(pageFilter.toLowerCase());
  });

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-maroon-ink px-4 text-ivory grain">
        <div className="w-full max-w-md rounded-2xl border border-gold/40 bg-maroon-deep/90 p-5 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col items-center text-center">
            <LogoMark tone="light" className="h-16 w-16" />
            <span className="mt-4 font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ House of Lalitha Jewellery Mart · Executive Portal
            </span>
            <h1 className="mt-2 font-serif text-3xl font-light text-ivory">Atelier Admin Access</h1>
            <p className="mt-2 font-sans text-xs font-light text-ivory/70">
              Enter your executive security passcode to update live bullion rates and section
              photos.
            </p>
          </div>

          <form onSubmit={handleAuth} className="mt-8 space-y-4">
            <div>
              <label className="block font-sans text-[11px] font-medium tracking-wider text-gold uppercase">
                Admin Security Password
              </label>
              <div className="relative mt-1.5">
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full rounded-xl border border-gold/40 bg-maroon-ink/80 px-4 py-3.5 pl-11 font-sans text-base sm:text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                />
                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gold/60" />
              </div>
            </div>

            {authError && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold py-3.5 font-sans text-[11px] font-semibold tracking-[0.3em] text-maroon-ink uppercase transition-all duration-300 hover:bg-transparent hover:text-gold"
            >
              <Unlock className="h-4 w-4" />
              <span>Unlock Admin Controls</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="font-sans text-[11px] text-ivory/50 transition-colors hover:text-gold"
            >
              ← Return to Main Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-maroon-ink grain">
      {/* Top Admin Header */}
      <header className="border-b border-gold/30 bg-maroon-ink px-4 sm:px-6 py-3.5 sm:py-4 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <LogoMark tone="light" className="h-9 w-9 sm:h-10 sm:w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-base sm:text-lg tracking-widest text-gold uppercase">
                  Lalitha Jewellery Mart Admin
                </h1>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-sans text-[9px] font-semibold text-emerald-400">
                  ● Live Connected
                </span>
              </div>
              <p className="font-sans text-[10px] text-ivory/60">
                Section Photo Manager &amp; Bullion Rates Controller
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/"
              target="_blank"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 font-sans text-[10px] font-medium tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
            >
              <span>View Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="min-h-[38px] rounded-full border border-ivory/20 px-4 py-2 font-sans text-[10px] text-ivory/70 transition-colors hover:border-rose-400 hover:text-rose-400"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Body */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-10">
        {/* Navigation Tabs & Actions */}
        <div className="flex flex-col justify-between gap-4 border-b border-gold/30 pb-5 sm:pb-6 lg:flex-row lg:items-center">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setActiveTab("sections")}
              className={`shrink-0 min-h-[40px] rounded-full px-4 sm:px-5 py-2 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "sections"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              📸 Section Photos &amp; Media
            </button>
            <button
              onClick={() => setActiveTab("rates")}
              className={`shrink-0 min-h-[40px] rounded-full px-4 sm:px-5 py-2 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "rates"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              🪙 Gold &amp; Silver Rates
            </button>
            <button
              onClick={() => setActiveTab("collections")}
              className={`shrink-0 min-h-[40px] rounded-full px-4 sm:px-5 py-2 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "collections"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              🎴 Collections &amp; Layouts
            </button>
            <button
              onClick={() => setActiveTab("payment")}
              className={`shrink-0 min-h-[40px] inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "payment"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              {isPaymentUnlocked ? (
                <Unlock className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-amber-500" />
              )}
              <span>Payment &amp; QR Code</span>
              {isPaymentUnlocked ? (
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                  Unlocked
                </span>
              ) : (
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] font-bold text-amber-700">
                  2FA
                </span>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {savedSuccess && (
              <span className="flex items-center justify-center gap-1.5 font-sans text-xs font-semibold text-emerald-700 animate-in fade-in">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Changes Saved &amp; Broadcast!</span>
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-maroon bg-maroon px-7 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Publishing..." : "Save & Publish"}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: SECTION BY SECTION PHOTO CMS */}
        {activeTab === "sections" && (
          <div className="mt-8 space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-gold-deep uppercase">
                  ✦ Section-by-Section Media Manager
                </span>
                <h2 className="mt-1 font-serif text-3xl font-light text-maroon">
                  Manage Photos for Every Section
                </h2>
                <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                  Upload custom photos, paste image links, or delete photos to remove image spaces
                  for specific sections.
                </p>
              </div>

              {/* Page Filter Pill Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-gold/30 bg-sandstone/40 p-1.5">
                {[
                  { id: "all", label: "All Pages" },
                  { id: "home", label: "Home" },
                  { id: "collections", label: "Collections" },
                  { id: "bridal", label: "Bridal" },
                  { id: "silver", label: "Silver" },
                  { id: "diamonds", label: "Diamonds" },
                  { id: "heritage", label: "Heritage" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setPageFilter(f.id)}
                    className={`rounded-full px-3.5 py-1 font-sans text-[11px] font-medium tracking-wide transition-colors ${
                      pageFilter === f.id
                        ? "bg-maroon text-ivory font-semibold shadow-sm"
                        : "text-maroon-ink/70 hover:text-maroon"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredSections.map((sec) => {
                const currentImg = getSectionImage(sec.id, formData.sectionImages);
                const isCustom = sec.id in (formData.sectionImages || {});
                const isDeleted = formData.sectionImages[sec.id] === null;

                return (
                  <div
                    key={sec.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                      isDeleted
                        ? "border-rose-300 bg-rose-50/40"
                        : isCustom
                          ? "border-gold bg-amber-50/30 ring-1 ring-gold/40 shadow-sm"
                          : "border-gold/30 bg-white shadow-sm"
                    }`}
                  >
                    <div>
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[9px] font-semibold text-maroon uppercase">
                            {sec.page}
                          </span>
                          <h3 className="mt-2 font-serif text-lg font-medium text-maroon-ink">
                            {sec.title}
                          </h3>
                        </div>
                        {isDeleted ? (
                          <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 font-sans text-[9px] font-bold text-rose-800 uppercase">
                            Photo Removed
                          </span>
                        ) : isCustom ? (
                          <span className="shrink-0 rounded-full bg-gold/20 px-2.5 py-0.5 font-sans text-[9px] font-bold text-gold-deep uppercase">
                            Custom Active
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[9px] font-medium text-maroon-ink/60 uppercase">
                            Default Stock
                          </span>
                        )}
                      </div>

                      <p className="mt-2 font-sans text-xs font-light text-maroon-ink/70">
                        {sec.description}
                      </p>

                      {/* Image Thumbnail Preview */}
                      <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-gold/30 bg-sandstone/50">
                        {currentImg ? (
                          <img
                            src={currentImg}
                            alt={sec.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center p-4 text-center text-maroon-ink/40">
                            <EyeOff className="h-8 w-8 text-rose-400" />
                            <span className="mt-2 font-sans text-xs font-semibold text-rose-700">
                              Image Space Collapsed
                            </span>
                            <span className="font-sans text-[10px] text-maroon-ink/60">
                              Section renders clean minimal typography
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Image URL Input */}
                      <div className="mt-4">
                        <label className="block font-sans text-[10px] font-semibold text-maroon-ink uppercase tracking-wider">
                          Image Web URL
                        </label>
                        <div className="relative mt-1">
                          <input
                            type="text"
                            placeholder="https://example.com/jewellery.jpg"
                            value={formData.sectionImages[sec.id] || ""}
                            onChange={(e) => handleUrlChange(sec.id, e.target.value)}
                            className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2 pl-8 font-sans text-xs text-maroon-ink placeholder:text-maroon-ink/30 focus:border-gold focus:outline-none"
                          />
                          <LinkIcon className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gold-deep" />
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 border-t border-gold/20 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* File Upload Button */}
                        <label
                          className={`flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gold/50 bg-sandstone px-3 py-2 font-sans text-[11px] font-semibold text-maroon uppercase transition-colors hover:bg-gold hover:text-maroon-ink ${
                            uploadingSection === sec.id ? "opacity-60 pointer-events-none" : ""
                          }`}
                        >
                          {uploadingSection === sec.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-gold-deep" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {uploadingSection === sec.id ? "Uploading..." : "Upload File"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingSection === sec.id}
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFileUpload(sec.id, file);
                            }}
                          />
                        </label>

                        {/* Delete Button */}
                        <button
                          type="button"
                          onClick={() => handleDeleteImage(sec.id)}
                          title="Delete photo to remove image space"
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 font-sans text-[11px] font-semibold text-rose-700 uppercase transition-colors hover:bg-rose-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>

                        {/* Reset Button */}
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => handleResetImage(sec.id)}
                            title="Reset to default original photo"
                            className="inline-flex items-center justify-center rounded-lg border border-gold/40 bg-white p-2 text-maroon-ink transition-colors hover:bg-sandstone"
                          >
                            <RotateCcw className="h-3.5 w-3.5 text-gold-deep" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: GOLD & SILVER RATES */}
        {activeTab === "rates" && (
          <div className="mt-8 space-y-8 animate-in fade-in duration-200">
            {/* Main Primary Single Rate Updater Card */}
            <div className="rounded-3xl border-2 border-gold/40 bg-white/90 p-8 shadow-xl backdrop-blur-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 sm:flex-row sm:items-center">
                <div>
                  <span className="font-sans text-[10px] font-bold tracking-[0.4em] text-gold-deep uppercase">
                    ✦ Executive Bullion Control
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-light text-maroon">
                    Daily Gold & Silver Rates
                  </h2>
                  <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                    Update the single Gold and Silver rate per gram. All Hallmark purities (22K, 24K, 18K), 10g weights, and 1kg silver benchmarks automatically sync across the entire website.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-7 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg disabled:opacity-50"
                  >
                    <Save className="h-4 w-4 text-gold" />
                    <span>{saving ? "Publishing..." : "Save & Broadcast"}</span>
                  </button>
                </div>
              </div>

              {/* Two Primary Single Input Boxes (Gold & Silver) */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                {/* 1. Single Gold Rate Input Box */}
                <div className="relative rounded-2xl border-2 border-gold/50 bg-gradient-to-br from-amber-50/50 via-white to-sandstone/30 p-6 shadow-sm ring-1 ring-gold/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/20 text-gold-deep font-bold text-sm">
                        🪙
                      </span>
                      <span className="font-sans text-xs font-bold tracking-wider text-maroon uppercase">
                        Today's Gold Rate (₹ / Gram)
                      </span>
                    </div>

                    {/* Gold Basis Toggle */}
                    <div className="flex items-center rounded-full border border-gold/30 bg-white/80 p-0.5 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setGoldBasis("22k")}
                        className={`rounded-full px-2.5 py-1 font-medium transition-all ${
                          goldBasis === "22k"
                            ? "bg-maroon text-ivory font-semibold shadow-xs"
                            : "text-maroon-ink/70 hover:text-maroon"
                        }`}
                      >
                        22K (Hallmark)
                      </button>
                      <button
                        type="button"
                        onClick={() => setGoldBasis("24k")}
                        className={`rounded-full px-2.5 py-1 font-medium transition-all ${
                          goldBasis === "24k"
                            ? "bg-maroon text-ivory font-semibold shadow-xs"
                            : "text-maroon-ink/70 hover:text-maroon"
                        }`}
                      >
                        24K (Pure)
                      </button>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-serif text-2xl font-light text-gold-deep">
                        ₹
                      </span>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={
                          goldBasis === "22k"
                            ? formData.rates.gold22k.ratePerGram || ""
                            : formData.rates.gold24k.ratePerGram || ""
                        }
                        onChange={(e) => handleSingleGoldChange(Number(e.target.value), goldBasis)}
                        placeholder="e.g. 8150"
                        className="w-full rounded-2xl border-2 border-gold/60 bg-white py-3.5 sm:py-4 pl-10 sm:pl-11 pr-20 sm:pr-24 font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-maroon focus:border-gold-deep focus:outline-none focus:ring-4 focus:ring-gold/20 shadow-inner"
                      />
                      <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 rounded-lg bg-sandstone px-2 sm:px-2.5 py-1 font-sans text-[11px] sm:text-xs font-semibold text-maroon-ink">
                        / 1 Gram
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[11px] text-maroon-ink/70 flex flex-wrap items-center justify-between gap-1">
                      <span>
                        Entering {goldBasis === "22k" ? "22K Hallmark standard rate" : "24K 99.9% pure rate"}
                      </span>
                      <span className="font-semibold text-gold-deep">
                        ≈ ₹{((goldBasis === "22k" ? formData.rates.gold22k.ratePerGram : formData.rates.gold24k.ratePerGram) * 10).toLocaleString("en-IN")} / 10g
                      </span>
                    </p>
                  </div>
                </div>

                {/* 2. Single Silver Rate Input Box */}
                <div className="relative rounded-2xl border-2 border-gold/50 bg-gradient-to-br from-slate-50/70 via-white to-sandstone/30 p-6 shadow-sm ring-1 ring-gold/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-bold text-sm">
                        🥈
                      </span>
                      <span className="font-sans text-xs font-bold tracking-wider text-maroon uppercase">
                        Today's Silver Rate (₹ / Gram)
                      </span>
                    </div>

                    <span className="rounded-full bg-slate-100 border border-slate-300/60 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-slate-700 uppercase">
                      Fine Silver (99.9%)
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-serif text-2xl font-light text-slate-500">
                        ₹
                      </span>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={formData.rates.silver999.ratePerGram || ""}
                        onChange={(e) => handleSingleSilverChange(Number(e.target.value))}
                        placeholder="e.g. 104"
                        className="w-full rounded-2xl border-2 border-slate-300 bg-white py-3.5 sm:py-4 pl-10 sm:pl-11 pr-20 sm:pr-24 font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-maroon focus:border-gold-deep focus:outline-none focus:ring-4 focus:ring-gold/20 shadow-inner"
                      />
                      <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 rounded-lg bg-sandstone px-2 sm:px-2.5 py-1 font-sans text-[11px] sm:text-xs font-semibold text-maroon-ink">
                        / 1 Gram
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[11px] text-maroon-ink/70 flex flex-wrap items-center justify-between gap-1">
                      <span>99.9% Fine Silver Bar Standard</span>
                      <span className="font-semibold text-slate-700">
                        ≈ ₹{(formData.rates.silver999.ratePerKg || formData.rates.silver999.ratePerGram * 1000).toLocaleString("en-IN")} / 1 Kg
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Synced Bullion Rates Matrix Preview */}
            <div className="rounded-3xl border border-gold/30 bg-white/90 p-5 sm:p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-2 border-b border-gold/20 pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-sans text-[10px] font-bold text-gold-deep uppercase tracking-widest">
                    ✦ Real-Time Live Preview
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-maroon">
                    Live Broadcast Preview Matrix
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-sans text-[10px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Auto-Synchronized Across All Pages</span>
                  </span>
                </div>
              </div>

              {/* 5 Real-Time Calculated Rate Cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {/* 22K Gold */}
                <div className="rounded-2xl border-2 border-gold/70 bg-gradient-to-b from-sandstone/60 to-amber-50/50 p-4 shadow-sm ring-1 ring-gold/40">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-maroon uppercase">
                      22K Hallmark
                    </span>
                    <span className="rounded-full bg-gold px-2 py-0.5 font-sans text-[9px] font-bold text-maroon-ink uppercase">
                      Bridal Gold
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-serif text-2xl font-bold text-maroon">
                      ₹{formData.rates.gold22k.ratePerGram.toLocaleString("en-IN")}
                      <span className="font-sans text-xs font-normal text-maroon-ink/60"> /g</span>
                    </div>
                    <div className="mt-1 font-sans text-xs text-maroon-ink/75">
                      ₹{(formData.rates.gold22k.ratePer10g || formData.rates.gold22k.ratePerGram * 10).toLocaleString("en-IN")} / 10g
                    </div>
                  </div>
                  <div className="mt-3 border-t border-gold/20 pt-2 text-[10px] text-maroon-ink/70">
                    Purity: 91.6% BIS Hallmark
                  </div>
                </div>

                {/* 24K Gold */}
                <div className="rounded-2xl border border-gold/40 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-maroon uppercase">
                      24K Pure Gold
                    </span>
                    <span className="rounded-full bg-sandstone px-2 py-0.5 font-sans text-[9px] font-medium text-maroon-ink/70">
                      99.9%
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-serif text-2xl font-bold text-maroon">
                      ₹{formData.rates.gold24k.ratePerGram.toLocaleString("en-IN")}
                      <span className="font-sans text-xs font-normal text-maroon-ink/60"> /g</span>
                    </div>
                    <div className="mt-1 font-sans text-xs text-maroon-ink/75">
                      ₹{(formData.rates.gold24k.ratePer10g || formData.rates.gold24k.ratePerGram * 10).toLocaleString("en-IN")} / 10g
                    </div>
                  </div>
                  <div className="mt-3 border-t border-gold/20 pt-2 text-[10px] text-maroon-ink/70">
                    Pure 99.9% Bullion
                  </div>
                </div>

                {/* 18K Gold */}
                <div className="rounded-2xl border border-gold/40 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-maroon uppercase">
                      18K Luxury Gold
                    </span>
                    <span className="rounded-full bg-sandstone px-2 py-0.5 font-sans text-[9px] font-medium text-maroon-ink/70">
                      75.0%
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-serif text-2xl font-bold text-maroon">
                      ₹{formData.rates.gold18k.ratePerGram.toLocaleString("en-IN")}
                      <span className="font-sans text-xs font-normal text-maroon-ink/60"> /g</span>
                    </div>
                    <div className="mt-1 font-sans text-xs text-maroon-ink/75">
                      ₹{(formData.rates.gold18k.ratePer10g || formData.rates.gold18k.ratePerGram * 10).toLocaleString("en-IN")} / 10g
                    </div>
                  </div>
                  <div className="mt-3 border-t border-gold/20 pt-2 text-[10px] text-maroon-ink/70">
                    Diamonds & Daily Wear
                  </div>
                </div>

                {/* Fine Silver 999 */}
                <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-slate-800 uppercase">
                      Fine Silver 999
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-sans text-[9px] font-medium text-slate-700">
                      99.9%
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-serif text-2xl font-bold text-slate-800">
                      ₹{formData.rates.silver999.ratePerGram.toLocaleString("en-IN")}
                      <span className="font-sans text-xs font-normal text-slate-500"> /g</span>
                    </div>
                    <div className="mt-1 font-sans text-xs text-slate-600">
                      ₹{(formData.rates.silver999.ratePerKg || formData.rates.silver999.ratePerGram * 1000).toLocaleString("en-IN")} / 1 Kg
                    </div>
                  </div>
                  <div className="mt-3 border-t border-slate-200 pt-2 text-[10px] text-slate-500">
                    Pure Bars & Puja Idols
                  </div>
                </div>

                {/* Sterling Silver 925 */}
                <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-slate-800 uppercase">
                      Sterling Silver 925
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-sans text-[9px] font-medium text-slate-700">
                      92.5%
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="font-serif text-2xl font-bold text-slate-800">
                      ₹{formData.rates.silver925.ratePerGram.toLocaleString("en-IN")}
                      <span className="font-sans text-xs font-normal text-slate-500"> /g</span>
                    </div>
                    <div className="mt-1 font-sans text-xs text-slate-600">
                      ₹{(formData.rates.silver925.ratePerKg || formData.rates.silver925.ratePerGram * 1000).toLocaleString("en-IN")} / 1 Kg
                    </div>
                  </div>
                  <div className="mt-3 border-t border-slate-200 pt-2 text-[10px] text-slate-500">
                    Articles & Ornaments
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LAYOUT TOGGLES */}
        {activeTab === "media" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-gold/30 bg-white/90 p-8 shadow-sm">
              <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                ✦ Master Media Controller
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-maroon">
                Site-Wide Image Spaces & Layout Visibility
              </h2>
              <p className="mt-2 max-w-2xl font-sans text-xs sm:text-sm font-light leading-relaxed text-maroon-ink/75">
                Toggle whether large photography spaces, editorial picture banners, and image slots
                are displayed or removed across all pages for an ultra-clean rate-centric /
                minimalist typography mode.
              </p>

              {/* Master Image Toggle Card */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div
                  onClick={() =>
                    setFormData({
                      ...formData,
                      display: {
                        ...formData.display,
                        showImages: true,
                        hideImagePanels: false,
                      },
                    })
                  }
                  className={`cursor-pointer rounded-2xl border p-6 transition-all ${
                    formData.display.showImages
                      ? "border-gold bg-maroon text-ivory shadow-lg ring-2 ring-gold/40"
                      : "border-gold/30 bg-sandstone/40 text-maroon-ink hover:bg-sandstone"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-medium">Visual Editorial Mode</h4>
                        <span className="font-sans text-[10px] tracking-wider uppercase opacity-75">
                          Full Photography Layout
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-gold px-3 py-1 font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      {formData.display.showImages ? "Active" : "Select"}
                    </span>
                  </div>
                  <p className="mt-4 font-sans text-xs font-light leading-relaxed opacity-80">
                    Displays high-resolution bridal photography, product showcase spotlights, and
                    editorial hero images.
                  </p>
                </div>

                <div
                  onClick={() =>
                    setFormData({
                      ...formData,
                      display: {
                        ...formData.display,
                        showImages: false,
                        hideImagePanels: true,
                      },
                    })
                  }
                  className={`cursor-pointer rounded-2xl border p-6 transition-all ${
                    !formData.display.showImages
                      ? "border-gold bg-maroon text-ivory shadow-lg ring-2 ring-gold/40"
                      : "border-gold/30 bg-sandstone/40 text-maroon-ink hover:bg-sandstone"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
                        <EyeOff className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-medium">Minimalist Clean Mode</h4>
                        <span className="font-sans text-[10px] tracking-wider uppercase opacity-75">
                          Remove All Image Spaces
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-gold px-3 py-1 font-sans text-[10px] font-semibold text-maroon-ink uppercase">
                      {!formData.display.showImages ? "Active" : "Select"}
                    </span>
                  </div>
                  <p className="mt-4 font-sans text-xs font-light leading-relaxed opacity-80">
                    Removes all heavy image spaces and banners, presenting an ultra-fast, clean
                    typography and live rate-focused layout.
                  </p>
                </div>
              </div>

              {/* Granular Toggles */}
              <div className="mt-8 divide-y divide-gold/20 rounded-xl border border-gold/30 bg-sandstone/30 p-6">
                <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wide">
                      Hide Editorial Split Photo Panels
                    </h4>
                    <p className="font-sans text-xs text-maroon-ink/70">
                      Collapse the large right/left photo panels in Bridal and Silver sections into
                      compact typography.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.display.hideImagePanels}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        display: {
                          ...formData.display,
                          hideImagePanels: e.target.checked,
                        },
                      })
                    }
                    className="h-5 w-5 accent-gold"
                  />
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wide">
                      Compact Card Grids
                    </h4>
                    <p className="font-sans text-xs text-maroon-ink/70">
                      Display collections and categories in space-efficient structured cards.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.display.compactCardsMode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        display: {
                          ...formData.display,
                          compactCardsMode: e.target.checked,
                        },
                      })
                    }
                    className="h-5 w-5 accent-gold"
                  />
                </div>

                <div className="flex items-center justify-between py-4 last:pb-0">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-maroon-ink uppercase tracking-wide">
                      Live Rates Ticker on All Pages
                    </h4>
                    <p className="font-sans text-xs text-maroon-ink/70">
                      Show the live bullion ticker on every page header.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.display.showTickerOnAllPages}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        display: {
                          ...formData.display,
                          showTickerOnAllPages: e.target.checked,
                        },
                      })
                    }
                    className="h-5 w-5 accent-gold"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COLLECTIONS & DYNAMIC LAYOUTS CMS */}
        {activeTab === "collections" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-gold/30 bg-white p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 sm:flex-row sm:items-center">
                <div>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                    ✦ Boutique Catalogue Management
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-light text-maroon">
                    Collections & Dynamic Layouts Manager
                  </h2>
                  <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                    Add new collection cards, change layout styles (Featured Wide, Split Reversed,
                    Atelier Spotlight, Minimal, Standard), and arrange display order. All data is
                    persisted in Supabase.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleStartAddLayout}
                    className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-5 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow transition-all hover:bg-maroon-deep hover:shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add New Collection Layout</span>
                  </button>
                  <Link
                    to="/collections"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-sandstone px-4 py-2.5 font-sans text-xs font-semibold text-maroon uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                  >
                    <span>Preview /collections</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Add / Edit Layout Modal Dialog Overlay */}
              {isAddingLayout && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in duration-200"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) {
                      setIsAddingLayout(false);
                      setEditingLayoutId(null);
                    }
                  }}
                >
                  <div className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-gold/70 bg-ivory p-4 text-maroon-ink shadow-2xl sm:p-8 animate-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between border-b border-gold/30 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sandstone">
                          <Layers className="h-5 w-5 text-maroon" />
                        </div>
                        <div>
                          <span className="font-sans text-[10px] font-bold text-gold-deep uppercase tracking-widest">
                            {editingLayoutId ? "Editing Active Item" : "New Addition"}
                          </span>
                          <h3 className="font-serif text-2xl font-medium text-maroon">
                            {editingLayoutId
                              ? `Edit: ${layoutFormData.title || "Collection Layout"}`
                              : "Configure New Collection Layout"}
                          </h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingLayout(false);
                          setEditingLayoutId(null);
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-maroon-ink hover:bg-sandstone"
                        title="Close Modal"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-6 space-y-6">
                      {/* Visual Layout Style Selector */}
                      <div>
                        <label className="block font-sans text-xs font-bold text-maroon uppercase tracking-wider">
                          1. Choose Layout Style for this Collection
                        </label>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                          {[
                            {
                              type: "standard",
                              title: "Standard Card",
                              desc: "Balanced 2-col editorial card with craft specs",
                            },
                            {
                              type: "featured-wide",
                              title: "Featured Wide",
                              desc: "Panoramic full-width royal showcase banner",
                            },
                            {
                              type: "split-reversed",
                              title: "Split Reversed",
                              desc: "Photo left & story right for alternating rhythm",
                            },
                            {
                              type: "atelier-spotlight",
                              title: "Atelier Spotlight",
                              desc: "Obsidian maroon frame with radiant gold glow",
                            },
                            {
                              type: "minimal-card",
                              title: "Minimal Tile",
                              desc: "Clean compact high-jewelry grid tile",
                            },
                          ].map((style) => (
                            <button
                              key={style.type}
                              type="button"
                              onClick={() =>
                                setLayoutFormData({
                                  ...layoutFormData,
                                  layoutType: style.type as CollectionLayoutType,
                                })
                              }
                              className={`flex flex-col text-left rounded-xl border p-3.5 transition-all ${
                                layoutFormData.layoutType === style.type
                                  ? "border-gold bg-white ring-2 ring-gold/40 shadow-md"
                                  : "border-gold/30 bg-white/60 hover:bg-white hover:border-gold/60"
                              }`}
                            >
                              <span className="font-serif text-sm font-semibold text-maroon">
                                {style.title}
                              </span>
                              <span className="mt-1 font-sans text-[10px] text-maroon-ink/70 leading-relaxed">
                                {style.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Metadata Fields */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Collection Name (Category)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Bridal Kundan"
                            value={layoutFormData.name || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, name: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Display Heading (Title)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. The Bridal Kundan"
                            value={layoutFormData.title || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, title: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-serif text-sm font-semibold text-maroon focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Subtitle / Tagline
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Royal Uncut Polki & Emeralds"
                            value={layoutFormData.subtitle || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, subtitle: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Description / Story Detail
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Describe the craft, history, and aesthetic inspiration..."
                          value={layoutFormData.detail || ""}
                          onChange={(e) =>
                            setLayoutFormData({ ...layoutFormData, detail: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Gold Purity
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. 22K Pure Gold"
                            value={layoutFormData.purity || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, purity: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Craft Technique
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Hand-Foiled Polki"
                            value={layoutFormData.craft || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, craft: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Piece Count / Specs
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. 24 Masterpieces"
                            value={layoutFormData.pieceCount || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, pieceCount: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Badge (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Heirloom Edition"
                            value={layoutFormData.badge || ""}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, badge: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Theme Color
                          </label>
                          <select
                            value={layoutFormData.theme || "maroon"}
                            onChange={(e) =>
                              setLayoutFormData({
                                ...layoutFormData,
                                theme: e.target.value as any,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          >
                            <option value="maroon">Royal Maroon</option>
                            <option value="ivory">Ivory Pearl</option>
                            <option value="sandstone">Warm Sandstone</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                            Action Destination Link
                          </label>
                          <input
                            type="text"
                            placeholder="/collections or /scheme"
                            value={layoutFormData.route || "/collections"}
                            onChange={(e) =>
                              setLayoutFormData({ ...layoutFormData, route: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>

                        {/* Direct Upload & Image URL Selector */}
                        <div className="space-y-2">
                          <label className="block font-sans text-xs font-bold text-maroon uppercase tracking-wider">
                            Photo / Image (Upload from System or URL)
                          </label>

                          {/* Direct Upload from System Button */}
                          <label
                            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold bg-gold px-4 py-2.5 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase shadow transition-all hover:bg-gold-deep hover:text-white ${
                              uploadingNewLayoutImage ? "opacity-50 pointer-events-none" : ""
                            }`}
                          >
                            {uploadingNewLayoutImage ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Upload className="h-4 w-4" />
                            )}
                            <span>
                              {uploadingNewLayoutImage
                                ? "Uploading from System..."
                                : "📁 Upload Directly from System"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingNewLayoutImage}
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleNewLayoutImageUpload(file);
                              }}
                            />
                          </label>

                          {/* Direct URL input fallback */}
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Or paste direct image URL (https://...)"
                              value={layoutFormData.imageUrl || ""}
                              onChange={(e) =>
                                setLayoutFormData({ ...layoutFormData, imageUrl: e.target.value })
                              }
                              className="w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                            />
                          </div>

                          {/* Image Preview if uploaded/provided */}
                          {layoutFormData.imageUrl && (
                            <div className="flex items-center gap-3 rounded-xl border border-gold/30 bg-white p-2.5">
                              <img
                                src={layoutFormData.imageUrl}
                                alt="Layout Preview"
                                className="h-12 w-14 rounded-lg object-cover border border-gold/30"
                              />
                              <div className="flex-1 overflow-hidden">
                                <span className="block text-[10px] font-bold text-emerald-700 uppercase">
                                  ✓ Photo Ready
                                </span>
                                <span className="block truncate text-[10px] text-maroon-ink/60 font-mono">
                                  {layoutFormData.imageUrl}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setLayoutFormData({ ...layoutFormData, imageUrl: "" })
                                }
                                className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-600 hover:text-white"
                                title="Remove Photo"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3 border-t border-gold/20 pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingLayout(false);
                            setEditingLayoutId(null);
                          }}
                          className="min-h-[44px] rounded-full border border-gold/40 px-6 py-2.5 font-sans text-xs font-semibold text-maroon-ink hover:bg-sandstone"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveLayout}
                          className="min-h-[44px] rounded-full border border-maroon bg-maroon px-8 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow hover:bg-maroon-deep"
                        >
                          {editingLayoutId ? "Update Layout" : "Add Layout to Collections"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Active Collections List */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                  <span className="font-sans text-xs font-bold text-maroon uppercase tracking-wider">
                    Active Collection Layouts (
                    {(formData.collections || DEFAULT_COLLECTIONS).length} Total)
                  </span>
                  <span className="font-sans text-[10px] text-maroon-ink/60">
                    Use Up/Down arrows to reorder · Change styles on the fly
                  </span>
                </div>

                <div className="divide-y divide-gold/15">
                  {(formData.collections || DEFAULT_COLLECTIONS).map((item, idx) => {
                    const imgSrc = getCollectionImage(item, settings.sectionImages);
                    const isUploading = uploadingColImageId === item.id;

                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between gap-4 py-4 transition-colors hover:bg-sandstone/20 sm:flex-row sm:items-center"
                      >
                        {/* Left: Thumbnail & Info */}
                        <div className="flex items-center gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sandstone font-mono text-xs font-bold text-maroon">
                            {idx + 1}
                          </span>

                          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-gold/30 bg-sandstone">
                            {imgSrc ? (
                              <img
                                src={imgSrc}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-xs text-maroon-ink/40">
                                No Img
                              </div>
                            )}
                            {isUploading && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <Loader2 className="h-4 w-4 animate-spin text-white" />
                              </div>
                            )}
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-serif text-lg font-semibold text-maroon">
                                {item.title}
                              </h4>
                              {item.badge && (
                                <span className="rounded-full bg-gold/20 px-2 py-0.5 font-sans text-[9px] font-bold text-gold-deep uppercase">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="font-sans text-xs text-maroon-ink/70">
                              {item.subtitle} · <span className="font-medium">{item.purity}</span>
                            </p>
                          </div>
                        </div>

                        {/* Right: Layout Switcher & Action Controls */}
                        <div className="flex flex-wrap items-center gap-2 sm:self-center">
                          {/* Layout Style Dropdown */}
                          <div className="flex items-center gap-1.5 rounded-lg border border-gold/40 bg-white px-2.5 py-1 text-xs">
                            <LayoutGrid className="h-3.5 w-3.5 text-gold-deep" />
                            <select
                              value={item.layoutType || "standard"}
                              onChange={(e) =>
                                handleLayoutTypeChange(
                                  item.id,
                                  e.target.value as CollectionLayoutType,
                                )
                              }
                              className="font-sans text-xs font-medium text-maroon bg-transparent focus:outline-none"
                            >
                              <option value="standard">Standard Card</option>
                              <option value="featured-wide">Featured Wide Banner</option>
                              <option value="split-reversed">Split Reversed</option>
                              <option value="atelier-spotlight">Atelier Spotlight</option>
                              <option value="minimal-card">Minimal Tile</option>
                            </select>
                          </div>

                          {/* Upload Photo Button */}
                          <label
                            className="cursor-pointer rounded-lg border border-gold/40 bg-white p-2 text-maroon-ink/70 hover:border-gold hover:text-maroon"
                            title="Upload New Photo for this Layout"
                          >
                            <Upload className="h-4 w-4" />
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleColImageUpload(file, item.id);
                              }}
                            />
                          </label>

                          {/* Reorder Up */}
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveLayout(idx, "up")}
                            className="rounded-lg border border-gold/40 bg-white p-2 text-maroon-ink/70 hover:border-gold hover:text-maroon disabled:opacity-30"
                            title="Move Up"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>

                          {/* Reorder Down */}
                          <button
                            type="button"
                            disabled={
                              idx === (formData.collections || DEFAULT_COLLECTIONS).length - 1
                            }
                            onClick={() => handleMoveLayout(idx, "down")}
                            className="rounded-lg border border-gold/40 bg-white p-2 text-maroon-ink/70 hover:border-gold hover:text-maroon disabled:opacity-30"
                            title="Move Down"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>

                          {/* Edit Details */}
                          <button
                            type="button"
                            onClick={() => handleStartEditLayout(item)}
                            className="rounded-lg border border-gold/40 bg-white p-2 text-maroon-ink/70 hover:border-gold hover:text-maroon"
                            title="Edit Details"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>

                          {/* Delete Layout */}
                          <button
                            type="button"
                            onClick={() => handleDeleteLayout(item.id)}
                            className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-600 hover:bg-rose-600 hover:text-white"
                            title="Remove Layout"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PAYMENT & QR CODE CMS (PROTECTED BY GOOGLE AUTHENTICATOR) */}
        {activeTab === "payment" &&
          (!isPaymentUnlocked ? (
            <div className="mt-8 mx-auto max-w-2xl">
              <div className="rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-white via-sandstone/30 to-white p-8 sm:p-10 shadow-xl text-center">
                {/* Shield Badge */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon to-maroon-deep text-gold shadow-lg ring-4 ring-gold/20">
                  <ShieldCheck className="h-8 w-8" />
                </div>

                <span className="mt-5 inline-block font-sans text-[10px] font-bold tracking-[0.35em] text-gold-deep uppercase">
                  ✦ EXECUTIVE FINANCIAL VAULT SECURITY ✦
                </span>

                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-maroon">
                  Google Authenticator Verification
                </h2>

                <p className="mt-2 text-xs sm:text-sm font-sans font-light text-maroon-ink/80 leading-relaxed max-w-lg mx-auto">
                  Bank remittance details, beneficiary accounts, UPI IDs, and official payment QR codes are strictly protected. Enter the dynamic 6-digit verification code from your <strong>Google Authenticator</strong> app to unlock this section.
                </p>

                {/* 6-Digit TOTP Input Form */}
                <form onSubmit={handleUnlockPayment} className="mt-8 max-w-sm mx-auto">
                  <div>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      value={totpCode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\s+/g, "");
                        setTotpCode(val);
                        if (totpError) setTotpError("");
                        if (/^\d{6}$/.test(val)) {
                          setTimeout(() => {
                            verifyTOTP(val, DEFAULT_TOTP_SECRET).then((ok) => {
                              if (ok) {
                                setIsPaymentUnlocked(true);
                                setTotpCode("");
                                setTotpError("");
                              } else {
                                setTotpError("Incorrect 6-digit code. Check your Google Authenticator app and try again.");
                              }
                            });
                          }, 150);
                        }
                      }}
                      placeholder="0 0 0 0 0 0"
                      maxLength={16}
                      className="w-full text-center rounded-2xl border-2 border-gold/60 bg-white py-4 px-4 font-mono text-2xl font-bold tracking-[0.35em] text-maroon placeholder:text-maroon/20 focus:border-maroon focus:ring-4 focus:ring-gold/20 focus:outline-none shadow-inner"
                      autoFocus
                    />
                  </div>

                  {/* Timer rolling indicator */}
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs font-sans text-maroon-ink/70">
                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Next code in <strong className="font-mono text-maroon font-semibold">{totpSecondsLeft}s</strong></span>
                  </div>

                  {totpError && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-400 bg-rose-50 p-3 text-xs text-rose-800 text-left">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      <span>{totpError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={totpVerifying || !totpCode.trim()}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full border border-maroon bg-maroon py-3.5 font-sans text-xs font-bold tracking-widest text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg disabled:opacity-50"
                  >
                    {totpVerifying ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold" />
                        <span>Verifying Code...</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="h-4 w-4 text-gold" />
                        <span>Unlock Payment & QR Vault</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Executive Master Pairing Protection */}
                <div className="mt-8 border-t border-gold/30 pt-6">
                  {!isQrRevealed ? (
                    <div>
                      {!showOwnerPairingPrompt ? (
                        <button
                          type="button"
                          onClick={() => setShowOwnerPairingPrompt(true)}
                          className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-gold-deep hover:text-maroon transition-colors"
                        >
                          <KeyRound className="h-4 w-4" />
                          <span>Executive Owner Device Setup / Re-Pairing (Protected)</span>
                        </button>
                      ) : (
                        <form
                          onSubmit={handleRevealQr}
                          className="mt-3 rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-left shadow-sm animate-in fade-in"
                        >
                          <div className="flex items-center justify-between border-b border-amber-200 pb-2.5">
                            <div className="flex items-center gap-2 text-amber-950 font-bold text-xs">
                              <ShieldCheck className="h-4 w-4 text-amber-700" />
                              <span>Master Owner Authorization Required</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setShowOwnerPairingPrompt(false);
                                setOwnerPassphraseError("");
                              }}
                              className="text-amber-800 hover:text-amber-950 text-xs"
                            >
                              ✕ Cancel
                            </button>
                          </div>

                          <p className="mt-2.5 text-xs text-amber-900 leading-relaxed">
                            To ensure employees or non-executive staff cannot scan the Google Authenticator QR code, enter the <strong>Master Owner Passphrase</strong> to reveal the pairing key:
                          </p>

                          <div className="mt-3 flex flex-col sm:flex-row gap-2">
                            <input
                              type="password"
                              placeholder="Enter Master Owner Passphrase"
                              value={ownerPassphraseInput}
                              onChange={(e) => setOwnerPassphraseInput(e.target.value)}
                              className="flex-1 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-xs text-maroon font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
                              autoFocus
                            />
                            <button
                              type="submit"
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon px-5 py-2.5 font-sans text-xs font-bold text-ivory hover:bg-maroon-deep transition-colors shadow-sm"
                            >
                              <KeyRound className="h-3.5 w-3.5 text-gold" />
                              <span>Reveal QR Code</span>
                            </button>
                          </div>

                          {ownerPassphraseError && (
                            <p className="mt-2 text-xs font-semibold text-rose-700">
                              {ownerPassphraseError}
                            </p>
                          )}
                        </form>
                      )}
                    </div>
                  ) : (
                    /* QR Code Revealed Only After Master Owner Verification */
                    <div className="mt-4 rounded-2xl border-2 border-emerald-500/50 bg-white p-6 text-left shadow-md animate-in fade-in">
                      <div className="flex items-center justify-between border-b border-gold/30 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-5 w-5 text-emerald-600" />
                          <h4 className="font-serif text-base font-semibold text-maroon">
                            Official Executive Pairing QR Code
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={handleHideQr}
                          className="inline-flex items-center gap-1 rounded-full bg-maroon px-3 py-1 font-sans text-[11px] font-semibold text-ivory hover:bg-maroon-deep transition-colors shadow-xs"
                        >
                          <Lock className="h-3 w-3" />
                          <span>Lock &amp; Hide QR Code</span>
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        {/* QR Image */}
                        <div className="shrink-0 p-3 bg-white rounded-2xl border-2 border-gold/40 shadow-sm text-center">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(
                              getTotpUri(DEFAULT_TOTP_SECRET)
                            )}`}
                            alt="Google Authenticator QR Code"
                            className="h-44 w-44 rounded-lg object-contain"
                          />
                          <span className="mt-2 block font-sans text-[10px] font-bold tracking-wider uppercase text-maroon">
                            ✦ Official Owner Key ✦
                          </span>
                        </div>

                        {/* Setup Instructions */}
                        <div className="space-y-3 font-sans text-xs text-maroon-ink/80">
                          <div>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-gold-deep">
                              Official Registered Identity
                            </span>
                            <p className="font-semibold text-maroon text-sm">
                              Lalitha Jewellery Mart (Mysuru Since 1956)
                            </p>
                            <p className="text-[11px] text-maroon-ink/70">
                              Account: Executive Owner • Official Financial Vault
                            </p>
                          </div>

                          <ol className="list-decimal pl-4 space-y-1.5 leading-relaxed">
                            <li>Open <strong>Google Authenticator</strong> on your phone.</li>
                            <li>Tap <strong>+</strong> and select <strong>Scan a QR code</strong>.</li>
                            <li>Point your camera at the QR code on the left.</li>
                            <li>Your app will immediately show <strong>Lalitha Jewellery Mart</strong> with a rolling 6-digit code!</li>
                          </ol>

                          {/* Secret Key Backup */}
                          <div className="pt-1">
                            <span className="block text-[10px] uppercase font-bold text-maroon/60">
                              Manual Secret Key (if camera unavailable):
                            </span>
                            <div className="mt-1 flex items-center gap-2">
                              <code className="rounded-md bg-sandstone/60 px-2.5 py-1 font-mono text-xs font-bold text-maroon border border-gold/30">
                                {DEFAULT_TOTP_SECRET}
                              </code>
                              <button
                                type="button"
                                onClick={() => {
                                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                                    navigator.clipboard.writeText(DEFAULT_TOTP_SECRET);
                                  }
                                  setTotpCopied(true);
                                  setTimeout(() => setTotpCopied(false), 2000);
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-gold/40 bg-white px-2 py-1 text-[11px] font-semibold text-maroon hover:bg-gold/20 transition-colors"
                              >
                                {totpCopied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                                <span>{totpCopied ? "Copied" : "Copy"}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950">
                        <span>
                          ✅ <strong>Security Advice:</strong> After scanning this into your Google Authenticator app, click "Lock &amp; Hide QR Code" so the key remains strictly confidential.
                        </span>
                        <button
                          type="button"
                          onClick={handleHideQr}
                          className="shrink-0 rounded-lg bg-emerald-700 px-4 py-1.5 font-sans text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                        >
                          Lock &amp; Hide Now
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="mt-4 font-sans text-[11px] text-maroon-ink/50">
                    🔒 High-Security Financial Vault: Authorized executive accounts only. Unauthorized attempts are strictly logged.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {/* Unlocked Security Status Banner */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-50/80 p-4 text-emerald-900 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold text-emerald-950">
                      Google Authenticator Verified · Payment Vault Unlocked
                    </p>
                    <p className="font-sans text-[11px] text-emerald-800/80">
                      You have active authorization to edit official UPI IDs, Bank Accounts, and QR Code graphics.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTotpSetup(!showTotpSetup)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-3.5 py-1.5 font-sans text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>View 2FA QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLockPayment}
                    className="inline-flex items-center gap-1.5 rounded-full border border-maroon/30 bg-maroon px-4 py-1.5 font-sans text-xs font-semibold text-ivory hover:bg-maroon-deep transition-colors shadow-xs"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Re-Lock Vault</span>
                  </button>
                </div>
              </div>

              {/* Pair QR modal if opened from unlocked state */}
              {showTotpSetup && (
                <div className="rounded-2xl border border-gold/40 bg-white p-6 shadow-sm animate-in fade-in">
                  <div className="flex items-center justify-between border-b border-gold/20 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-gold-deep" />
                      <h4 className="font-serif text-base font-semibold text-maroon">
                        Google Authenticator Pairing QR Code
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowTotpSetup(false)}
                      className="rounded-full p-1 text-maroon-ink/60 hover:bg-sandstone hover:text-maroon"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(
                        getTotpUri(DEFAULT_TOTP_SECRET)
                      )}`}
                      alt="Google Authenticator QR Code"
                      className="h-40 w-40 rounded-xl border border-gold/40 p-2 bg-white object-contain"
                    />
                    <div className="space-y-2 font-sans text-xs text-maroon-ink/80">
                      <p className="font-semibold text-maroon text-sm">
                        Lalitha Jewellery Mart (Mysuru Since 1956)
                      </p>
                      <p className="text-maroon-ink/70">
                        Account: <strong>Executive Owner • Official Financial Vault</strong>
                      </p>
                      <p>Secret Key: <code className="font-mono bg-sandstone px-2 py-0.5 rounded font-bold">{DEFAULT_TOTP_SECRET}</code></p>
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-gold/30 bg-white p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 sm:flex-row sm:items-center">
                <div>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                    ✦ Executive Remittance Settings
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-light text-maroon">
                    Payment Gateway & Official QR Code
                  </h2>
                  <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                    Upload your company QR code image and update bank remittance details displayed
                    on the /payment portal.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to="/payment"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-sandstone px-4 py-2 font-sans text-[11px] font-semibold text-maroon uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
                  >
                    <span>Preview /payment Page</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Left Column: QR Code Image Upload & Preview (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-gold/40 bg-sandstone/30 p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-bold text-maroon uppercase">
                        Official QR Code Image
                      </span>
                      {formData.payment?.qrCodeUrl ? (
                        <span className="rounded-full bg-gold/20 px-2.5 py-0.5 font-sans text-[9px] font-bold text-gold-deep uppercase">
                          Custom QR Active
                        </span>
                      ) : (
                        <span className="rounded-full bg-sandstone px-2.5 py-0.5 font-sans text-[9px] font-medium text-maroon-ink/60 uppercase">
                          Auto-Generated UPI
                        </span>
                      )}
                    </div>

                    {/* QR Preview Box */}
                    <div className="relative mx-auto mt-5 aspect-square max-w-[260px] overflow-hidden rounded-xl border-2 border-gold/50 bg-white p-3 shadow-md">
                      <img
                        src={
                          formData.payment?.qrCodeUrl ||
                          `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=${encodeURIComponent(
                            formData.payment?.upiId || "lalithajewellerymart@upi",
                        )}&pn=${encodeURIComponent(formData.payment?.accountName || "Lalitha Jewellery Mart")}&cu=INR`
                        }
                        alt="QR Code Preview"
                        className="h-full w-full object-contain rounded-lg"
                      />
                    </div>

                    {/* Upload & Actions */}
                    <div className="mt-6 space-y-3">
                      <label
                        className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold bg-gold py-3 font-sans text-xs font-semibold tracking-wider text-maroon-ink uppercase shadow transition-all hover:bg-gold-deep hover:text-white ${
                          uploadingQr ? "opacity-50 pointer-events-none" : ""
                        }`}
                      >
                        {uploadingQr ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Upload className="h-4 w-4" />
                        )}
                        <span>
                          {uploadingQr ? "Uploading to Cloud..." : "Upload QR Code Image"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingQr}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleQrUpload(file);
                          }}
                        />
                      </label>

                      {/* Web URL input */}
                      <div>
                        <label className="block text-[10px] font-semibold text-maroon-ink uppercase">
                          Or Paste Direct Image URL
                        </label>
                        <div className="relative mt-1">
                          <input
                            type="text"
                            placeholder="https://example.com/qr-code.png"
                            value={formData.payment?.qrCodeUrl || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                payment: {
                                  ...formData.payment,
                                  qrCodeUrl: e.target.value.trim() === "" ? null : e.target.value,
                                },
                              })
                            }
                            className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2 pl-8 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                          <LinkIcon className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gold-deep" />
                        </div>
                      </div>

                      {/* Remove QR Button */}
                      {formData.payment?.qrCodeUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              payment: {
                                ...formData.payment,
                                qrCodeUrl: null,
                              },
                            })
                          }
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 py-2 font-sans text-xs font-semibold text-rose-700 uppercase transition-colors hover:bg-rose-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove Custom QR Code</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Bank Details & UPI Form (7 cols) */}
                <div className="lg:col-span-7">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Official UPI ID
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.upiId || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, upiId: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-mono text-sm text-maroon font-semibold focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          WhatsApp Receipt Mobile Number
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.whatsappNumber || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, whatsappNumber: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Account Holder / Beneficiary Name
                      </label>
                      <input
                        type="text"
                        value={formData.payment?.accountName || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            payment: { ...formData.payment, accountName: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Bank Name
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.bankName || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, bankName: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Branch Location
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.branch || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, branch: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-sans text-sm text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Account Number
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.accountNumber || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, accountNumber: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-mono text-sm font-bold text-maroon focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          IFSC Code
                        </label>
                        <input
                          type="text"
                          value={formData.payment?.ifscCode || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              payment: { ...formData.payment, ifscCode: e.target.value },
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-mono text-sm font-bold text-maroon focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Official Online Payment Gateway Link (Qfix Portal)
                      </label>
                      <input
                        type="text"
                        placeholder="https://form.qfixonline.com/laithamart"
                        value={formData.payment?.onlinePortalUrl || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            payment: { ...formData.payment, onlinePortalUrl: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 font-sans text-sm text-maroon focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Payment Instructions / Customer Note
                      </label>
                      <textarea
                        rows={2}
                        value={formData.payment?.instructions || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            payment: { ...formData.payment, instructions: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      )}
      </main>
    </div>
  );
}
