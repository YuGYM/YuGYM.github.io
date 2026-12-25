const LANGUAGE_STORAGE_KEY = "jimmy-portfolio-language";

const translations = {
  zh: {
    pageTitle: "Jimmy — 作品集",
    metaDescription: "Jimmy 的 UI/UX 產品設計作品集，涵蓋 B2B 數位平台、Design System、響應式與多語系產品體驗。",
    ogDescription: "Jimmy 精選的 UI/UX 產品設計作品，從資訊架構、介面設計到 Design QA 與產品上線。",
    imageAlt: "Jimmy UI/UX 設計作品集預覽",
    skipLink: "跳至主要內容",
    brandLabel: "Jimmy，返回首頁",
    primaryNavigation: "主要導覽",
    navHome: "首頁",
    navWork: "關於與作品",
    navExperience: "經歷",
    viewTimeline: "查看經歷",
    navContact: "聯絡",
    portfolioNavigation: "作品集導覽",
    profileNavigation: "個人簡介",
    heroIntro: "我是 Jimmy，擁有 2 年以上 Web／Mobile UI/UX 產品設計經驗，擅長將模糊需求轉化為可執行的產品架構與介面規格。曾參與 B2B 數位平台從 0→1 的資訊架構、Design System、開發協作到 Design QA 上線流程。",
    viewWork: "查看作品",
    workTogether: "合作洽詢",
    workIndex: "01 / 關於與作品",
    projectsTitle: "精選專案",
    projectsCopy: "我相信好的設計不只要好看，更需要解決正確的問題。以下為精選專案；每一個案例皆能點擊查看完整背景、方法與成果。",
    profileIndex: "02 / 個人簡介",
    profileTitle: "連結人、產品與可能性的設計師。",
    profileCopy: "我從競品分析與需求拆解出發，規劃資訊架構、操作流程與介面。從 B2B 儀\u2060表\u2060板到多語系產品，我和 PM、工程師一起把設計落實到不同裝置。",
    capabilitiesTitle: "專業能力",
    evidenceIa: "為宜國科技重新整理大量產品與多層級分類，規劃 Sitemap 與兩套導覽：Desktop 階層展開，Mobile 逐層進入。",
    evidenceUx: "從 0 到 1 設計 B2B 平台<strong>約 46 個核心頁面</strong>，上線首月單一站點累積<strong>逾 5 萬名註冊用戶</strong>。",
    evidenceDs: "從 0 建立 Design System 與 Figma Library，涵蓋 Design Tokens、Light／Dark Mode 與元件規範。平台套版上線後累積 <strong>10+ 客戶採用</strong>。",
    proofIa: "查看宜國科技案例",
    proofUx: "查看 Casino Platform",
    proofDs: "查看工作經歷",
    designCapabilities: "設計專業能力",
    toolsTitle: "工具",
    designTools: "設計與開發工具",
    experienceIndex: "03 / 經歷",
    experienceTitle: "工作經歷",
    companyConfidential: "現職",
    experienceCopy: "從需求拆解、產品架構、介面設計與 Design System，到開發協作、Design QA 與上線迭代，累積完整的 Web／Mobile 產品設計經驗。",
    experienceCurrentPeriod: "2025/06 — 現職",
    experienceOneA: "負責 B2B 數位平台從 0→1 的 UI/UX 設計；在缺乏完整 PRD 的情況下，分析約 15 個市場產品、規劃資訊架構與約 46 個核心頁面，完成 Desktop／Mobile 設計與開發交付。",
    experienceOneB: "從 0 建立 Design System 與 Figma Library，涵蓋 Variables、Design Tokens、Light／Dark Mode、Responsive Spacing 與 Component 規範，並與 React／MUI 前端架構協作。",
    experienceOneC: "設計 B2B Agent Center 與資料密集型介面，涵蓋會員、團隊、投注、存提款、交易紀錄與 P&L，並依 Agent／Player 身分規劃功能入口與權限。",
    experienceOneD: "與 PM、RD 確認功能及技術可行性，於測試站執行 Design QA，透過設計稿比對與 Jira Ticket 追蹤 UI、Responsive 與 Interaction 問題。",
    experienceOneE: "建立支援長字串情境的 Responsive UI，產品涵蓋  英文、中文、馬來文、日文、泰文。",
    experienceOneF: "產品上線首月單一站點累積逾 5 萬名註冊用戶，平台套版上線後累積 10+ 客戶採用。",
    experienceTwoCopy: "參與恆春俊福德宮、普蓮慈善協會 Web 專案，將業主需求轉化為可供開發執行的介面方案。",
    experienceTwoA: "從需求內容整理、Information Architecture、Sitemap、User Flow 到 Wireframe、UI 與 Prototype，完成網站架構與介面規劃。",
    experienceTwoB: "重新規劃資訊層級與導覽架構，並與團隊確認功能及頁面關係，降低複雜資訊的理解成本。",
    experienceTwoC: "整理設計稿與互動規格並完成開發交付，累積從網站架構規劃至 UI 落地的完整經驗。",
    experienceThreeCopy: "協助資深設計師參與遊戲產品 UI 製作，負責部分介面、遊戲視覺素材與設計交付，累積遊戲產品團隊協作經驗。",
    experienceFourCopy: "參與多個企業網站 UI/UX 專案，依不同業主需求，將內容與功能轉化為可供開發執行的 Web 設計方案。",
    experienceFourA: "宜國科技：針對大量產品與多層級分類重新規劃資訊架構與 Navigation；Desktop 採用階層式 Hover Menu 保留分類脈絡，Mobile 改為逐層展開的 Menu Flow，完成約 10 個頁面的 Wireframe 與介面規劃。",
    experienceFourB: "弘信生醫：優化既有會員專區與購物車流程，重新整理操作步驟與資訊層級，改善會員功能及結帳流程的使用體驗。",
    unavailableLink: "未提供連結",
    contactIndex: "04 / 聯絡",
    contactTitle: "有合作想法嗎？",
    contactLocation: "目前位於台灣，歡迎交流與合作",
    behanceLabel: "Behance 作品集",
    emailLabel: "寄送電子郵件",
    rightsReserved: "保留所有權利。",
    backToTop: "返回頂端",
    closeProject: "關閉專案詳情",
    challenge: "挑戰",
    approach: "方法",
    outcome: "成果",
    relatedProjects: "其他專案",
    back: "回上一頁",
    openNavigation: "開啟導覽選單",
    closeNavigation: "關閉導覽選單",
    switchLanguage: "Switch to English",
    openCaseStudy: "開啟 {title} 專案詳情",
    viewProject: "查看專案 {title}",
    projectImage: "{title} 專案圖片 {number}",
    role: "角色",
    duration: "時程",
    tools: "工具"
  },
  en: {
    pageTitle: "Jimmy — Portfolio",
    metaDescription: "Jimmy's UI/UX product design portfolio, featuring B2B platforms, design systems, responsive interfaces, and localized product experiences.",
    ogDescription: "Selected UI/UX product design work by Jimmy, from information architecture and interface design to Design QA and launch.",
    imageAlt: "Jimmy UI/UX design portfolio preview",
    skipLink: "Skip to main content",
    brandLabel: "Jimmy, back to home",
    primaryNavigation: "Primary navigation",
    navHome: "Home",
    navWork: "About & Work",
    navExperience: "Experience",
    viewTimeline: "View timeline",
    navContact: "Contact",
    portfolioNavigation: "Portfolio navigation",
    profileNavigation: "About me",
    heroIntro: "I'm Jimmy, a UI/UX Designer with more than two years of Web and Mobile product design experience. I turn ambiguous requirements into actionable product structures and interface specifications, with hands-on experience taking a B2B platform from information architecture and design systems through development collaboration, Design QA, and launch.",
    viewWork: "View work",
    workTogether: "Work together",
    workIndex: "01 / About & Work",
    projectsTitle: "Selected projects",
    projectsCopy: "I believe good design should do more than look good—it should solve the right problem. Explore these selected projects for the full context, process, and outcomes.",
    profileIndex: "02 / Profile",
    profileTitle: "A designer who connects people, product and possibility.",
    profileCopy: "I turn product research and requirements into clear workflows and interfaces. I work with PMs and engineers to bring B2B dashboards and multilingual products to life across devices.",
    capabilitiesTitle: "Capabilities",
    evidenceIa: "Reorganized a large, multi-level product catalog for AI Solutions into a clear sitemap and two navigation models: hierarchical on desktop, step by step on mobile.",
    evidenceUx: "Designed <strong>about 46 core pages</strong> of a B2B platform from 0 to 1. A single site passed <strong>50,000 registrations</strong> in its first month.",
    evidenceDs: "Built a design system and Figma library from scratch, covering design tokens, light and dark modes and component guidelines. <strong>More than 10 clients</strong> have since adopted the platform template.",
    proofIa: "View the AI Solutions case",
    proofUx: "View Casino Platform",
    proofDs: "View experience",
    designCapabilities: "Design capabilities",
    toolsTitle: "Tools",
    designTools: "Design and development tools",
    experienceIndex: "03 / Experience",
    experienceTitle: "Work experience",
    companyConfidential: "Company name confidential",
    experienceCopy: "My end-to-end Web and Mobile product design experience spans requirement analysis, product architecture, interface design, design systems, development collaboration, Design QA, launch, and iteration.",
    experienceCurrentPeriod: "2025/06 — Present",
    experienceOneA: "Led the 0-to-1 UI/UX design of a B2B digital platform. With no complete PRD, benchmarked about 15 market products, structured roughly 46 core pages, and delivered Desktop and Mobile designs for development.",
    experienceOneB: "Built a Design System and Figma Library from scratch, including Variables, Design Tokens, Light and Dark modes, Responsive Spacing, and Component guidelines, in collaboration with a React and MUI frontend architecture.",
    experienceOneC: "Designed a B2B Agent Center and data-dense interfaces for members, teams, betting, deposits and withdrawals, transaction records, and P&L, with role-based entry points and permissions for Agents and Players.",
    experienceOneD: "Worked with PMs and engineers on functional and technical feasibility, then performed Design QA in staging and tracked UI, responsive, and interaction issues through Jira Tickets.",
    experienceOneE: "Created responsive interfaces for long-string localization scenarios across six languages: English, Simplified Chinese, Malay, Lao, Japanese, and Filipino.",
    experienceOneF: "One site gained more than 50,000 registered users in its first month, and the platform templates were adopted by more than 10 clients after launch.",
    experienceTwoCopy: "Designed Web projects for Hengchun Junfu Temple and the Pulian Charity Association, translating stakeholder needs into development-ready interface solutions.",
    experienceTwoA: "Worked from content requirements and Information Architecture through Sitemap, User Flow, Wireframe, UI, and Prototype to define complete site structures and interfaces.",
    experienceTwoB: "Reorganized information hierarchy and navigation, validating feature and page relationships with the team to reduce the effort required to understand complex content.",
    experienceTwoC: "Prepared design files and interaction specifications for developer handoff, gaining end-to-end experience from website architecture to implemented UI.",
    experienceThreeCopy: "Supported a senior designer on game-product UI, producing selected interfaces, visual assets, and development handoff materials while gaining experience in game-product teamwork.",
    experienceFourCopy: "Contributed to multiple corporate website UI/UX projects, translating each client's content and functional requirements into development-ready Web design solutions.",
    experienceFourA: "AI Solutions: Reworked the information architecture and navigation for a large, multi-level product catalog. Used a hierarchical hover menu on Desktop to preserve category context and a progressive menu flow on Mobile, completing Wireframes and interface planning for approximately 10 pages.",
    experienceFourB: "Hong Xin Biomedical: Improved the existing member area and shopping-cart flow by reorganizing steps and information hierarchy, creating a clearer experience for member functions and checkout.",
    unavailableLink: "No link available",
    contactIndex: "04 / Contact",
    contactTitle: "Have a project in mind?",
    contactLocation: "Based in Taiwan and open to conversations and collaborations",
    behanceLabel: "Behance portfolio",
    emailLabel: "Send email",
    rightsReserved: "All rights reserved.",
    backToTop: "Back to top",
    closeProject: "Close project details",
    challenge: "Challenge",
    approach: "Approach",
    outcome: "Outcome",
    relatedProjects: "Related projects",
    back: "Back",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    switchLanguage: "切換至繁體中文",
    openCaseStudy: "Open the {title} case study",
    viewProject: "View project {title}",
    projectImage: "{title} project image {number}",
    role: "Role",
    duration: "Duration",
    tools: "Tools"
  }
};

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // The controls still work for the current page if storage is unavailable.
  }
}

