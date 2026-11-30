/**
 * 播放器預設使用 Vercel Blob 上的正片與 public/images/cover.jpg。
 * 可透過 VITE_FILM_URL 指定其他影片，或透過 VITE_STILL_IMAGE_URL 提供正式劇照。
 */
export const SCREENING_CONFIG = {
  filmUrl: import.meta.env.VITE_FILM_URL?.trim() ||
    "https://ub7bjde3kbbvr4xz.public.blob.vercel-storage.com/Re_Origin.mp4",
  posterUrl: `${import.meta.env.BASE_URL}images/cover.jpg`,
  stillImageUrl: import.meta.env.VITE_STILL_IMAGE_URL?.trim() || "",
} as const;

export interface DirectorBeat {
  step: string;
  label: string;
  detail: string;
}

export interface ProductionCreditItem {
  index: string;
  title: string;
  status: "已執行" | "剪輯規劃";
  summary: string;
  exampleLabel: string;
  example: string;
}

export const FILM_META = {
  brand: "YuanPeng PAO",
  ownerName: "鮑圓鵬",
  pageKicker: "Cinematic Résumé",
  pageTitle: "鮑圓鵬的影像履歷",
  roleLine: "分鏡設計 · 遊戲影像 · 動畫演出",
  seriesTitle: "RE:ORIGIN — 重構：命運之外",
  episodeTitle: "職場崩潰",
  genre: "職場成長短劇",
  frameRate: "30 fps",
  videoAriaLabel: "《RE:ORIGIN — 重構：命運之外》作品片段",
} as const;

export const DIRECTOR_NOTE = {
  kicker: "Director’s Note",
  heading: "演出筆記",
  quote: "「你為什麼又把它加上去？」",
  body: "昨天，主管要他把功能補回。今天，前輩問他為什麼加回去。這一鏡停在他握滑鼠的手上：手先停住，準備好的回答也跟著停住。等觀眾讀到他的錯愕，才切入主觀世界的吶喊。",
  beats: [
    {
      step: "01",
      label: "質問落點",
      detail: "前端與後端前輩分從左右入鏡，主角夾在兩台深色螢幕之間，語氣壓力先於台詞落地。",
    },
    {
      step: "02",
      label: "握鼠停頓",
      detail: "鏡頭鎖在握著滑鼠的右手——動作先於思緒凝結，用半拍靜止取代急促剪接，讓錯愕被觀眾讀完。",
    },
    {
      step: "03",
      label: "主觀切入",
      detail: "確認觀眾接住壓迫與失語的張力後，才在停頓盡頭切入主觀世界的吶喊與空間碎裂。",
    },
  ] satisfies DirectorBeat[],
} as const;

export const PRODUCTION_CREDITS: ProductionCreditItem[] = [
  {
    index: "01",
    title: "分鏡與演員走位",
    status: "已執行",
    summary:
      "固定鏡頭前，前端前輩從左側走進，後端前輩從右側走進。主角坐在兩台螢幕之間，兩方要求在同一構圖中施加壓力。",
    exampleLabel: "本片實例",
    example:
      "ACT 03 質問場採用單一固定機位，以左右對向走位搭配雙螢幕背板形成夾擊框架，將「雙重指令」轉化為畫面內的空間壓迫，最後將視線收束至主角停住的右手。",
  },
  {
    index: "02",
    title: "Google Vids ／ Gemini Omni Flash",
    status: "已執行",
    summary:
      "以辦公室參考影格編寫逐鏡英文生成指令，指定角色入鏡方向、停筆時機，以及螢幕遮住身體的範圍。",
    exampleLabel: "本片實例",
    example:
      "以同一張辦公室明暗參考幀作為基準，在英文指令中拆寫「前輩自畫面左緣切入」「主角握滑鼠停頓不轉頭」與「雙螢幕背板遮蔽胸口以下」等條件，穩定單鏡表演。",
  },
  {
    index: "03",
    title: "影格比對與美術連戲",
    status: "已執行",
    summary:
      "抽查候選片段的開頭、中段與結尾，比對雙螢幕背板、天花板長條燈與主角景別，定位生成後的構圖漂移。",
    exampleLabel: "本片實例",
    example:
      "每支候選片段均擷取頭、中、尾三幀並排檢核：鎖定天花板冷白長條燈的消失點角度、雙螢幕背板高低差與主角肩線景別，剔除背板位移或景別變形的素材。",
  },
  {
    index: "04",
    title: "CapCut 剪輯規劃",
    status: "剪輯規劃",
    summary:
      "以 30 fps 時間軸安排主觀吶喊、空間碎裂與聲音中斷的切點。以全幕劇本為剪輯目標，頁首供觀看實際匯出的片段。",
    exampleLabel: "本片實例",
    example:
      "依據 ACT 03 全幕劇本於 30 fps 時間軸標定音畫斷點：於主角握滑鼠停住的靜止格後，規劃環境音抽離、主觀吶喊進點與玻璃隔間空間碎裂的接續節奏（頁首播放器呈現目前實際匯出片段）。",
  },
];

export const CREATOR_PROFILE = {
  kicker: "Profile",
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
      value: "Java ／ Spring Boot、Vue 全端開發、Git 版本控制、CI/CD 自動化部署",
    },
  ],
} as const;
