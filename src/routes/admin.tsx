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
  InstagramMediaItem,
  InstagramFeedConfig,
  DEFAULT_INSTAGRAM_FEED,
} from "@/lib/types";
import {
  getSectionImage,
  getCollectionImage,
  getInstagramMediaImage,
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
  Film,
  Play,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — Live Rates & Section Photos | Lalitha Jewellers" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const DEFAULT_ADMIN_PIN = "1956";

function AdminPage() {
  const { settings, updateSettings } = useStoreSettings();

  // Authentication State
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState<
    "sections" | "rates" | "collections" | "payment" | "instagram" | "media"
  >("collections");
  const [pageFilter, setPageFilter] = useState<string>("all");
  const [formData, setFormData] = useState<StoreSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  // Instagram Plugin State
  const [isAddingInsta, setIsAddingInsta] = useState(false);
  const [uploadingInstaMedia, setUploadingInstaMedia] = useState(false);
  const [instaFormData, setInstaFormData] = useState<Partial<InstagramMediaItem>>({
    type: "reel",
    title: "",
    mediaUrl: "",
    postUrl: "https://www.instagram.com/lalithajewelleryofficial/",
    caption: "",
    viewsOrLikes: "250K views",
    audioTrack: "Original Audio • Lalitha Royal Weddings",
    tag: "Fine Jewellery",
    aspectRatio: "vertical",
  });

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
    if (pin === DEFAULT_ADMIN_PIN || pin === "admin123" || pin === "lalitha") {
      setIsAuthenticated(true);
      setFormData(settings);
      setAuthError("");
    } else {
      setAuthError("Invalid admin passcode. Hint: Founded year (1956)");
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
  const [showAdvancedRates, setShowAdvancedRates] = useState(false);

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

  // Global Trend & Daily Change Handler
  const handleGlobalTrendChange = (trend: "up" | "down" | "neutral", changeVal?: number) => {
    const change = changeVal !== undefined ? changeVal : (formData.rates.gold22k.changeToday || 0);
    setFormData((prev) => ({
      ...prev,
      rates: {
        ...prev.rates,
        gold24k: { ...prev.rates.gold24k, trend, changeToday: change },
        gold22k: { ...prev.rates.gold22k, trend, changeToday: change },
        gold18k: { ...prev.rates.gold18k, trend, changeToday: Math.round((change * 75) / 91.6) },
        silver999: { ...prev.rates.silver999, trend, changeToday: trend === "up" ? 1 : trend === "down" ? -1 : 0 },
        silver925: { ...prev.rates.silver925, trend, changeToday: trend === "up" ? 1 : trend === "down" ? -1 : 0 },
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
        <div className="w-full max-w-md rounded-2xl border border-gold/40 bg-maroon-deep/90 p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col items-center text-center">
            <LogoMark tone="light" className="h-16 w-16" />
            <span className="mt-4 font-sans text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">
              ✦ House of Lalitha · Executive Portal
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
                Admin Security PIN
              </label>
              <div className="relative mt-1.5">
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (e.g. 1956)"
                  className="w-full rounded-xl border border-gold/40 bg-maroon-ink/80 px-4 py-3.5 pl-11 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                  autoFocus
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
      <header className="border-b border-gold/30 bg-maroon-ink px-6 py-4 text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            <LogoMark tone="light" className="h-10 w-10" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg tracking-widest text-gold uppercase">
                  Lalitha Admin
                </h1>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-sans text-[9px] font-semibold text-emerald-400">
                  ● Live Connected
                </span>
              </div>
              <p className="font-sans text-[10px] text-ivory/60">
                Section Photo Manager & Bullion Rates Controller
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 font-sans text-[10px] font-medium tracking-wider text-ivory uppercase transition-colors hover:bg-gold hover:text-maroon-ink"
            >
              <span>View Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="rounded-full border border-ivory/20 px-4 py-2 font-sans text-[10px] text-ivory/70 transition-colors hover:border-rose-400 hover:text-rose-400"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Body */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Navigation Tabs & Actions */}
        <div className="flex flex-col justify-between gap-4 border-b border-gold/30 pb-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab("sections")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "sections"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              📸 Section Photos & Media
            </button>
            <button
              onClick={() => setActiveTab("rates")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "rates"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              🪙 Gold & Silver Rates
            </button>
            <button
              onClick={() => setActiveTab("collections")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "collections"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              🎴 Collections & Layouts
            </button>
            <button
              onClick={() => setActiveTab("payment")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "payment"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              💳 Payment & QR Code
            </button>
            <button
              onClick={() => setActiveTab("instagram")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "instagram"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              📱 Instagram Reels & Posts
            </button>
            <button
              onClick={() => setActiveTab("media")}
              className={`rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === "media"
                  ? "bg-maroon text-ivory shadow-md"
                  : "border border-gold/40 bg-sandstone/50 text-maroon-ink hover:bg-sandstone"
              }`}
            >
              ⚙️ Layout Toggles
            </button>
          </div>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="flex items-center gap-1.5 font-sans text-xs font-semibold text-emerald-700 animate-in fade-in">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Changes Saved & Broadcast!</span>
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-7 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep hover:shadow-lg disabled:opacity-50"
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
              <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-gold/30 bg-sandstone/40 p-1.5">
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
                        className="w-full rounded-2xl border-2 border-gold/60 bg-white py-4 pl-11 pr-24 font-serif text-3xl font-semibold tracking-wide text-maroon focus:border-gold-deep focus:outline-none focus:ring-4 focus:ring-gold/20 shadow-inner"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg bg-sandstone px-2.5 py-1 font-sans text-xs font-semibold text-maroon-ink">
                        / 1 Gram
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[11px] text-maroon-ink/70 flex items-center justify-between">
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
                        className="w-full rounded-2xl border-2 border-slate-300 bg-white py-4 pl-11 pr-24 font-serif text-3xl font-semibold tracking-wide text-maroon focus:border-gold-deep focus:outline-none focus:ring-4 focus:ring-gold/20 shadow-inner"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg bg-sandstone px-2.5 py-1 font-sans text-xs font-semibold text-maroon-ink">
                        / 1 Gram
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[11px] text-maroon-ink/70 flex items-center justify-between">
                      <span>99.9% Fine Silver Bar Standard</span>
                      <span className="font-semibold text-slate-700">
                        ≈ ₹{(formData.rates.silver999.ratePerKg || formData.rates.silver999.ratePerGram * 1000).toLocaleString("en-IN")} / 1 Kg
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Daily Movement Trend & Change Controls */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-gold/30 bg-sandstone/40 p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="font-sans text-xs font-bold text-maroon uppercase tracking-wider">
                    Today's Market Trend:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleGlobalTrendChange("up")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                        formData.rates.gold22k.trend === "up"
                          ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-300"
                          : "border border-gold/30 bg-white text-emerald-800 hover:bg-emerald-50"
                      }`}
                    >
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span>Market Up (▲)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGlobalTrendChange("down")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                        formData.rates.gold22k.trend === "down"
                          ? "bg-rose-600 text-white shadow-sm ring-2 ring-rose-300"
                          : "border border-gold/30 bg-white text-rose-800 hover:bg-rose-50"
                      }`}
                    >
                      <TrendingDown className="h-3.5 w-3.5" />
                      <span>Market Down (▼)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGlobalTrendChange("neutral")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                        formData.rates.gold22k.trend === "neutral"
                          ? "bg-maroon text-ivory shadow-sm ring-2 ring-gold/40"
                          : "border border-gold/30 bg-white text-maroon-ink hover:bg-sandstone"
                      }`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                      <span>Stable (—)</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="font-sans text-xs font-semibold text-maroon-ink uppercase whitespace-nowrap">
                    Daily Change Amount:
                  </label>
                  <div className="relative w-32">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-maroon-ink/60">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={formData.rates.gold22k.changeToday || 0}
                      onChange={(e) => handleGlobalTrendChange(formData.rates.gold22k.trend, Number(e.target.value))}
                      className="w-full rounded-xl border border-gold/40 bg-white py-1.5 pl-6 pr-2 text-right font-sans text-xs font-bold text-maroon focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Synced Bullion Rates Matrix Preview */}
            <div className="rounded-3xl border border-gold/30 bg-white/90 p-8 shadow-sm">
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
                  <div className="mt-3 flex items-center justify-between border-t border-gold/20 pt-2 text-[10px]">
                    <span className="text-maroon-ink/60">Purity: 91.6%</span>
                    {formData.rates.gold22k.trend === "up" ? (
                      <span className="font-semibold text-emerald-600">+{formData.rates.gold22k.changeToday} ▲</span>
                    ) : formData.rates.gold22k.trend === "down" ? (
                      <span className="font-semibold text-rose-600">-{Math.abs(formData.rates.gold22k.changeToday)} ▼</span>
                    ) : (
                      <span className="text-maroon-ink/50">—</span>
                    )}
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
                  <div className="mt-3 flex items-center justify-between border-t border-gold/20 pt-2 text-[10px]">
                    <span className="text-maroon-ink/60">Pure Bullion</span>
                    {formData.rates.gold24k.trend === "up" ? (
                      <span className="font-semibold text-emerald-600">+{formData.rates.gold24k.changeToday} ▲</span>
                    ) : formData.rates.gold24k.trend === "down" ? (
                      <span className="font-semibold text-rose-600">-{Math.abs(formData.rates.gold24k.changeToday)} ▼</span>
                    ) : (
                      <span className="text-maroon-ink/50">—</span>
                    )}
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
                  <div className="mt-3 flex items-center justify-between border-t border-gold/20 pt-2 text-[10px]">
                    <span className="text-maroon-ink/60">Diamonds & Daily</span>
                    {formData.rates.gold18k.trend === "up" ? (
                      <span className="font-semibold text-emerald-600">+{formData.rates.gold18k.changeToday} ▲</span>
                    ) : formData.rates.gold18k.trend === "down" ? (
                      <span className="font-semibold text-rose-600">-{Math.abs(formData.rates.gold18k.changeToday)} ▼</span>
                    ) : (
                      <span className="text-maroon-ink/50">—</span>
                    )}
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
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 text-[10px]">
                    <span className="text-slate-500">Bars & Idols</span>
                    {formData.rates.silver999.trend === "up" ? (
                      <span className="font-semibold text-emerald-600">+{formData.rates.silver999.changeToday} ▲</span>
                    ) : formData.rates.silver999.trend === "down" ? (
                      <span className="font-semibold text-rose-600">-{Math.abs(formData.rates.silver999.changeToday)} ▼</span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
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
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 text-[10px]">
                    <span className="text-slate-500">Articles & Ornaments</span>
                    {formData.rates.silver925.trend === "up" ? (
                      <span className="font-semibold text-emerald-600">+{formData.rates.silver925.changeToday} ▲</span>
                    ) : formData.rates.silver925.trend === "down" ? (
                      <span className="font-semibold text-rose-600">-{Math.abs(formData.rates.silver925.changeToday)} ▼</span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Collapsible: Manual Karat Fine-Tuning Override */}
            <div className="rounded-2xl border border-gold/30 bg-sandstone/30 p-6">
              <button
                type="button"
                onClick={() => setShowAdvancedRates(!showAdvancedRates)}
                className="flex w-full items-center justify-between text-left"
              >
                <div>
                  <h4 className="font-serif text-lg font-medium text-maroon">
                    Optional: Manual Karat Customization & Fine-Tuning
                  </h4>
                  <p className="font-sans text-xs text-maroon-ink/70">
                    Click to expand if you ever need to manually override individual karats or custom purity rates.
                  </p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-white text-maroon">
                  {showAdvancedRates ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </button>

              {showAdvancedRates && (
                <div className="mt-6 space-y-6 border-t border-gold/20 pt-6 animate-in fade-in duration-200">
                  {/* Detailed Gold Inputs */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* 24K Custom */}
                    <div className="rounded-xl border border-gold/40 bg-white p-4">
                      <label className="block text-xs font-bold text-maroon uppercase">
                        24K Pure Gold (₹ / g)
                      </label>
                      <input
                        type="number"
                        value={formData.rates.gold24k.ratePerGram}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setFormData({
                            ...formData,
                            rates: {
                              ...formData.rates,
                              gold24k: {
                                ...formData.rates.gold24k,
                                ratePerGram: val,
                                ratePer10g: val * 10,
                              },
                            },
                          });
                        }}
                        className="mt-2 w-full rounded-lg border border-gold/40 bg-white p-2.5 font-serif text-lg font-semibold text-maroon focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* 22K Custom */}
                    <div className="rounded-xl border border-gold/40 bg-white p-4">
                      <label className="block text-xs font-bold text-maroon uppercase">
                        22K Hallmark Gold (₹ / g)
                      </label>
                      <input
                        type="number"
                        value={formData.rates.gold22k.ratePerGram}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setFormData({
                            ...formData,
                            rates: {
                              ...formData.rates,
                              gold22k: {
                                ...formData.rates.gold22k,
                                ratePerGram: val,
                                ratePer10g: val * 10,
                              },
                            },
                          });
                        }}
                        className="mt-2 w-full rounded-lg border border-gold/40 bg-white p-2.5 font-serif text-lg font-semibold text-maroon focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* 18K Custom */}
                    <div className="rounded-xl border border-gold/40 bg-white p-4">
                      <label className="block text-xs font-bold text-maroon uppercase">
                        18K Fine Gold (₹ / g)
                      </label>
                      <input
                        type="number"
                        value={formData.rates.gold18k.ratePerGram}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setFormData({
                            ...formData,
                            rates: {
                              ...formData.rates,
                              gold18k: {
                                ...formData.rates.gold18k,
                                ratePerGram: val,
                                ratePer10g: val * 10,
                              },
                            },
                          });
                        }}
                        className="mt-2 w-full rounded-lg border border-gold/40 bg-white p-2.5 font-serif text-lg font-semibold text-maroon focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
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
                  <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-gold/70 bg-ivory p-6 text-maroon-ink shadow-2xl sm:p-8 animate-in zoom-in-95 duration-200">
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

                      <div className="flex justify-end gap-3 border-t border-gold/20 pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingLayout(false);
                            setEditingLayoutId(null);
                          }}
                          className="rounded-full border border-gold/40 px-6 py-2.5 font-sans text-xs font-semibold text-maroon-ink hover:bg-sandstone"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveLayout}
                          className="rounded-full border border-maroon bg-maroon px-8 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow hover:bg-maroon-deep"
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

        {/* TAB 4: PAYMENT & QR CODE CMS */}
        {activeTab === "payment" && (
          <div className="mt-8 space-y-8">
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
                            formData.payment?.upiId || "lalithajewellers@upi",
                          )}&pn=${encodeURIComponent(formData.payment?.accountName || "Lalitha Jewellers")}&cu=INR`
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
        )}

        {/* TAB 5: INSTAGRAM FEED & REELS CMS */}
        {activeTab === "instagram" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl border border-gold/30 bg-white p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-6 sm:flex-row sm:items-center">
                <div>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.4em] text-gold-deep uppercase">
                    ✦ Social Dispatch & Video Engine
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-light text-maroon">
                    Instagram Reels & Posts Plugin
                  </h2>
                  <p className="mt-1 font-sans text-xs font-light text-maroon-ink/75">
                    Curate your visual journal displayed on the homepage. Add trending reels,
                    couture stills, and upload photos/videos directly from your system.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setInstaFormData({
                        type: "reel",
                        title: "",
                        mediaUrl: "",
                        postUrl: (formData.instagram || DEFAULT_INSTAGRAM_FEED).profileUrl,
                        caption: "",
                        viewsOrLikes: "250K views",
                        audioTrack: "Original Audio • Lalitha Royal Weddings",
                        tag: "Fine Jewellery",
                        aspectRatio: "vertical",
                      });
                      setIsAddingInsta(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-maroon bg-maroon px-5 py-2.5 font-sans text-xs font-semibold tracking-wider text-ivory uppercase shadow-md transition-all hover:bg-maroon-deep"
                  >
                    <Plus className="h-4 w-4 text-gold" />
                    <span>Add Reel or Post</span>
                  </button>
                </div>
              </div>

              {/* Instagram Account Profile Settings */}
              <div className="mt-8 rounded-2xl border border-gold/30 bg-sandstone/30 p-6">
                <h3 className="font-serif text-xl font-light text-maroon">
                  Account Badge & Header Settings
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      placeholder="@lalithajewelleryofficial"
                      value={(formData.instagram || DEFAULT_INSTAGRAM_FEED).handle}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          instagram: {
                            ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                            handle: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                      Profile URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.instagram.com/lalithajewelleryofficial/"
                      value={(formData.instagram || DEFAULT_INSTAGRAM_FEED).profileUrl}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          instagram: {
                            ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                            profileUrl: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                      Followers Count Badge
                    </label>
                    <input
                      type="text"
                      placeholder="485K+"
                      value={(formData.instagram || DEFAULT_INSTAGRAM_FEED).followersCount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          instagram: {
                            ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                            followersCount: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                      Posts Count Badge
                    </label>
                    <input
                      type="text"
                      placeholder="1,420"
                      value={(formData.instagram || DEFAULT_INSTAGRAM_FEED).postsCount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          instagram: {
                            ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                            postsCount: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-gold/40 bg-white px-3.5 py-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Official Instagram Plugin / Embed Code Box */}
                <div className="mt-6 border-t border-gold/20 pt-6">
                  <div>
                    <h4 className="font-serif text-base font-medium text-maroon">
                      Official Instagram Plugin / Embed Code (Script or Iframe)
                    </h4>
                    <p className="mt-1 font-sans text-xs text-maroon-ink/70">
                      Paste the embed code or plugin script given by Instagram or your Instagram
                      widget provider (e.g. SnapWidget, Elfsight, Behold, or Meta Embed Code). When
                      provided, it will render your live Instagram stream directly on the homepage.
                    </p>
                  </div>
                  <textarea
                    rows={4}
                    placeholder="<blockquote class='instagram-media' ...> or <iframe src='...'> or <script ...></script>"
                    value={(formData.instagram || DEFAULT_INSTAGRAM_FEED).embedCode || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        instagram: {
                          ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                          embedCode: e.target.value,
                        },
                      })
                    }
                    className="mt-3 w-full rounded-xl border border-gold/40 bg-white p-3 font-mono text-xs text-maroon-ink focus:border-gold focus:outline-none"
                  />
                  <span className="mt-1 block font-sans text-[10px] text-maroon-ink/60">
                    Leave blank to use the curated visual strip of your atelier jewelry photos.
                  </span>
                </div>
              </div>

              {/* Active Reels & Posts Grid */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                  <span className="font-serif text-lg font-medium text-maroon">
                    Active Feed Showcase (
                    {(formData.instagram || DEFAULT_INSTAGRAM_FEED).items.length} Items)
                  </span>
                  <span className="font-sans text-[11px] text-maroon-ink/65">
                    Click trash icon to delete or Add button above to create new reels/posts.
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {(formData.instagram || DEFAULT_INSTAGRAM_FEED).items.map((item) => {
                    const imgSrc = getInstagramMediaImage(item.mediaUrl);
                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 rounded-2xl border border-gold/30 bg-sandstone/20 p-4 shadow-sm"
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-gold/40 bg-maroon-deep">
                          <img
                            src={imgSrc}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1 py-0.5 text-[8px] font-bold text-white uppercase">
                            {item.type}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-sans text-[10px] font-semibold text-gold-deep uppercase">
                                {item.tag || "Atelier"}
                              </span>
                              <span className="text-[10px] text-maroon-ink/60">
                                {item.viewsOrLikes}
                              </span>
                            </div>
                            <h4 className="mt-1 font-serif text-sm font-semibold text-maroon line-clamp-1">
                              {item.title}
                            </h4>
                            <p className="mt-1 font-sans text-[10px] text-maroon-ink/75 line-clamp-2">
                              {item.caption}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                const curItems = (formData.instagram || DEFAULT_INSTAGRAM_FEED)
                                  .items;
                                const nextItems = curItems.filter((i) => i.id !== item.id);
                                setFormData({
                                  ...formData,
                                  instagram: {
                                    ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                                    items: nextItems,
                                  },
                                });
                              }}
                              className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-600 hover:text-white"
                              title="Delete Item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Dialog: Add New Reel or Post */}
            {isAddingInsta && (
              <div
                onClick={() => setIsAddingInsta(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/40 bg-ivory p-6 shadow-2xl sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white">
                        <Plus className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-light text-maroon">
                          Add New Instagram Content
                        </h3>
                        <p className="font-sans text-xs text-maroon-ink/70">
                          Create a reel (9:16) or photo post for the homepage visual journal.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsAddingInsta(false)}
                      className="rounded-full bg-sandstone p-2 text-maroon-ink hover:bg-gold hover:text-maroon-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Content Type
                        </label>
                        <select
                          value={instaFormData.type}
                          onChange={(e) =>
                            setInstaFormData({
                              ...instaFormData,
                              type: e.target.value as "reel" | "post",
                              viewsOrLikes:
                                e.target.value === "reel" ? "250K views" : "15.4K likes",
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        >
                          <option value="reel">🎬 Instagram Reel (Vertical Video)</option>
                          <option value="post">📸 Instagram Post (Still / Carousel)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Title / Headline
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Royal Polki Choker"
                          value={instaFormData.title || ""}
                          onChange={(e) =>
                            setInstaFormData({ ...instaFormData, title: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Views or Likes Display Text
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 340K views or 18.2K likes"
                          value={instaFormData.viewsOrLikes || ""}
                          onChange={(e) =>
                            setInstaFormData({ ...instaFormData, viewsOrLikes: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Category Tag
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Bridal 2026, Temple Gold, Solitaire"
                          value={instaFormData.tag || ""}
                          onChange={(e) =>
                            setInstaFormData({ ...instaFormData, tag: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    {instaFormData.type === "reel" && (
                      <div>
                        <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                          Audio Track Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Original Audio • Lalitha Royal Weddings"
                          value={instaFormData.audioTrack || ""}
                          onChange={(e) =>
                            setInstaFormData({ ...instaFormData, audioTrack: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Instagram Post Link
                      </label>
                      <input
                        type="text"
                        placeholder="https://www.instagram.com/reel/... or https://www.instagram.com/p/..."
                        value={instaFormData.postUrl || ""}
                        onChange={(e) =>
                          setInstaFormData({ ...instaFormData, postUrl: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Full Caption with Hashtags
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Write your Instagram caption and #LalithaJewellers hashtags..."
                        value={instaFormData.caption || ""}
                        onChange={(e) =>
                          setInstaFormData({ ...instaFormData, caption: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-gold/40 bg-white p-3 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Media File Upload */}
                    <div className="rounded-2xl border border-gold/30 bg-sandstone/40 p-4">
                      <span className="block font-sans text-xs font-semibold text-maroon-ink uppercase">
                        Upload Media Image / Thumbnail
                      </span>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-maroon bg-maroon px-5 py-2.5 font-sans text-xs font-semibold text-ivory uppercase shadow hover:bg-maroon-deep">
                          {uploadingInstaMedia ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin text-gold" />
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 text-gold" />
                              <span>📁 Upload from System</span>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*,video/*"
                            disabled={uploadingInstaMedia}
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  setUploadingInstaMedia(true);
                                  const url = await uploadImageToSupabase(
                                    file,
                                    `insta-${Date.now()}`,
                                  );
                                  if (url) {
                                    setInstaFormData((prev) => ({ ...prev, mediaUrl: url }));
                                  }
                                } finally {
                                  setUploadingInstaMedia(false);
                                }
                              }
                            }}
                          />
                        </label>

                        <div className="flex-1 min-w-[200px]">
                          <input
                            type="text"
                            placeholder="Or paste direct image/video URL"
                            value={instaFormData.mediaUrl || ""}
                            onChange={(e) =>
                              setInstaFormData({ ...instaFormData, mediaUrl: e.target.value })
                            }
                            className="w-full rounded-xl border border-gold/40 bg-white p-2.5 font-sans text-xs text-maroon-ink focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>

                      {instaFormData.mediaUrl && (
                        <div className="mt-3 flex items-center gap-3">
                          <img
                            src={getInstagramMediaImage(instaFormData.mediaUrl)}
                            alt="Preview"
                            className="h-16 w-16 rounded-xl object-cover border border-gold"
                          />
                          <span className="text-xs font-semibold text-emerald-700">
                            ✓ Media Loaded & Ready
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex justify-end gap-3 border-t border-gold/20 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsAddingInsta(false)}
                        className="rounded-full border border-gold/40 bg-sandstone px-6 py-2.5 font-sans text-xs font-semibold text-maroon uppercase hover:bg-gold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!instaFormData.title) {
                            alert("Please enter a title.");
                            return;
                          }
                          const newItem: InstagramMediaItem = {
                            id: `insta-${Date.now()}`,
                            type: instaFormData.type || "reel",
                            title: instaFormData.title,
                            mediaUrl: instaFormData.mediaUrl || "bridalEditorial",
                            postUrl:
                              instaFormData.postUrl ||
                              (formData.instagram || DEFAULT_INSTAGRAM_FEED).profileUrl,
                            caption: instaFormData.caption || "",
                            viewsOrLikes: instaFormData.viewsOrLikes || "250K views",
                            audioTrack: instaFormData.audioTrack,
                            tag: instaFormData.tag || "Fine Jewellery",
                            aspectRatio: instaFormData.type === "reel" ? "vertical" : "square",
                          };
                          const cur = (formData.instagram || DEFAULT_INSTAGRAM_FEED).items;
                          setFormData({
                            ...formData,
                            instagram: {
                              ...(formData.instagram || DEFAULT_INSTAGRAM_FEED),
                              items: [newItem, ...cur],
                            },
                          });
                          setIsAddingInsta(false);
                        }}
                        className="rounded-full border border-maroon bg-maroon px-8 py-2.5 font-sans text-xs font-semibold text-ivory uppercase shadow hover:bg-maroon-deep"
                      >
                        Add to Instagram Feed
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