let currentLanguage = readPreference(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "zh";

function translate(key, replacements = {}) {
  const template = translations[currentLanguage][key] || translations.zh[key] || key;
  return Object.entries(replacements).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    template
  );
}

function localizedValue(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[currentLanguage] || value.zh || value.en || "";
  }
  return value || "";
}

function localizedTags(project) {
  return (project.tags || []).map(localizedValue);
}

// Replace these sample projects with real case studies when they are ready.
function greenlyMedia(folder, pages) {
  return pages.map((alt, index) => {
    const path = `assets/projects/greenly-${folder}/${index + 1}`;
    return {
      type: "image", src: path + ".webp", small: path + "-sm.webp",
      width: 1920, height: 1080, alt
    };
  });
}

const projects = [
  {
    id: "05",
    title: "Greenly 綠芽・個人碳管理 App",
    filter: "uiux",
    tags: ["Mobile App", "UI/UX Design"],
    color: "#acf34a",
    summary: {
      zh: "從自備杯到單車通勤，Greenly 讓使用者記錄日常行動、查看減碳量的估算依據，並追蹤每月目標。",
      en: "Greenly helps people log everyday choices, from bringing a reusable cup to cycling to work, see how carbon savings are estimated and track monthly goals."
    },
    website: {
      url: "https://www.figma.com/proto/NvQeByG0Zpg6tAUcm5jR7Y/%E7%B6%A0%E8%8A%BD?page-id=0%3A1&node-id=191-874&starting-point-node-id=191%3A874&scaling=scale-down&content-scaling=fixed",
      label: { zh: "體驗互動原型", en: "Try the prototype" }
    },
    thumbnail: { src: "assets/projects/greenly-app/cover.webp", width: 960, height: 720 },
    media: greenlyMedia("app", [
      "綠芽 Greenly｜個人碳管理 App",
      "產品定位｜從淨零排放到個人碳管理",
      "品牌識別｜日常減碳行動",
      "IA 資訊架構｜四個分頁與減碳明細",
      "介面導覽｜記錄行動與追蹤進度",
      "自備杯情境｜發票在載具裡",
      "上傳佐證｜一張必填，一張選填",
      "原單補件｜一筆行動只計一次",
      "減碳明細｜本月目標與估算依據",
      "企業活動｜單車通勤挑戰",
      "積分與票券｜兌換不影響減碳紀錄",
      "功能總覽｜日常減碳 Mockups",
      "測試計畫｜看懂進度與選擇行動",
      "互動原型｜明天，想怎麼減碳？"
    ])
  },
  {
    id: "06",
    title: "Greenly 綠芽・今天也在發芽",
    filter: "ip",
    tags: ["IP Design", "Character Design"],
    color: "#c8fa80",
    summary: {
      zh: "綠芽用頭上的兩片葉子表達心情。從角色四視圖、動作與表情，到 16 張聊天貼圖和隨行吊飾，看看綠芽如何走進日常。",
      en: "Greenly’s two leaves reveal its mood. Explore the character from four angles, then see how its gestures and expressions translate into 16 chat stickers and a bag charm."
    },
    thumbnail: { src: "assets/projects/greenly-ip/cover.webp", width: 960, height: 720 },
    media: greenlyMedia("ip", [
      "綠芽 Greenly｜今天也在發芽",
      "角色故事｜早安，我叫綠芽",
      "造型語彙｜雙葉、黑豆眼與果凍身體",
      "角色四視圖｜正面、斜側、側面、背面",
      "平面識別｜從立體輪廓到綠芽標誌",
      "情境精靈｜六個狀態與動作",
      "減碳日常｜自備杯、慢跑與單車海報",
      "表情設計｜心事都寫在葉子上",
      "聊天貼圖｜今天也在發芽・16 張",
      "周邊概念｜隨行吊飾",
      "尾聲｜明天見"
    ])
  },
  {
    id: "01",
    title: "Casino Platform",
    category: "UI/UX Design",
    filter: "uiux",
    color: "#20232c",
    tags: ["#Figma", { zh: "#上線首月五萬人註冊", en: "#50K registrations in the first month" }],
    summary: {
      zh: "此專案為以 IP 吉祥物為品牌核心的 Casino 包網平台，角色、活動視覺與遊戲入口設計，提升網站辨識度與玩家探索效率，並在上線首月累積超過五萬名玩家註冊。",
      en: "A Casino platform built around a branded IP mascot. Character design, campaign visuals, and game-entry interfaces improved recognition and discovery, helping the product reach more than 50,000 registrations in its first month."
    },
    thumbnail: {
      src: "assets/projects/casino-platform/cover-card.jpg",
      width: 960,
      height: 720
    },
    media: [
      {
        type: "image",
        src: "assets/projects/casino-platform/09-mobile-overview.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform Mobile 介面總覽"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/01-project-background.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 專案背景與設計目標"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/02-competitive-positioning.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 競品定位分析"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/03-design-decisions.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform IP、Provider 與熱門遊戲設計決策"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/04-user-flow.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 玩家轉換路徑"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/05-information-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 首頁資訊架構"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/06-information-architecture-detail.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 首頁後段資訊架構"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/07-visual-strategy.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 高對比色彩與 CTA 視覺策略"
      },
      {
        type: "image",
        src: "assets/projects/casino-platform/08-launch-result.jpg",
        width: 1600,
        height: 900,
        alt: "Casino Platform 上線首月五萬名玩家註冊成果"
      }
    ]
  },
  {
    id: "02",
    title: { zh: "宜國科技", en: "AI Solutions" },
    category: "UI/UX Design",
    filter: "uiux",
    color: "#1737c8",
    tags: ["#UIUX", "#InformationArchitecture", "#ResponsiveUX", "#Wireframe"],
    summary: {
      zh: "重新整理複雜產品分類，建立更容易理解與瀏覽的產品資訊架構。",
      en: "Restructuring complex product categories into an information architecture that is easier to understand and navigate."
    },
    website: {
      url: "https://www.aisolutions.com.tw/",
      label: { zh: "前往宜國科技網站", en: "Visit the AI Solutions website" }
    },
    thumbnail: {
      src: "assets/projects/ai-solutions/cover-card.jpg",
      width: 960,
      height: 720
    },
    media: [
      {
        type: "image",
        title: "Sitemap",
        src: "assets/projects/ai-solutions/01-sitemap.jpg",
        width: 1600,
        height: 900,
        alt: "宜國科技網站 Sitemap"
      },
      {
        type: "image",
        title: "Wireframe",
        src: "assets/projects/ai-solutions/02-wireframe.jpg",
        width: 1600,
        height: 1200,
        alt: "宜國科技網站 Wireframe"
      },
      {
        type: "image",
        title: "Home-Mockup",
        src: "assets/projects/ai-solutions/03-home.jpg",
        width: 1600,
        height: 900,
        alt: "宜國科技網站 Home Page"
      }
    ],
    caseStudy: {
      meta: [
        { label: "Project Type", value: "Corporate Website / Product Catalog" },
        { label: "Role", value: "UI/UX Designer" },
        { label: "Platform", value: "Desktop / Mobile Web" },
        { label: "Scope", value: "IA / Sitemap / Navigation / Wireframe" },
        { label: "Pages", value: { zh: "約 10 Pages", en: "Approx. 10 pages" } }
      ],
      overview: {
        title: "Project Overview",
        paragraphs: [
          {
            zh: "宜國科技官網包含大量產品與多層級產品分類。原始需求並不是單純重新製作視覺，而是需要重新整理網站資訊架構，使使用者可以在大量產品內容中更容易理解分類關係並找到需要的產品。",
            en: "The AI Solutions website contains a large catalog with multiple levels of product categories. The brief went beyond a visual redesign: the information architecture needed to be restructured so users could understand category relationships and locate products more easily."
          },
          {
            zh: "我在此專案主要負責前期的 Information Architecture、Sitemap、Navigation 與 Wireframe 規劃，並依照 Desktop 與 Mobile 不同的操作特性重新設計產品瀏覽方式。",
            en: "I led the early-stage information architecture, sitemap, navigation, and wireframe planning, redesigning product discovery around the different interaction patterns of desktop and mobile."
          }
        ]
      },
      challenge: {
        title: "The Challenge",
        statement: {
          zh: "大量產品不是最大的問題，真正的問題是使用者如何知道「自己現在在哪一層分類」。",
          en: "The number of products was not the core problem. The real challenge was helping users understand which category level they were currently viewing."
        },
        description: {
          zh: "產品項目數量多，且存在多層級分類。如果只將所有產品直接排列在頁面中，使用者很容易失去目前所在的分類脈絡，也增加尋找特定產品的成本。",
          en: "With a large catalog and deeply nested categories, displaying every product at once would make users lose their sense of context and increase the effort required to find a specific item."
        },
        items: {
          zh: ["大量產品資訊", "多層級 Category", "Desktop 與 Mobile 不同的操作方式", "使用者在瀏覽過程中的位置感", "在不增加過多 UI 複雜度的情況下保留分類脈絡"],
          en: ["A large volume of product information", "Multi-level categories", "Different desktop and mobile interaction patterns", "A clear sense of location while browsing", "Preserving context without adding excessive UI complexity"]
        }
      },
      role: {
        title: "My Role",
        description: {
          zh: "我主要負責將業主提供的內容與產品資料重新整理成可執行的網站架構，並將資訊層級轉化為 Sitemap 與 Wireframe。",
          en: "I reorganized the client's content and product data into an actionable website structure, then translated the hierarchy into a sitemap and wireframes."
        },
        items: {
          zh: ["分析產品內容與分類關係", "規劃網站 Information Architecture", "建立 Sitemap", "設計產品 Navigation", "規劃 Desktop / Mobile 不同的操作方式", "製作約 10 個頁面的 Wireframe", "與團隊確認網站架構與頁面內容"],
          en: ["Analyze product content and category relationships", "Plan the website information architecture", "Create the sitemap", "Design product navigation", "Plan distinct desktop and mobile interactions", "Produce wireframes for approximately 10 pages", "Align the site structure and page content with the team"]
        }
      },
      informationArchitecture: {
        title: "Information Architecture",
        description: {
          zh: "在進入介面設計之前，我先重新整理網站的主要內容與產品分類，並建立 Sitemap，確認使用者從首頁進入不同產品分類時的整體路徑。Sitemap 不只是列出頁面，也用來定義主要與次層資訊、產品分類的父子關係、頁面之間的導向，以及應集中管理以避免重複的內容。",
          en: "Before designing the interface, I reorganized the primary content and product categories, then created a sitemap to validate the paths from the homepage into each category. It defined primary and secondary information, parent-child relationships, cross-page routes, and content that should be centralized to avoid duplication."
        },
        image: "assets/projects/ai-solutions/01-sitemap.jpg",
        alt: { zh: "宜國科技網站 Sitemap", en: "AI Solutions website sitemap" },
        caption: {
          zh: "先定義資訊層級，再進入 Wireframe，避免後期因內容結構不清而反覆修改介面。",
          en: "Define the information hierarchy before wireframing to prevent repeated interface revisions caused by an unclear content structure."
        }
      },
      decisions: [
        {
          eyebrow: "Desktop Navigation",
          title: { zh: "保留分類脈絡的階層式 Navigation", en: "Hierarchical navigation that preserves category context" },
          problem: {
            zh: "一次展開所有產品分類會讓 Navigation 過於龐大；只顯示第一層，使用者又難以預覽下一層內容。",
            en: "Expanding every category at once would create an oversized navigation, while showing only the first level would hide what users could find next."
          },
          solution: {
            zh: "採用階層式 Hover Menu。使用者 Hover 第一層 Category 時，依序展開下一層分類，不需離開目前頁面就能持續查看產品結構。",
            en: "A hierarchical hover menu reveals each subsequent category level, allowing users to explore the product structure without leaving the current page."
          },
          benefits: {
            zh: ["快速理解產品的父子分類", "保留目前瀏覽位置的 Context", "減少反覆進出頁面", "在大量產品中逐步縮小範圍"],
            en: ["Understand parent-child category relationships", "Preserve the current browsing context", "Reduce repeated page changes", "Narrow a large catalog progressively"]
          }
        },
        {
          eyebrow: "Mobile Navigation",
          title: { zh: "重新設計 Interaction，而不是把 Desktop 縮小", en: "Redesign the interaction instead of shrinking desktop" },
          problem: {
            zh: "Desktop 的 Hover Interaction 無法直接套用到觸控裝置，照搬也會讓小螢幕同時承載過多資訊。",
            en: "Desktop hover interactions do not translate to touch, and copying the same structure would overload a small screen."
          },
          solution: {
            zh: "改成逐層點擊展開的 Menu Flow。使用者先選擇第一層分類，再進入下一層，使每個畫面只呈現當下決策需要的資訊。",
            en: "A progressive, tap-based menu flow lets users select the first category before moving deeper, so each screen presents only the information needed for the current decision."
          },
          principle: "Responsive Design ≠ Scaling Down"
        }
      ],
      wireframe: {
        title: "Wireframe",
        description: {
          zh: "確認 Sitemap 與主要 Navigation 後，我將內容架構轉化為 Wireframe，並完成約 10 個頁面的規劃。這個階段主要確認 Content Priority、Layout Hierarchy、Product Category、Navigation、CTA Placement、Form Structure，以及 Desktop / Mobile Layout。",
          en: "After confirming the sitemap and primary navigation, I translated the content structure into wireframes for approximately 10 pages. This phase validated content priority, layout hierarchy, product categories, navigation, CTA placement, form structure, and desktop/mobile layouts."
        },
        image: "assets/projects/ai-solutions/02-wireframe.jpg",
        alt: { zh: "宜國科技網站 Desktop Wireframe", en: "AI Solutions desktop wireframe" }
      },
      result: {
        title: { zh: "從結構走向介面", en: "From structure to interface" },
        description: {
          zh: "清楚的資訊層級與 Wireframe，讓後續視覺設計能建立在一致的內容邏輯上。",
          en: "A clear information hierarchy and wireframe foundation gave the subsequent visual design a consistent content logic."
        },
        image: "assets/projects/ai-solutions/03-home.jpg",
        alt: { zh: "宜國科技網站首頁成果", en: "AI Solutions homepage result" }
      },
      learning: {
        title: "What I Learned",
        description: {
          zh: "這個專案讓我更明確理解：當產品或內容數量變多時，UI 本身並不是第一個需要解決的問題。如果資訊架構與分類邏輯沒有先被整理，再漂亮的畫面仍然可能讓使用者難以找到需要的內容。",
          en: "This project reinforced that when products or content multiply, the UI itself is not the first problem to solve. Without a clear information architecture and category logic, even a polished interface can leave users unable to find what they need."
        },
        items: {
          zh: ["資訊層級是否清楚", "使用者是否知道目前所在位置", "Desktop / Mobile 是否需要不同 Interaction", "是否能減少一次呈現過多資訊"],
          en: ["Is the information hierarchy clear?", "Do users know where they are?", "Do desktop and mobile require different interactions?", "Can the interface avoid presenting too much at once?"]
        }
      }
    }
  },
  {
    id: "03",
    title: "三創生活APP",
    category: "UI/UX Design",
    filter: "uiux",
    color: "#21afe5",
    tags: ["#SideProject", "#User Flow", "#User Research"],
    summary: {
      zh: "專案發想源自在逛百貨時的觀察，思考如何運用 APP 串連消費者與商家，打造更完整的逛店、選購與服務體驗。",
      en: "Inspired by observations while visiting department stores, this concept explores how an APP can connect shoppers and merchants to create a more complete browsing, purchasing, and service experience."
    },
    thumbnail: {
      src: "assets/projects/syntrend-app/cover-card.jpg",
      width: 960,
      height: 720
    },
    media: [
      {
        type: "image",
        src: "assets/projects/syntrend-app/01.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 專案封面"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/02.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 專案背景、角色與職責"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/03.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 設計流程"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/04.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 問題假設與解決方案"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/05.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 專案目標"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/06.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 目標用戶研究"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/07.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 使用者訪談結果"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/08.jpg",
        width: 1600,
        height: 1800,
        alt: "三創生活 APP Persona"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/09.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 使用者洞察"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/10.jpg",
        width: 1600,
        height: 1800,
        alt: "三創生活 APP User Flow"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/11.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP Wireframe"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/12.jpg",
        width: 1600,
        height: 2700,
        alt: "三創生活 APP 視覺規範與 Components"
      },
      {
        type: "image",
        src: "assets/projects/syntrend-app/13.jpg",
        width: 1600,
        height: 900,
        alt: "三創生活 APP 專案結尾"
      }
    ]
  },
  {
    id: "04",
    title: "恆春俊福德宮",
    category: "UI/UX Design",
    filter: "uiux",
    color: "#a3241c",
    tags: ["#figma"],
    summary: {
      zh: "宮廟網站設計與製作。",
      en: "Website design and production for a local temple."
    },
    thumbnail: {
      src: "assets/projects/junfu-temple/cover-card.jpg",
      width: 960,
      height: 720
    },
    media: [
      {
        type: "image",
        src: "assets/projects/junfu-temple/full-page.webp",
        width: 1440,
        height: 4123,
        alt: "恆春俊福德宮網站完整頁面設計"
      }
    ]
  }
];

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const closeButton = dialog.querySelector(".dialog-close");
const doneButton = dialog.querySelector(".dialog-done");
const dialogMedia = dialog.querySelector("#dialog-media");
const dialogCaseStudy = dialog.querySelector("#dialog-case-study");
const dialogRelated = dialog.querySelector("#dialog-related");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const languageButton = document.querySelector(".language-toggle");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastProjectTrigger = null;
let dialogCloseTimer = null;
let lockedPageScroll = 0;

