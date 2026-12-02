/**
 * 播放器預設使用 Vercel Blob 上的正片與 public/images/cover.jpg。
 * 可透過 VITE_FILM_URL 指定其他影片，或透過 VITE_STILL_IMAGE_URL 提供正式劇照。
 */
export const SCREENING_CONFIG = {
  filmUrl:
    import.meta.env.VITE_FILM_URL?.trim() ||
    "https://ub7bjde3kbbvr4xz.public.blob.vercel-storage.com/Re_Origin.mp4",
  posterUrl: `${import.meta.env.BASE_URL}images/cover.jpg`,
  stillImageUrl: import.meta.env.VITE_STILL_IMAGE_URL?.trim() || "",
} as const;

export const FILM_META = {
  brand: "YuanPeng PAO",
  ownerName: "鮑圓鵬",
  screeningLabel: "Cinematic Screening",
  pageTitle: "鮑圓鵬的影像履歷",
  roleLine: "分鏡設計 · 遊戲影像 · 動畫演出",
  seriesTitle: "RE:ORIGIN — 重構：命運之外",
  episodeTitle: "崩潰前夕",
  genre: "職場成長短劇",
  frameRate: "30 fps",
  videoAriaLabel: "《RE:ORIGIN — 重構：命運之外》第三幕崩潰前夕公開片段",
} as const;

export const DIRECTOR_NOTE = {
  kicker: "Director’s Note",
  heading: "演出筆記｜崩潰前的寂靜",
  quote: "「你為什麼又把它加上去？」",
  paragraphs: [
    "昨天，主管要求刪除的功能，今天卻成為前輩質問主角的理由。",
    "在矛盾的指令與不斷累積的職場壓力之下，選擇不讓主角立即爆發，而是透過演員走位、固定構圖、手部動作與短暫停頓，逐步呈現角色內在的情緒壓迫。",
    "當主角的右手停在滑鼠上，原本準備好的回應也隨之停滯。",
    "本次公開片段著重於情緒爆發前的演出鋪陳，透過有限的肢體動作與空間構圖建立心理張力，為後續的主觀視角、情緒崩潰與空間破裂演出埋下伏筆。",
  ],
  status: "目前公開版本為製作中片段，後續高潮演出尚在開發階段。",
} as const;

export const PRODUCTION_CREDITS = [
  {
    index: "01",
    title: "分鏡與演員走位",
    status: "已執行",
    summary: "固定鏡位、雙人走位、角色空間關係",
  },
  {
    index: "02",
    title: "AI 動態影像生成",
    status: "已執行",
    summary: "Google Vids、Gemini Omni Flash、英文演出指令",
  },
  {
    index: "03",
    title: "影格比對與美術連戲",
    status: "已執行",
    summary: "構圖一致性、光影、角色比例、場景連續性",
  },
  {
    index: "04",
    title: "剪輯與節奏設計",
    status: "剪輯規劃",
    summary: "CapCut、30 fps 時間軸、情緒節奏",
  },
  {
    index: "05",
    title: "主觀視角與情緒演出",
    status: "後續規劃",
    summary: "心理壓迫、視角轉換、角色崩潰",
  },
  {
    index: "06",
    title: "高潮視覺演出",
    status: "後續規劃",
    summary: "空間破裂、現實與主觀世界轉換",
  },
] as const;

export const CREATOR_PROFILE = {
  kicker: "Creator Profile",
  name: "鮑圓鵬",
  targetRole: "遊戲影像與動畫演出",
  summary:
    "將職場經驗改編為原創短劇，專注鏡頭節奏、角色表演與動作連戲。具 Java/Spring Boot、Vue 全端開發經驗。",
  education: "國立高雄第一科技大學・資訊管理所碩士",
  focusAreas: [
    {
      label: "演出與分鏡",
      value: "鏡頭節奏設計、角色走位調度、動作停頓與連戲檢核",
    },
    {
      label: "影像製程",
      value: "參考影格控制、逐鏡英文生成指令撰寫、30 fps 聲畫剪輯規劃",
    },
    {
      label: "工程背景",
      value:
        "Java ／ Spring Boot、Vue 全端開發、Git 版本控制、CI/CD 自動化部署",
    },
  ],
} as const;
