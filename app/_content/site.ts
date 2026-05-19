export const SUPPORTED_LOCALES = ["en", "zh-Hant"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export type PageKey = "home" | "download";

export function isSupportedLocale(locale: string): locale is Locale {
  return SUPPORTED_LOCALES.includes(locale as Locale);
}

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "zh-Hant" : "en";
}

export function getHtmlLang(locale: Locale) {
  return locale === "zh-Hant" ? "zh-Hant" : "en";
}

export const dictionaries = {
  en: {
    localeName: "English",
    alternateLocaleName: "繁體中文",
    nav: {
      home: "Product",
      quickstart: "Quickstart",
      download: "Download",
      contact: "Contact",
      brandHomeLabel: "EC-Share home",
      languageLabel: "Switch language",
      primaryNavLabel: "Primary navigation",
      skipToContent: "Skip to content",
    },
    footer: {
      company: "EaseCity Technologies Limited",
      legal: "© 2026 EaseCity Technologies Limited. All rights reserved.",
      note: "EC-Share is product #1 under EaseCity.",
      // Temporary: no production contact route is exposed in this static UI pass.
      contactPlaceholder: "Contact page and support channels are pending confirmation.",
    },
    home: {
      metadata: {
        title: "EC-Share - Android device mirroring for teams",
        description:
          "EC-Share is EaseCity's Android device mirroring product for developer, QA, and support teams.",
      },
      eyebrow: "EaseCity ▸ EC-Share",
      title: "Android device mirroring for teams.",
      lead:
        "EC-Share helps developer, QA, and support teams see and operate Android devices in real time, with a product path from local mirroring to team sharing.",
      primaryCta: "View download status",
      secondaryCta: "Read quickstart preview",
      trust: [
        "Built for developer, QA, and support workflows",
        "Windows-first launch path",
        "English and Traditional Chinese foundation",
      ],
      visualTitle: "Grid, focus, share",
      visualCopy:
        "A calm product surface for watching multiple Android devices, focusing on one screen, and sharing when the release path is ready.",
      benefitsTitle: "Designed around team device work",
      benefitsIntro:
        "The first static pass focuses on the confirmed product shape without adding unapproved backend behavior.",
      benefits: [
        {
          title: "Multi-device visibility",
          body: "Move beyond one phone at a time with a grid-first workflow for Android testing and support.",
        },
        {
          title: "Focus when detail matters",
          body: "Shift from a broad device overview into a focused single-device view when you need to inspect or operate.",
        },
        {
          title: "Share paths planned",
          body: "LAN sharing is part of the product direction, with cross-network invite sharing planned later in the roadmap.",
        },
      ],
      stepsTitle: "How the product flow starts",
      steps: [
        {
          title: "Install EC-Share",
          body: "The Windows release link will appear here only after a real installer target is confirmed.",
        },
        {
          title: "Connect Android devices",
          body: "Plug in devices and follow the quickstart flow for USB debugging and first-run setup.",
        },
        {
          title: "View, focus, and share",
          body: "Use the grid for monitoring, focus mode for detail, and approved sharing paths as they ship.",
        },
      ],
      highlightsTitle: "Confirmed product direction",
      highlights: [
        {
          title: "Modern Android mirroring",
          body: "The product is positioned as a modern Android mirroring platform for teams, not a consumer streaming tool.",
        },
        {
          title: "EaseCity account model",
          body: "EC-Share sits under the EaseCity umbrella, leaving room for shared account and organization surfaces later.",
        },
        {
          title: "M1 without analytics by default",
          body: "The design authority keeps analytics, backend, and payment behavior out unless explicitly confirmed later.",
        },
      ],
      ctaTitle: "Check the current download state",
      ctaBody:
        "No fake installer link is shown. The download page states what is confirmed and what still needs release confirmation.",
      faqTitle: "Early questions",
      faqs: [
        {
          question: "Is there a real download link today?",
          answer:
            "Not yet. The design authority requires a Coming Soon state until a real download target exists.",
        },
        {
          question: "Which platforms are shown?",
          answer:
            "This pass shows only the Windows-first path and marks compatibility details that still need confirmation.",
        },
      ],
    },
    download: {
      metadata: {
        title: "Download status - EC-Share",
        description:
          "Check the EC-Share download status. The Windows download link is coming soon and no fake installer metadata is published.",
      },
      eyebrow: "Download status",
      title: "EC-Share for Windows is not yet available for download.",
      lead:
        "The site will show a real installer link only after the release target, version, and metadata are confirmed.",
      cta: "Download link coming soon.",
      ctaHelp:
        "No installer URL, file size, release date, version, or checksum is published in this static pass.",
      platformTitle: "Windows primary platform",
      platformStatus: "Coming Soon",
      platformBody:
        "Windows is the first launch path in the product docs. The actual download action stays disabled until the installer target is confirmed.",
      requirementsTitle: "Compatibility details",
      requirementsIntro:
        "These items are intentionally marked as pending until release requirements are confirmed.",
      requirements: [
        {
          label: "Operating system",
          value: "Needs confirmation before release.",
        },
        {
          label: "Architecture",
          value: "Needs confirmation before release.",
        },
        {
          label: "Android setup",
          value: "USB debugging guide pending confirmation.",
        },
      ],
      includedTitle: "What this page will include",
      included: [
        "A confirmed Windows installer link when real",
        "Release notes and version metadata only when real",
        "Checksum or signature verification instructions only when available",
      ],
      installTitle: "Expected install flow",
      installSteps: [
        {
          title: "Download the confirmed Windows installer.",
          body: "The button becomes active only after a real release target exists.",
        },
        {
          title: "Run first-time setup.",
          body: "The setup path will guide device connection and Android USB debugging.",
        },
        {
          title: "Open the device grid.",
          body: "Use the grid, focus, and sharing features as they become available.",
        },
      ],
      secondaryTitle: "Release metadata is intentionally omitted",
      secondaryBody:
        "DESIGN.md explicitly forbids fake version, file size, release date, checksum, or unsupported platform claims.",
    },
  },
  "zh-Hant": {
    localeName: "繁體中文",
    alternateLocaleName: "English",
    nav: {
      home: "產品",
      quickstart: "快速開始",
      download: "下載",
      contact: "聯絡",
      brandHomeLabel: "EC-Share 首頁",
      languageLabel: "切換語言",
      primaryNavLabel: "主要導覽",
      skipToContent: "跳至主要內容",
    },
    footer: {
      company: "逸城科技有限公司",
      legal: "© 2026 逸城科技有限公司。版權所有。",
      note: "EC-Share 是 EaseCity 旗下第一個產品。",
      // Temporary: no production contact route is exposed in this static UI pass.
      contactPlaceholder: "聯絡頁面與支援渠道仍待確認。",
    },
    home: {
      metadata: {
        title: "EC-Share - 為團隊而設的 Android 裝置鏡像工具",
        description:
          "EC-Share 是 EaseCity 面向開發、QA 與支援團隊的 Android 裝置鏡像產品。",
      },
      eyebrow: "EaseCity ▸ EC-Share",
      title: "為團隊而設的 Android 裝置鏡像工具。",
      lead:
        "EC-Share 協助開發、QA 與支援團隊即時查看與操作 Android 裝置，產品路線由本機鏡像延伸至團隊分享。",
      primaryCta: "查看下載狀態",
      secondaryCta: "閱讀快速開始預覽",
      trust: [
        "面向開發、QA 與支援工作流程",
        "Windows 優先的發布路線",
        "英文與繁體中文基礎",
      ],
      visualTitle: "Grid、Focus、Share",
      visualCopy:
        "以冷靜清晰的產品介面，同時查看多台 Android 裝置、聚焦單一畫面，並在發布路線確認後支援分享。",
      benefitsTitle: "圍繞團隊裝置工作設計",
      benefitsIntro:
        "這一版靜態 UI 只呈現已確認的產品方向，不加入未批准的後端行為。",
      benefits: [
        {
          title: "多裝置可視性",
          body: "從一次只能看一台手機，改為以裝置網格支援 Android 測試與支援工作。",
        },
        {
          title: "需要細節時聚焦",
          body: "由整體裝置概覽切換到單一裝置視圖，方便檢查或操作。",
        },
        {
          title: "分享路徑已規劃",
          body: "LAN 分享屬於產品方向，跨網絡邀請分享則在後續路線圖中規劃。",
        },
      ],
      stepsTitle: "產品流程如何開始",
      steps: [
        {
          title: "安裝 EC-Share",
          body: "只有在真實安裝程式目標確認後，這裡才會顯示 Windows 下載連結。",
        },
        {
          title: "連接 Android 裝置",
          body: "插入裝置，並依照快速開始流程完成 USB debugging 與首次設定。",
        },
        {
          title: "查看、聚焦與分享",
          body: "使用網格監看，使用聚焦模式查看細節，並在已批准的分享路徑推出後使用分享功能。",
        },
      ],
      highlightsTitle: "已確認的產品方向",
      highlights: [
        {
          title: "現代 Android 鏡像工具",
          body: "產品定位為面向團隊的現代 Android 鏡像平台，而不是消費級串流工具。",
        },
        {
          title: "EaseCity 帳戶模型",
          body: "EC-Share 位於 EaseCity 品牌架構之下，未來可承接共用帳戶與組織管理介面。",
        },
        {
          title: "M1 預設不加入分析",
          body: "設計文件明確要求 analytics、後端與付款行為需另行確認後才加入。",
        },
      ],
      ctaTitle: "查看目前下載狀態",
      ctaBody:
        "頁面不會顯示假的安裝程式連結；下載頁只陳述已確認事項與仍需發布確認的內容。",
      faqTitle: "初期問題",
      faqs: [
        {
          question: "現在有真實下載連結嗎？",
          answer: "還沒有。設計文件要求在真實下載目標存在前，必須使用 Coming Soon 狀態。",
        },
        {
          question: "目前會顯示哪些平台？",
          answer: "這一版只顯示 Windows 優先路線，並標示仍需確認的相容性細節。",
        },
      ],
    },
    download: {
      metadata: {
        title: "下載狀態 - EC-Share",
        description:
          "查看 EC-Share 下載狀態。Windows 下載連結即將提供，頁面不發布假的安裝程式 metadata。",
      },
      eyebrow: "下載狀態",
      title: "EC-Share Windows 版本尚未開放下載。",
      lead: "網站只會在發布目標、版本與 metadata 確認後，顯示真實安裝程式連結。",
      cta: "下載連結即將提供。",
      ctaHelp: "這一版靜態頁面不發布安裝程式 URL、檔案大小、發布日期、版本或 checksum。",
      platformTitle: "Windows 主要平台",
      platformStatus: "Coming Soon",
      platformBody:
        "產品文件以 Windows 作為第一個發布路線。實際下載動作會維持停用，直到安裝程式目標確認。",
      requirementsTitle: "相容性細節",
      requirementsIntro: "以下項目刻意標示為待確認，直到正式發布需求確定。",
      requirements: [
        { label: "作業系統", value: "發布前仍需確認。" },
        { label: "架構", value: "發布前仍需確認。" },
        { label: "Android 設定", value: "USB debugging 指南仍待確認。" },
      ],
      includedTitle: "此頁之後會包含",
      included: [
        "真實確認後的 Windows 安裝程式連結",
        "只在真實存在時顯示版本 metadata 與 release notes",
        "只在可用時提供 checksum 或簽章驗證指引",
      ],
      installTitle: "預期安裝流程",
      installSteps: [
        {
          title: "下載已確認的 Windows 安裝程式。",
          body: "只有在真實發布目標存在後，下載按鈕才會啟用。",
        },
        {
          title: "執行首次設定。",
          body: "設定流程會引導裝置連接與 Android USB debugging。",
        },
        {
          title: "開啟裝置網格。",
          body: "依功能可用狀態使用網格、聚焦與分享。",
        },
      ],
      secondaryTitle: "發布 metadata 已刻意省略",
      secondaryBody:
        "DESIGN.md 明確禁止假的版本、檔案大小、發布日期、checksum 或未支持的平台聲明。",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