function lockPageScroll() {
  if (document.body.classList.contains("is-locked")) return;

  lockedPageScroll = window.scrollY;
  document.documentElement.classList.add("is-locked");
  document.body.style.top = `-${lockedPageScroll}px`;
  document.body.classList.add("is-locked");
}

function unlockPageScroll() {
  const previousScrollBehavior = document.documentElement.style.scrollBehavior;

  document.documentElement.classList.remove("is-locked");
  document.documentElement.style.scrollBehavior = "auto";
  document.body.classList.remove("is-locked");
  document.body.style.removeProperty("top");
  window.scrollTo(0, lockedPageScroll);
  document.documentElement.style.scrollBehavior = previousScrollBehavior;
}

function projectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card";
  article.dataset.category = project.filter;
  article.style.animationDelay = `${index * 55}ms`;

  const thumbnailPosition = project.thumbnail?.position
    ? ` style="object-position: ${project.thumbnail.position}"`
    : "";
  const thumbnail = project.thumbnail
    ? `<img class="project-thumb-image" src="${project.thumbnail.src}" width="${project.thumbnail.width}" height="${project.thumbnail.height}" alt="" loading="lazy" decoding="async"${thumbnailPosition} />`
    : `<span class="thumb-number">${project.id}</span>`;
  const projectMeta = project.tags ? localizedTags(project) : [project.category];
  const tags = [...projectMeta, project.year].filter(Boolean)
    .map((tag) => `<span>${tag}</span>`).join("");

  article.innerHTML = `
    <button class="project-trigger" type="button" data-project="${project.id}" aria-label="${translate("openCaseStudy", { title: localizedValue(project.title) })}">
      <span class="project-thumb${project.thumbnail ? " has-image" : ""}" style="--project-color: ${project.color}">
        ${thumbnail}
        <span class="project-info">
          <span class="project-title">${localizedValue(project.title)}</span>
          <span class="project-tags">${tags}</span>
        </span>
        <span class="project-preview" aria-hidden="true">
          <span class="project-title">${localizedValue(project.title)}</span>
          <span class="project-preview-icon"><i class="ph ph-arrow-up-right"></i></span>
        </span>
      </span>
    </button>
  `;
  return article;
}

