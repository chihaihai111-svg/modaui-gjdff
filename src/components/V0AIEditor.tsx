import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, ShieldCheck, Ruler, Sliders, Play, Trash2, 
  Check, RefreshCw, AlertCircle, Info, Lock, Unlock, 
  Download, Upload, Cpu, FileText, ChevronRight, MessageSquare, 
  Terminal, Eye, Layout, Settings, Code, RefreshCcw, HelpCircle, 
  ArrowRight, Copy, Heart, User, Sparkle, Mic, MicOff, Grid, Plus,
  Home, ShoppingBag, Users, Megaphone, Ticket, Globe, Landmark, BarChart2, Store,
  Smartphone, Monitor, Tv, MoreHorizontal, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CuratedTemplate } from "./TemplateStorefront";

export interface BrandSwatchPreset {
  id: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  font: string;
}

export const BRAND_SWATCH_PRESETS: BrandSwatchPreset[] = [
  { id: "custom", name: "当前同步色盘", bg: "", text: "", accent: "", font: "" },
  { id: "hermes", name: "爱马仕高定工坊 (Hermès)", bg: "#FAF8F5", text: "#1F1A15", accent: "#E65A28", font: "font-serif" },
  { id: "margiela", name: "马吉拉前卫解构 (Margiela)", bg: "#FFFFFF", text: "#111111", accent: "#888888", font: "font-mono" },
  { id: "celine", name: "思琳黄金对称 (Celine)", bg: "#0D0D0C", text: "#F4F3EF", accent: "#C1AD90", font: "font-sans" },
  { id: "aesop", name: "伊索草本疗愈 (Aesop)", bg: "#2B312C", text: "#E5E1DA", accent: "#E5B16F", font: "font-serif" },
  { id: "balenciaga", name: "巴黎世家粗野重工 (Balenciaga)", bg: "#040404", text: "#FFFFFF", accent: "#E60A14", font: "font-mono" }
];

interface V0AIEditorProps {
  activeTemplate: CuratedTemplate | null;
  allTemplates: CuratedTemplate[];
  onSelectTemplate: (template: CuratedTemplate) => void;
  logAction: (msg: string) => void;
  onAddTemplate?: (template: CuratedTemplate) => void;
}

const parseInitialShopifyRoute = () => {
  if (typeof window === "undefined") return { tab: "online-store", subTab: "default" };
  const path = window.location.pathname;
  if (path.startsWith("/bj/")) {
    const segments = path.substring(4).split("/");
    return {
      tab: segments[0] || "online-store",
      subTab: segments[1] || "default"
    };
  }
  return { tab: "online-store", subTab: "default" };
};

