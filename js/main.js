const THEME_STORAGE_KEY = "jimmy-portfolio-theme";
const LANGUAGE_STORAGE_KEY = "jimmy-portfolio-language";

const translations = {
  zh: {
    pageTitle: "Jimmy — 作品集",
    metaDescription: "Jimmy 的 UI/UX、產品設計與數位體驗作品集。",
    ogDescription: "Jimmy 精選的產品、UI/UX 與數位體驗設計作品。",
    imageAlt: "Jimmy UI/UX 設計作品集預覽",
    skipLink: "跳至主要內容",
    brandLabel: "Jimmy，返回首頁",
    primaryNavigation: "主要導覽",
    displaySettings: "顯示設定",
    navHome: "首頁",
    navWork: "關於與作品",
    navExperience: "經歷",
    navContact: "聯絡",
    heroIntro: "我是 Jimmy，UI/UX Designer，專注於將複雜的需求轉化為清楚、直覺且具有商業價值的數位體驗。從策略、使用者流程到高擬真介面，打造能被理解，也能被使用的設計。",
    viewWork: "查看作品",
    workTogether: "合作洽詢",
    professionalHighlights: "專業亮點",
    statExperience: "2+ 年<br />UI/UX 設計經驗",
    statPlatforms: "Web · iOS · Android<br />跨平台產品設計",
    statOptimization: "0 → 1 &amp; Optimization<br />從概念到迭代優化",
    scrollToWork: "捲動至關於與作品",
    scroll: "向下捲動",
    workIndex: "01 / 關於與作品",
    projectsTitle: "精選專案",
    projectsCopy: "我相信好的設計不只要好看，更需要解決正確的問題。以下為精選專案；每一個案例皆能點擊查看完整背景、方法與成果。",
    profileIndex: "02 / 個人簡介",
    profileTitle: "連結人、產品與可能性的設計師。",
    profileCopy: "我以研究與系統思考找出真正的問題，再用原型與視覺設計把想法變成可驗證的體驗。習慣跨職能協作，也重視每一個微互動帶來的感受。",
    capabilitiesTitle: "專業能力",
    designCapabilities: "設計專業能力",
    toolsTitle: "工具",
    designTools: "設計與開發工具",
    experienceIndex: "03 / 經歷",
    experienceTitle: "工作經歷",
    experienceCopy: "以 UI/UX 設計串起商業目標、使用者需求與開發落地，累積 Web、iOS 與 Android 跨平台產品經驗。",
    experienceCurrentPeriod: "2025/06 — 現職",
    experienceOneA: "多國語系市場設計，支援不同市場的產品體驗與介面需求。",
    experienceOneB: "執行 Design QA，並透過 Jira tracking 追蹤問題與驗收進度。",
    experienceOneC: "使用 After Effects 製作 GIF 入口動畫圖。",
    experienceOneD: "建置 Design Token 與 Component，建立可延伸的 Design System。",
    experienceTwoCopy: "負責網站資訊架構、Sitemap 與流程規劃，並製作以下專案：",
    experienceThreeCopy: "參與 Marble Gaming 遊戲專案，負責直播字卡設計，以及遊戲獲獎相關 UI 設計。",
    experienceFourCopy: "參與多個網站專案的 Wireframe、會員專區與購物車流程優化：",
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
    switchToDark: "切換至深色模式",
    switchToLight: "切換至淺色模式",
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
    metaDescription: "Jimmy's portfolio of UI/UX, product design, and digital experiences.",
    ogDescription: "Selected product, UI/UX, and digital experience work by Jimmy.",
    imageAlt: "Jimmy UI/UX design portfolio preview",
    skipLink: "Skip to main content",
    brandLabel: "Jimmy, back to home",
    primaryNavigation: "Primary navigation",
    displaySettings: "Display settings",
    navHome: "Home",
    navWork: "About & Work",
    navExperience: "Experience",
    navContact: "Contact",
    heroIntro: "I'm Jimmy, a UI/UX Designer focused on turning complex requirements into clear, intuitive digital experiences with business value. From strategy and user flows to high-fidelity interfaces, I create designs that are easy to understand and use.",
    viewWork: "View work",
    workTogether: "Work together",
    professionalHighlights: "Professional highlights",
    statExperience: "2+ Years<br />UI/UX design experience",
    statPlatforms: "Web · iOS · Android<br />Cross-platform product design",
    statOptimization: "0 → 1 &amp; Optimization<br />From concept to iteration",
    scrollToWork: "Scroll to About and Work",
    scroll: "Scroll",
    workIndex: "01 / About & Work",
    projectsTitle: "Selected projects",
    projectsCopy: "I believe good design should do more than look good—it should solve the right problem. Explore these selected projects for the full context, process, and outcomes.",
    profileIndex: "02 / Profile",
    profileTitle: "A designer who connects people, product and possibility.",
    profileCopy: "I use research and systems thinking to uncover the real problem, then turn ideas into testable experiences through prototyping and visual design. I work comfortably across disciplines and care deeply about how every micro-interaction feels.",
    capabilitiesTitle: "Capabilities",
    designCapabilities: "Design capabilities",
    toolsTitle: "Tools",
    designTools: "Design and development tools",
    experienceIndex: "03 / Experience",
    experienceTitle: "Work experience",
    experienceCopy: "I connect business goals, user needs, and development through UI/UX design, with cross-platform experience across Web, iOS, and Android products.",
    experienceCurrentPeriod: "2025/06 — Present",
    experienceOneA: "Designed localized product experiences and interfaces for multiple international markets.",
    experienceOneB: "Conducted Design QA and tracked issues and acceptance progress through Jira tracking.",
    experienceOneC: "Created animated GIF entry visuals with After Effects.",
    experienceOneD: "Built Design Tokens and Components for a scalable Design System.",
    experienceTwoCopy: "Planned website information architecture, Sitemap, and user flows, and delivered the following projects:",
    experienceThreeCopy: "Contributed to the Marble Gaming project, designing live-stream graphics and reward-related game UI.",
    experienceFourCopy: "Created Wireframes and optimized member-area and shopping-cart flows across multiple website projects:",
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
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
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
const projects = [
  {
    id: "01",
    title: "妖しの湯物語",
    filter: "visual",
    color: "#1b1017",
    tags: ["# ChatGPT", "# Figma Motion"],
    summary: {
      zh: "此為 Slots 老虎機介面設計，採用日式溫泉與妖怪文化作為視覺主題，結合角色、符號與入場動態，營造鮮明且帶有奇幻氛圍的遊戲體驗。",
      en: "A Slots interface inspired by Japanese hot springs and yōkai culture. Characters, symbols, and entry animations come together to create a vivid game experience with a distinctive fantasy atmosphere."
    },
    thumbnail: {
      src: "assets/projects/ayashi-no-yu/cover-card.jpg",
      width: 960,
      height: 720
    },
    media: [
      {
        type: "image",
        src: "assets/projects/ayashi-no-yu/component.jpg",
        width: 1600,
        height: 878,
        alt: "妖しの湯物語遊戲元件與角色設計"
      },
      {
        type: "image",
        src: "assets/projects/ayashi-no-yu/player-entry.jpg",
        width: 1600,
        height: 900,
        alt: "妖しの湯物語玩家入場動態畫面"
      },
      {
        type: "video",
        src: "assets/projects/ayashi-no-yu/player-entry.webm",
        poster: "assets/projects/ayashi-no-yu/player-entry.jpg",
        width: 1920,
        height: 1080,
        label: "妖しの湯物語玩家入場動畫"
      }
    ]
  },
  {
    id: "02",
    title: "Mini Game - Monster Game",
    filter: "visual",
    color: "#f2c62d",
    tags: ["#ChatGPT", "#Figma", "#Sprite sheet"],
    summary: {
      zh: "此專案為以可愛 IP 角色為核心的小遊戲設計，透過每日登入即可領取免費遊玩機會的機制，提高玩家回訪與參與意願，並以輕量、有趣的互動體驗帶動網站曝光與新玩家導入。",
      en: "A mini-game centered on a charming IP character. Daily free-play rewards encourage return visits and participation, while the lightweight interactions increase site exposure and attract new players."
    },
    thumbnail: {
      src: "assets/projects/monster-game/iphone-mockup.webp",
      width: 1672,
      height: 941
    },
    media: [
      {
        type: "image",
        src: "assets/projects/monster-game/iphone-mockup.webp",
        width: 1672,
        height: 941,
        alt: "Monster Game 手機應用程式圖示情境"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/monster-game-logo.gif",
        width: 500,
        height: 500,
        alt: "Mini Game - Monster Game 專案標誌",
        fit: "contain"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/game-board.jpg",
        width: 1600,
        height: 768,
        alt: "Monster Game 遊戲主畫面"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/rules.jpg",
        width: 1600,
        height: 768,
        alt: "Monster Game 遊戲規則視窗"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/lost.jpg",
        width: 1600,
        height: 768,
        alt: "Monster Game 遊戲失敗狀態"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/win.jpg",
        width: 1600,
        height: 768,
        alt: "Monster Game 遊戲獲勝狀態"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/character-sprite-sheet.png",
        width: 876,
        height: 1200,
        alt: "Monster Game 角色動作 Sprite Sheet",
        fit: "contain"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/ui-sprite-sheet.png",
        width: 1200,
        height: 1200,
        alt: "Monster Game 介面元件 Sprite Sheet",
        fit: "contain"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/environment-kit.webp",
        width: 1549,
        height: 1024,
        alt: "Monster Game 場景元件設計",
        fit: "contain"
      },
      {
        type: "image",
        src: "assets/projects/monster-game/follow-me.gif",
        width: 800,
        height: 450,
        alt: "Monster Game Follow Me 角色動態設計",
        fit: "contain"
      }
    ]
  },
  {
    id: "03",
    title: "Casino Platform UI/UX Design",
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
    id: "04",
    title: "宜國科技",
    category: "UI/UX Design",
    filter: "uiux",
    color: "#1737c8",
    tags: ["#Figma", "#Sitemap"],
    summary: {
      zh: "專案設計 Sitemap、Wireframe 產出。",
      en: "Delivered the project's Sitemap and Wireframes."
    },
    website: {
      url: "https://www.aisolutions.com.tw/",
      label: { zh: "前往宜國科技網站", en: "Visit the 宜國科技 website" }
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
    ]
  },
  {
    id: "05",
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
    id: "06",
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
const dialogRelated = dialog.querySelector("#dialog-related");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const themeButton = document.querySelector(".theme-toggle");
const languageButton = document.querySelector(".language-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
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
  const projectMeta = project.tags
    ? `<p class="project-tags">${localizedTags(project).map((tag) => `<span>${tag}</span>`).join("")}</p>`
    : `<p>${project.category}</p>`;
  const projectYear = project.year ? `<span class="project-year">${project.year}</span>` : "";

  article.innerHTML = `
    <button class="project-trigger" type="button" data-project="${project.id}" aria-label="${translate("openCaseStudy", { title: project.title })}">
      <span class="project-thumb${project.thumbnail ? " has-image" : ""}" style="--project-color: ${project.color}">
        ${thumbnail}
        <span class="thumb-icon"><i class="ph ph-arrow-up-right" aria-hidden="true"></i></span>
      </span>
      <span class="project-info">
        <span>
          <h3>${project.title}</h3>
          ${projectMeta}
        </span>
        ${projectYear}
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
    ? item.label || item.alt || translate("projectImage", { title: project.title, number: index + 1 })
    : item.labelEn || item.altEn || translate("projectImage", { title: project.title, number: index + 1 });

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
      <button class="dialog-related-card" type="button" data-related-project="${project.id}" aria-label="${translate("viewProject", { title: project.title })}">
        <span class="dialog-related-preview">${preview}</span>
        <span class="dialog-related-meta">
          <span>
            <span class="dialog-related-number">${project.id}</span>
            <strong>${project.title}</strong>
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
  const isMediaProject = Array.isArray(project.media);
  if (!isDialogOpen) lastProjectTrigger = trigger;
  dialog.querySelectorAll("video").forEach((video) => video.pause());
  dialog.dataset.projectId = project.id;
  dialog.classList.toggle("is-media-project", isMediaProject);
  document.querySelector("#dialog-kicker").textContent = project.tags
    ? localizedTags(project).join("  ")
    : `${project.category} · ${project.year}`;
  document.querySelector("#dialog-title").textContent = project.title;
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
  unlockPageScroll();
  lastProjectTrigger?.focus();
});

function updateThemeControl(theme) {
  const isDark = theme === "dark";
  themeButton.setAttribute("aria-label", translate(isDark ? "switchToLight" : "switchToDark"));
  themeButton.querySelector("i").className = isDark ? "ph ph-sun" : "ph ph-moon";
}

function applyTheme(theme, persist = true) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  themeColorMeta.content = nextTheme === "dark" ? "#10100f" : "#f5f5f5";
  updateThemeControl(nextTheme);
  if (persist) savePreference(THEME_STORAGE_KEY, nextTheme);
}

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
  typingMessage = translate("contactTitle");
  typingCycleStart = null;
  typingText.textContent = typingMessage;
  renderProjects();
  setMenuState(navigation.classList.contains("is-open"));
  updateThemeControl(document.documentElement.dataset.theme);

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

themeButton.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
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
const contactSection = document.querySelector("#contact");
const contactParticlesCanvas = document.querySelector(".contact-particles");
const contactParticlesContext = contactParticlesCanvas.getContext("2d");
const desktopPointer = window.matchMedia("(min-width: 901px) and (pointer: fine)");
const contactParticles = [];
let contactParticleFrame = null;
let lastParticlePoint = null;
let lastParticleEmission = 0;

function resizeContactParticles() {
  if (!desktopPointer.matches) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = contactSection.clientWidth;
  const height = contactSection.clientHeight;
  contactParticlesCanvas.width = Math.round(width * pixelRatio);
  contactParticlesCanvas.height = Math.round(height * pixelRatio);
  contactParticlesContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function renderContactParticles() {
  contactParticlesContext.clearRect(0, 0, contactSection.clientWidth, contactSection.clientHeight);

  for (let index = contactParticles.length - 1; index >= 0; index -= 1) {
    const particle = contactParticles[index];
    particle.x += particle.velocityX;
    particle.y += particle.velocityY;
    particle.velocityY -= 0.004;
    particle.life -= particle.decay;

    if (particle.life <= 0) {
      contactParticles.splice(index, 1);
      continue;
    }

    contactParticlesContext.globalAlpha = particle.life;
    contactParticlesContext.fillStyle = "#d7ff3f";
    contactParticlesContext.beginPath();
    contactParticlesContext.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    contactParticlesContext.fill();
  }

  contactParticlesContext.globalAlpha = 1;

  if (contactParticles.length > 0) {
    contactParticleFrame = window.requestAnimationFrame(renderContactParticles);
  } else {
    contactParticleFrame = null;
  }
}

function emitContactParticles(event) {
  if (!desktopPointer.matches || prefersReducedMotion.matches) return;

  const contactBounds = contactSection.getBoundingClientRect();
  const isInsideContact = event.clientX >= contactBounds.left
    && event.clientX <= contactBounds.right
    && event.clientY >= contactBounds.top
    && event.clientY <= contactBounds.bottom;

  if (!isInsideContact) {
    lastParticlePoint = null;
    return;
  }

  const now = performance.now();
  if (now - lastParticleEmission < 18) return;
  lastParticleEmission = now;

  const point = {
    x: event.clientX - contactBounds.left,
    y: event.clientY - contactBounds.top
  };
  const distance = lastParticlePoint
    ? Math.hypot(point.x - lastParticlePoint.x, point.y - lastParticlePoint.y)
    : 12;
  const particleCount = Math.min(5, Math.max(1, Math.ceil(distance / 14)));

  for (let index = 0; index < particleCount; index += 1) {
    const progress = particleCount === 1 ? 1 : index / (particleCount - 1);
    const originX = lastParticlePoint
      ? lastParticlePoint.x + (point.x - lastParticlePoint.x) * progress
      : point.x;
    const originY = lastParticlePoint
      ? lastParticlePoint.y + (point.y - lastParticlePoint.y) * progress
      : point.y;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.25 + Math.random() * 0.85;

    contactParticles.push({
      x: originX + (Math.random() - 0.5) * 7,
      y: originY + (Math.random() - 0.5) * 7,
      velocityX: Math.cos(angle) * speed,
      velocityY: Math.sin(angle) * speed - 0.18,
      size: 1 + Math.random() * 2.4,
      life: 0.65 + Math.random() * 0.35,
      decay: 0.012 + Math.random() * 0.012
    });
  }

  if (contactParticles.length > 180) {
    contactParticles.splice(0, contactParticles.length - 180);
  }
  lastParticlePoint = point;

  if (contactParticleFrame === null) {
    contactParticleFrame = window.requestAnimationFrame(renderContactParticles);
  }
}

window.addEventListener("pointermove", emitContactParticles, { passive: true });
window.addEventListener("resize", resizeContactParticles, { passive: true });
resizeContactParticles();
const typingText = document.querySelector(".typing-text");
let typingMessage = translate("contactTitle");
const typingCycleDuration = 6000;
let typingAnimationFrame = null;
let typingCycleStart = null;

function updateTypingAnimation(timestamp) {
  if (typingCycleStart === null) typingCycleStart = timestamp;

  const elapsed = (timestamp - typingCycleStart) % typingCycleDuration;
  let characterCount = 0;

  if (elapsed < 1800) {
    characterCount = Math.floor((elapsed / 1800) * (typingMessage.length + 1));
  } else if (elapsed < 4200) {
    characterCount = typingMessage.length;
  } else if (elapsed < 5400) {
    characterCount = Math.ceil(typingMessage.length * (1 - (elapsed - 4200) / 1200));
  }

  typingText.textContent = typingMessage.slice(0, characterCount);
  typingAnimationFrame = window.requestAnimationFrame(updateTypingAnimation);
}

function startTypingAnimation() {
  if (prefersReducedMotion.matches) {
    typingText.textContent = typingMessage;
    return;
  }
  if (typingAnimationFrame !== null) return;

  typingCycleStart = null;
  typingAnimationFrame = window.requestAnimationFrame(updateTypingAnimation);
}

function stopTypingAnimation() {
  if (typingAnimationFrame !== null) {
    window.cancelAnimationFrame(typingAnimationFrame);
    typingAnimationFrame = null;
  }
  typingCycleStart = null;
  typingText.textContent = typingMessage;
}

const typingObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) startTypingAnimation();
    else stopTypingAnimation();
  });
}, { threshold: 0.1 });

typingObserver.observe(contactSection);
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
  const contactBounds = contactSection.getBoundingClientRect();
  const isHeaderOverContact = contactBounds.top <= siteHeader.offsetHeight && contactBounds.bottom > 0;
  document.querySelector(".scroll-progress").style.transform = `scaleX(${progress})`;
  siteHeader.classList.toggle("is-scrolled", scrollTop > 20);
  siteHeader.classList.toggle("is-contact", isHeaderOverContact);

  if (!prefersReducedMotion.matches && scrollTop < window.innerHeight * 1.2) {
    document.querySelector(".hero-orb-a").style.transform = `translate3d(0, ${scrollTop * 0.12}px, 0)`;
    document.querySelector(".hero-orb-b").style.transform = `translate3d(0, ${scrollTop * -0.07}px, 0)`;
  }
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
applyTheme(document.documentElement.dataset.theme, false);
applyLanguage(currentLanguage, false);
updateScrollEffects();