function renderProjects() {
  grid.replaceChildren(...projects.map(projectCard));
}

function renderProjectMediaItem(item, index, project) {
  const fitClass = item.fit === "contain" ? " is-contained" : "";
  const label = item.title ? `<h3 class="dialog-media-label">${item.title}</h3>` : "";
  const accessibleLabel = currentLanguage === "zh"
    ? item.label || item.alt || translate("projectImage", { title: localizedValue(project.title), number: index + 1 })
    : item.labelEn || item.altEn || translate("projectImage", { title: localizedValue(project.title), number: index + 1 });

  if (item.small) {
    return `
      <a class="portfolio-page" href="${item.src}" target="_blank" rel="noopener">
        <img src="${item.src}" srcset="${item.small} 960w, ${item.src} 1920w"
          sizes="(max-width: 700px) 100vw, 1200px" width="${item.width}" height="${item.height}"
          alt="${accessibleLabel}" loading="lazy" decoding="async" />
      </a>
    `;
  }

  if (item.type === "video") {
    return `
      <div class="dialog-media-entry">
        ${label}
        <div class="dialog-media-item${fitClass}">
          <video controls loop muted playsinline preload="metadata" poster="${item.poster}" width="${item.width}" height="${item.height}" aria-label="${accessibleLabel}">
            <source src="${item.src}" type="video/webm" />
          </video>
        </div>
      </div>
    `;
  }

  return `
    <div class="dialog-media-entry">
      ${label}
      <div class="dialog-media-item${fitClass}">
        <img src="${item.src}" width="${item.width}" height="${item.height}" alt="${accessibleLabel}" loading="lazy" decoding="async" />
      </div>
    </div>
  `;
}

