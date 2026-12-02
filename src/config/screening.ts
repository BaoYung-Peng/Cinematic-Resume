/**
 * RE:ORIGIN — Cinematic Portfolio
 *
 * 影像放映設定、作品資訊、導演創作筆記、
 * 影像製作履歷與創作者專業資訊。
 */

// 01. Screening Configuration｜影像放映設定

export const SCREENING_CONFIG = {
  filmUrl:
    import.meta.env.VITE_FILM_URL?.trim() ||
    "https://ub7bjde3kbbvr4xz.public.blob.vercel-storage.com/Re_Origin.mp4",

  posterUrl: `${import.meta.env.BASE_URL}images/cover.jpg`,

  stillImageUrl: import.meta.env.VITE_STILL_IMAGE_URL?.trim() || "",
} as const;

// 02. Film Metadata｜作品基本資訊
export const FILM_META = {
  brand: "YuanPeng PAO",

  ownerName: "鮑圓鵬",

  screeningLabel: "Cinematic Screening",

  pageTitle: "鮑圓鵬｜影像創作作品集",

  roleLine: "視覺敘事 · 分鏡設計 · 動畫演出",

  seriesTitle: "RE:ORIGIN — 重構：命運之外",

  episodeTitle: "理性的崩解",

  genre: "原創心理敘事動畫短片",

  frameRate: "30 fps",

  videoAriaLabel: "《RE:ORIGIN — 重構：命運之外》動畫短片｜理性的崩解",
} as const;

// 03. Director's Note｜導演創作筆記
export const DIRECTOR_NOTE = {
  kicker: "Director’s Note",

  heading: "演出筆記｜當理性失去形狀",

  quote: "「你為什麼又把它加上去？」",

  paragraphs: [
    "昨天，主管要求刪除的功能，今天卻成為前輩質問主角的理由。",

    "《RE:ORIGIN》以真實職場經驗為創作原點，透過日常秩序、矛盾衝突與逐步累積的心理壓迫，刻畫個體從維持理性到內在世界瓦解的心理歷程。",

    "前期演出採用克制的鏡頭語言，透過固定構圖、重複場景、角色走位與細微的肢體動作，建立現實世界的秩序。藉由刻意保留的停頓與情緒蓄勢，使尚未爆發的情緒逐漸形成心理張力。",

    "當主角的右手停在滑鼠上，原本準備好的回應也隨之停滯。這不只是動作的中斷，更是角色內在秩序開始瓦解的演出轉折。",

    "隨著情緒逐步失序，鏡頭由客觀敘事轉向主觀心理演出，結合局部特寫、視覺失真與空間破裂等超現實意象，將抽象的心理壓迫轉化為具象的影像表現。",

    "高潮演出的核心並非單純追求視覺衝擊，而是透過角色表演、鏡頭語言與聲畫節奏的相互配合，使視覺特效成為角色情緒的延伸，讓觀眾從事件的旁觀者逐漸進入角色的內在世界。",
  ],

  status:
    "現階段情緒崩潰敘事與高潮特效演出已完成，目前進入後期視覺精修階段，持續優化角色一致性、動作連戲、光影色彩、影像細節與特效表現。",
} as const;

// 04. Production Credits｜影像製作履歷
export const PRODUCTION_CREDITS = [
  {
    index: "01",

    title: "劇本開發與視覺敘事",

    status: "已執行",

    summary: "原創劇本、敘事結構、角色心理刻畫、情緒曲線與高潮轉折設計",
  },

  {
    index: "02",

    title: "分鏡設計與動畫演出",

    status: "已執行",

    summary: "鏡頭語言、景別配置、角色走位、空間調度、構圖與主觀視角轉換",
  },

  {
    index: "03",

    title: "AI 輔助動態影像製作",

    status: "已執行",

    summary:
      "Google Vids、Gemini Omni Flash、參考影格控制、逐鏡英文演出指令與動態影像生成",
  },

  {
    index: "04",

    title: "影格比對與美術連戲",

    status: "已執行",

    summary: "角色比例、構圖一致性、光影氛圍、動作銜接與場景連續性檢核",
  },

  {
    index: "05",

    title: "剪輯與聲畫節奏設計",

    status: "已執行",

    summary: "CapCut、30 fps 時間軸、鏡頭取捨、剪輯切點、聲畫節奏與情緒遞進",
  },

  {
    index: "06",

    title: "主觀心理與高潮視覺演出",

    status: "已執行",

    summary: "角色情緒崩潰、主觀視角、視覺失真、空間破裂與超現實心理意象",
  },

  {
    index: "07",

    title: "後期製作與視覺精修",

    status: "製作中",

    summary:
      "逐鏡品質檢核、角色一致性優化、高潮關鍵影格精修、色彩統一與視覺特效優化",
  },
] as const;

// 05. Creator Profile｜創作者專業資訊
export const CREATOR_PROFILE = {
  kicker: "Creator Profile",

  name: "鮑圓鵬",

  targetRole: "Game Cinematic & Animation",

  summary:
    "專注於遊戲影像、動畫敘事與角色演出，致力於透過分鏡設計、鏡頭語言、角色表演及聲畫節奏，將劇本轉化為具有情緒感染力的影像作品。具備全端軟體工程背景，結合工程思維、AI 輔助影像技術與製作流程管理，探索遊戲劇情過場動畫、角色 PV／MV 與原創 IP 影像敘事的表現可能性。",

  education: "國立高雄第一科技大學・資訊管理所碩士",

  focusAreas: [
    {
      label: "Visual Storytelling｜視覺敘事",

      value: "劇本開發、角色心理刻畫、敘事結構、情緒曲線與高潮轉折設計",
    },

    {
      label: "Cinematic Direction｜影像演出",

      value: "分鏡設計、鏡頭語言、角色表演、空間調度、關鍵影格與情緒節奏",
    },

    {
      label: "Production Pipeline｜影像製程",

      value:
        "參考影格控制、結構化演出指令、AI 動態影像生成、美術連戲、後期剪輯與品質檢核",
    },

    {
      label: "Technical Background｜工程背景",

      value:
        "Java / Spring Boot、Vue、TypeScript、Git 版本控制與 CI/CD 自動化部署",
    },
  ],
} as const;