export default function V0AIEditor({
  activeTemplate,
  allTemplates,
  onSelectTemplate,
  logAction,
  onAddTemplate
}: V0AIEditorProps) {
  // Backstage tabs
  const [shopifyTab, setShopifyTab] = useState<string>(() => parseInitialShopifyRoute().tab);
  const [shopifySubTab, setShopifySubTab] = useState<string>(() => parseInitialShopifyRoute().subTab);

  // Real, interactable admin dashboard states
  const [discounts, setDiscounts] = useState<Array<{
    code: string;
    terms: string;
    count: number;
    active: boolean;
  }>>([
    { code: "ATELIER_AUTUMN_10", terms: "整店奢选高定系列立享 9 折优惠 (10% OFF)", count: 84, active: true },
    { code: "HERMES_VIP_DNA", terms: "经典爱马仕骨架专属 85折 尊属对齐 (15% OFF)", count: 12, active: true }
  ]);
  const [showEditDiscountModal, setShowEditDiscountModal] = useState(false);
  const [activeDiscountIndex, setActiveDiscountIndex] = useState<number | null>(null);
  const [discountForm, setDiscountForm] = useState({ code: "", terms: "", count: 0, active: true });

  const [orders, setOrders] = useState<Array<{
    id: string;
    time: string;
    patron: string;
    brand: string;
    amount: number;
    status: "待配仓" | "运输中" | "已收货" | "已取消";
  }>>([
    { id: "#AT_1052", time: "今天 11:24", patron: "Hélene de Saint-Tropez", brand: "Hermès Signature (爱马仕)", amount: 1850, status: "待配仓" },
    { id: "#AT_1051", time: "昨天 18:02", patron: "Jean-Pierre Avant-Garde", brand: "Margiela (马吉拉)", amount: 600, status: "运输中" }
  ]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [activeOrderIndex, setActiveOrderIndex] = useState<number | null>(null);
  
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({ patron: "Valérie de Paris", brand: "Aesop Atelier (伊索)", amount: 1200 });

  const [storeIdentifier, setStoreIdentifier] = useState("my_atelier_store");
  const [storeDomain, setStoreDomain] = useState("my-atelier.shopify.com");

  // Highly-fidelity interactive states for all submenus
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    orders: true,
    products: true,
    customers: true,
    analytics: true,
    marketing: true,
    "online-store": true,
    content: true,
    settings: true
  });

  // 1. Draft Orders State
  const [drafts, setDrafts] = useState([
    { id: "#DFT_0041", patron: "Colette de Genève", brand: "Aesop Atelier (伊索)", amount: 1540, status: "草稿已保存", date: "2026-05-24" },
    { id: "#DFT_0040", patron: "Madame Bovary", brand: "Hermès Signature (爱马仕)", amount: 2400, status: "等候付款", date: "2026-05-23" }
  ]);
  const [showAddDraftModal, setShowAddDraftModal] = useState(false);
  const [newDraftForm, setNewDraftForm] = useState({ patron: "Valérie de Paris", brand: "Aesop Atelier (伊索)", amount: 1200 });

  // 2. Abandoned Checkouts State
  const [abandonedCheckouts, setAbandonedCheckouts] = useState([
    { id: "#ABN_9012", email: "patron_lux@gmail.com", items: "Celine Symmetric Silk Robe", amount: 1950, date: "3小时前", recoverySent: false },
    { id: "#ABN_9011", email: "belgian_buyer@couture.be", items: "Margiela Avant-Garde Overcoat", amount: 2800, date: "1天前", recoverySent: false }
  ]);

  // 3. Collections/Categories State
  const [collections, setCollections] = useState([
    { id: "col-1", title: "F/W 2026 先锋解构系列 (Avant-Garde)", productCount: 4, visibility: "显示" },
    { id: "col-2", title: "经典手工皮革高定专区 (Hermès Patrons Edition)", productCount: 3, visibility: "显示" },
    { id: "col-3", title: "伊索草本沙龙优雅居停款 (Aesop Saloon Edition)", productCount: 2, visibility: "隐藏" }
  ]);
  const [showAddCollectionModal, setShowAddCollectionModal] = useState(false);
  const [newCollectionForm, setNewCollectionForm] = useState({ title: "Summer Symmetric Crepe Collection", visibility: "显示" });

  // 4. Gift Cards State
  const [giftCards, setGiftCards] = useState([
    { id: "GF_8022", code: "GIFT_VIP_9988", balance: 500, expiry: "2028-12-31", status: "已激活" },
    { id: "GF_8021", code: "GIFT_HELEN_7721", balance: 1000, expiry: "2027-06-30", status: "部分使用" }
  ]);
  const [showIssueGiftCardModal, setShowIssueGiftCardModal] = useState(false);
  const [newGiftCardForm, setNewGiftCardForm] = useState({ balance: 250, code: "" });

  // 5. Inventory State
  const [inventory, setInventory] = useState<Record<string, number>>({
    "Atelier Signature": 140,
    "Celine Symmetric": 35,
    "Hermès Signature": 12,
    "Margiela Avant-Garde": 8,
    "Aesop Atelier": 54
  });

  // 6. Purchase Orders State
  const [purchaseOrders, setPurchaseOrders] = useState([
    { id: "PO-AW26-01", supplier: "Loro Piana Mill (意大利天然细呢)", status: "运输途中", date: "2026-05-20", qty: 400 },
    { id: "PO-AW26-02", supplier: "Belgian Linen Guild (安特卫普高织亚麻)", status: "全部已签收", date: "2026-05-18", qty: 250 }
  ]);
  const [showAddPOModal, setShowAddPOModal] = useState(false);
  const [newPOForm, setNewPOForm] = useState({ supplier: "Loro Piana Mill (意大利天然细呢)", qty: 120 });

  // 7. Suppliers State
  const [suppliers, setSuppliers] = useState([
    { name: "Loro Piana Mill (意大利天然细呢)", contact: "Gianni Loro", email: "g.loro@piana.it", status: "优选供应" },
    { name: "Belgian Linen Guild (安特卫普高织亚麻)", contact: "An Van Hees", email: "an@belgianlinen.be", status: "已认证" }
  ]);
  const [showAddSupplierModal, setShowAddSupplierModal] = useState(false);
  const [newSupplierForm, setNewSupplierForm] = useState({ name: "", contact: "", email: "", status: "已认证" });

  // 8. Transfers State
  const [transfers, setTransfers] = useState([
    { id: "TR_8820", origin: "巴黎立裁打样中心", destination: "鹿特丹仓储总库", qty: 120, status: "已完成" },
    { id: "TR_8821", origin: "米兰配饰加工厂", destination: "布鲁塞尔配货中心", qty: 45, status: "正在配送" }
  ]);
  const [showAddTransferModal, setShowAddTransferModal] = useState(false);
  const [newTransferForm, setNewTransferForm] = useState({ origin: "巴黎立裁打样中心", destination: "鹿特丹仓储总库", qty: 25 });

  // 9. Customers Segments List
  const [selectedSegment, setSelectedSegment] = useState<string>("all");
  const [segments, setSegments] = useState([
    { id: "all", name: "所有高阶收藏家 (All Patrons)", filterTag: "" },
    { id: "gold", name: "金色高定金卡会员 (Gold VIP)", filterTag: "超级高定金卡 Patrons" },
    { id: "avant-garde", name: "先锋概念探索家 (Avant-Garde)", filterTag: "探索先锋 Patrons" }
  ]);
  const [patrons, setPatrons] = useState([
    { id: "PAT_001", initials: "HS", name: "Hélene de Saint-Tropez", email: "helene@st-tropez.com", region: "Saint-Tropez, France (法国)", ordersCount: 5, totalSpend: 12400, aesthetic: "精细化留白 优雅古典", tag: "超级高定金卡 Patrons" },
    { id: "PAT_002", initials: "JM", name: "Jean-Pierre Avant-Garde", email: "jp_concept@margiela.be", region: "Antwerp, Belgium (比利时)", ordersCount: 2, totalSpend: 3200, aesthetic: "马吉拉概念 极少对称", tag: "探索先锋 Patrons" },
    { id: "PAT_003", initials: "CO", name: "Charlotte de Paris", email: "charlotte@couture.fr", region: "Paris, France (法国)", ordersCount: 12, totalSpend: 42000, aesthetic: "爱马仕至臻手装", tag: "超级高定金卡 Patrons" }
  ]);
  const [newSegmentName, setNewSegmentName] = useState("");
  const [newSegmentTag, setNewSegmentTag] = useState("超级高定金卡 Patrons");

  // 10. Campaigns and Automations State
  const [campaigns, setCampaigns] = useState([
    { id: "CMP-01", name: "2026早秋高定流线感发布 (Email Campaign)", status: "已发送", sentCount: 1280, clicks: "340 Clicks" },
    { id: "CMP-02", name: "巴洛克重解构尊属对齐 (Newsletter Selection)", status: "草稿", sentCount: 0, clicks: "--" }
  ]);
  const [showAddCampaignModal, setShowAddCampaignModal] = useState(false);
  const [newCampaignForm, setNewCampaignForm] = useState({ name: "" });

  const [automations, setAutomations] = useState([
    { id: "AUT-01", name: "废弃结账1小时自动恢复提醒邮件", trigger: "结账废弃", status: "已激活" },
    { id: "AUT-02", name: "VIP 寿辰纪念 15% 奢礼专享流转渠道", trigger: "VIP 派对生日", status: "已激活" }
  ]);

  // 11. Blog posts
  const [blogPosts, setBlogPosts] = useState([
    { id: "blog-1", title: "包豪斯去装饰主义在数字商业美学中的尺度对齐", author: "Atelier Editor", date: "2026-05-10", views: 1040 },
    { id: "blog-2", title: "解构主义与无感留白：为什么完美的空间具有静默的力量", author: "Atelier Editor", date: "2026-05-02", views: 928 }
  ]);
  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [newBlogForm, setNewBlogForm] = useState({ title: "" });

  // 12. Pages
  const [pages, setPages] = useState([
    { id: "page-1", title: "品牌设计哲学与圣地亚哥美学宣言", handle: "/manifesto", listStatus: "已发布" },
    { id: "page-2", title: "高分子纤维定制说明、洗涤与存放标准", handle: "/care-instructions", listStatus: "已发布" }
  ]);
  const [showAddPageModal, setShowAddPageModal] = useState(false);
  const [newPageForm, setNewPageForm] = useState({ title: "", handle: "" });

  // 13. Navigation menu
  const [navigationItems, setNavigationItems] = useState([
    { id: "nav-1", name: "时尚主页 (Home Catalogs)", link: "/", category: "主菜单" },
    { id: "nav-2", name: "品牌美学馆 (Manifesto)", link: "/manifesto", category: "主菜单" },
    { id: "nav-3", name: "先锋系列服饰 (Avant-Garde)", link: "/collections", category: "主菜单" },
    { id: "nav-4", name: "隐私条款与可持续承诺 (Ethics Coor)", link: "/ethics", category: "页脚菜单" }
  ]);
  const [showAddNavItemModal, setShowAddNavItemModal] = useState(false);
  const [newNavItemForm, setNewNavItemForm] = useState({ name: "", link: "", category: "主菜单" });

  // 14. Preferences
  const [prefHomepageTitle, setPrefHomepageTitle] = useState("Atelier Premium Architectural Storefront");
  const [prefHomepageDesc, setPrefHomepageDesc] = useState("Global modernism draping curated by Open Lovable design orchestration pipeline.");
  const [prefPasswordEnabled, setPrefPasswordEnabled] = useState(false);
  const [activeSettingsTab, setActiveSettingsTab] = useState("general");

  // 15. Content hub - Files
  const [contentFiles, setContentFiles] = useState([
    { id: "file-1", name: "hermes_unpolished_leather.jpg", size: "4.2 MB", resolution: "2400x3000", date: "今天 10:15" },
    { id: "file-2", name: "margiela_minimal_drape.png", size: "2.8 MB", resolution: "1800x2400", date: "昨天 14:24" },
    { id: "file-3", name: "aesop_sustainable_linen_raw.avif", size: "1.1 MB", resolution: "1200x1200", date: "2026-05-20" }
  ]);
  const [showAddFileModal, setShowAddFileModal] = useState(false);

  // 16. Content hub - Metaobjects
  const [metaobjects, setMetaobjects] = useState([
    { id: "meta-1", name: "美学DNA常数项", type: "Color Swatch", fieldsCount: 4 },
    { id: "meta-2", name: "可持续环保追溯印章", type: "Security Badge", fieldsCount: 2 }
  ]);

  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    title: "Chanel L'Atmosphère",
    category: "巴黎香氛官邸",
    brandStyle: "赫本风复古优雅",
    bgColor: "#FAF8F5",
    textColor: "#1F1A15",
    accentColor: "#D4AF37",
    heroTitle: "L'ATMOSPHÈRE DE CHAMPS",
    heroSlogan: "香奈儿名流典藏空间",
    heroPrice: 1950
  });

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextId = `custom-tpl-${Date.now()}`;
    const newTpl = {
      id: nextId,
      title: newProductForm.title,
      brandStyle: newProductForm.brandStyle,
      author: "Atelier Collaborator",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80",
      likes: "25",
      views: "240",
      initial: newProductForm.title.substring(0, 2).toUpperCase(),
      category: newProductForm.category,
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      badge: "New" as const,
      hero: {
        title: newProductForm.heroTitle,
        slogan: newProductForm.heroSlogan,
        quote: "DESIGNED WITH ATELIER V0 PLATFORM ENGINE",
        subtext: "Experience top-tier modernism design",
        primaryCta: "EXPLORE"
      },
      products: [
        { id: `c-p-1`, refCode: `${newProductForm.title.substring(0,3).toUpperCase()}-1`, title: "Atelier Signature Item", description: "Minimalist layout clothing", price: newProductForm.heroPrice, tag: "100% Cotton", silhouette: "Voluminous" }
      ],
      story: {
        concept: newProductForm.heroSlogan,
        theme: newProductForm.brandStyle,
        details: "Seamless harmony created with the modern layout engine constraints and gold ratio layouts.",
        trigger: newProductForm.heroTitle,
        heritage: "EST. 2026 • DIGITAL WORKSHOP"
      },
      footer: {
        tagline: newProductForm.heroSlogan,
        coordinates: "48.8566° N, 2.3522° E",
        copyright: `© 2026 ${newProductForm.title.toUpperCase()}`
      },
      bgColor: newProductForm.bgColor,
      textColor: newProductForm.textColor,
      accentColor: newProductForm.accentColor,
      fontDisplay: "font-serif" as const
    };

    if (onAddTemplate) {
      onAddTemplate(newTpl);
    }
    setShowAddProductModal(false);
    logAction(`Atelier Storefront: Created interactive master product ${newTpl.title} with high-contrast palette!`);
  };

  const handleAddOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextId = `#AT_${1053 + orders.length}`;
    const nowStr = "刚刚";
    const newOrder = {
      id: nextId,
      time: nowStr,
      patron: newOrderForm.patron,
      brand: newOrderForm.brand,
      amount: newOrderForm.amount,
      status: "待配仓" as const
    };
    setOrders([newOrder, ...orders]);
    setShowAddOrderModal(false);
    logAction(`Shopify Orders: Appended new order ${nextId} under patron ${newOrder.patron}!`);
  };

  const handleUpdateOrderStatus = (status: "待配仓" | "运输中" | "已收货" | "已取消") => {
    if (activeOrderIndex === null) return;
    const copied = [...orders];
    copied[activeOrderIndex].status = status;
    setOrders(copied);
    logAction(`Shopify Orders: Updated order ${copied[activeOrderIndex].id} status to ${status}.`);
  };

  const handleDeleteOrder = () => {
    if (activeOrderIndex === null) return;
    const copied = [...orders];
    const removed = copied.splice(activeOrderIndex, 1)[0];
    setOrders(copied);
    setActiveOrderIndex(null);
    setShowOrderModal(false);
    logAction(`Shopify Orders: Removed order ${removed.id} from ledger.`);
  };

  const handleDiscountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeDiscountIndex !== null) {
      const copied = [...discounts];
      copied[activeDiscountIndex] = { ...discountForm };
      setDiscounts(copied);
      logAction(`Shopify Discounts: Revised discount terms for ${discountForm.code}.`);
    } else {
      if (discounts.some(d => d.code === discountForm.code)) {
        alert("该折扣码已存在，请修改代码名称。");
        return;
      }
      setDiscounts([...discounts, { ...discountForm, count: 0 }]);
      logAction(`Shopify Discounts: Enacted new discount code ${discountForm.code}.`);
    }
    setShowEditDiscountModal(false);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const currentPath = window.location.pathname;
    let targetPath = `/bj`;
    if (shopifyTab !== "online-store") {
      targetPath = `/bj/${shopifyTab}`;
      if (shopifySubTab !== "default" && shopifySubTab !== "") {
        targetPath = `/bj/${shopifyTab}/${shopifySubTab}`;
      }
    }
    if (currentPath !== targetPath && currentPath.startsWith("/bj")) {
      window.history.pushState({ section: "v0_ai_editor", shopifyTab, shopifySubTab }, "", targetPath);
    }
  }, [shopifyTab, shopifySubTab]);

  useEffect(() => {
    const handlePopStateInsideEditor = () => {
      const path = window.location.pathname;
      if (path === "/bj") {
        setShopifyTab("online-store");
        setShopifySubTab("default");
      } else if (path.startsWith("/bj/")) {
        const segments = path.substring(4).split("/");
        setShopifyTab(segments[0] || "online-store");
        setShopifySubTab(segments[1] || "default");
      }
    };
    window.addEventListener("popstate", handlePopStateInsideEditor);
    return () => {
      window.removeEventListener("popstate", handlePopStateInsideEditor);
    };
  }, []);
  const [activeSubTab, setActiveSubTab] = useState<"workspace" | "git">("workspace");
  const [showSidebar, setShowSidebar] = useState(true);
  const [rightActiveTab, setRightActiveTab] = useState<"ai" | "git">("ai");
  const [showPlusMenu, setShowPlusMenu] = useState(false);

  // Git version control dashboard states
  const [gitActiveTab, setGitActiveTab] = useState<"status" | "history">("status");
  const [gitBranch, setGitBranch] = useState("main");
  const [gitBranches, setGitBranches] = useState<string[]>(["main", "feature/aesthetic-whitespace", "feature/sharp-angles", "release/v1.0"]);
  const [gitFiles, setGitFiles] = useState<any[]>([]);
  const [gitHistory, setGitHistory] = useState<any[]>([]);
  const [gitLoading, setGitLoading] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");
  
  // Custom interactive code line-by-line Diff
  const [activeDiffFile, setActiveDiffFile] = useState<string | null>(null);
  const [activeDiffLines, setActiveDiffLines] = useState<any[]>([]);
  const [diffLoading, setDiffLoading] = useState(false);

  // Cloud push log streaming simulator
  const [gitPushing, setGitPushing] = useState(false);
  const [gitPushLogs, setGitPushLogs] = useState<string[]>([]);
  const [showPushConsole, setShowPushConsole] = useState(false);

  // Create branch modal/input
  const [newBranchName, setNewBranchName] = useState("");
  const [showCreateBranch, setShowCreateBranch] = useState(false);

  // Git state fetch engines
  const fetchGitStatus = async () => {
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/status");
      const data = await res.json();
      if (data.success) {
        setGitFiles(data.files || []);
        setGitBranch(data.branch || "main");
        if (data.availableBranches) {
          setGitBranches(data.availableBranches);
        }
      }
    } catch (err) {
      console.error("Git Status sync error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const fetchGitHistory = async () => {
    try {
      const res = await fetch("/api/git/log");
      const data = await res.json();
      if (data.success) {
        setGitHistory(data.history || []);
      }
    } catch (err) {
      console.error("Git Log fetch error", err);
    }
  };

  const handleStageFile = async (filePath: string) => {
    try {
      const res = await fetch("/api/git/stage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Status: 已暂存修改文件 (git add) => '${filePath}'`);
        fetchGitStatus();
      }
    } catch (err) {
      console.error("Git staging error", err);
    }
  };

  const handleUnstageFile = async (filePath: string) => {
    try {
      const res = await fetch("/api/git/unstage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Status: 已取消暂存文件 (git restore --staged) => '${filePath}'`);
        fetchGitStatus();
      }
    } catch (err) {
      console.error("Git staging error", err);
    }
  };

  const handleGitCommit = async () => {
    if (!commitMessage.trim()) return;
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/commit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: commitMessage,
          author: "Atelier AI Core <ai-atelier@lovable.dev>"
        })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Commit: 提交成功，当前 HEAD 在分支 '${gitBranch}' => "${commitMessage}"`);
        setCommitMessage("");
        fetchGitStatus();
        fetchGitHistory();
      }
    } catch (err) {
      console.error("Git commit error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const handleCheckoutBranch = async (branchName: string) => {
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/branch/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branchName })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Branch: 顺利切换至分支 '${branchName}'`);
        setActiveDiffFile(null); // Reset diff viewing so view re-aligns
        fetchGitStatus();
        fetchGitHistory();
      }
    } catch (err) {
      console.error("Checkout branch error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const handleCreateBranch = async () => {
    if (!newBranchName.trim()) return;
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/branch/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branchName: newBranchName })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Branch: 从当前 HEAD 拉出并切换至新分支 '${newBranchName}'`);
        setNewBranchName("");
        setShowCreateBranch(false);
        fetchGitStatus();
      }
    } catch (err) {
      console.error("Create branch error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const handleGitPush = async () => {
    try {
      setGitPushing(true);
      setShowPushConsole(true);
      setGitPushLogs(["[0s] 正在指配云端推送主线程..."]);
      
      const res = await fetch("/api/git/push", { method: "POST" });
      const data = await res.json();
      
      if (data.success) {
        let idx = 0;
        const interval = setInterval(() => {
          if (idx < data.logs.length) {
            setGitPushLogs(prev => [...prev, data.logs[idx]]);
            idx++;
          } else {
            clearInterval(interval);
            setGitPushing(false);
            logAction(`Git Push: 远端推送完毕，origin/${gitBranch} 状态已同步。🚀`);
          }
        }, 220);
      }
    } catch (err) {
      console.error("Git push error", err);
      setGitPushing(false);
    }
  };

  const handleFetchDiff = async (filePath: string) => {
    try {
      setDiffLoading(true);
      setActiveDiffFile(filePath);
      const res = await fetch(`/api/git/diff?file=${encodeURIComponent(filePath)}`);
      const data = await res.json();
      if (data.success) {
        setActiveDiffLines(data.diff || []);
      } else {
        setActiveDiffLines([]);
      }
    } catch (err) {
      console.error("Fetch diff error", err);
    } finally {
      setDiffLoading(false);
    }
  };

  const handleStageAll = async () => {
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/stage-all", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        logAction("Git Status: 一键暂存成功，全部本地修改文件已移至 Staging Area (git add .)");
        fetchGitStatus();
      }
    } catch (err) {
      console.error("Git stage-all error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const handleUnstageAll = async () => {
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/unstage-all", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        logAction("Git Status: 一键撤销暂存成功，全部工作区文件已被移出暂存区 (git restore --staged .)");
        fetchGitStatus();
      }
    } catch (err) {
      console.error("Git unstage-all error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const handleDiscardChanges = async (filePath: string) => {
    if (!confirm(`确定要撤销并丢弃文件 '${filePath}' 的所有本地修改吗？此操作不可逆！`)) return;
    try {
      setGitLoading(true);
      const res = await fetch("/api/git/discard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath })
      });
      const data = await res.json();
      if (data.success) {
        logAction(`Git Status: 已丢弃并在工作区完全撤销文件 '${filePath}' 的本地未提交改动`);
        fetchGitStatus();
        if (activeDiffFile === filePath) {
          setActiveDiffFile(null);
        }
      }
    } catch (err) {
      console.error("Git discard error", err);
    } finally {
      setGitLoading(false);
    }
  };

  const [aiCommitLoading, setAiCommitLoading] = useState(false);
  const handleGenerateAICommitMessage = async () => {
    try {
      setAiCommitLoading(true);
      const res = await fetch("/api/git/ai-commit-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          files: gitFiles,
          activeTemplateName: activeTemplate?.title || "Default Theme",
          layoutAlignment: layoutAlignment
        })
      });
      const data = await res.json();
      if (data.success && data.recommended) {
        setCommitMessage(data.recommended);
        logAction(`Atelier Copilot: 自动为您推荐并应用了高定设计版本摘要 => "${data.recommended}"`);
      }
    } catch (err) {
      console.error("AI commit message generation error", err);
    } finally {
      setAiCommitLoading(false);
    }
  };

  useEffect(() => {
    fetchGitStatus();
    fetchGitHistory();
  }, []);

  // Zoom level state
  const [zoomScale, setZoomScale] = useState<0.75 | 1 | 1.25>(1);

  // Storefront Designer Extension Configs
  const [layoutAlignment, setLayoutAlignment] = useState<"center" | "left" | "split">("center");
  const [showGridLines, setShowGridLines] = useState<boolean>(true);
  const [showGridOverlay12Col, setShowGridOverlay12Col] = useState<boolean>(false);
  const [canvasRatio, setCanvasRatio] = useState<"standard" | "portrait" | "cinematic">("standard");
  const [ctaStyle, setCtaStyle] = useState<"solid" | "outline" | "underline">("solid");
  const [activePresetId, setActivePresetId] = useState<string>("custom");

  // Chat/Aesthetic Copilot state
  const [userPrompt, setUserPrompt] = useState("");
  const [filterEnabled, setFilterEnabled] = useState(true);

  // Speech Recognition dictation state
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechStatus, setSpeechStatus] = useState<string | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const baseTextRef = useRef("");

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";

    rec.onstart = () => {
      setIsListening(true);
      setSpeechStatus("Listening... Speak now");
      logAction("V0 Dictation: Microphone access granted. Speak to dictate prompt refinement.");
    };

    rec.onresult = (event: any) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const combined = baseTextRef.current + (baseTextRef.current ? " " : "") + finalTranscript + interimTranscript;
      setUserPrompt(combined);
      setSpeechStatus(`Live preview: "${combined}"`);
    };

    rec.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (event.error === "not-allowed") {
        setSpeechStatus("Permission denied. Ensure microphone access is allowed.");
        logAction("V0 Dictation: Permission denied by user browser security rule.");
      } else if (event.error === "no-speech") {
        setSpeechStatus("No speech detected. Speak clearly.");
        logAction("V0 Dictation: No voice speech detected.");
      } else {
        setSpeechStatus(`Error: ${event.error}`);
        logAction(`V0 Dictation Error: ${event.error}`);
      }
    };

    rec.onend = () => {
      setIsListening(false);
      setSpeechStatus(null);
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
    };
  }, []);

  const toggleListening = () => {
    if (!speechSupported) {
      alert("Web Speech API is not supported in this browser. Please try Chrome or Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      baseTextRef.current = userPrompt;
      setSpeechStatus("Initializing microphone...");
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error("Failed to start speech recognition, retrying:", err);
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
          const rec = new SpeechRecognition();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = "en-US";
          rec.onstart = () => {
            setIsListening(true);
            setSpeechStatus("Listening... Speak now");
          };
          rec.onresult = (event: any) => {
            let interimTranscript = "";
            let finalTranscript = "";
            for (let i = event.resultIndex; i < event.results.length; ++i) {
              const transcript = event.results[i][0].transcript;
              if (event.results[i].isFinal) {
                finalTranscript += transcript;
              } else {
                interimTranscript += transcript;
              }
            }
            setUserPrompt(baseTextRef.current + (baseTextRef.current ? " " : "") + finalTranscript + interimTranscript);
          };
          rec.onerror = (e: any) => {
            setIsListening(false);
            setSpeechStatus(`Error: ${e.error}`);
          };
          rec.onend = () => {
            setIsListening(false);
            setSpeechStatus(null);
          };
          recognitionRef.current = rec;
          rec.start();
        }
      }
    }
  };
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [compilationStatus, setCompilationStatus] = useState("");
  const [complianceScore, setComplianceScore] = useState(98);
  const [activeCodeMode, setActiveCodeMode] = useState<"ui" | "tsx">("ui");
  const [showSecondaryMenu, setShowSecondaryMenu] = useState(false);

  // Open Lovable Memory Core (AI Modify Memory state)
  const [aestheticMemory, setAestheticMemory] = useState<Record<string, any>>({
    commercePacing: "atmospheric-storytelling",
    whitespaceRatio: 0.72,
    buttonCornersMode: "none",
    maxCtaLimit: 1,
    suppressGradients: true
  });

  // State to hold compiled code overriden by the Open Lovable Agent Core
  const [compiledCodeOverride, setCompiledCodeOverride] = useState<string | null>(null);

  // Custom generated title, subtext, and CTA overrides so the visual frame stays fully in sync!
  const [customTitle, setCustomTitle] = useState<string | null>(null);
  const [customSubtext, setCustomSubtext] = useState<string | null>(null);
  const [customCta, setCustomCta] = useState<string | null>(null);

  // Control Center Rules
  const [minPaddingPx, setMinPaddingPx] = useState<number>(120);
  const [maxColorCount, setMaxColorCount] = useState<number>(3);
  const [maxCtaLimit, setMaxCtaLimit] = useState<number>(1);
  const [buttonCornersMode, setButtonCornersMode] = useState<"none" | "sm" | "md">("none");
  const [suppressGradients, setSuppressGradients] = useState<boolean>(true);

  // Active loaded DNA configurations matching current activeTemplate
  const [activeBrandName, setActiveBrandName] = useState("");
  const [dnaTheme, setDnaTheme] = useState("");
  const [dnaQuote, setDnaQuote] = useState("");
  const [dnaDisplayFont, setDnaDisplayFont] = useState("font-serif");
  const [selectedBgColor, setSelectedBgColor] = useState("#171614");
  const [selectedTextColor, setSelectedTextColor] = useState("#E6E4E0");
  const [selectedAccentColor, setSelectedAccentColor] = useState("#C5B299");

  // Prompt history stream
  const [history, setHistory] = useState<Array<{
    sender: "user" | "v0" | "enhancer";
    text: string;
    enhancedText?: string;
    rulesOverridden?: string[];
  }>>([
    {
      sender: "v0",
      text: "V0 高定交互编辑器已初始化成功。请在左侧挑选设计底板并调节黄金排版尺寸，或在下方输入高定创意意向。AI 协处理器将根据奢美学律法框架，一键净化多余视觉噪点，实时编译出最富张力与极致留白的网页板块组件。"
    }
  ]);

  // Synchronize when the active template changes
  useEffect(() => {
    if (activeTemplate) {
      setActiveBrandName(activeTemplate.title);
      setDnaTheme(activeTemplate.story.theme);
      setDnaQuote(activeTemplate.story.concept);
      setDnaDisplayFont(activeTemplate.fontDisplay);
      setSelectedBgColor(activeTemplate.bgColor);
      setSelectedTextColor(activeTemplate.textColor);
      setSelectedAccentColor(activeTemplate.accentColor);
      setActivePresetId("custom");
      
      // Determine score based on characteristics
      let score = 95;
      if (activeTemplate.bgColor === "#171614" || activeTemplate.bgColor === "#FAF9F6" || activeTemplate.bgColor === "#0A0A0A") score += 3;
      if (activeTemplate.fontDisplay === "font-serif" || activeTemplate.fontDisplay === "font-mono") score += 2;
      setComplianceScore(Math.min(100, score));

      logAction(`V0 Editor: Synchronized layout DNA workspace with template '${activeTemplate.title}'`);
    } else if (allTemplates.length > 0) {
      onSelectTemplate(allTemplates[0]);
    }
  }, [activeTemplate, allTemplates]);

  // Real-world styled Shopify Customizer template publish save simulation
  const handleShopifySave = () => {
    setIsCompiling(true);
    setCompilationProgress(0);
    setCompilationStatus("Shopify: 正在核验构图 DNA 的极简度与合规指标...");
    logAction("Shopify Save: Initialized customizer template state save and compilation.");

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      if (progress === 20) {
        setCompilationStatus("Shopify: 正在清除无用留白干扰，重构组件属性流...");
        setCompilationProgress(20);
      } else if (progress === 40) {
        setCompilationStatus("Shopify: 正在编译高定色值，注入品牌元素安全阻尼器...");
        setCompilationProgress(45);
      } else if (progress === 60) {
        setCompilationStatus("Shopify: 正在打包 React 核心源码，进行 HMR 优化缓存...");
        setCompilationProgress(68);
      } else if (progress === 80) {
        setCompilationStatus("Shopify: 部署并生成静态 CSS 主板，装配完工...");
        setCompilationProgress(90);
      } else if (progress >= 100) {
        clearInterval(interval);
        setCompilationProgress(100);
        setIsCompiling(false);
        logAction(`Shopify Save: Online store theme template '${activeTemplate?.title || "Atelier"}' published successfully!`);
        alert(`恭喜！在线商店模板「${activeTemplate?.title || "Atelier"}」已完成最新美学改动，并成功保存发布！`);
      }
    }, 300);
  };

  // Real Open Lovable Agent execution flow!
  const handleExecutePrompt = async () => {
    if (!userPrompt.trim()) return;

    const rawInput = userPrompt;
    setUserPrompt("");
    logAction(`Open Lovable Core: Dispatched semantic prompt orchestrator for "${rawInput}"`);

    // Add user message to log stream
    setHistory(prev => [...prev, { sender: "user", text: rawInput }]);

    setIsCompiling(true);
    setCompilationProgress(5);
    setCompilationStatus("Open Lovable Brain: 正在拆解并进行意图分析 (Intent Analysis)...");

    try {
      // Step 1: Simulate the dynamic, interactive progress stage of our agent pipeline
      const p1 = new Promise((resolve) => setTimeout(() => {
        setCompilationProgress(30);
        setCompilationStatus("Open Lovable Brain: 载入主观美学策略，执行美学规则控制洗涤...");
        resolve(true);
      }, 700));

      const p2 = new Promise((resolve) => setTimeout(() => {
        setCompilationProgress(65);
        setCompilationStatus("Open Lovable Brain: 调度 Gemini 核进行空间多层级高定代码重排...”");
        resolve(true);
      }, 1400));

      const responsePromise = fetch("/api/agent/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: rawInput,
          activeTemplate,
          activePresetId,
          customDna: {
            background: selectedBgColor,
            text: selectedTextColor,
            accent: selectedAccentColor,
            fontDisplay: dnaDisplayFont,
            buttonCornersMode,
            padding: minPaddingPx
          },
          aestheticMemory
        })
      });

      const [res] = await Promise.all([responsePromise, p1, p2]);
      
      setCompilationProgress(90);
      setCompilationStatus("Open Lovable Brain: 重新对齐并校对黄金留白及 90° 直折角律法...");

      const data = await res.json();
      
      setTimeout(() => {
        setCompilationProgress(100);
        setCompilationStatus("Open Lovable Brain: 编译及材质拼装完成！");

        setTimeout(() => {
          setIsCompiling(false);

          if (data.success) {
            // Apply real resulting aesthetic parameters!
            if (data.aestheticMemory) {
              setAestheticMemory(data.aestheticMemory);
              
              // Apply color, radii, or fonts if they were modulated by the memory preference system
              if (data.aestheticMemory.bgColor) setSelectedBgColor(data.aestheticMemory.bgColor);
              if (data.aestheticMemory.textColor) setSelectedTextColor(data.aestheticMemory.textColor);
              if (data.aestheticMemory.fontDisplay) setDnaDisplayFont(data.aestheticMemory.fontDisplay);
              if (data.aestheticMemory.buttonCornersMode) setButtonCornersMode(data.aestheticMemory.buttonCornersMode);
            }

            // Save the resulting TSX component code overlay!
            if (data.compiledCode) {
              setCompiledCodeOverride(data.compiledCode);
            }

            // Apply compliance score from model
            setComplianceScore(data.complianceScore);

            // Attempt to extract title and subtext from user request if relevant, or match response
            const lowerInput = rawInput.toLowerCase();
            if (rawInput.length > 3 && (rawInput.includes("title") || rawInput.includes("text") || rawInput.includes("字") || rawInput.includes("标题") || rawInput.includes("名"))) {
              setCustomTitle(rawInput.replace(/["']/g, "").substring(0, 48).toUpperCase());
            }

            // Add co-creation responses with real rules and memory notices!
            const logSteps = data.planningSteps || [];
            
            setHistory(prev => [
              ...prev,
              {
                sender: "enhancer",
                text: `意图提纯: "${rawInput}"`,
                enhancedText: `[Open Lovable AI 大脑重载]：${data.description}。已应用静角约束、微材质质感并重构界面负空间。`,
                rulesOverridden: [
                  ...logSteps,
                  data.memoryNotice ? `美学记忆：${data.memoryNotice}` : null
                ].filter(Boolean) as string[]
              },
              {
                sender: "v0",
                text: data.memoryNotice 
                  ? `根据最新创意，已经通过 Open Lovable 完成多阶重排，并已修改存储了您的长效美学好恶：「${data.memoryNotice}」`
                  : `通过 Open Lovable 视觉协处理器完成多阶高级编译，板块已注入最新的高端美学约束，静默合规评绩定级为 ${data.complianceScore}%。`
              }
            ]);

            logAction(`Open Lovable Core: 渲染完毕。材质树更新已发布至沙箱运行容器。当前合规定级: ${data.complianceScore}%`);
          } else {
            setIsCompiling(false);
            alert("Orchestration pipeline returned error.");
          }
        }, 550);
      }, 600);

    } catch (err) {
      console.error("Open Lovable Agent Error:", err);
      setIsCompiling(false);
      logAction("Open Lovable Core Warning: Fallback model deployed due to API connection latency.");
    }
  };

  const getActiveCodePreview = () => {
    if (compiledCodeOverride) {
      return compiledCodeOverride;
    }
    return `import React from 'react';
import { motion } from 'motion/react';

// スタンドアロン V0.DIY STANDALONE STOREFRONT COMPONENT MODULE
// Brand Seed: ${activeBrandName} (${minPaddingPx}px Padding Restriction)
// Active Layout Posture: ${layoutAlignment.toUpperCase()} | Button Frame: ${ctaStyle.toUpperCase()}
// Luxury Compliance Index: ${complianceScore}%