function renderLocalizedList(items, className = "case-study-list") {
  const list = localizedValue(items);
  return `<ul class="${className}">${list.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderYiGuoCaseStudy(project) {
  const study = project.caseStudy;
  if (!study) return "";

  const meta = study.meta.map((item) => `
    <div><span>${item.label}</span><strong>${localizedValue(item.value)}</strong></div>
  `).join("");
  const overview = study.overview.paragraphs.map((paragraph) => `<p>${localizedValue(paragraph)}</p>`).join("");
  const decisions = study.decisions.map((decision) => `
    <article class="ux-decision">
      <p class="case-study-eyebrow">${decision.eyebrow}</p>
      <h4>${localizedValue(decision.title)}</h4>
      <div class="ux-decision-copy">
        <div><span>Problem</span><p>${localizedValue(decision.problem)}</p></div>
        <div><span>Solution</span><p>${localizedValue(decision.solution)}</p></div>
      </div>
      ${decision.benefits ? renderLocalizedList(decision.benefits, "decision-benefits") : ""}
      ${decision.principle ? `<p class="responsive-principle">${decision.principle}</p>` : ""}
    </article>
  `).join("");

  return `
    <section class="case-study-meta" aria-label="Project details">${meta}</section>
    <section class="case-study-section case-study-overview">
      <p class="case-study-index">01</p><div><h3>${study.overview.title}</h3>${overview}</div>
    </section>
    <section class="case-study-section case-study-challenge">
      <p class="case-study-index">02</p><div><h3>${study.challenge.title}</h3><blockquote>${localizedValue(study.challenge.statement)}</blockquote><p>${localizedValue(study.challenge.description)}</p>${renderLocalizedList(study.challenge.items)}</div>
    </section>
    <section class="case-study-section">
      <p class="case-study-index">03</p><div><h3>${study.role.title}</h3><p>${localizedValue(study.role.description)}</p><h4 class="case-study-subtitle">Responsibilities</h4>${renderLocalizedList(study.role.items, "responsibility-list")}</div>
    </section>
    <section class="case-study-section case-study-visual-section">
      <p class="case-study-index">04</p><div><h3>${study.informationArchitecture.title}</h3><p>${localizedValue(study.informationArchitecture.description)}</p></div>
      <figure><img src="${study.informationArchitecture.image}" alt="${localizedValue(study.informationArchitecture.alt)}" width="1600" height="900" loading="lazy" decoding="async"><figcaption>${localizedValue(study.informationArchitecture.caption)}</figcaption></figure>
    </section>
    <section class="case-study-section case-study-decisions">
      <p class="case-study-index">05</p><div><h3>Key UX Decisions</h3><div class="ux-decision-grid">${decisions}</div></div>
    </section>
    <section class="case-study-section case-study-visual-section">
      <p class="case-study-index">06</p><div><h3>${study.wireframe.title}</h3><p>${localizedValue(study.wireframe.description)}</p></div>
      <figure><img src="${study.wireframe.image}" alt="${localizedValue(study.wireframe.alt)}" width="1600" height="1200" loading="lazy" decoding="async"></figure>
    </section>
    <section class="case-study-section case-study-visual-section case-study-result">
      <p class="case-study-index">07</p><div><h3>${localizedValue(study.result.title)}</h3><p>${localizedValue(study.result.description)}</p></div>
      <figure><img src="${study.result.image}" alt="${localizedValue(study.result.alt)}" width="1600" height="900" loading="lazy" decoding="async"></figure>
    </section>
    <section class="case-study-section case-study-learning">
      <p class="case-study-index">08</p><div><h3>${study.learning.title}</h3><p>${localizedValue(study.learning.description)}</p>${renderLocalizedList(study.learning.items, "learning-list")}</div>
    </section>
  `;
}

function getRelatedProjects(projectId) {
  const currentIndex = projects.findIndex((project) => project.id === projectId);
  const offsets = [-1, 1, 2];

  return offsets.map((offset) => {
    const relatedIndex = (currentIndex + offset + projects.length) % projects.length;
    return projects[relatedIndex];
  });
}

function renderRelatedProjects(projectId) {
  dialogRelated.innerHTML = getRelatedProjects(projectId).map((project) => {
    const preview = project.thumbnail
      ? `<img src="${project.thumbnail.src}" width="${project.thumbnail.width}" height="${project.thumbnail.height}" alt="" loading="lazy" decoding="async" />`
      : `<span class="dialog-related-placeholder" style="--related-color: ${project.color}">${project.id}</span>`;
    const category = project.tags ? localizedTags(project).join(" · ") : project.category;

    return `
      <button class="dialog-related-card" type="button" data-related-project="${project.id}" aria-label="${translate("viewProject", { title: localizedValue(project.title) })}">
        <span class="dialog-related-preview">${preview}</span>
        <span class="dialog-related-meta">
          <span>
            <span class="dialog-related-number">${project.id}</span>
            <strong>${localizedValue(project.title)}</strong>
            <small>${category}</small>
          </span>
          <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
        </span>
      </button>
    `;
  }).join("");
}

function openProject(projectId, trigger) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;

  const isDialogOpen = dialog.open;
  const isCaseStudy = Boolean(project.caseStudy);
  const isMediaProject = Array.isArray(project.media) && !isCaseStudy;
  if (!isDialogOpen) lastProjectTrigger = trigger;
  dialog.querySelectorAll("video").forEach((video) => video.pause());
  dialog.dataset.projectId = project.id;
  dialog.classList.toggle("is-media-project", isMediaProject);
  dialog.classList.toggle("is-case-study", isCaseStudy);
  document.querySelector("#dialog-kicker").textContent = project.tags
    ? localizedTags(project).join("  ")
    : `${project.category} · ${project.year}`;
  document.querySelector("#dialog-title").textContent = localizedValue(project.title);
  document.querySelector("#dialog-summary").textContent = localizedValue(project.summary);
  const websiteLink = document.querySelector("#dialog-website");
  websiteLink.hidden = !project.website;
  websiteLink.href = project.website?.url || "#";
  websiteLink.querySelector("span").textContent = localizedValue(project.website?.label);
  document.querySelector("#dialog-challenge").textContent = localizedValue(project.challenge);
  document.querySelector("#dialog-approach").textContent = localizedValue(project.approach);
  document.querySelector("#dialog-outcome").textContent = localizedValue(project.outcome);

  dialogMedia.innerHTML = isMediaProject
    ? project.media.map((item, index) => renderProjectMediaItem(item, index, project)).join("")
    : "";
  dialogCaseStudy.innerHTML = isCaseStudy ? renderYiGuoCaseStudy(project) : "";

  document.querySelector("#dialog-meta").innerHTML = isMediaProject ? "" : `
    <div><span>${translate("role")}</span><strong>${localizedValue(project.role)}</strong></div>
    <div><span>${translate("duration")}</span><strong>${localizedValue(project.duration)}</strong></div>
    <div><span>${translate("tools")}</span><strong>${localizedValue(project.tools)}</strong></div>
  `;
  renderRelatedProjects(project.id);

  dialog.classList.remove("is-closing");
  if (!isDialogOpen) {
    dialog.showModal();
    lockPageScroll();
  }
  dialog.scrollTop = 0;
}

function closeProject() {
  if (!dialog.open || dialog.classList.contains("is-closing")) return;

  if (prefersReducedMotion.matches) {
    dialog.close();
    return;
  }

  dialog.classList.add("is-closing");
  dialogCloseTimer = window.setTimeout(() => {
    if (dialog.open) dialog.close();
  }, 220);
}

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".project-trigger");
  if (trigger) openProject(trigger.dataset.project, trigger);
});

document.querySelectorAll("[data-open-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.openProject, button));
});

closeButton.addEventListener("click", closeProject);
doneButton.addEventListener("click", closeProject);
dialogRelated.addEventListener("click", (event) => {
  const relatedProject = event.target.closest("[data-related-project]");
  if (relatedProject) openProject(relatedProject.dataset.relatedProject, relatedProject);
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeProject();
});
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener("close", () => {
  window.clearTimeout(dialogCloseTimer);
  dialogCloseTimer = null;
  dialog.classList.remove("is-closing");
  dialog.querySelectorAll("video").forEach((video) => video.pause());
  dialogMedia.replaceChildren();
  dialogCaseStudy.replaceChildren();
  unlockPageScroll();
  lastProjectTrigger?.focus();
});

function applyLanguage(language, persist = true) {
  currentLanguage = language === "en" ? "en" : "zh";
  document.documentElement.lang = currentLanguage === "zh" ? "zh-Hant" : "en";
  document.documentElement.dataset.language = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = translate(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });

  document.title = translate("pageTitle");
  document.querySelector('meta[name="description"]').content = translate("metaDescription");
  document.querySelector('meta[property="og:title"]').content = translate("pageTitle");
  document.querySelector('meta[property="og:description"]').content = translate("ogDescription");
  document.querySelector('meta[property="og:locale"]').content = currentLanguage === "zh" ? "zh_TW" : "en_US";
  document.querySelector('meta[property="og:image:alt"]').content = translate("imageAlt");
  document.querySelector('meta[name="twitter:title"]').content = translate("pageTitle");
  document.querySelector('meta[name="twitter:description"]').content = translate("ogDescription");
  document.querySelector('meta[name="twitter:image:alt"]').content = translate("imageAlt");

  languageButton.textContent = currentLanguage === "zh" ? "EN" : "中文";
  languageButton.setAttribute("aria-label", translate("switchLanguage"));
  renderProjects();
  setMenuState(navigation.classList.contains("is-open"));

  if (dialog.open && dialog.dataset.projectId) {
    openProject(dialog.dataset.projectId, lastProjectTrigger);
  }
  if (persist) savePreference(LANGUAGE_STORAGE_KEY, currentLanguage);
}

function setMenuState(isOpen) {
  navigation.classList.toggle("is-open", isOpen);
  document.querySelector("#site-header").classList.toggle("is-menu-open", isOpen);
  document.body.classList.toggle("is-menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", translate(isOpen ? "closeNavigation" : "openNavigation"));
  menuButton.querySelector("i").className = isOpen ? "ph ph-x" : "ph ph-list";
}

menuButton.addEventListener("click", () => {
  setMenuState(!navigation.classList.contains("is-open"));
});

languageButton.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenuState(false);
    menuButton.focus();
  }
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) setMenuState(false);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
  revealObserver.observe(element);
});

const sections = document.querySelectorAll("#home, #about-work, #experience, #contact");
const navLinks = document.querySelectorAll(".nav-link");
const siteHeader = document.querySelector("#site-header");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? scrollTop / scrollable : 0;
  document.querySelector(".scroll-progress").style.transform = `scaleX(${progress})`;
  siteHeader.classList.toggle("is-scrolled", scrollTop > 20);
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    updateScrollEffects();
    scrollTicking = false;
  });
}, { passive: true });

window.addEventListener("resize", updateScrollEffects, { passive: true });

document.querySelector("#current-year").textContent = new Date().getFullYear();
applyLanguage(currentLanguage, false);
updateScrollEffects();