export default function CustAtelierSection() {
  return (
    <div 
      className="w-full flex justify-center h-full select-none"
      style={{ 
        backgroundColor: "${selectedBgColor}", 
        color: "${selectedTextColor}",
        paddingTop: "${minPaddingPx}px",
        paddingBottom: "${minPaddingPx}px" 
      }}
    >
      <div className="w-full max-w-5xl px-8 flex ${layoutAlignment === "center" ? "flex-col items-center text-center space-y-6" : layoutAlignment === "left" ? "flex-col items-start text-left space-y-6" : "flex-col md:flex-row md:items-center md:justify-between text-left gap-8"}">
        
        {/* Editorial Text Block */}
        <div className="space-y-4 ${layoutAlignment === "split" ? "max-w-xl" : "w-full"}">
          {/* Spatial Segment indicator */}
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase opacity-75 block">
            SEC. III • ${activeBrandName.split(" ")[0].toUpperCase()}
          </span>

          {/* Display Typography */}
          <h3 className="${dnaDisplayFont} text-2xl md:text-4xl font-light leading-snug tracking-wider text-inherit uppercase">
            ${activeTemplate?.hero.title || "The Design of Silence"}
          </h3>

          {/* Symmetrical fine layout separator line */}
          ${layoutAlignment !== "split" ? `<hr className="w-10 ${layoutAlignment === "left" ? "mr-auto ml-0" : "mx-auto"} border-t" style={{ borderColor: "${selectedTextColor}33" }} />` : ""}

          {/* Editorial Subtext */}
          <p className="font-sans text-xs font-light leading-relaxed max-w-sm opacity-80">
            ${activeTemplate?.hero.subtext || "Formulated with custom coordinates, fine lines, and clean layouts."}
          </p>
        </div>

        {/* CTA Button Block */}
        <div className="pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-[9.5px] uppercase font-bold tracking-[0.2em] border duration-200 transition cursor-pointer ${ctaStyle === "solid" ? "px-6 py-3" : ctaStyle === "outline" ? "px-6 py-3 bg-transparent" : "px-0 py-1.5 border-b bg-transparent"}"
            style={{ 
              backgroundColor: ctaStyle === "solid" ? "${selectedTextColor}" : "transparent", 
              color: ctaStyle === "solid" ? "${selectedBgColor}" : "${selectedTextColor}",
              borderColor: "${selectedTextColor}",
              borderRadius: "${buttonCornersMode === "none" ? "0px" : buttonCornersMode === "sm" ? "4px" : "8px"}"
            }}
          >
            ${activeTemplate?.hero.primaryCta || "ACQUIRE BRUTALIST OBJECT"}
          </motion.button>
        </div>

      </div>
    </div>
  );
}`;
  };

  const currentDnaDetails = allTemplates.find(t => t.title === activeBrandName);

  return (
    <div className="flex flex-row bg-[#F1F1F3] w-full h-full select-none overflow-hidden font-sans relative">
      
      {/* 极简极致还原：Shopify 左侧主控导航栏 */}
      <div className="w-[240px] shrink-0 bg-[#EBEBEB] border-r border-[#D9D9D9] flex flex-col justify-between p-3 select-none h-full z-20">
        <div className="flex flex-col gap-5 min-h-0 overflow-y-auto scrollbar">
          
          {/* Shopify Premium Store Header */}
          <div className="flex items-center gap-2 px-2 py-1 select-none">
            <div className="w-6 h-6 rounded-md bg-[#1D1D1F] flex items-center justify-center shadow-sm shrink-0">
              <ShoppingBag className="w-3.5 h-3.5 text-[#95C34A]" />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[12px] font-extrabold tracking-tight text-[#1D1D1F]">shopify</span>
              <span className="text-[9px] text-[#616161] font-medium font-sans truncate max-w-[130px]">{storeIdentifier}</span>
            </div>
          </div>

          {/* Nav List with nested child submenu dropdown accordions */}
          <div className="flex flex-col gap-0.5 text-[11.5px] font-sans font-semibold text-[#303030]">
            
            {/* 1. HOME tab */}
            <button
              onClick={() => {
                setShopifyTab("home");
                setShopifySubTab("default");
                logAction("Shopify Nav: Clicked Home dashboard.");
              }}
              className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                shopifyTab === "home" 
                  ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.06)] font-extrabold" 
                  : "hover:bg-[#E2E2E2]/60 bg-transparent text-[#303030]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Home className="w-4 h-4 text-neutral-600" />
                <span>首页</span>
              </div>
            </button>

            {/* 2. ORDERS tab with submenu child list */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("orders");
                  setExpandedMenus(prev => ({ ...prev, orders: !prev.orders }));
                  logAction("Shopify Nav: Toggled Orders folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "orders" 
                    ? "bg-[#E2E2E2]/30 text-black font-extrabold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-neutral-600" />
                  <span>订单</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="bg-neutral-300 text-[9px] text-neutral-700 px-1.5 py-0.5 rounded-full font-sans font-bold">2</span>
                  {expandedMenus.orders ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
                </div>
              </button>
              
              {expandedMenus.orders && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "订单列表" },
                    { id: "drafts", name: "草稿订单 • Drafts" },
                    { id: "abandoned", name: "废弃结账 • Abandoned" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("orders");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Orders Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                        shopifyTab === "orders" && shopifySubTab === sub.id
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. PRODUCTS tab with submenu child list */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("products");
                  setExpandedMenus(prev => ({ ...prev, products: !prev.products }));
                  logAction("Shopify Nav: Toggled Products folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "products" 
                    ? "bg-[#E2E2E2]/30 text-black font-bold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-neutral-600" />
                  <span>商品</span>
                </div>
                {expandedMenus.products ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
              </button>
              
              {expandedMenus.products && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "商品列表" },
                    { id: "collections", name: "系列/分类 • Collections" },
                    { id: "gift-cards", name: "礼品卡 • Gift cards" },
                    { id: "inventory", name: "库存 • Inventory" },
                    { id: "purchase-orders", name: "采购订单 • POs" },
                    { id: "suppliers", name: "供应商 • Suppliers" },
                    { id: "transfers", name: "调拨 • Transfers" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("products");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Products Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-1.5 text-[10.5px] rounded-md transition border-none cursor-pointer truncate ${
                        shopifyTab === "products" && shopifySubTab === sub.id
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4. CUSTOMERS tab with segments */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("customers");
                  setExpandedMenus(prev => ({ ...prev, customers: !prev.customers }));
                  logAction("Shopify Nav: Toggled Customers folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "customers" 
                    ? "bg-[#E2E2E2]/30 text-black font-bold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-neutral-600" />
                  <span>客户</span>
                </div>
                {expandedMenus.customers ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
              </button>
              
              {expandedMenus.customers && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "客户列表" },
                    { id: "segments", name: "客户细分 • Segments" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("customers");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Customers Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                        shopifyTab === "customers" && shopifySubTab === sub.id
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 5. ANALYTICS tab */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("analytics");
                  setExpandedMenus(prev => ({ ...prev, analytics: !prev.analytics }));
                  logAction("Shopify Nav: Toggled Analytics folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "analytics" 
                    ? "bg-[#E2E2E2]/30 text-black font-bold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BarChart2 className="w-4 h-4 text-neutral-600" />
                  <span>分析</span>
                </div>
                {expandedMenus.analytics ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
              </button>
              
              {expandedMenus.analytics && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "概览 • Overview" },
                    { id: "reports", name: "报告 • Reports" },
                    { id: "live", name: "实时视图 • Live view" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("analytics");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Analytics Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                        shopifyTab === "analytics" && (shopifySubTab === sub.id || (sub.id === "default" && shopifySubTab === "overview"))
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 6. MARKETING tab with automations */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("marketing");
                  setExpandedMenus(prev => ({ ...prev, marketing: !prev.marketing }));
                  logAction("Shopify Nav: Toggled Marketing folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "marketing" 
                    ? "bg-[#E2E2E2]/30 text-black font-bold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Megaphone className="w-4 h-4 text-neutral-600" />
                  <span>市场营销</span>
                </div>
                {expandedMenus.marketing ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
              </button>
              
              {expandedMenus.marketing && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "营销活动 • Campaigns" },
                    { id: "automations", name: "自动化 • Automations" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("marketing");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Marketing Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                        shopifyTab === "marketing" && shopifySubTab === sub.id
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 7. DISCOUNTS tab */}
            <button
              onClick={() => {
                setShopifyTab("discounts");
                setShopifySubTab("default");
                logAction("Shopify Nav: Clicked Discounts coupons.");
              }}
              className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                shopifyTab === "discounts" 
                  ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.06)] font-extrabold" 
                  : "hover:bg-[#E2E2E2]/60 bg-transparent text-[#303030]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Ticket className="w-4 h-4 text-neutral-600" />
                <span>折扣</span>
              </div>
            </button>

            {/* 8. CONTENT hub */}
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setShopifyTab("content");
                  setExpandedMenus(prev => ({ ...prev, content: !prev.content }));
                  logAction("Shopify Nav: Toggled Content folder.");
                }}
                className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "content" 
                    ? "bg-[#E2E2E2]/30 text-black font-bold" 
                    : "hover:bg-[#E2E2E2]/50 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Layout className="w-4 h-4 text-neutral-600" />
                  <span>内容</span>
                </div>
                {expandedMenus.content ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
              </button>
              
              {expandedMenus.content && (
                <div className="pl-6.5 flex flex-col gap-0.5 mt-0.5 border-l border-neutral-350 ml-4 mb-1.5">
                  {[
                    { id: "default", name: "文件 • Files" },
                    { id: "metaobjects", name: "元对象 • Metaobjects" }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setShopifyTab("content");
                        setShopifySubTab(sub.id);
                        logAction(`Shopify Nav: Loaded Content Sub-tab: ${sub.name}`);
                      }}
                      className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                        shopifyTab === "content" && shopifySubTab === sub.id
                          ? "bg-white text-black font-bold shadow-3xs"
                          : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/45 bg-transparent"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Extra items (Markets, Finance) */}
            <button
              onClick={() => {
                setShopifyTab("markets");
                setShopifySubTab("default");
                logAction("Shopify Nav: Clicked Markets list.");
              }}
              className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                shopifyTab === "markets" 
                  ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.06)] font-extrabold" 
                  : "hover:bg-[#E2E2E2]/60 bg-transparent text-[#303030]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-neutral-600" />
                <span>Markets</span>
              </div>
            </button>

            <button
              onClick={() => {
                setShopifyTab("finance");
                setShopifySubTab("default");
                logAction("Shopify Nav: Clicked Finance stats.");
              }}
              className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                shopifyTab === "finance" 
                  ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.06)] font-extrabold" 
                  : "hover:bg-[#E2E2E2]/60 bg-transparent text-[#303030]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Landmark className="w-4 h-4 text-neutral-600" />
                <span>财务</span>
              </div>
            </button>

          </div>

          {/* Sales channels category */}
          <div className="flex flex-col gap-1 text-left px-2">
            <span className="text-[9.5px] font-bold text-neutral-500 uppercase tracking-widest leading-relaxed">销售渠道</span>
            
            <div className="flex flex-col gap-0.5 text-[11.5px] font-sans font-semibold text-[#303030]">
              <div className="flex flex-col">
                <button
                  onClick={() => {
                    setShopifyTab("online-store");
                    setExpandedMenus(prev => ({ ...prev, "online-store": !prev["online-store"] }));
                    logAction("Shopify Nav: Toggled Online Store folder.");
                  }}
                  className={`flex items-center justify-between w-full px-2 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                    shopifyTab === "online-store" 
                      ? "bg-[#E2E2E2]/30 text-black font-bold" 
                      : "hover:bg-[#E2E2E2]/65 bg-transparent text-[#303030]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Store className="w-4 h-4 text-neutral-600" />
                    <span>在线商店</span>
                  </div>
                  {expandedMenus["online-store"] ? <ChevronDown className="w-3 h-3 text-neutral-500" /> : <ChevronRight className="w-3 h-3 text-neutral-500" />}
                </button>
                
                {expandedMenus["online-store"] && (
                  <div className="pl-6 border-l border-neutral-300 ml-4 mb-1.5 flex flex-col gap-0.5 mt-0.5">
                    {[
                      { id: "default", name: "主题 • Themes" },
                      { id: "blog-posts", name: "博客文章 • Blogs" },
                      { id: "pages", name: "页面 • Pages" },
                      { id: "navigation", name: "导航 • Navigation" },
                      { id: "preferences", name: "偏好设置 • Prefs" }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setShopifyTab("online-store");
                          setShopifySubTab(sub.id);
                          logAction(`Shopify Nav: Loaded Online Store Sub-tab: ${sub.name}`);
                        }}
                        className={`text-left py-1 px-2 text-[10.5px] rounded-md transition border-none cursor-pointer ${
                          shopifyTab === "online-store" && shopifySubTab === sub.id
                            ? "bg-white text-black font-bold shadow-3xs"
                            : "text-neutral-500 hover:text-black hover:bg-[#E2E2E2]/40 bg-transparent"
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  setShopifyTab("ai-agents");
                  setShopifySubTab("default");
                  logAction("Shopify Nav: Loaded Shopify Sidekick Core AI Agents.");
                }}
                className={`flex items-center justify-between w-full px-2 py-1.5 rounded-lg transition-all duration-150 cursor-pointer border-none text-left ${
                  shopifyTab === "ai-agents" 
                    ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.06)] font-extrabold" 
                    : "hover:bg-[#E2E2E2]/65 bg-transparent text-[#303030]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-[#7A36F8]" />
                  <span>智能体</span>
                </div>
              </button>
            </div>
          </div>

          {/* Applications category */}
          <div className="flex flex-col gap-1 text-left px-2">
            <span className="text-[9.5px] font-bold text-[#6D6D6D] uppercase tracking-widest leading-relaxed">应用</span>
            <div className="flex flex-col gap-0.5 text-[11.5px] font-sans font-semibold text-[#303030]">
              <button
                onClick={() => {
                  logAction("Shopify Action: Clicked to search/add custom App plugin integrations.");
                  alert("Shopify Application directory successfully invoked!");
                }}
                className="flex items-center justify-between w-full px-2 py-1.5 rounded-lg transition-all duration-150 hover:bg-[#E2E2E2]/60 bg-transparent text-[#303030] border-none text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Plus className="w-4 h-4 text-[#8a8a8a]" />
                  <span>添加应用</span>
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Panel Settings + Premium Subscription Card */}
        <div className="flex flex-col gap-3 pt-2 border-t border-[#DFDFDF] text-left">
          
          <button
            onClick={() => {
              setShopifyTab("settings");
              logAction("Shopify Settings: Loaded system setup drawer.");
            }}
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg transition duration-150 w-full text-[11.5px] font-sans font-bold border-none ${
              shopifyTab === "settings" 
                ? "bg-white text-black shadow-3xs" 
                : "text-[#303030] hover:bg-[#E2E2E2]/60 bg-transparent cursor-pointer"
            }`}
          >
            <Settings className="w-4 h-4 text-neutral-600" />
            <span>设置</span>
          </button>

          {/* Real-life styled Shopify Premium Banner */}
          <div className="bg-[#0C1E24] text-white p-3 rounded-xl space-y-2 relative overflow-hidden flex flex-col justify-between select-none">
            <span className="text-[10.5px] font-bold text-[#E2E8F0]">试用期还剩 3 天结束</span>
            <span className="text-[9px] text-[#A0AEC0] leading-snug">以 <strong>€1</strong> 的价格订阅</span>
            <button
              onClick={() => {
                logAction("Shopify Premium: Package checkout initialized.");
                alert("Shopify Premium Package Trial enabled (€1 / Month tier unlocked).");
              }}
              className="bg-white hover:bg-neutral-100 text-[#0C1E24] font-extrabold text-[9.5px] py-1 rounded-lg transition w-full text-center tracking-wide border-none cursor-pointer"
            >
              选择套餐
            </button>
          </div>

        </div>

      </div>

      {/* 2. Main content container corresponding to chosen shopify tab */}
      <div className="flex-grow flex flex-row min-w-0 bg-[#F1F1F3] relative h-full">

        {shopifyTab !== "online-store" ? (
          shopifyTab === "home" ? (
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                <div className="space-y-0.5">
                  <h1 className="text-sm font-extrabold text-neutral-900 font-sans">店主主页</h1>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-neutral-500 font-mono">
                    最后更新: {new Date().toLocaleTimeString()}
                  </span>
                  <button
                    onClick={() => logAction("Shopify Home: Refreshing dashboard.")}
                    className="p-1.5 hover:bg-neutral-100 rounded-lg transition bg-transparent border-none cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-neutral-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 max-w-4xl mx-auto space-y-6 text-left w-full">
                {/* Trial Banner */}
                <div className="bg-[#1C181E] text-white p-5 rounded-2xl flex items-center justify-between shadow-xs">
                  <div className="space-y-1 pr-4">
                    <span className="text-xs font-bold font-sans block text-[#FFFFE5]">3个月，仅需 €1/月</span>
                    <p className="text-[10.5px] text-neutral-300">加入全球数百万成功商家，享受定制化 AI Co-Designer Sidekick 智囊团无缝建议。</p>
                  </div>
                  <button 
                    onClick={() => alert("Shopify Premium plan initiated!")}
                    className="bg-white text-black hover:bg-white/90 text-[10.5px] font-black px-4 py-2 rounded-xl transition cursor-pointer shrink-0 border-none"
                  >
                    选择一个套餐
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-lg font-black text-neutral-900">您好，我们开始吧。</h2>
                    <p className="text-[11px] text-neutral-500 font-medium font-sans">定制您的在线销售模版，向全球买家输出极致的包豪斯美学排版。</p>
                  </div>
                  <span className="text-xs text-neutral-500 font-bold bg-white px-3 py-1.5 border border-[#e5e5e5] rounded-xl select-text">
                    有任何问题吗？拨叫: 800 836 977
                  </span>
                </div>

                {/* Shopify Tasks Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-[#e1e2e4] rounded-2xl p-5 flex gap-4 hover:shadow-2xs transition">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl border border-neutral-200/50 shrink-0 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-neutral-500" />
                    </div>
                    <div className="space-y-3 text-left">
                      <div className="space-y-1">
                        <h3 className="text-xs font-extrabold text-neutral-900">添加您的第一款产品</h3>
                        <p className="text-[10.5px] text-neutral-500 leading-relaxed font-sans">首先请在产品列表添加一款高端高分子配饰、或者是奢华服装单品。还没准备好？可以先从设计编辑开始导入样本。</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => setShopifyTab("products")}
                          className="bg-[#1a1a1a] hover:bg-neutral-800 text-white text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer border-none"
                        >
                          添加产品
                        </button>
                        <button 
                          onClick={() => {
                            setShopifyTab("online-store");
                            logAction("Shopify Home: Load custom luxury commerce template view.");
                          }}
                          className="bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-800 text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer"
                        >
                          导入默认示例
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#e1e2e4] rounded-2xl p-5 flex gap-4 hover:shadow-2xs transition">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl border border-neutral-200/50 shrink-0 flex items-center justify-center">
                      <Store className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div className="space-y-3 text-left">
                      <div className="space-y-1">
                        <h3 className="text-xs font-extrabold text-neutral-900">自定义您的在线商店</h3>
                        <p className="text-[10.5px] text-neutral-500 leading-relaxed font-sans">定制您的Logo、高端高饱和度颜色、大片摄影配图，让您的个人品牌焕发生机。</p>
                      </div>
                      <button 
                        onClick={() => setShopifyTab("online-store")}
                        className="bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 text-[10.5px] font-bold px-3.5 py-1.5 rounded-lg transition w-max cursor-pointer"
                      >
                        自定义模板
                      </button>
                    </div>
                  </div>
                </div>

                {/* Performance overview block */}
                <div className="bg-white border border-[#e1e2e4] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                    <div className="flex flex-col text-left">
                      <h4 className="text-xs font-extrabold text-neutral-800 uppercase tracking-widest leading-none">设置 Shopify Payments 状态</h4>
                      <span className="text-[9.5px] text-neutral-400 font-sans mt-1">即刻启用全球极速支付通道，支持 Visa, Apple Pay 及 Klarna 定额分期。</span>
                    </div>
                    <span className="bg-blue-50 text-blue-700 text-[8.5px] font-mono font-bold px-2 py-0.5 rounded border border-blue-200 shrink-0 select-none">
                      推荐启用
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div className="p-3 bg-neutral-50/50 border border-neutral-100 rounded-xl text-left space-y-1">
                      <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">在线商店转化率</span>
                      <p className="text-base font-extrabold text-neutral-800 font-mono">2.84%</p>
                    </div>
                    <div className="p-3 bg-neutral-50/50 border border-neutral-100 rounded-xl text-left space-y-1">
                      <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">昨日总订单笔数</span>
                      <p className="text-base font-extrabold text-neutral-800 font-mono">152 笔</p>
                    </div>
                    <div className="p-3 bg-neutral-50/50 border border-neutral-100 rounded-xl text-left space-y-1">
                      <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">今日智能 Sidekick 协作时长</span>
                      <p className="text-base font-extrabold text-[#7A36F8] font-mono">34.5 分钟</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : shopifyTab === "products" ? (
            /* Products tab with full nested submenu router */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              {shopifySubTab === "collections" ? (
                /* COLLECTIONS */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">高定制分类目录 (Collections)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">梳理品牌美学调性专题板块，优化前台买家的感性检索路径。</p>
                    </div>
                    <span className="text-[10.5px] bg-[#FAF9F6] text-neutral-700 font-bold px-2.5 py-1 rounded-full border border-neutral-300">
                      专题系列: {collections.length} 个
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    {/* Inline creator */}
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">快捷创立美学系列</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">产品系列标题 (Title)</label>
                          <input 
                            type="text" 
                            placeholder="如: S/S 25 巴洛克再生解构专题" 
                            value={newCollectionForm.title} 
                            onChange={(e) => setNewCollectionForm(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">零售前台可见度</label>
                          <select 
                            value={newCollectionForm.visibility} 
                            onChange={(e) => setNewCollectionForm(prev => ({ ...prev, visibility: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          >
                            <option value="显示">在线商店完全公开 (Show)</option>
                            <option value="隐藏">私域限时配仓隐藏 (Hidden)</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          if (!newCollectionForm.title.trim()) {
                            alert("请填写系列专题标题！");
                            return;
                          }
                          const colId = `col-${Date.now()}`;
                          setCollections([...collections, {
                            id: colId,
                            title: newCollectionForm.title,
                            productCount: 0,
                            visibility: newCollectionForm.visibility
                          }]);
                          logAction(`Shopify Products: Brand Collection ${newCollectionForm.title} is now compiled into Store channels.`);
                          setNewCollectionForm({ title: "", visibility: "显示" });
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        生成并载入系列
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">系列标识 (ID)</th>
                            <th className="p-4">系列专题主题</th>
                            <th className="p-4 text-center">关联奢件数量</th>
                            <th className="p-4 text-center">发布通道状态</th>
                            <th className="p-4 text-right">动作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {collections.map((col) => (
                            <tr key={col.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono text-neutral-400">{col.id}</td>
                              <td className="p-4 font-bold text-neutral-900">{col.title}</td>
                              <td className="p-4 text-center font-bold text-neutral-600">{col.productCount} 件宝贝</td>
                              <td className="p-4 text-center">
                                <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 border rounded-full ${
                                  col.visibility === "显示" ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-amber-700 bg-amber-50 border-amber-200"
                                }`}>
                                  ● {col.visibility}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <button
                                  onClick={() => {
                                    setCollections(collections.filter(c => c.id !== col.id));
                                    logAction(`Shopify Products: Retracted collection ${col.title}`);
                                  }}
                                  className="text-red-600 hover:text-red-800 text-xs font-bold border-none bg-transparent cursor-pointer"
                                >
                                  移去专题
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "gift_cards" ? (
                /* GIFT CARDS */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">礼金券流传总线 (Gift Cards)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">为顶级 Patrons 发放、充值数码礼金代码及尊贵的实体对账支票扣抵券。</p>
                    </div>
                    <span className="text-[10px] font-mono bg-stone-900 text-stone-100 font-bold px-3 py-1 rounded-full">
                      礼金预存池: € {giftCards.reduce((sum, g) => sum + g.balance, 0).toLocaleString()}
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">发行专属大牌贵客礼码</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">定制专享面额 (€)</label>
                          <input 
                            type="number" 
                            placeholder="500" 
                            value={newGiftCardForm.balance} 
                            onChange={(e) => setNewGiftCardForm(prev => ({ ...prev, balance: Number(e.target.value) }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">礼金代码 (自定义或留空自动生成)</label>
                          <input 
                            type="text" 
                            placeholder="留空则由系统自主生成" 
                            value={newGiftCardForm.code} 
                            onChange={(e) => setNewGiftCardForm(prev => ({ ...prev, code: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none block"
                          />
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const code = newGiftCardForm.code.trim() || `VIP_${Math.floor(1000 + Math.random() * 9000)}_GIFT`;
                          const newId = `GF_${4000 + giftCards.length}`;
                          setGiftCards([...giftCards, {
                            id: newId,
                            code: code,
                            balance: newGiftCardForm.balance || 300,
                            expiry: "2028-12-31",
                            status: "已激活"
                          }]);
                          logAction(`Shopify Gift Cards: Generated gift token ${code} for amount € ${newGiftCardForm.balance}`);
                          setNewGiftCardForm({ balance: 250, code: "" });
                          alert(`🎁 礼金券发行成功！代码【${code}】面金 €${newGiftCardForm.balance || 300} 已上线。`);
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        印制发行礼金代码
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">系统追踪 ID</th>
                            <th className="p-4">券面代付礼码</th>
                            <th className="p-4">尚余可用面值</th>
                            <th className="p-4">保质截至日期</th>
                            <th className="p-4 text-center">状态</th>
                            <th className="p-4 text-right">干预</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {giftCards.map((g) => (
                            <tr key={g.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono font-bold text-neutral-400">{g.id}</td>
                              <td className="p-4 font-mono font-black text-neutral-900">{g.code}</td>
                              <td className="p-4 font-mono font-extrabold text-[#7A36F8]">€ {g.balance.toLocaleString()}</td>
                              <td className="p-4 text-neutral-500 font-medium">{g.expiry}</td>
                              <td className="p-4 text-center">
                                <span className="inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                                  ● {g.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <button
                                  onClick={() => {
                                    setGiftCards(giftCards.map(item => item.id === g.id ? { ...item, balance: Math.max(0, item.balance - 100), status: item.balance <= 100 ? "完全抵扣已核销" : "部分使用" } : item));
                                    logAction(`Shopify Gift Cards: Debited € 100 from coupon ${g.code}`);
                                  }}
                                  className="text-stone-900 font-extrabold hover:text-stone-700 border-none bg-transparent text-xs cursor-pointer"
                                >
                                  核销 €100
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "inventory" ? (
                /* INVENTORY MANAGER with adjustable stock */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">奢件精密库存对数 (Inventory)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">高定底盘实时原料与款式储备量，可点击 "+" 或 "-" 手动干预备件数量对齐。</p>
                    </div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-250 font-bold px-3 py-1 rounded-full">
                      仓内总备件: {Object.values(inventory).reduce((a, b) => a + b, 0)} Pcs
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">款式大牌底盘组件</th>
                            <th className="p-4">排盘归属品类</th>
                            <th className="p-4">当前实物储备量</th>
                            <th className="p-4 text-center">状态水位</th>
                            <th className="p-4 text-right">交互式微调数量 (Inventory Adjustment)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {Object.entries(inventory).map(([prodName, qty]) => {
                            const isLow = qty < 15;
                            return (
                              <tr key={prodName} className="hover:bg-neutral-50/50 transition">
                                <td className="p-4 font-extrabold text-stone-900">{prodName} Atelier Signature</td>
                                <td className="p-4 text-neutral-500 font-sans font-medium">高定版式定制底槽</td>
                                <td className="p-4 font-mono font-black text-xs text-neutral-900">{qty} 件在库</td>
                                <td className="p-4 text-center">
                                  <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 border rounded-full ${
                                    isLow ? "text-red-700 bg-red-50 border-red-200 animate-pulse" : "text-emerald-700 bg-emerald-50 border-emerald-250"
                                  }`}>
                                    ● {isLow ? "水位偏低 - 备货警报" : "安全存量"}
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  <div className="inline-flex items-center gap-1.5 bg-neutral-100 p-0.5 rounded-lg border">
                                    <button
                                      onClick={() => {
                                        setInventory(prev => ({ ...prev, [prodName]: Math.max(0, qty - 5) }));
                                        logAction(`Shopify Stock: Reduced ${prodName} stock level (-5)`);
                                      }}
                                      className="w-6 h-6 rounded bg-white hover:bg-neutral-50 border-none flex items-center justify-center font-bold text-stone-950 font-mono text-xs cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="w-8 text-center font-mono font-black text-xs text-stone-900">{qty}</span>
                                    <button
                                      onClick={() => {
                                        setInventory(prev => ({ ...prev, [prodName]: qty + 5 }));
                                        logAction(`Shopify Stock: Supplemented ${prodName} stock level (+5)`);
                                      }}
                                      className="w-6 h-6 rounded bg-white hover:bg-neutral-50 border-none flex items-center justify-center font-bold text-stone-950 font-mono text-xs cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "purchase_orders" ? (
                /* PURCHASE ORDERS */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">向上采购清单 (Purchase Orders)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">从意大利奢侈品天然磨坊或比利时高标准辅件工坊批量调采的批次清单。</p>
                    </div>
                    <span className="text-[10px] bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold px-3 py-1 rounded-full">
                      采购在途: {purchaseOrders.length} 期计划
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">向优选供应商递送采购计划 (Replenish PO)</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">优选供应商对象</label>
                          <select 
                            value={newPOForm.supplier} 
                            onChange={(e) => setNewPOForm(prev => ({ ...prev, supplier: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          >
                            {suppliers.map(s => <option key={s.name} value={s.name}>{s.name} - {s.contact}</option>)}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">物料采购订购数量 (Pcs)</label>
                          <input 
                            type="number" 
                            placeholder="如: 120" 
                            value={newPOForm.qty} 
                            onChange={(e) => setNewPOForm(prev => ({ ...prev, qty: Number(e.target.value) }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const newId = `PO-AW26-0${3 + purchaseOrders.length}`;
                          setPurchaseOrders([...purchaseOrders, {
                            id: newId,
                            supplier: newPOForm.supplier,
                            status: "运输途中",
                            date: new Date().toISOString().split('T')[0],
                            qty: Number(newPOForm.qty) || 100
                          }]);
                          logAction(`Shopify PO: Issued purchase demand order ${newId} with size ${newPOForm.qty}`);
                          alert(`📦 采购申请已在 Sidekick 系统对账成册，已自动下达给：${newPOForm.supplier}`);
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        签发采购意向合同
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">采购单号</th>
                            <th className="p-4">供应商契约</th>
                            <th className="p-4">订购总量</th>
                            <th className="p-4">建置时间</th>
                            <th className="p-4 text-center">状态</th>
                            <th className="p-4 text-right">流转控制</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {purchaseOrders.map((po) => (
                            <tr key={po.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono font-bold text-neutral-900">{po.id}</td>
                              <td className="p-4 font-bold text-stone-800">{po.supplier}</td>
                              <td className="p-4 font-mono font-black text-xs">{po.qty} Pcs</td>
                              <td className="p-4 text-neutral-500">{po.date}</td>
                              <td className="p-4 text-center">
                                <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 border rounded-full ${
                                  po.status === "全部已签收" ? "text-emerald-700 bg-emerald-50 border-emerald-250" : "text-blue-700 bg-blue-50 border-blue-250"
                                }`}>
                                  ● {po.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                {po.status !== "全部已签收" ? (
                                  <button
                                    onClick={() => {
                                      setPurchaseOrders(purchaseOrders.map(item => item.id === po.id ? { ...item, status: "全部已签收" } : item));
                                      logAction(`Shopify PO: Cargo arrived and checked in for ${po.id}`);
                                      alert(`🎉 已办妥签收查验！物料（件数：${po.qty}）已全部调拨入账对应骨架库存。`);
                                    }}
                                    className="bg-neutral-950 hover:bg-neutral-800 text-white text-[10px] font-bold px-2.5 py-1 rounded"
                                  >
                                    一键签收核存
                                  </button>
                                ) : (
                                  <span className="text-neutral-400 font-semibold text-[10px] px-2">契约已履约完结</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "suppliers" ? (
                /* SUPPLIERS */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">奢牌特供材料商档案 (Suppliers)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">与巴黎、米兰顶级面料工厂、拉链工艺所及专属金属代加工行的数字连接。</p>
                    </div>
                    <span className="text-[10px] bg-stone-900 text-stone-100 font-bold px-2.5 py-1 rounded-full">
                      合作工坊数: {suppliers.length}
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    {/* Inline Creator */}
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">录入意大利、比利时顶级供货商档案</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">供货商商号 (Supplier Name)</label>
                          <input 
                            type="text" 
                            placeholder="如: Sviluppo Metal Ltd (圣马力诺精雕)" 
                            value={newSupplierForm.name} 
                            onChange={(e) => setNewSupplierForm(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">主联络人官衔</label>
                          <input 
                            type="text" 
                            placeholder="如: Dr. Alberto Rossi" 
                            value={newSupplierForm.contact} 
                            onChange={(e) => setNewSupplierForm(prev => ({ ...prev, contact: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">供货商电子邮箱 (Email)</label>
                          <input 
                            type="email" 
                            placeholder="alberto@sviluppo.sm" 
                            value={newSupplierForm.email} 
                            onChange={(e) => setNewSupplierForm(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          if (!newSupplierForm.name.trim()) {
                            alert("供货商号为必填项！");
                            return;
                          }
                          setSuppliers([...suppliers, {
                            name: newSupplierForm.name,
                            contact: newSupplierForm.contact || "N/A",
                            email: newSupplierForm.email || "office@atelier.com",
                            status: "在线连接"
                          }]);
                          logAction(`Shopify Suppliers: Attached new luxury artisan factory ${newSupplierForm.name}`);
                          setNewSupplierForm({ name: "", contact: "", email: "", status: "已认证" });
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        记录特供商商联
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs border-none">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {suppliers.map(s => (
                          <div key={s.name} className="bg-white border border-neutral-200 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                            <div className="space-y-1">
                              <span className="text-[9.5px] uppercase font-mono px-2 py-0.5 tracking-wider bg-stone-100 text-stone-700 font-black border rounded">
                                {s.status}
                              </span>
                              <h3 className="text-sm font-black text-stone-900 font-sans pt-1.5">{s.name}</h3>
                              <p className="text-[11px] text-neutral-500">
                                商务联络尊官: <strong className="text-stone-800">{s.contact}</strong>
                              </p>
                              <code className="text-[10px] text-stone-400 font-mono block">{s.email}</code>
                            </div>
                            <button
                              onClick={() => {
                                setSuppliers(suppliers.filter(item => item.name !== s.name));
                                logAction(`Shopify Suppliers: Discharged supplier relationship: ${s.name}`);
                              }}
                              className="text-red-600 hover:text-red-800 border-none bg-transparent text-left font-extrabold text-xs cursor-pointer block"
                            >
                              移去此工坊档案
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "transfers" ? (
                /* TRANSFERS */
                <div className="flex flex-col h-full text-left">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">多工坊库存转仓与调拨追踪 (Transfers)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">追踪高定工艺配件从米兰立裁、巴黎打样或鹿特丹配发大库间的转移进度。</p>
                    </div>
                    <span className="text-[10px] bg-[#FAF9F6] text-stone-700 border border-neutral-300 font-bold px-2.5 py-1 rounded-full">
                      转移计划: {transfers.length} 笔活动
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 w-full">
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">建置内调流转批次 (Draft Inter-Atelier Transfer)</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">始发配发中心 (Origin)</label>
                          <select 
                            value={newTransferForm.origin} 
                            onChange={(e) => setNewTransferForm(prev => ({ ...prev, origin: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          >
                            <option value="巴黎立裁打样中心">巴黎立裁打样中心 (Paris Atelier)</option>
                            <option value="米兰配饰加工厂">米兰配饰加工厂 (Milano Studio)</option>
                            <option value="中国精细刺绣处">中国精细刺绣处 (Suzhou Guild)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">收容目的地仓库 (Destination)</label>
                          <select 
                            value={newTransferForm.destination} 
                            onChange={(e) => setNewTransferForm(prev => ({ ...prev, destination: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          >
                            <option value="鹿特丹仓储总库">鹿特丹仓储总库 (Rotterdam Depot)</option>
                            <option value="布鲁塞尔配货中心">布鲁塞尔配货中心 (Brussels Depot)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">调拨数量 (Pcs)</label>
                          <input 
                            type="number" 
                            placeholder="如: 45" 
                            value={newTransferForm.qty} 
                            onChange={(e) => setNewTransferForm(prev => ({ ...prev, qty: Number(e.target.value) }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const newId = `TR_882${2 + transfers.length}`;
                          setTransfers([...transfers, {
                            id: newId,
                            origin: newTransferForm.origin,
                            destination: newTransferForm.destination,
                            qty: Number(newTransferForm.qty) || 50,
                            status: "正在配送"
                          }]);
                          logAction(`Shopify Transfer: Initialized transit plan ${newId} (qty: ${newTransferForm.qty})`);
                          alert(`🚛 调拨指示发布！批次号 ${newId} 专属物料已登记启程流转。`);
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        印制调拨发货面单
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">调拨指令单号</th>
                            <th className="p-4">发出港 (Origin)</th>
                            <th className="p-4">收容港 (Destination)</th>
                            <th className="p-4">转拨总量 (QTY)</th>
                            <th className="p-4 text-center">流转状态</th>
                            <th className="p-4 text-right">人工校验</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {transfers.map((tr) => (
                            <tr key={tr.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono font-bold text-neutral-900">{tr.id}</td>
                              <td className="p-4 text-stone-800 font-bold">{tr.origin}</td>
                              <td className="p-4 text-stone-800 font-bold">{tr.destination}</td>
                              <td className="p-4 font-mono text-neutral-700 font-black">{tr.qty} Pcs</td>
                              <td className="p-4 text-center">
                                <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 border rounded-full ${
                                  tr.status === "已完成" ? "text-emerald-700 bg-emerald-50 border-emerald-250" : "text-blue-700 bg-blue-50 border-blue-200"
                                }`}>
                                  ● {tr.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                {tr.status !== "已完成" ? (
                                  <button
                                    onClick={() => {
                                      setTransfers(transfers.map(item => item.id === tr.id ? { ...item, status: "已完成" } : item));
                                      logAction(`Shopify Transfer: Confirmed item checkin for transfer ID: ${tr.id}`);
                                      alert(`🎉 已向对端确认签收！数量为 ${tr.qty} 备件调拨正式收口。`);
                                    }}
                                    className="bg-[#7A36F8] hover:bg-[#6029cf] text-white text-[10px] font-bold px-2.5 py-1.5 rounded cursor-pointer border-none"
                                  >
                                    校准入库
                                  </button>
                                ) : (
                                  <span className="text-emerald-700 font-black text-[10px] px-2.5">已验讫</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                /* STANDARD HIGHEST FIDELITY PRODUCTS / MODEL LAYOUT */
                <div className="flex flex-col h-full">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">款型清单与高定骨架 (Products)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">尊享定制大牌微调器与排盘清单，支持随时发布、微调间距及装配进画布微雕。</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowAddProductModal(true);
                        logAction("Shopify Products: Summoned dialog to design and append a custom model.");
                      }}
                      className="bg-black hover:bg-neutral-800 text-white px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer border-none"
                    >
                      + 新增产品
                    </button>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-4 text-left w-full">
                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-2xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-extrabold text-neutral-500 border-b border-neutral-100 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">模版/高定对象</th>
                            <th className="p-4">排盘分类</th>
                            <th className="p-4">渲染美学调性</th>
                            <th className="p-4">发布状态</th>
                            <th className="p-4 text-right">动作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {allTemplates.map((t, idx) => {
                            const dotColors = ["#E65A28", "#111111", "#C1AD90", "#2B312C", "#1D1D1F", "#888888"];
                            const circleColor = dotColors[idx % dotColors.length];
                            return (
                              <tr key={t.id} className="hover:bg-neutral-50/50 transition">
                                <td className="p-4">
                                  <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full block border shrink-0" style={{ backgroundColor: circleColor }} />
                                    <span className="font-extrabold text-neutral-900">{t.title}</span>
                                  </div>
                                </td>
                                <td className="p-4 text-neutral-500 font-sans font-medium">{t.category}</td>
                                <td className="p-4 text-neutral-500 font-medium">
                                  <span className="bg-neutral-100 text-[10px] px-2 py-0.5 rounded-full border border-neutral-200">
                                    {t.brandStyle || "包豪斯极简"}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 border border-emerald-250 rounded-full">
                                    已发布 (Active)
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  <button
                                    onClick={() => {
                                      onSelectTemplate(t);
                                      setShopifyTab("online-store");
                                      logAction(`Shopify Products: Selected template: ${t.title}`);
                                    }}
                                    className="text-stone-900 hover:text-stone-700 text-[11px] font-extrabold px-3 py-1.5 bg-neutral-50 hover:bg-neutral-100 rounded border border-neutral-300 transition cursor-pointer"
                                  >
                                    装配进画布微调
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : shopifyTab === "ai-agents" ? (
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] text-left shrink-0">
                <h1 className="text-sm font-black text-neutral-900 flex items-center gap-1.5 leading-none">
                  <Cpu className="w-4 h-4 text-[#7A36F8]" /> 智能代理核心状态面板
                </h1>
              </div>

              <div className="p-6 max-w-2xl mx-auto space-y-6 text-left w-full">
                <div className="bg-white border border-[#e1e2e4] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 text-[#7A36F8]" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-xs font-bold text-neutral-900">Sidekick AI 协作激活状态</h3>
                      <p className="text-[11px] text-neutral-500 font-sans">通过 Google AI 脑点波协创大脑，支持高维度语意翻译、智能版面净化。</p>
                    </div>
                  </div>

                  <div className="border-t border-neutral-100 pt-4 grid grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-neutral-50 rounded-xl space-y-1">
                      <strong className="block text-[9px] text-neutral-400 uppercase tracking-widest font-mono">美学强化器模块</strong>
                      <span className="text-emerald-700 font-bold block">● 已启用 (ACTIVE)</span>
                    </div>
                    <div className="p-3 bg-neutral-50 rounded-xl space-y-1">
                      <strong className="block text-[9px] text-neutral-400 uppercase tracking-widest font-mono">热更新打包引擎</strong>
                      <span className="text-emerald-700 font-bold block">● 200ms 高速响应</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : shopifyTab === "orders" ? (
            /* Orders Dashboard Tab */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              {shopifySubTab === "drafts" ? (
                /* DRAFTS SUB-TAB */
                <div className="flex flex-col h-full">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">草稿订单中心 (Draft Orders)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">暂存买家意向订购单，支持一键转为正式订单进行分仓发货。</p>
                    </div>
                    <div className="bg-amber-50 text-amber-800 text-[10px] font-bold px-3 py-1 rounded-full border border-amber-200">
                      草稿总值: € {drafts.reduce((sum, d) => sum + d.amount, 0).toLocaleString()} (共 {drafts.length} 笔)
                    </div>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 text-left w-full">
                    {/* Compact creation card */}
                    <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-3 shadow-3xs">
                      <h3 className="text-xs font-extrabold text-neutral-900 uppercase tracking-widest">拟定新买家收藏意向 (生成草稿单)</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">收藏家姓名 (Patron)</label>
                          <input 
                            type="text" 
                            placeholder="玛丽亚 • 凡 • 艾克" 
                            value={newDraftForm.patron} 
                            onChange={(e) => setNewDraftForm(prev => ({ ...prev, patron: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">所订奢选美学框架</label>
                          <select 
                            value={newDraftForm.brand} 
                            onChange={(e) => setNewDraftForm(prev => ({ ...prev, brand: e.target.value }))}
                            className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg p-2 text-xs outline-none"
                          >
                            <option value="Aesop Atelier (伊索)">伊索沙龙居停 (Aesop Edition)</option>
                            <option value="Hermès Signature (爱马仕)">爱马仕御制皮革 (Hermès Edition)</option>
                            <option value="Margiela Avant-Garde (马吉拉)">梅森马吉拉解构 (Margiela Edition)</option>
                            <option value="Celine Symmetric (思琳)">思琳金律对称 (Celine Edition)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider block">意向预估价 (EUR)</label>
                          <div className="relative">
                            <span className="absolute left-2.5 top-1.5 text-neutral-400 text-xs font-bold">€</span>
                            <input 
                              type="number" 
                              value={newDraftForm.amount} 
                              onChange={(e) => setNewDraftForm(prev => ({ ...prev, amount: Number(e.target.value) }))}
                              className="w-full bg-white border border-neutral-300 focus:border-black rounded-lg py-1.5 pl-6 pr-2 text-xs outline-none"
                            />
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          if (!newDraftForm.patron.trim()) {
                            alert("请填写买家姓名！");
                            return;
                          }
                          const newId = `#DFT_00${42 + drafts.length}`;
                          setDrafts([...drafts, {
                            id: newId,
                            patron: newDraftForm.patron,
                            brand: newDraftForm.brand,
                            amount: Number(newDraftForm.amount),
                            status: "草稿已保存",
                            date: new Date().toISOString().split('T')[0]
                          }]);
                          logAction(`Shopify Drafts: Drafted ${newId} for ${newDraftForm.patron}`);
                          setNewDraftForm(prev => ({ ...prev, patron: "" }));
                        }}
                        className="bg-black hover:bg-neutral-850 text-white text-[11px] font-bold px-4 py-2 rounded-lg cursor-pointer border-none"
                      >
                        生成新意向草稿单
                      </button>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">草稿单号</th>
                            <th className="p-4">创建时间</th>
                            <th className="p-4">意向买家 ID</th>
                            <th className="p-4">预定排盘骨架</th>
                            <th className="p-4 font-mono">预估总价</th>
                            <th className="p-4">状态</th>
                            <th className="p-4 text-right">转化动作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {drafts.length === 0 ? (
                            <tr>
                              <td colSpan={7} className="p-6 text-center text-neutral-400 font-sans">
                                意向清单为空，请于上方快捷拟定新的尊属草稿单。
                              </td>
                            </tr>
                          ) : (
                            drafts.map((d) => (
                              <tr key={d.id} className="hover:bg-neutral-50/50 transition">
                                <td className="p-4 font-mono font-bold text-neutral-900">{d.id}</td>
                                <td className="p-4 text-neutral-500">{d.date || "2026-05-24"}</td>
                                <td className="p-4 font-bold text-neutral-800">{d.patron}</td>
                                <td className="p-4">
                                  <span className="bg-[#FAF8F5] text-neutral-800 text-[9.5px] font-extrabold border px-2 py-0.5 rounded-md">
                                    {d.brand}
                                  </span>
                                </td>
                                <td className="p-4 font-mono font-extrabold text-neutral-900">€ {d.amount.toLocaleString()}</td>
                                <td className="p-4">
                                  <span className="inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 bg-yellow-50 text-yellow-700 border border-yellow-250 rounded-full">
                                    ● {d.status}
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  <button
                                    onClick={() => {
                                      const ordId = `#ORD_99${80 + orders.length}`;
                                      const convertedOrder = {
                                        id: ordId,
                                        time: "刚刚",
                                        patron: d.patron,
                                        brand: d.brand,
                                        amount: d.amount,
                                        status: "待配仓" as const,
                                        note: "从草稿单转化"
                                      };
                                      setOrders([convertedOrder, ...orders]);
                                      setDrafts(drafts.filter(item => item.id !== d.id));
                                      logAction(`Shopify Orders: Converted draft ${d.id} to invoice billing contract ${ordId}`);
                                      alert(`🎉 恭喜！草稿单 ${d.id} 已完成全链审核，已成功转为正式订单 ${ordId}。已纳入备货配送管道！`);
                                    }}
                                    className="bg-[#7A36F8] hover:bg-[#6029cf] text-white text-[10.5px] font-extrabold px-3 py-1.5 rounded-lg border-none cursor-pointer transition"
                                  >
                                    转为正式订单
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : shopifySubTab === "abandoned" ? (
                /* ABANDONED CHECKOUTS SUB-TAB */
                <div className="flex flex-col h-full">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">流失意向自动挽回 (Abandoned Checkouts)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">侦测买家在结账付款流程中的流失行为，推送专属尊贵折扣优惠券实施后置挽回。</p>
                    </div>
                    <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 font-mono font-bold px-3 py-1 rounded-full">
                      待挽回流失率: 35.4%
                    </span>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-6 text-left w-full">
                    <div className="bg-white border border-[#e1e2e4] rounded-2xl p-5 space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                          <Sparkles className="w-5 h-5 text-[#7A36F8]" />
                        </div>
                        <div className="space-y-1 text-left">
                          <h3 className="text-xs font-bold text-neutral-900">智能 Sidekick 自动挽回机制</h3>
                          <p className="text-[10.5px] text-neutral-500 leading-relaxed">
                            当高VIP客户弃置草稿购物车一小时以上，Co-Designer 智囊体将自动化编辑高精度对齐通知，并发送带有限时 15% OFF 折扣的挽留函。
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">追溯 ID</th>
                            <th className="p-4">流失时间</th>
                            <th className="p-4">客户电邮 (Email)</th>
                            <th className="p-4">暂存购物车商品</th>
                            <th className="p-4">总额度</th>
                            <th className="p-4 text-center">挽回状态</th>
                            <th className="p-4 text-right">干预动作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {abandonedCheckouts.map((c) => (
                            <tr key={c.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono font-bold text-neutral-900">{c.id}</td>
                              <td className="p-4 text-neutral-400 font-medium">{c.date}</td>
                              <td className="p-4 font-bold text-stone-800">{c.email}</td>
                              <td className="p-4 text-neutral-500">{c.items}</td>
                              <td className="p-4 font-mono font-extrabold text-neutral-950">€ {c.amount.toLocaleString()}</td>
                              <td className="p-4 text-center">
                                <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2.5 py-0.5 border rounded-full ${
                                  c.recoverySent 
                                    ? "text-emerald-700 bg-emerald-50 border-emerald-250" 
                                    : "text-amber-700 bg-amber-50 border-amber-200"
                                }`}>
                                  ● {c.recoverySent ? "已投送限时挽回优惠" : "意向保留 • 待人工干预"}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                {c.recoverySent ? (
                                  <span className="text-emerald-700 font-bold text-[10px] px-2">邮件已妥投</span>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setAbandonedCheckouts(abandonedCheckouts.map(item => item.id === c.id ? { ...item, recoverySent: true } : item));
                                      logAction(`Shopify Recovery: Emitted design newsletter campaign to ${c.email}`);
                                      alert(`✉️ 已向贵宾 ${c.email} 投递限时专享 15% 优惠礼券与购物车一键直达付款。`);
                                    }}
                                    className="bg-black hover:bg-neutral-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border-none cursor-pointer"
                                  >
                                    发送挽回电邮
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                /* DEFAULT ACTIVE ORDER VIEW */
                <div className="flex flex-col h-full">
                  <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                    <div className="space-y-1">
                      <h1 className="text-sm font-black text-neutral-900 font-sans">订单管理中心 (Orders)</h1>
                      <p className="text-[10px] text-neutral-500 font-sans">全面追溯高端品牌定制订单与配送进度，点击“管理状态”实现快捷分流、打包发货与签收。</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setShowAddOrderModal(true);
                          logAction("Shopify Orders: Initiated client side order insertion.");
                        }}
                        className="bg-black hover:bg-neutral-850 text-white px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer border-none"
                      >
                        + 新增订单
                      </button>
                      <div className="bg-[#FAF9F6] text-[10px] text-neutral-700 font-bold px-2.5 py-1 rounded-full border border-neutral-300">
                        支付通道已启用 • Payments Safe
                      </div>
                    </div>
                  </div>

                  <div className="p-6 max-w-4xl mx-auto space-y-5 text-left w-full">
                    {/* Orders Overview Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-white border border-[#e1e2e4] p-4 rounded-xl space-y-1 shadow-3xs">
                        <span className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">本周总订单额</span>
                        <p className="text-lg font-extrabold text-[#111111]">
                          € {orders.reduce((sum, o) => sum + o.amount, 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <div className="bg-white border border-[#e1e2e4] p-4 rounded-xl space-y-1 shadow-3xs">
                        <span className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">待发货商品</span>
                        <p className="text-lg font-extrabold text-[#7A36F8]">{orders.filter(o => o.status === "待配仓").length} 笔待备货</p>
                      </div>
                      <div className="bg-white border border-[#e1e2e4] p-4 rounded-xl space-y-1 shadow-3xs">
                        <span className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">今日平均客单 (AOV)</span>
                        <p className="text-lg font-extrabold text-[#111111]">
                          € {(orders.length > 0 ? orders.reduce((sum, o) => sum + o.amount, 0) / orders.length : 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>

                    {/* Orders List Table */}
                    <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                      <table className="w-full text-left text-xs text-neutral-700">
                        <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                          <tr>
                            <th className="p-4">订单号</th>
                            <th className="p-4">购买时间</th>
                            <th className="p-4">定制 Patrons 姓名</th>
                            <th className="p-4">所选品牌骨架</th>
                            <th className="p-4">付款金额</th>
                            <th className="p-4 text-center">分流配送状态</th>
                            <th className="p-4 text-center">状态操作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 text-[11px]">
                          {orders.map((o, idx) => (
                            <tr key={o.id} className="hover:bg-neutral-50/50 transition">
                              <td className="p-4 font-mono font-bold text-neutral-900">{o.id}</td>
                              <td className="p-4 text-neutral-500">{o.time}</td>
                              <td className="p-4 font-bold text-neutral-800 flex items-center gap-1.5">
                                <span className="w-5 h-5 rounded-full bg-neutral-100 flex items-center justify-center text-[9px] font-bold text-neutral-600">
                                  {o.patron.charAt(0)}
                                </span>
                                {o.patron}
                              </td>
                              <td className="p-4">
                                <span className="bg-[#FAF8F5] text-[#1F1A15] text-[9.5px] font-extrabold border border-neutral-200 px-2 py-0.5 rounded-md">
                                  {o.brand}
                                </span>
                              </td>
                              <td className="p-4 font-mono font-extrabold text-neutral-900">€ {o.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                              <td className="p-4 text-center">
                                <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2.5 py-0.5 border rounded-full ${
                                  o.status === "待配仓" ? "text-amber-700 bg-amber-50 border-amber-250" :
                                  o.status === "运输中" ? "text-blue-700 bg-blue-50 border-blue-200" :
                                  o.status === "已收货" ? "text-emerald-700 bg-emerald-50 border-emerald-250" :
                                  "text-[#E60A14] bg-red-50 border-red-250"
                                }`}>
                                  ● {o.status}
                                </span>
                              </td>
                              <td className="p-4 text-center">
                                <button
                                  onClick={() => {
                                    setActiveOrderIndex(idx);
                                    setShowOrderModal(true);
                                  }}
                                  className="text-[#7A36F8] hover:text-[#5e23cc] font-black border-none bg-transparent cursor-pointer text-xs"
                                >
                                  管理状态
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : shopifyTab === "customers" ? (
            /* Customers Database Tab */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                <h1 className="text-sm font-black text-neutral-900 font-sans">奢选高定客户录 (VIP Patrons)</h1>
                <span className="text-neutral-500 font-mono text-[11px] font-bold">Patrons Count: 2 Active Elite</span>
              </div>

              <div className="p-6 max-w-4xl mx-auto space-y-4 text-left w-full">
                <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                  <table className="w-full text-left text-xs text-neutral-700">
                    <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                      <tr>
                        <th className="p-4">高定收藏家 ID</th>
                        <th className="p-4">所属地区</th>
                        <th className="p-4">历史订单笔数</th>
                        <th className="p-4">总消费金额</th>
                        <th className="p-4">收藏美学偏好</th>
                        <th className="p-4 text-right">首选渠道标签</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-[11px]">
                      <tr className="hover:bg-neutral-50/50 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-[10px]">HS</div>
                            <div className="flex flex-col">
                              <span className="font-extrabold text-neutral-900">Hélene de Saint-Tropez</span>
                              <span className="text-[9.5px] text-neutral-400 font-sans">helene@st-tropez.com</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-neutral-500 font-sans font-medium">Saint-Tropez, France (法国)</td>
                        <td className="p-4 font-mono font-bold text-neutral-700">5 笔订单</td>
                        <td className="p-4 font-mono font-extrabold text-neutral-950">€ 12,400.00</td>
                        <td className="p-4">
                          <span className="text-[10px] text-neutral-500 uppercase tracking-wider bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md">
                            精细化留白 优雅古典
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-[9px] text-amber-800 font-bold bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                            超级高定金卡 Patrons
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-neutral-50/50 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-700 font-bold text-[10px]">JM</div>
                            <div className="flex flex-col">
                              <span className="font-extrabold text-neutral-900">Jean-Pierre Avant-Garde</span>
                              <span className="text-[9.5px] text-neutral-400 font-sans">jp_concept@margiela.be</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-neutral-500 font-sans font-medium">Antwerp, Belgium (比利时)</td>
                        <td className="p-4 font-mono font-bold text-neutral-700">2 笔订单</td>
                        <td className="p-4 font-mono font-extrabold text-neutral-950">€ 3,200.00</td>
                        <td className="p-4">
                          <span className="text-[10px] text-neutral-500 uppercase tracking-wider bg-neutral-100 border border-neutral-300 px-2 py-0.5 rounded-md">
                            马吉拉概念 极少对称
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-[9px] text-blue-800 font-bold bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                            探索先锋 Patrons
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : shopifyTab === "analytics" || shopifyTab === "finance" ? (
            /* Analytics / Report Dashboard Tab */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                <h1 className="text-sm font-black text-neutral-900 font-sans">财务与分析控制流 (Analytics & Finance)</h1>
                <div className="flex items-center gap-2 text-[10.5px] font-mono text-neutral-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>实时报表正在持续轮询</span>
                </div>
              </div>

              <div className="p-6 max-w-4xl mx-auto space-y-6 text-left w-full">
                {/* Analytics summary rows */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-[#e1e2e4] p-4.5 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">今日总流量</span>
                    <p className="text-lg font-mono font-black text-neutral-850">4,821 <span className="text-[10px] text-emerald-600 font-bold">+14.2%</span></p>
                  </div>
                  <div className="bg-white border border-[#e1e2e4] p-4.5 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">客单价 (AOV)</span>
                    <p className="text-lg font-mono font-black text-neutral-850">€ 1,225 <span className="text-[10px] text-emerald-600 font-bold">+2.1%</span></p>
                  </div>
                  <div className="bg-white border border-[#e1e2e4] p-4.5 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">整店转化率 (CR)</span>
                    <p className="text-lg font-mono font-black text-neutral-850">2.84% <span className="text-[10px] text-neutral-400 font-bold">行业平稳</span></p>
                  </div>
                  <div className="bg-white border border-[#e1e2e4] p-4.5 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">智能体协创留存</span>
                    <p className="text-lg font-mono font-black text-stone-800">92.4% <span className="text-[10px] text-emerald-600 font-bold">卓越</span></p>
                  </div>
                </div>

                {/* Simulated SVG Graph of Conversion Activity */}
                <div className="bg-white border border-[#e1e2e4] p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <h3 className="text-xs font-bold text-neutral-900">各时段美学曝光对比 (Weekly Exposure Conversion)</h3>
                      <p className="text-[10.5px] text-neutral-400 font-sans">记录用户在不同排盘骨架停留及跳出率的对比走势折线。</p>
                    </div>
                    <span className="text-[10px] font-bold text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">最近 7 天</span>
                  </div>

                  {/* High fidelity pure CSS bar chart */}
                  <div className="h-44 flex items-end justify-between gap-3 pt-6 pb-2 px-4 bg-neutral-50/50 rounded-xl border border-neutral-100">
                    {[120, 80, 150, 200, 110, 160, 240].map((val, i) => {
                      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
                      const pctHeight = (val / 250) * 100;
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <div className="w-full relative group cursor-pointer" style={{ height: `${pctHeight}%` }}>
                            {/* Hover Tooltip tooltip */}
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10 font-bold">
                              曝光量: {val}k
                            </div>
                            <div className={`w-full rounded-t-md transition-all duration-300 ${i === 6 ? "bg-[#95C34A]" : "bg-neutral-800 hover:bg-neutral-900"}`} style={{ height: "100%" }} />
                          </div>
                          <span className="text-[9.5px] font-bold text-neutral-400 font-sans">{days[i]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : shopifyTab === "marketing" || shopifyTab === "discounts" ? (
            /* Discounts and Coupons Dashboard */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] flex items-center justify-between text-left shrink-0">
                <div className="space-y-1">
                  <h1 className="text-sm font-black text-neutral-900 font-sans">优惠活动与折扣管理</h1>
                  <p className="text-[10px] text-neutral-400 font-sans">编辑现有打折券代码或点击新增，即时生效于在线结账端。</p>
                </div>
                <button
                  onClick={() => {
                    setDiscountForm({ code: "", terms: "立享 9 折优惠 (10% OFF)", count: 0, active: true });
                    setActiveDiscountIndex(null);
                    setShowEditDiscountModal(true);
                    logAction("Shopify Discounts: Opened coupon builder tool form.");
                  }}
                  className="bg-black hover:bg-neutral-850 text-white px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer border-none"
                >
                  + 新增折扣券
                </button>
              </div>

              <div className="p-6 max-w-4xl mx-auto space-y-4 text-left w-full">
                <div className="bg-white border border-[#e1e2e4] rounded-2xl overflow-hidden shadow-3xs">
                  <table className="w-full text-left text-xs text-neutral-700">
                    <thead className="bg-[#FAF9F6] text-[10px] font-bold text-neutral-500 border-b border-neutral-150 uppercase tracking-wider">
                      <tr>
                        <th className="p-4">折扣代码 (Discount Code)</th>
                        <th className="p-4">优惠条款</th>
                        <th className="p-4">使用频次</th>
                        <th className="p-4">状态</th>
                        <th className="p-4 text-right">动作/更改</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-[11px]">
                      {discounts.map((discount, i) => (
                        <tr key={discount.code} className="hover:bg-neutral-50/50 transition">
                          <td className="p-4">
                            <span className="font-mono font-bold text-neutral-900 bg-neutral-100 border border-neutral-200 px-2.5 py-1 rounded-md block w-max uppercase tracking-wider">
                              {discount.code}
                            </span>
                          </td>
                          <td className="p-4 text-neutral-600 font-sans font-medium">{discount.terms}</td>
                          <td className="p-4 font-mono font-bold text-neutral-500">已使用 {discount.count} 次</td>
                          <td className="p-4">
                            <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2.5 py-0.5 border rounded-full ${
                              discount.active 
                                ? "text-emerald-700 bg-emerald-50 border-emerald-250" 
                                : "text-neutral-500 bg-neutral-100 border-neutral-300"
                            }`}>
                              ● {discount.active ? "正常生效中" : "已暂停生效"}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => {
                                setDiscountForm({ ...discount });
                                setActiveDiscountIndex(i);
                                setShowEditDiscountModal(true);
                              }} 
                              className="text-[#7A36F8] hover:underline font-bold border-none bg-transparent cursor-pointer text-xs"
                            >
                              编辑
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : shopifyTab === "settings" ? (
            /* General Store Options Settings Tab */
            <div className="flex-grow flex flex-col select-none overflow-y-auto scrollbar h-full bg-[#f1f1f2]">
              <div className="bg-white px-8 py-5 border-b border-[#e1e2e4] text-left shrink-0">
                <h1 className="text-sm font-black text-neutral-900 font-sans">店面通用参数维护 (Settings)</h1>
              </div>

              <div className="p-6 max-w-2xl mx-auto text-left w-full">
                <div className="bg-white border border-[#e1e2e4] rounded-2xl p-6 space-y-5">
                  <div className="space-y-1 pb-4 border-b border-neutral-150">
                    <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">店铺基础信息</h3>
                    <p className="text-[10.5px] text-neutral-400">配置您在 Shopify 主站展示以及外部域名结算绑定的基本参数。</p>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">店铺内部标识符</label>
                        <input type="text" value={storeIdentifier} onChange={(e) => { setStoreIdentifier(e.target.value); logAction(`Shopify Settings: Updated store identifier name to: ${e.target.value}`) }} className="w-full bg-white border border-neutral-350 focus:border-black rounded-lg p-2.5 text-xs text-neutral-800 font-mono font-semibold outline-none" />
                      </div>
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">绑定的 Shopify 主域名</label>
                        <input type="text" value={storeDomain} onChange={(e) => { setStoreDomain(e.target.value); logAction(`Shopify Settings: Updated store address domain to: ${e.target.value}`) }} className="w-full bg-white border border-neutral-350 focus:border-black rounded-lg p-2.5 text-xs text-neutral-850 font-mono font-semibold outline-none" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">主结账货币单位</label>
                        <select disabled defaultValue="EUR" className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-2.5 text-xs text-neutral-850 font-sans font-bold cursor-not-allowed outline-none">
                          <option value="EUR">€ (EUR) - 欧元区标准</option>
                        </select>
                      </div>
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Shopify Payments 结账安全校验</label>
                        <div className="w-full bg-emerald-50/50 border border-emerald-250 p-2.5 rounded-lg text-emerald-800 font-bold text-xs flex items-center gap-1.5 select-none">
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>认证合法 已激活</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* General Fallback layout */
            <div className="flex-grow flex flex-col items-center justify-center select-none h-full bg-[#f1f1f2]">
              <div className="text-center space-y-3">
                <Settings className="w-10 h-10 text-neutral-300 mx-auto animate-spin-slow" />
                <div className="space-y-0.5">
                  <h2 className="text-xs font-bold text-neutral-700 uppercase tracking-widest">Shopify 配置页面就绪</h2>
                  <p className="text-[10px] text-neutral-500 font-sans font-medium">对应模块接口正在监听中，可于左侧边栏正常跳转回“在线商店”进行版面重构。</p>
                </div>
                <button
                  onClick={() => setShopifyTab("online-store")}
                  className="mt-2 bg-[#1a1a1a] hover:bg-neutral-800 border-none text-white text-[11px] font-bold px-4 py-2 rounded-xl cursor-pointer"
                >
                  返回在线模版编辑器
                </button>
              </div>
            </div>
          )
        ) : (
          /* THIS IS THE MASSIVE CORE ONLINE STORE TAB VIEW (Atelier Studio Customizer!) */
          <div className="flex-grow flex flex-col lg:flex-row bg-[#FBFBFD] w-full h-full select-none overflow-hidden gap-3 p-3">
            
            {showSidebar && (
              <div className="w-full lg:w-[325px] shrink-0 flex flex-col bg-white border border-neutral-200 rounded-2xl select-none min-h-0 overflow-y-auto scrollbar">
        
        {/* 精致奢华的头部 */}
        <div className="p-4.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/70 shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="w-3.5 h-3.5 text-neutral-900 animate-spin-slow" />
            <span className="text-[11px] font-sans font-extrabold tracking-widest uppercase text-neutral-900">
              定制控制中心 • ATELIER
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[8px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-sm">LIVE</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>


        {/* Sub-tabs selector for sidebar mode selection */}
        <div className="flex border-b border-neutral-100 bg-neutral-50/55 text-[9px] font-sans font-bold text-center shrink-0">
          <button 
            type="button" 
            onClick={() => {
              setActiveSubTab("workspace");
              logAction("Workspace Action: Switched panel view to Atelier Graphic Customization");
            }}
            className={`flex-1 py-2.5 border-r border-neutral-100 transition-colors uppercase tracking-widest cursor-pointer ${
              activeSubTab === "workspace" 
                ? "bg-white text-black font-extrabold border-b-2 border-b-black" 
                : "text-neutral-400 hover:text-neutral-700 hover:bg-neutral-50"
            }`}
          >
            🎨 美学定制
          </button>
          <button 
            type="button" 
            onClick={() => {
              setActiveSubTab("git");
              logAction("Workspace Action: Switched panel view to Lovable Git Version Control Core");
              fetchGitStatus();
              fetchGitHistory();
            }}
            className={`flex-1 py-2.5 transition-colors uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === "git" 
                ? "bg-white text-black font-extrabold border-b-2 border-b-black" 
                : "text-neutral-400 hover:text-neutral-700 hover:bg-neutral-50"
            }`}
          >
            <svg className="w-3.5 h-3.5 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V9"/></svg>
            Git 版本管理
          </button>
        </div>

        {activeSubTab === "workspace" ? (
          /* 聚合定制参数面板 (Original Option view) */
          <div className="p-4.5 flex-grow flex flex-col justify-between space-y-6">
            <div className="space-y-5 text-left">
              
              {/* 1. 排版骨架模板选择 */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-neutral-800 uppercase tracking-wider">活跃品牌设计骨架 (DNA)</label>
                <select
                  value={activeTemplate?.id || ""}
                  onChange={(e) => {
                    const found = allTemplates.find(t => t.id === e.target.value);
                    if (found) onSelectTemplate(found);
                  }}
                  className="w-full mt-1 bg-neutral-50 text-[11.5px] font-sans text-neutral-800 border border-neutral-250 hover:border-neutral-900 rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-neutral-200/50 transition duration-150"
                >
                  {allTemplates.map(t => (
                    <option key={t.id} value={t.id}>{t.title} ({t.category})</option>
                  ))}
                </select>
              </div>

              {/* 2. 品牌色彩预设 */}
              <div className="space-y-2.5 pt-3.5 border-t border-neutral-100">
                <span className="text-[11px] font-bold text-neutral-800 uppercase tracking-wider block">
                  品牌高定色彩预设 (Swatches)
                </span>
                
                <div className="grid grid-cols-3 gap-1.5">
                  {BRAND_SWATCH_PRESETS.map((p) => {
                    const isSelected = activePresetId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setActivePresetId(p.id);
                          if (p.id !== "custom") {
                            setSelectedBgColor(p.bg);
                            setSelectedTextColor(p.text);
                            setSelectedAccentColor(p.accent);
                            setDnaDisplayFont(p.font);
                            logAction(`V0 Workspace Swatch Applied: '${p.name}' [bg: ${p.bg}, text: ${p.text}]`);
                          } else if (activeTemplate) {
                            setSelectedBgColor(activeTemplate.bgColor);
                            setSelectedTextColor(activeTemplate.textColor);
                            setSelectedAccentColor(activeTemplate.accentColor);
                            setDnaDisplayFont(activeTemplate.fontDisplay);
                            logAction(`V0 Workspace Sync: Restored current template coordinates.`);
                          }
                        }}
                        className={`p-2 rounded-xl border text-center transition flex flex-col items-center gap-1.5 cursor-pointer hover:bg-neutral-50 ${
                          isSelected ? "border-stone-900 bg-stone-50/70 shadow-xs ring-2 ring-stone-100" : "border-neutral-200 bg-white"
                        }`}
                      >
                        {p.id === "custom" ? (
                          <div className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center bg-gradient-to-tr from-stone-200 to-amber-100 text-[8px] font-bold">
                            🔄
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-neutral-200/50 flex overflow-hidden relative animate-fade-in" style={{ backgroundColor: p.bg }}>
                            <div className="w-1/2 h-full" style={{ backgroundColor: p.text }} />
                            <div className="absolute inset-0 m-auto w-2 h-2 rounded-full" style={{ backgroundColor: p.accent }} />
                          </div>
                        )}
                        <span className="text-[7.5px] font-sans font-extrabold leading-tight line-clamp-1 opacity-90 truncate w-full">
                          {p.name.split(" ")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 高级微调色彩 */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-1">
                  <div className="space-y-1">
                    <span className="text-[9.5px] font-bold text-neutral-500 uppercase tracking-wider">背景色码 (Bg)</span>
                    <input 
                      type="color" 
                      value={selectedBgColor}
                      onChange={(e) => {
                        setSelectedBgColor(e.target.value);
                        setActivePresetId("custom");
                        logAction(`V0 空间覆盖: 已将画布壁纸底色调整为 '${e.target.value}'`);
                      }}
                      className="w-full h-8 px-1 py-0.5 bg-neutral-50 border border-neutral-200 rounded-lg cursor-pointer hover:border-neutral-900 transition duration-150"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9.5px] font-bold text-neutral-500 uppercase tracking-wider">高亮细节 (Accent)</span>
                    <input 
                      type="color" 
                      value={selectedAccentColor}
                      onChange={(e) => {
                        setSelectedAccentColor(e.target.value);
                        setActivePresetId("custom");
                        logAction(`V0 空间覆盖: 已将细节笔触高亮色调调整为 '${e.target.value}'`);
                      }}
                      className="w-full h-8 px-1 py-0.5 bg-neutral-50 border border-neutral-200 rounded-lg cursor-pointer hover:border-neutral-900 transition duration-150"
                    />
                  </div>
                </div>
              </div>

              {/* 3. 对齐状态与边幅样式 */}
              <div className="space-y-4 pt-3.5 border-t border-neutral-100">
                
                {/* 对齐方式 */}
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-neutral-800 uppercase tracking-tight">内容排版对齐张力 (Alignment)</span>
                  <div className="grid grid-cols-3 gap-1">
                    {(["left", "center", "split"] as const).map(align => (
                      <button
                        key={align}
                        type="button"
                        onClick={() => {
                          setLayoutAlignment(align);
                          logAction(`V0 工作台: 内容结构对齐格式切换为: ${align.toUpperCase()}`);
                        }}
                        className={`py-2 rounded-lg text-[9.5px] font-sans font-bold uppercase transition duration-150 select-none cursor-pointer flex flex-col items-center justify-center border ${
                          layoutAlignment === align 
                            ? "bg-black text-white border-black font-extrabold shadow-4xs" 
                            : "bg-neutral-50 text-neutral-550 border-neutral-200 hover:text-neutral-900 hover:bg-neutral-100/60"
                        }`}
                      >
                        <span className="text-[8px] font-mono font-bold">
                          {align === "left" ? "▤ 居左对齐" : align === "center" ? "▣ 居中对称" : "☷ 两端分裂"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 行动按钮边幅 */}
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-neutral-800 uppercase tracking-tight">行动组件按钮框架 (CTA Style)</span>
                  <div className="grid grid-cols-3 gap-1">
                    {(["solid", "outline", "underline"] as const).map(style => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => {
                          setCtaStyle(style);
                          logAction(`V0 工作台: 配置行动按钮视觉样式为: ${style.toUpperCase()}`);
                        }}
                        className={`py-2 rounded-lg text-[9.5px] font-sans font-bold uppercase transition duration-150 select-none cursor-pointer flex flex-col items-center justify-center border ${
                          ctaStyle === style 
                            ? "bg-black text-white border-black font-extrabold shadow-4xs" 
                            : "bg-neutral-50 text-neutral-550 border-neutral-200 hover:text-neutral-900 hover:bg-neutral-100/60"
                        }`}
                      >
                        <span className="text-[8px] font-mono">
                          {style === "solid" ? "■ 实心纯色" : style === "outline" ? "⛶ 细线轮廓" : "̲ 极简下划"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 按钮圆角 */}
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-neutral-800 uppercase tracking-tight">边界折痕几何精细度 (Radii)</span>
                  <div className="grid grid-cols-3 gap-1">
                    {(["none", "sm", "md"] as const).map(mode => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setButtonCornersMode(mode);
                          logAction(`控制面板: 按钮倒角细节设定切换为: ${mode.toUpperCase()}`);
                        }}
                        className={`py-2 rounded-lg text-[9.5px] font-sans font-bold uppercase transition duration-150 select-none cursor-pointer flex flex-col items-center justify-center border ${
                          buttonCornersMode === mode 
                            ? "bg-black text-white border-black font-extrabold shadow-4xs" 
                            : "bg-neutral-50 text-neutral-550 border-neutral-200 hover:text-neutral-900 hover:bg-neutral-100/60"
                        }`}
                      >
                        <span className="text-[8.5px] font-mono">
                          {mode === "none" ? "无 (直角)" : mode === "sm" ? "微倒角 4px" : "圆角 8px"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-sans font-bold text-neutral-800">
                    <span className="uppercase tracking-wider">界面呼吸负留白量 (Padding)</span>
                    <span className="text-[10px] bg-neutral-100 px-2 py-0.5 rounded-md text-neutral-700 font-mono font-bold">{minPaddingPx} px</span>
                  </div>
                  <input 
                    type="range" 
                    min="40" 
                    max="200" 
                    step="10"
                    value={minPaddingPx}
                    onChange={(e) => {
                      setMinPaddingPx(parseInt(e.target.value));
                      logAction(`控制面板: 已将构图安全纵向留白边界重设为 ${e.target.value}px`);
                    }}
                    className="w-full accent-black cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none hover:opacity-90 active:opacity-100 transition duration-150"
                  />
                </div>

                {/* 视口比例 */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-neutral-800 uppercase tracking-wider block">视窗画布比例 (AspectRatio)</span>
                  <select
                    value={canvasRatio}
                    onChange={(e) => {
                      setCanvasRatio(e.target.value as any);
                      logAction(`V0 视口比例调整设定为: ${e.target.value.toUpperCase()}`);
                    }}
                    className="w-full bg-neutral-50 text-[11.5px] font-sans border border-neutral-250 hover:border-neutral-900 rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-neutral-200/50 transition duration-150"
                  >
                    <option value="standard">经典电脑视口比例 (4:3)</option>
                    <option value="portrait">手机人像视口比例 (3:4)</option>
                    <option value="cinematic">电影感宽荧宽屏壁布 (16:9)</option>
                  </select>
                </div>

              </div>

            </div>

            {/* 底部版权及小贴士 */}
            <div className="pt-4 border-t border-neutral-100 text-left">
              <p className="text-[9px] text-neutral-400 font-sans leading-relaxed">
                * 所有设计参数及美学律法坐标均已在后台深度同步锁定，以坚守视觉绝对高级感与零噪点。
              </p>
            </div>
          </div>
        ) : (
          /* 版本控制 GIT 控制中心视图 (New Version Core Panel View) */
          <div className="p-4 flex-grow flex flex-col justify-between space-y-4 min-h-0 overflow-y-auto scrollbar text-left select-none text-neutral-800">
            
            {/* Active branch and remote actions */}
            <div className="space-y-3 shrink-0">
              
              {/* Branch Selector and Remote Actions */}
              <div className="flex items-center justify-between gap-2 p-3 bg-neutral-50 border border-neutral-200 rounded-xl">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest block">当前 HEAD 分支</span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                      <svg className="w-3 h-3 text-stone-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V9"/></svg>
                      <span className="text-[10px] font-mono font-bold text-stone-700">{gitBranch}</span>
                    </div>
                  </div>
                </div>

                {/* Push Action */}
                <button
                  type="button"
                  onClick={handleGitPush}
                  disabled={gitPushing}
                  className="px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider bg-black hover:bg-neutral-800 disabled:bg-neutral-200 text-white rounded-lg flex items-center gap-1 transition cursor-pointer"
                >
                  {gitPushing ? "Pushing..." : "Push 远端"}
                </button>
              </div>

              {/* Fast checkout select or create */}
              <div className="flex items-center gap-1.5">
                <select
                  value={gitBranch}
                  onChange={(e) => handleCheckoutBranch(e.target.value)}
                  className="flex-1 bg-white text-[10px] font-sans border border-neutral-200 rounded-lg p-1.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-black"
                >
                  {gitBranches.map(b => (
                    <option key={b} value={b}>切换: {b}</option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setShowCreateBranch(!showCreateBranch)}
                  className="p-1 px-2.5 border border-neutral-200 text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg flex items-center justify-center cursor-pointer text-xs font-bold"
                  title="新建分支"
                >
                  +
                </button>
              </div>

              {/* Create Branch form Inline */}
              {showCreateBranch && (
                <div className="p-2.5 border border-dashed border-neutral-300 rounded-lg space-y-1.5 bg-stone-50/50 animate-fade-in">
                  <span className="text-[8px] font-mono font-bold text-neutral-400 uppercase">创建本地新分支</span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newBranchName}
                      onChange={(e) => setNewBranchName(e.target.value)}
                      placeholder="请输入新分支名..."
                      className="flex-1 text-[10px] px-2 py-1 bg-white border border-neutral-250 rounded focus:outline-none"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCreateBranch();
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleCreateBranch}
                      className="px-2.5 py-1 bg-neutral-900 text-white font-mono text-[9px] rounded hover:bg-black transition cursor-pointer"
                    >
                      创建
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Tab Selection inside Git Sidebar : Status Changes vs Commit Log History */}
            <div className="border border-neutral-100 bg-neutral-50/30 p-1 flex rounded-lg shrink-0 w-full">
              <button
                type="button"
                onClick={() => setGitActiveTab("status")}
                className={`flex-1 py-1 rounded text-[9px] font-bold uppercase tracking-widest transition cursor-pointer ${
                  gitActiveTab === "status" ? "bg-white text-black shadow-3xs" : "text-neutral-450 hover:text-neutral-800"
                }`}
              >
                🛠️ 协同变更 ({gitFiles.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setGitActiveTab("history");
                  fetchGitHistory();
                }}
                className={`flex-1 py-1 rounded text-[9px] font-bold uppercase tracking-widest transition cursor-pointer ${
                  gitActiveTab === "history" ? "bg-white text-black shadow-3xs" : "text-neutral-450 hover:text-neutral-800"
                }`}
              >
                📜 提交日志 ({gitHistory.length})
              </button>
            </div>

            {/* Status Tab Content */}
            {gitActiveTab === "status" && (
              <div className="flex-1 flex flex-col justify-between space-y-3 min-h-0 w-full">
                
                {/* Files list */}
                <div className="flex-1 overflow-y-auto scrollbar min-h-0 space-y-3 text-left w-full">
                  {gitLoading && gitFiles.length === 0 ? (
                    <div className="py-8 text-center text-[10px] font-mono text-neutral-400 animate-pulse">
                      正在扫描区域本地版本状态...
                    </div>
                  ) : gitFiles.length === 0 ? (
                    <div className="py-12 text-center text-[10px] font-medium text-neutral-400 flex flex-col items-center justify-center space-y-1.5 w-full">
                      <span>✨ 暂无任何修改，与远端基线对齐中</span>
                      <span className="text-[8px] font-mono text-neutral-350">Worktree is totally clean.</span>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between pb-1">
                        <span className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">代码文件变更列表</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={handleStageAll}
                            className="text-[8px] font-mono font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-150 cursor-pointer select-none transition"
                            title="暂存工作树所有已修改文件 (git add .)"
                          >
                            暂存所有
                          </button>
                          <button
                            type="button"
                            onClick={handleUnstageAll}
                            className="text-[8px] font-mono font-bold text-stone-500 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 px-1.5 py-0.5 rounded border border-neutral-200 cursor-pointer select-none transition"
                            title="取消暂存所有变更文件 (git restore --staged .)"
                          >
                            取消暂存
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        {gitFiles.map((file, idx) => (
                          <div 
                            key={idx}
                            className={`p-2 rounded-xl border flex flex-col hover:border-neutral-350 transition ${
                              file.staged ? "bg-emerald-50/10 border-emerald-150" : "bg-white border-neutral-200"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0 flex-1">
                                {/* File name & path */}
                                <button
                                  type="button"
                                  onClick={() => handleFetchDiff(file.path)}
                                  className="text-[10.5px] font-mono text-neutral-700 hover:text-black hover:underline text-left block truncate w-full cursor-pointer bg-transparent border-none pl-0 font-bold"
                                  title="点击快速查看高定排版差分 (Diff)"
                                >
                                  {file.path.split("/").pop()}
                                </button>
                                <span className="text-[8px] font-mono text-neutral-400 block truncate leading-none mt-0.5">
                                  {file.path}
                                </span>
                              </div>
                              
                              {/* Status indicator pill & Action Stage button */}
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`text-[8px] font-mono px-1.5 rounded-sm font-bold ${
                                  file.status === "A" ? "bg-emerald-50 text-emerald-600" : 
                                  file.status === "D" ? "bg-rose-50 text-rose-600" : "bg-neutral-50 text-neutral-500"
                                }`}>
                                  {file.status === "A" ? "新增" : file.status === "D" ? "删除" : "修改"}
                                </span>
                                
                                {/* Stage Checkbox */}
                                <button
                                  type="button"
                                  onClick={() => file.staged ? handleUnstageFile(file.path) : handleStageFile(file.path)}
                                  className={`w-4 h-4 rounded border flex items-center justify-center transition cursor-pointer ${
                                    file.staged 
                                      ? "bg-stone-900 border-stone-900 text-white" 
                                      : "border-neutral-300 hover:border-black bg-white"
                                  }`}
                                  title={file.staged ? "取消暂存 (Unstage)" : "暂存文件 (Stage)"}
                                >
                                  {file.staged && <span className="text-[9px] font-extrabold">✓</span>}
                                </button>
                              </div>
                            </div>

                            {/* Line Stats & Discard */}
                            <div className="flex items-center justify-between mt-1 px-0.5 text-[8px] font-mono text-neutral-450 leading-none">
                              <div className="flex items-center gap-2">
                                <span className="text-emerald-600 font-bold">+{file.additions}</span>
                                <span className="text-rose-500 font-bold">-{file.deletions}</span>
                                <span className="text-neutral-300">•</span>
                                <button
                                  type="button" 
                                  onClick={() => handleFetchDiff(file.path)}
                                  className="hover:text-black hover:underline cursor-pointer bg-transparent border-none p-0 text-[8px]"
                                >
                                  排版差分 (Diff)
                                </button>
                              </div>
                              <button
                                type="button" 
                                onClick={() => handleDiscardChanges(file.path)}
                                className="text-rose-500 hover:text-rose-700 hover:underline cursor-pointer bg-transparent border-none p-0 text-[8px] font-semibold"
                                title="撤销此文件目前所有未提交在本地的修改并恢复"
                              >
                                撤销修改
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}
                </div>

                {/* Commit Input and Action */}
                <div className="space-y-2 pt-2 border-t border-neutral-100 bg-white shrink-0 w-full select-text">
                  <div className="flex items-center justify-between px-0.5 h-4">
                    <span className="text-[8px] font-mono text-neutral-450">提交日志描述 (Commit Message)</span>
                    <button
                      type="button"
                      onClick={handleGenerateAICommitMessage}
                      disabled={aiCommitLoading || gitFiles.length === 0}
                      className="text-[8px] font-mono font-bold text-[#9e7a52] hover:text-[#7f5e3b] bg-amber-50/60 hover:bg-amber-150/70 p-0.5 px-1.5 rounded border border-amber-150 flex items-center gap-1 cursor-pointer transition disabled:opacity-50 select-none leading-none"
                      title="AI智能解读当前暂存文件的代码和美学指标改动，并高定润色出最佳日志描述"
                    >
                      {aiCommitLoading ? "🕒 正在深度推拟..." : "✨ AI 智能写日志"}
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={commitMessage}
                    onChange={(e) => setCommitMessage(e.target.value)}
                    placeholder={gitFiles.length === 0 ? "暂无变更可写。请先美学定制您的网页布景..." : "请输入对此次美学调优的描述，或点击右上方智能生成..."}
                    className="w-full resize-none p-2 bg-neutral-50 text-[10.5px] border border-neutral-250 hover:border-neutral-450 rounded-xl placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black leading-relaxed font-sans"
                  />

                  <button
                    type="button"
                    onClick={handleGitCommit}
                    disabled={!commitMessage.trim() || gitLoading}
                    className="w-full py-2.5 bg-black hover:bg-neutral-800 disabled:opacity-35 text-[9.5px] font-sans font-bold uppercase tracking-widest text-white rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shadow-3xs"
                  >
                    {gitLoading ? "正在提交中..." : "本地版本提交 (Commit)"}
                  </button>
                </div>

              </div>
            )}

            {/* History / Commit Logs Tab Content */}
            {gitActiveTab === "history" && (
              <div className="flex-1 overflow-y-auto scrollbar min-h-0 space-y-4 text-left w-full select-text">
                <span className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-1">设计版本更迭日志 (Git Logs)</span>
                
                <div className="relative pl-3.5 border-l border-neutral-150 space-y-4 w-full">
                  {gitHistory.map((commit, idx) => (
                    <div key={idx} className="relative group animate-fade-in text-left">
                      {/* Ring Indicator */}
                      <div className="absolute -left-[18px] top-1.5 w-2 h-2 rounded-full border bg-white border-stone-800 group-hover:bg-stone-900 group-hover:scale-110 duration-155" />
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-1.5 text-[8.5px] font-mono text-neutral-400 leading-none">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#a88258] font-bold">{commit.hash}</span>
                            <span>•</span>
                            <span className="font-sans">{commit.date}</span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0 select-none">
                            {idx === 0 && (
                              <span className="bg-black text-white rounded-sm px-1 text-[7.5px] font-extrabold font-sans scale-90 tracking-wider">
                                HEAD
                              </span>
                            )}
                            <span className="px-1 text-[7px] bg-stone-100 text-[#a88258] rounded border border-stone-200 font-mono font-extrabold scale-90">
                              {gitBranch}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-[10.5px] font-sans font-semibold text-neutral-800 leading-snug">
                          {commit.message}
                        </p>

                        <p className="text-[8px] font-mono text-neutral-400 leading-none">
                          作者: <strong className="text-neutral-500 font-sans font-medium">{commit.author.split(" <")[0]}</strong>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
      )}

      {/* 核心工作台：可视化实时版面与组件源码预览 */}
      <div className="flex-1 flex flex-col min-w-0 bg-white border border-neutral-150 rounded-2xl overflow-hidden p-4 select-none">
        
        {/* Shopify 极致拟真：顶部全流程主控导航栏 */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-3 mb-4 shrink-0 gap-2">
          
          {/* Left section: Sidebar control & Template dropdown indicator */}
          <div className="flex items-center gap-2 text-left shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowSidebar(!showSidebar);
                logAction(`Sidebar Action: Toggle customized attributes panel to: ${!showSidebar}`);
              }}
              className={`p-1.5 rounded-lg border transition duration-150 cursor-pointer flex items-center justify-center outline-none ${
                showSidebar 
                  ? "bg-[#1A1A1A] border-neutral-900 text-white shadow-3xs" 
                  : "bg-white border-neutral-200 text-neutral-500 hover:text-black hover:bg-neutral-50"
              }`}
              title="切换 Shopify 属性微调配置面板"
            >
              <Layout className="w-4 h-4" />
            </button>

            {/* Simulated storefront page dropdown */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 hover:bg-neutral-150 border border-neutral-200 rounded-lg cursor-pointer transition select-none">
              <span className="text-[11px] font-sans font-extrabold text-[#1D1D1F]">首页 (Homepage)</span>
              <div className="w-[1px] h-3 bg-neutral-300 mx-1" />
              <span className="text-[10px] font-medium font-sans text-neutral-500 truncate max-w-[100px]">
                {activeTemplate?.title || "默认模板"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-450" />
            </div>
          </div>

          {/* Center section: 极致还原 Shopify 三连格长条视口比例控制器 (3-segment connected viewport toggle) */}
          <div className="flex justify-center items-center shrink-0">
            <div className="flex items-center border border-neutral-200 bg-neutral-50 p-0.5 rounded-lg shadow-3xs select-none">
              <button
                type="button"
                onClick={() => {
                  setCanvasRatio("portrait");
                  logAction("Viewport Action: Set canvas ratio to Portrait (mobile 3:4).");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md transition duration-150 cursor-pointer border-none text-[10px] font-extrabold ${
                  canvasRatio === "portrait"
                    ? "bg-[#1A1A1A] text-white shadow-3xs"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-200/40 bg-transparent"
                }`}
                title="手机预览 (Mobile)"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden md:inline">手机预览</span>
              </button>
              
              <div className="w-[1.2px] h-3.5 bg-neutral-300 self-center mx-0.5" />
              
              <button
                type="button"
                onClick={() => {
                  setCanvasRatio("standard");
                  logAction("Viewport Action: Set canvas ratio to Standard (desktop 4:3).");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md transition duration-150 cursor-pointer border-none text-[10px] font-extrabold ${
                  canvasRatio === "standard"
                    ? "bg-[#1A1A1A] text-white shadow-3xs"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-200/40 bg-transparent"
                }`}
                title="电脑预览 (Desktop)"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden md:inline">电脑预览</span>
              </button>
              
              <div className="w-[1.2px] h-3.5 bg-neutral-300 self-center mx-0.5" />
              
              <button
                type="button"
                onClick={() => {
                  setCanvasRatio("cinematic");
                  logAction("Viewport Action: Set canvas ratio to Cinematic (widescreen 16:9).");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md transition duration-150 cursor-pointer border-none text-[10px] font-extrabold ${
                  canvasRatio === "cinematic"
                    ? "bg-[#1A1A1A] text-white shadow-3xs"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-200/40 bg-transparent"
                }`}
                title="宽屏大图"
              >
                <Tv className="w-3.5 h-3.5" />
                <span className="hidden md:inline">宽屏大图</span>
              </button>
            </div>
          </div>

          {/* Right section: Main Actions (Canvas/Source mode, Save, More options dropdown) */}
          <div className="flex items-center justify-end gap-1.5 shrink-0 ml-auto sm:ml-0">
            
            {/* 智能画布 / 源码预览 Tab group */}
            <div className="flex items-center gap-0.5 bg-neutral-100 p-0.5 rounded-lg border border-neutral-200 shadow-3xs">
              <button
                type="button"
                onClick={() => {
                  setActiveCodeMode("ui");
                  logAction("View: Switched to interactive live visual canvas.");
                }}
                className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide transition flex items-center gap-1 cursor-pointer select-none border-none ${
                  activeCodeMode === "ui"
                    ? "bg-[#1D1D1F] text-white shadow-3xs font-semibold"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-200/40 bg-transparent"
                }`}
              >
                <Layout className="w-2.5 h-2.5" />
                <span>智能画布</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCodeMode("tsx");
                  logAction("View: Switched to React source code mode.");
                }}
                className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide transition flex items-center gap-1 cursor-pointer select-none border-none ${
                  activeCodeMode === "tsx"
                    ? "bg-[#1D1D1F] text-white shadow-3xs font-semibold"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-200/40 bg-transparent"
                }`}
              >
                <Code className="w-2.5 h-2.5" />
                <span>React 源码</span>
              </button>
            </div>

            {/* Shopify Save/Publish Primary Button */}
            <button
              type="button"
              onClick={handleShopifySave}
              className="px-3.5 py-1.5 bg-[#95C34A] hover:bg-[#85B239] hover:shadow-sm border-none text-white text-[11px] font-bold rounded-lg cursor-pointer transition select-none flex items-center gap-1"
            >
              <span>保存发布</span>
            </button>

            {/* Advanced configurations: 2nd Level Dropdown Menu for other actions */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowSecondaryMenu(!showSecondaryMenu);
                  logAction("Menu: Toggled secondary tools list dropdown.");
                }}
                className={`p-1.5 rounded-lg border transition duration-150 cursor-pointer flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider outline-none ${
                  showSecondaryMenu
                    ? "bg-neutral-900 border-neutral-900 text-white"
                    : "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-black"
                }`}
                title="辅助配置项 (更多操作)"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
                <span className="hidden lg:inline text-[9.5px]">更多</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              <AnimatePresence>
                {showSecondaryMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setShowSecondaryMenu(false)} 
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.12 }}
                      className="absolute right-0 mt-2 w-52 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl z-50 text-left"
                    >
                      <div className="px-3 py-1.5 border-b border-neutral-100 mb-1.5">
                        <span className="text-[9px] font-sans font-extrabold text-neutral-400 uppercase tracking-widest block">
                          Atelier 辅助排盘设置
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setShowGridLines(!showGridLines);
                          logAction(`Grid Lines Action: Set visibility to ${!showGridLines}`);
                          setShowSecondaryMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50 transition text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-2 cursor-pointer border-none bg-transparent"
                      >
                        <Grid className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{showGridLines ? "隐藏对齐参考线" : "显示对齐参考线"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowGridOverlay12Col(!showGridOverlay12Col);
                          logAction(`12-Col grid overlay Action: Toggled to ${!showGridOverlay12Col}`);
                          setShowSecondaryMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50 transition text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-2 cursor-pointer border-none bg-transparent"
                      >
                        <Ruler className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{showGridOverlay12Col ? "隐藏12列网格叠加" : "显示12列网格叠加"}</span>
                      </button>

                      <div className="border-t border-neutral-100 my-1.5" />

                      <div className="px-3 py-1.5">
                        <span className="text-[8.5px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                          画布视窗缩放 (Zoom)
                        </span>
                        <div className="flex gap-1">
                          {([0.75, 1, 1.25] as const).map((scale) => (
                            <button
                              key={scale}
                              type="button"
                              onClick={() => {
                                setZoomScale(scale);
                                logAction(`Zoom Action: Zoom scale set to ${scale}x`);
                              }}
                              className={`flex-1 py-1 text-center rounded text-[10px] font-mono font-bold border transition ${
                                zoomScale === scale
                                  ? "bg-black border-black text-white"
                                  : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                              }`}
                            >
                              {scale * 100}%
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-neutral-100 my-1.5" />

                      <button
                        type="button"
                        onClick={() => {
                          setLayoutAlignment("center");
                          setMinPaddingPx(120);
                          setCanvasRatio("standard");
                          logAction("Workspace Reset: Restored alignment parameters to baseline value.");
                          setShowSecondaryMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-600 font-semibold text-[11px] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" />
                        <span>恢复页面排盘默认值</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* 视口画布主板面板 */}
        <div className="flex-1 min-h-0 bg-neutral-100/50 rounded-2xl relative overflow-hidden border border-neutral-200/50">
          
          {/* 排版编译阶段加载全覆盖 */}
          <AnimatePresence>
            {isCompiling && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 z-40"
              >
                <div className="w-64 space-y-4 text-center">
                  <div className="relative w-12 h-12 mx-auto">
                    <div className="absolute inset-0 border-3 border-neutral-100 rounded-full" />
                    <div className="absolute inset-0 border-3 border-neutral-900 rounded-full border-t-transparent animate-spin" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-sans font-extrabold uppercase tracking-widest text-neutral-900">正在融合品牌 DNA 并净化图格</h4>
                    <span className="text-[10px] font-mono text-neutral-500 block h-4 truncate">{compilationStatus}</span>
                  </div>
                  <div className="h-1 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-black transition-all duration-300"
                      style={{ width: `${compilationProgress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeCodeMode === "ui" ? (
            /* Visual Canvas: Centered component styled with active DNA */
            <div className="absolute inset-0 overflow-y-auto scrollbar flex items-center justify-center p-6 bg-neutral-200/40 relative">
              
              {/* Symmetrical Laser Grid lines overlay when enabled */}
              {showGridLines && (
                <div className="absolute inset-0 pointer-events-none z-10 select-none overflow-hidden duration-300">
                  {/* Subtle Centered axis indicators with zero text overload */}
                  <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-neutral-300/40" />
                  <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-neutral-300/40" />
                </div>
              )}

              {/* Responsive Container Bounding Panel adapting to Portrait/Cinema ratios */}
              <div 
                className={`w-full relative border border-neutral-300 shadow-2xl overflow-hidden self-center transition-all duration-500 ease-out group/viewport bg-white ${
                  canvasRatio === "portrait" 
                    ? "max-w-[340px] aspect-[3/4] rounded-[24px]" 
                    : canvasRatio === "cinematic"
                      ? "max-w-[680px] aspect-[16/9] rounded-[20px]"
                      : "max-w-xl aspect-[4/3] min-h-[400px] rounded-[28px]"
                }`}
                style={{ 
                  backgroundColor: selectedBgColor, 
                  color: selectedTextColor,
                  paddingTop: `${minPaddingPx}px`,
                  paddingBottom: `${minPaddingPx}px`,
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s, color 0.4s, padding 0.4s'
                }}
              >
                {/* Viewport Frame Line */}
                <div className="absolute inset-0 border border-current/10 pointer-events-none group-hover/viewport:border-current/30 transition-colors z-20" />
                
                {/* 12-Column Grid Alignment Overlay */}
                {showGridOverlay12Col && (
                  <div className="absolute inset-0 pointer-events-none z-10 px-8 py-0 select-none overflow-hidden flex h-full gap-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="flex-1 h-full border-x border-dashed border-red-450/20 relative" 
                        style={{ backgroundColor: "rgba(239, 68, 68, 0.035)" }}
                      >
                        <span className="absolute top-1 left-1 text-[6px] font-mono text-red-500/40 select-none">
                          C{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Visual Corner Crop Marks */}
                {showGridLines && (
                  <>
                    <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-current/30 pointer-events-none z-20" />
                    <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-current/30 pointer-events-none z-20" />
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-current/30 pointer-events-none z-20" />
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-current/30 pointer-events-none z-20" />
                  </>
                )}

                {/* Main Shop Component Frame executing our specific alignment */}
                <div className={`h-full flex px-8 ${
                  layoutAlignment === "center" 
                    ? "flex-col items-center justify-center text-center space-y-6" 
                    : layoutAlignment === "left"
                      ? "flex-col items-start justify-center text-left space-y-6"
                      : "flex-col md:flex-row md:items-center md:justify-between text-left gap-8"
                }`}>
                  
                  {/* Left block / Top Block */}
                  <div className={`space-y-4 ${
                    layoutAlignment === "split" ? "md:max-w-[55%] text-left" : ""
                  }`}>
                    {/* Category Label with direct hover indicator */}
                    <div className="relative group/tag inline-block">
                      <span className="font-mono text-[9px] tracking-[0.25em] uppercase opacity-75 block">
                        SEC. III • {activeBrandName.split(" ")[0].toUpperCase()}
                      </span>
                      {showGridLines && (
                        <div className="absolute -inset-1 border border-dashed border-[#9e7a52]/40 rounded opacity-0 group-hover/tag:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-neutral-900 text-[6.5px] font-mono text-white px-1 py-0.5 -top-6 left-0 z-30">
                          [marker.category uppercase]
                        </div>
                      )}
                    </div>

                    {/* Highly interactive title with visual design box on hover */}
                    <div className="relative group/title inline-block w-full">
                      <h3 className={`${dnaDisplayFont} text-xl md:text-3.5xl font-light leading-snug tracking-wider text-inherit uppercase group-hover/title:text-neutral-500 duration-200 cursor-text`}>
                        {customTitle || activeTemplate?.hero.title || "The Design of Silence"}
                      </h3>
                      {showGridLines && (
                        <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/60 rounded-lg opacity-0 group-hover/title:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -top-7 left-2 z-30">
                          [h3.{dnaDisplayFont} tracking-wider]
                        </div>
                      )}
                    </div>

                    {/* Symmetrical fine layout separator line (Not shown in split rows to preserve clean space) */}
                    {layoutAlignment !== "split" && (
                      <hr className={`w-10 border-t ${layoutAlignment === "left" ? "mr-auto ml-0" : "mx-auto"}`} style={{ borderColor: `${selectedTextColor}33` }} />
                    )}

                    {/* Brand Concept message */}
                    <div className="relative group/subtext inline-block w-full">
                      <p className="font-sans text-[11px] md:text-[11.5px] leading-relaxed opacity-80 font-light select-none cursor-text max-w-sm">
                        {customSubtext || activeTemplate?.hero.subtext || "Formulated with custom coordinates, fine lines, and clean layouts."}
                      </p>
                      {showGridLines && (
                        <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/40 rounded-lg opacity-0 group-hover/subtext:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -bottom-7 right-2 z-30">
                          [p.editorial font-light opacity-80%]
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right block / CTA Block */}
                  <div className={`relative group/cta ${
                    layoutAlignment === "split" ? "md:max-w-[40%] text-right self-end md:self-center pt-2 md:pt-0" : "pt-4"
                  }`}>
                    {/* Dynamic styling for CTA buttons: Solid, Outline or Underlined anchor */}
                    <button
                      className={`text-[9.5px] uppercase font-bold tracking-[0.2em] duration-300 transition active:scale-95 cursor-crosshair ${
                        ctaStyle === "solid"
                          ? "px-6 py-3 border"
                          : ctaStyle === "outline"
                            ? "px-6 py-3 border bg-transparent hover:saturate-150"
                            : "px-0 py-1.5 border-b focus:outline-none"
                      }`}
                      style={{ 
                        backgroundColor: ctaStyle === "solid" ? selectedTextColor : "transparent", 
                        color: ctaStyle === "solid" ? selectedBgColor : selectedTextColor,
                        borderColor: selectedTextColor,
                        borderRadius: buttonCornersMode === "none" ? "0px" : buttonCornersMode === "sm" ? "4px" : "8px"
                      }}
                    >
                      {customCta || activeTemplate?.hero.primaryCta || "ACQUIRE BRUTALIST OBJECT"}
                    </button>
                    {showGridLines && (
                      <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/60 rounded opacity-0 group-hover/cta:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap z-30">
                        [cta.button style: {ctaStyle.toUpperCase()}] radius: {buttonCornersMode}
                      </div>
                    )}
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* Code Editor preview compiled TSX code block */
            <div className="absolute inset-0 overflow-y-auto scrollbar p-4 bg-neutral-900 text-neutral-300 text-[10.5px] font-mono text-left select-text">
              <div className="flex justify-between items-center bg-neutral-850 px-3.5 py-2.5 rounded-lg border border-neutral-800 text-neutral-400 mb-3 shrink-0 select-none">
                <span>CustAtelierSection.tsx (Premium Template Component)</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(getActiveCodePreview());
                    logAction(`V0 Sandbox: Standalone component code copied to clipboard.`);
                    alert("Ready to build! Clipboard initialized with full standalone component code.");
                  }}
                  className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 hover:text-white rounded text-[9.5px] transition cursor-pointer select-none"
                >
                  <Copy className="w-3 h-3 inline mr-1" /> Copy Code
                </button>
              </div>
              <pre className="p-2 whitespace-pre leading-relaxed font-mono">
                {getActiveCodePreview()}
              </pre>
            </div>
          )}
        </div>

      </div>

      {/* RIGHT SIDEBAR: HIGH FIDELITY SYSTEM CHAT & CO-CREATION HISTORIES */}
      <div className="w-full lg:w-[340px] shrink-0 flex flex-col bg-white border border-neutral-200/60 rounded-2xl select-none min-h-0 relative">
        
        {/* Right header */}
        <div className="p-4 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/50">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-black" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-800">AI 智能协作面板</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-900 animate-pulse" />
        </div>

        {/* Scrollable history streams */}
        <div className="flex-grow p-4 space-y-3.5 overflow-y-auto scrollbar min-h-0">
          {history.map((msg, index) => (
            <div 
              key={index}
              className={`flex flex-col space-y-1 text-xs text-left ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div className="flex items-center gap-1 text-[8px] font-mono text-neutral-450 select-none">
                <span>{msg.sender === "user" ? "您的创意意图" : msg.sender === "enhancer" ? "AI 视觉重塑算法加持" : "工作室助理"}</span>
              </div>

              {msg.sender === "enhancer" ? (
                /* Specialized display showing prompt enhancement side-by-side */
                <div className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 space-y-2.5">
                  <div className="space-y-1">
                    <span className="text-[7.5px] font-mono font-bold text-neutral-400 block uppercase">原始创意意图:</span>
                    <p className="italic text-neutral-500 font-sans text-[10.5px] leading-normal">
                      "{msg.text.replace(/Couture Agent enhanced: /g, "")}"
                    </p>
                  </div>
                  
                  <div className="border-t border-neutral-200/60 pt-2 space-y-1.5">
                    <span className="text-[7.5px] font-mono font-bold text-stone-700 block uppercase flex items-center gap-1">
                      <Sparkle className="w-2.5 h-2.5 text-stone-500 fill-stone-500 animate-pulse" /> AI 高级美学加点重塑后指令:
                    </span>
                    <p className="text-neutral-800 font-sans text-[11px] leading-relaxed font-semibold">
                      {msg.enhancedText}
                    </p>
                  </div>
                </div>
              ) : (
                /* Simple text messages */
                <div 
                  className={`p-3 rounded-2xl max-w-[90%] leading-relaxed select-text ${
                    msg.sender === "user" 
                      ? "bg-black text-white text-[11.5px]" 
                      : "bg-neutral-50 text-neutral-800 border border-neutral-150 text-[11px]"
                  }`}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* BOTTOM INTERACTIVE CONSOLE INTEGRATED INTO RIGHT SIDEBAR */}
        <div className="p-3 border-t border-neutral-100 shrink-0 bg-white relative">
          
          {/* Real-time status banner inside right sidebar */}
          <div className="mb-2 flex items-center justify-between px-1 text-[9px] font-mono text-neutral-500 select-none">
            {isCompiling ? (
              <div className="flex items-center gap-1.5 text-stone-850 font-bold animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9e7a52] animate-ping" />
                <span className="truncate max-w-[140px]">{compilationStatus || "同步中..."}</span>
              </div>
            ) : speechStatus ? (
              <span className="text-stone-850 animate-pulse font-semibold">🎤 {speechStatus}</span>
            ) : (
              <div className="flex items-center gap-1 text-neutral-450">
                <Sparkle className="w-2.5 h-2.5 text-neutral-400" />
                <span>AI 脑电波协创中 ({activeTemplate?.category || "经典"})</span>
              </div>
            )}
          </div>

          {/* Prompt card with elegant text input */}
          <div className="border border-neutral-250/85 focus-within:border-neutral-950 rounded-[20px] bg-white focus-within:shadow-md transition-all duration-200 overflow-hidden flex flex-col p-1.5 gap-1.5 relative">
            <textarea
              rows={2}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder={isListening ? "正在吸纳您的语音灵感..." : "在此输入创意指令以重构版式..."}
              className="w-full resize-none bg-transparent px-2.5 py-1 text-xs focus:outline-none placeholder-neutral-400 select-text text-neutral-800 leading-relaxed font-sans border-none focus:ring-0"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleExecutePrompt();
                }
              }}
            />

            {/* Seamless Bottom Action Bar nested inside the card boundaries */}
            <div className="flex items-center justify-between px-2 py-1 rounded-xl border border-neutral-100 bg-[#FAF9F6]/50 shrink-0 select-none">
              
              <div className="flex items-center gap-1.5">
                {/* Speech Dictation Mic */}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleListening}
                    className={`w-6.5 h-6.5 rounded-full border transition-all duration-150 cursor-pointer flex items-center justify-center outline-none ${
                      isListening
                        ? "bg-red-50 border-red-250 text-red-650 animate-pulse scale-105"
                        : "bg-white border-neutral-200 text-neutral-500 hover:text-black hover:bg-neutral-50"
                    }`}
                    title={isListening ? "停止聆听语音" : "语音创意输入"}
                  >
                    <Mic className="w-3 h-3" />
                  </button>
                )}

                {/* Elegant Plus button (To reveal fine tuning overlays) */}
                <button
                  type="button"
                  onClick={() => setShowPlusMenu(!showPlusMenu)}
                  className={`w-6.5 h-6.5 rounded-full border transition-all duration-150 cursor-pointer flex items-center justify-center outline-none ${
                    showPlusMenu 
                      ? "bg-neutral-900 border-neutral-900 text-white" 
                      : "bg-white border-neutral-200 text-neutral-500 hover:text-black hover:bg-neutral-50"
                  }`}
                  title="高定美学与网格面板配置"
                >
                  <Plus className={`w-3 h-3 transition-transform duration-200 ${showPlusMenu ? "rotate-45" : ""}`} />
                </button>
              </div>

              {/* Action Apply button */}
              <button
                type="button"
                onClick={handleExecutePrompt}
                disabled={!userPrompt.trim() || isCompiling}
                className="w-6.5 h-6.5 rounded-full bg-stone-900 hover:bg-neutral-850 disabled:bg-neutral-200 disabled:text-neutral-400 text-white transition-all flex items-center justify-center cursor-pointer disabled:cursor-not-allowed shadow-3xs outline-none border-none"
                title="注入创意脑电波"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>

          </div>

          {/* Floating High-End Aesthetic Swatches overlay popping up elegantly above prompt box */}
          <AnimatePresence>
            {showPlusMenu && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute bottom-[100%] left-3 right-3 bg-white border border-neutral-200 rounded-2xl p-4 shadow-xl z-50 mb-2 flex flex-col gap-3.5 select-none text-left"
              >
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <div className="flex items-center gap-1.5">
                    <Sliders className="w-3 h-3 text-neutral-800" />
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-800">高阶美学画质控制</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowPlusMenu(false)}
                    className="text-[9.5px] text-neutral-400 hover:text-black font-mono cursor-pointer border-none bg-none p-0 focus:outline-none"
                  >
                    关闭
                  </button>
                </div>

                {/* 1. Purifier Switch */}
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[10.5px] font-sans font-bold text-neutral-700 block">AI 净化滤镜</span>
                    <span className="text-[8.5px] text-neutral-450 block font-mono">去除排版杂色，重构静角</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterEnabled(!filterEnabled);
                      logAction(`高定设计滤镜状态切换为: ${!filterEnabled}`);
                    }}
                    className={`px-3 py-1 rounded-full border text-[9.5px] font-bold tracking-wider transition select-none cursor-pointer focus:outline-none ${
                      filterEnabled 
                        ? "bg-stone-900 text-white border-stone-950 shadow-4xs" 
                        : "bg-white text-neutral-400 border-neutral-200 hover:text-neutral-800"
                    }`}
                  >
                    {filterEnabled ? "已开启" : "已关闭"}
                  </button>
                </div>

                {/* 2. Grid helper Switch */}
                <div className="flex items-center justify-between gap-3 pt-1 border-t border-neutral-50">
                  <div className="space-y-0.5">
                    <span className="text-[10.5px] font-sans font-bold text-neutral-700 block">12列包豪斯网格</span>
                    <span className="text-[8.5px] text-neutral-450 block font-mono">显示水平网格辅助对齐线</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowGridOverlay12Col(!showGridOverlay12Col);
                      logAction(`网格辅助状态设定为: ${!showGridOverlay12Col}`);
                    }}
                    className={`px-3 py-1 rounded-full border text-[9.5px] font-bold tracking-wider transition select-none cursor-pointer focus:outline-none ${
                      showGridOverlay12Col 
                        ? "bg-stone-900 text-white border-stone-950 shadow-4xs" 
                        : "bg-white text-neutral-400 border-neutral-200 hover:text-neutral-800"
                    }`}
                  >
                    {showGridOverlay12Col ? "已显示" : "已隐藏"}
                  </button>
                </div>

                {/* 3. Scaler Switch */}
                <div className="space-y-2 pt-2 border-t border-neutral-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] font-sans text-neutral-400 uppercase tracking-widest font-bold">画布缩放投影 (Zoom):</span>
                    <span className="text-[9px] font-mono text-neutral-500 font-bold">{zoomScale * 100}%</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-neutral-50 p-0.5 rounded-xl border border-neutral-150">
                    {([0.75, 1.0, 1.25] as const).map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => {
                          setZoomScale(scale);
                          logAction(`比例设定为: ${scale * 100}%`);
                        }}
                        className={`flex-1 py-1 rounded-lg text-[9px] font-bold transition select-none cursor-pointer focus:outline-none border-none ${
                          zoomScale === scale 
                            ? "bg-white text-neutral-900 shadow-4xs font-black" 
                            : "text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100/50"
                        }`}
                      >
                        {scale * 100}%
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

      {/* 4. HIGH END ATELIER COUTURE CODE DIFF MODAL */}
      <AnimatePresence>
        {activeDiffFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-4 inset-y-4 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-6 rounded-3xl cursor-default"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#0D0D11] border border-neutral-800 w-full max-w-4xl h-full flex flex-col rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-5 py-3.5 border-b border-neutral-850 bg-neutral-900/40 flex items-center justify-between text-left shrink-0 select-none">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-500 animate-pulse" />
                  <span className="text-[10.5px] font-mono text-neutral-400">Atelier Diff Engine • {activeDiffFile}</span>
                </div>
                <button
                  type="button" 
                  onClick={() => setActiveDiffFile(null)}
                  className="p-1 px-2.5 bg-neutral-850 hover:bg-neutral-800 text-neutral-400 hover:text-white text-[10px] font-mono rounded cursor-pointer transition select-none border-none"
                >
                  关闭 (Close)
                </button>
              </div>

              {/* Diff Code Frame */}
              <div className="flex-grow p-4 overflow-y-auto scrollbar text-left text-xs font-mono leading-relaxed select-text min-h-0 bg-[#070709]/80 w-full">
                {diffLoading ? (
                  <div className="py-24 text-center text-neutral-500 animate-pulse text-[10.5px]">
                    正在计算并对齐排版段落差分数据...
                  </div>
                ) : activeDiffLines.length === 0 ? (
                  <div className="py-24 text-center text-neutral-500 text-[10.5px]">
                    该文件尚无本地未提交之更改轨迹。
                  </div>
                ) : (
                  <div className="space-y-[1px] w-full">
                    {activeDiffLines.map((line, idx) => {
                      const isAdd = line.type === "addition";
                      const isDel = line.type === "deletion";
                      return (
                        <div 
                          key={idx} 
                          className={`flex items-start text-[10.5px] pl-1 py-0.5 rounded-xs transition duration-75 ${
                            isAdd ? "bg-emerald-950/30 text-emerald-400 hover:bg-emerald-950/50" :
                            isDel ? "bg-rose-950/20 text-rose-400 line-through decoration-rose-450/35 hover:bg-rose-950/33" : 
                            "text-neutral-400 hover:bg-neutral-900"
                          }`}
                        >
                          <span className="w-6 shrink-0 text-right pr-2 text-neutral-600 font-mono text-[9px] select-none">
                            {isAdd ? "+" : isDel ? "-" : " "}
                          </span>
                          <pre className="whitespace-pre-wrap word-break break-all font-mono leading-relaxed" style={{ tabSize: 2 }}>
                            {line.content}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom footer bar */}
              <div className="p-3.5 bg-neutral-900/40 border-t border-neutral-850 flex items-center justify-between text-[9px] font-mono text-neutral-500 select-none">
                <span>绿色 = 新增修改项 | 褐色 = 删除移除项</span>
                <span>Atelier Git Core v1.4</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. GIT PUSH CLOUD SYNC CONSOLE */}
      <AnimatePresence>
        {showPushConsole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-6 rounded-3xl"
            onClick={() => {
              if (!gitPushing) setShowPushConsole(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#0B0A0F] border border-neutral-850 w-full max-w-xl p-5 rounded-2xl flex flex-col space-y-4 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-wider font-bold text-stone-300 uppercase">Remote Synchronizer Console</span>
                </div>
                {!gitPushing && (
                  <button
                    type="button" 
                    onClick={() => setShowPushConsole(false)}
                    className="p-1 px-2.5 bg-neutral-850 hover:bg-neutral-800 text-neutral-400 hover:text-white text-[9px] font-mono rounded cursor-pointer transition select-none border-none"
                  >
                    关闭控制台
                  </button>
                )}
              </div>

              {/* Logs terminal body */}
              <div className="bg-[#040306] border border-neutral-900 rounded-xl p-4 h-64 overflow-y-auto scrollbar text-left font-mono text-[10.5px] text-stone-300 space-y-1 select-text">
                {gitPushLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed hover:text-white transition-colors">
                    {log}
                  </div>
                ))}
                {gitPushing && (
                  <div className="flex items-center gap-1.5 text-stone-500 animate-pulse pt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-ping" />
                    <span>正持续往云端服务器打包推送中...</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-neutral-550">
                <span>云端通道: RSA Sec_Key [Frictionless TLS v1.3]</span>
                {gitPushing ? (
                  <span className="text-emerald-500 font-bold animate-pulse">SYNC ACTIVE</span>
                ) : (
                  <span className="text-neutral-500">CLOSED SESSION</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. SHOPIFY ACTIONS: ADD PRODUCT FORM MODAL */}
      <AnimatePresence>
        {showAddProductModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 p-4 cursor-default"
            onClick={() => setShowAddProductModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              className="bg-white border border-neutral-100 w-full max-w-md rounded-2xl p-6 shadow-2xl relative space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-150 pb-3">
                <div className="text-left">
                  <h3 className="text-sm font-black text-neutral-900 font-sans">设计并创造新品高定服饰/模版</h3>
                  <p className="text-[10px] text-neutral-400 font-sans">自动载入品牌美学架构，装配至模版商店销售展示。</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="p-1 px-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-sm hover:text-black border-none cursor-pointer text-xs"
                >
                  关闭
                </button>
              </div>

              <form onSubmit={handleAddProductSubmit} className="space-y-3 text-left">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-450 uppercase">模版服饰名称</label>
                    <input
                      type="text"
                      required
                      value={newProductForm.title}
                      onChange={(e) => setNewProductForm({ ...newProductForm, title: e.target.value })}
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-450 uppercase">排盘分类</label>
                    <input
                      type="text"
                      required
                      value={newProductForm.category}
                      onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-450 uppercase">美学设计调性</label>
                    <input
                      type="text"
                      required
                      value={newProductForm.brandStyle}
                      onChange={(e) => setNewProductForm({ ...newProductForm, brandStyle: e.target.value })}
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-450 uppercase">首发单品标价 (EUR)</label>
                    <input
                      type="number"
                      required
                      value={newProductForm.heroPrice}
                      onChange={(e) => setNewProductForm({ ...newProductForm, heroPrice: Number(e.target.value) })}
                      className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">主视觉海报标语</label>
                  <input
                    type="text"
                    required
                    value={newProductForm.heroTitle}
                    onChange={(e) => setNewProductForm({ ...newProductForm, heroTitle: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">美学空间故事介绍</label>
                  <input
                    type="text"
                    required
                    value={newProductForm.heroSlogan}
                    onChange={(e) => setNewProductForm({ ...newProductForm, heroSlogan: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-neutral-450 uppercase">背景色</label>
                    <input
                      type="color"
                      value={newProductForm.bgColor}
                      onChange={(e) => setNewProductForm({ ...newProductForm, bgColor: e.target.value })}
                      className="w-full h-8 rounded-md border border-neutral-200 p-0.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-neutral-450 uppercase">高定文本色</label>
                    <input
                      type="color"
                      value={newProductForm.textColor}
                      onChange={(e) => setNewProductForm({ ...newProductForm, textColor: e.target.value })}
                      className="w-full h-8 rounded-md border border-neutral-200 p-0.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-neutral-450 uppercase">高光主彩色</label>
                    <input
                      type="color"
                      value={newProductForm.accentColor}
                      onChange={(e) => setNewProductForm({ ...newProductForm, accentColor: e.target.value })}
                      className="w-full h-8 rounded-md border border-neutral-200 p-0.5"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(false)}
                    className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold py-2 rounded-lg border border-neutral-200 cursor-pointer transition"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-black hover:bg-neutral-850 text-white text-xs font-bold py-2 rounded-lg border-none cursor-pointer transition shadow-xs"
                  >
                    设计完成 导入货架
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. SHOPIFY ACTIONS: MANAGE ORDER STATUS MODAL */}
      <AnimatePresence>
        {showOrderModal && activeOrderIndex !== null && (() => {
          const activeOrder = orders[activeOrderIndex];
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 p-4"
              onClick={() => setShowOrderModal(false)}
            >
              <motion.div
                initial={{ scale: 0.96 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.96 }}
                className="bg-white border border-neutral-100 w-full max-w-sm rounded-2xl p-6 shadow-2xl space-y-4 text-left"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b pb-2">
                  <div>
                    <h3 className="text-xs font-bold text-neutral-900 font-sans">订单流转分发控制台</h3>
                    <p className="text-[9.5px] font-mono text-neutral-400">Order Ref: {activeOrder.id}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOrderModal(false)}
                    className="text-stone-400 hover:text-black text-sm border-none bg-transparent cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-neutral-50 rounded-xl space-y-1">
                    <p className="text-[10px] text-neutral-500">VIP 尊享客户: <span className="font-bold text-neutral-800">{activeOrder.patron}</span></p>
                    <p className="text-[10px] text-neutral-500">选购的奢定美学骨架: <span className="font-bold text-neutral-800">{activeOrder.brand}</span></p>
                    <p className="text-[10px] text-neutral-500">付款结账额度: <span className="font-extrabold text-neutral-900 font-mono">€ {activeOrder.amount.toLocaleString()}.00</span></p>
                    <p className="text-[10px] text-neutral-600 pt-1">
                      当前分流运输状态: <span className="font-bold text-[#7A36F8]">{activeOrder.status}</span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9.5px] font-bold text-neutral-400 uppercase">更改最新跟踪节点</label>
                    <div className="grid grid-cols-2 gap-1.5 font-sans">
                      {(["待配仓", "运输中", "已收货", "已取消"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleUpdateOrderStatus(st)}
                          className={`py-1.5 px-3 rounded text-[10.5px] font-bold cursor-pointer border transition text-center ${
                            activeOrder.status === st
                              ? "bg-stone-900 text-white border-stone-900"
                              : "bg-white text-stone-700 border-neutral-200 hover:bg-neutral-50"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t">
                  <button
                    type="button"
                    onClick={handleDeleteOrder}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-750 hover:text-rose-900 text-xs font-bold px-3 py-2 rounded-lg border-none cursor-pointer"
                  >
                    删除此记录
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowOrderModal(false)}
                    className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black text-xs font-bold py-2 rounded-lg border border-neutral-200 cursor-pointer"
                  >
                    完成关照
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* 8. SHOPIFY ACTIONS: ADD NEW ORDER MODAL */}
      <AnimatePresence>
        {showAddOrderModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddOrderModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              className="bg-white border border-neutral-100 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative space-y-4 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-150 pb-2">
                <div>
                  <h3 className="text-xs font-black text-neutral-900 font-sans">建立高定体验新订单</h3>
                  <p className="text-[9px] text-neutral-400 font-sans">本地安全注册定制账户款项, 无需支付手续费用。</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddOrderModal(false)}
                  className="p-1 text-stone-400 hover:text-black border-none bg-transparent cursor-pointer text-sm font-sans"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddOrderSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">高定制 Patrons 贵宾姓名</label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.patron}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, patron: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">订购的品牌美学骨架</label>
                  <select
                    value={newOrderForm.brand}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, brand: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                  >
                    {allTemplates.map((t) => (
                      <option key={t.id} value={t.title}>{t.title} ({t.brandStyle || "尊享款式"})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">实际购款金额 (EUR)</label>
                  <input
                    type="number"
                    required
                    value={newOrderForm.amount}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, amount: Number(e.target.value) })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none font-mono font-bold"
                  />
                </div>

                <div className="flex items-center gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddOrderModal(false)}
                    className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold py-2 rounded-lg border border-neutral-200 cursor-pointer text-center"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold py-2 rounded-lg border-none cursor-pointer text-center shadow-xs"
                  >
                    确认成交下单
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. SHOPIFY ACTIONS: EDIT OR ADD DISCOUNT MODAL */}
      <AnimatePresence>
        {showEditDiscountModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 p-4"
            onClick={() => setShowEditDiscountModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              className="bg-white border border-neutral-100 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative space-y-4 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-150 pb-2">
                <div>
                  <h3 className="text-xs font-black text-neutral-900 font-sans">
                    {activeDiscountIndex !== null ? "设计专属折让优惠代码" : "制定全局营销折扣券"}
                  </h3>
                  <p className="text-[9px] text-neutral-400 font-sans">在线奢选高定制体验结算时输入，即可享受即时降价让利。</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEditDiscountModal(false)}
                  className="p-1 text-stone-400 hover:text-black border-none bg-transparent cursor-pointer text-sm font-sans"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleDiscountSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">优惠兑换标识代码 (例如 VIP_9) </label>
                  <input
                    type="text"
                    required
                    placeholder="WINTER_SALE_20"
                    value={discountForm.code}
                    disabled={activeDiscountIndex !== null}
                    onChange={(e) => setDiscountForm({ ...discountForm, code: e.target.value.toUpperCase() })}
                    className="w-full bg-neutral-50 disabled:bg-neutral-100/60 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 font-mono tracking-wider font-extrabold outline-none uppercase"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-450 uppercase">具体优惠条款描述</label>
                  <input
                    type="text"
                    required
                    value={discountForm.terms}
                    onChange={(e) => setDiscountForm({ ...discountForm, terms: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-black rounded-lg p-2 text-xs text-neutral-850 outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-1 font-sans">
                  <label className="text-[9.5px] font-bold text-neutral-450 uppercase cursor-pointer select-none" htmlFor="discActive">
                    生效状态：是否即时启用该代码
                  </label>
                  <input
                    id="discActive"
                    type="checkbox"
                    checked={discountForm.active}
                    onChange={(e) => setDiscountForm({ ...discountForm, active: e.target.checked })}
                    className="w-4 h-4 text-stone-900 focus:ring-stone-500 rounded border-neutral-350 transition"
                  />
                </div>

                <div className="flex items-center gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowEditDiscountModal(false)}
                    className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold py-2 rounded-lg border border-neutral-200 cursor-pointer text-center"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold py-2 rounded-lg border-none cursor-pointer text-center shadow-xs"
                  >
                    保存代码设置
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

          </div>
        )}

      </div>

    </div>
  );
}
