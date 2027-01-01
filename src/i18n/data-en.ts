/**
 * 作品資料（gallery.ts / works.ts）的中 → 英對照表。
 * key 必須與資料檔中的中文字串完全一致；沒列到的字串會原樣顯示。
 */
export const dataEn: Record<string, string> = {
  // ===== gallery.ts — VI =====
  "VI 規劃 & 主視覺": "Identity & Key Visuals",
  "標準字、識別系統、年度主視覺、活動延伸應用。從 logo 到整套品牌資產一次到位。":
    "Logotypes, identity systems, annual key visuals and event extensions. From the logo to a complete set of brand assets, done in one go.",
  "識別系統不是 logo 的延伸，而是品牌如何被認識的全部規則。\n\n我關心的是這套規則能不能被理解、執行、與長期維持。從標準字、色彩、到主視覺構圖，每一個決定都是替未來幾年的應用負責。\n\n不追潮流，但要讓品牌能在二十年後仍被認得。":
    "An identity system isn't an extension of the logo — it's the whole set of rules for how a brand is recognised.\n\nWhat I care about is whether those rules can be understood, executed and maintained over time. From logotype and colour to the composition of a key visual, every decision answers for years of future applications.\n\nNot chasing trends — the brand should still be recognisable twenty years from now.",
  "主視覺": "Key Visuals",
  "為企業所做的主視覺規劃 — 規範手冊與大尺寸海報應用。":
    "Key visual planning for companies — guideline manuals and large-format poster applications.",
  "VI 規範手冊封面": "VI guideline manual cover",
  "規範手冊是品牌的「說明書」 — 設計師交棒給內部團隊，能不能照規則執行就靠這一本。封面採用低對比、克制的視覺語言，避免讓手冊本身成為主角。":
    "A guideline manual is the brand's instruction book — when the designer hands over to the in-house team, this is what keeps execution on the rails. The cover uses a low-contrast, restrained visual language so the manual itself never becomes the protagonist.",
  "A0 海報版型": "A0 poster template",
  "A0 大尺寸海報的版型，遠看識別、近看資訊。文字階層必須能在 5 公尺外讀到主標題、走近讀到副資訊。":
    "A template for A0 large-format posters: identity from afar, information up close. The type hierarchy has to deliver the headline from five metres away and the supporting details once you step in.",
  "VI 規劃與識別應用": "Identity System & Applications",
  "識別系統的核心規劃與應用設計 — 印刷品、周邊、品牌延伸的統一視覺語彙。":
    "Core identity planning and application design — one visual vocabulary across print, merchandise and brand extensions.",
  "識別應用 01": "Identity application 01",
  "識別應用 02": "Identity application 02",
  "識別應用 03": "Identity application 03",
  "識別應用 04": "Identity application 04",
  "識別系統落地到實體應用 — 從色票、字型、版型到實際物件的銜接，每一步都在驗證系統的可執行性。":
    "The identity system landing on physical applications — from colour chips, type and layout to the actual objects, each step tests whether the system can really be executed.",
  "延伸應用上的細節調整 — 同一套識別在不同尺寸與材質上會有不同的視覺重量，這裡記錄這些微調。":
    "Detail adjustments across extended applications — the same identity carries a different visual weight at different sizes and on different materials; these are the fine-tunings.",

  // ===== gallery.ts — 平面設計 =====
  "平面設計": "Graphic Design",
  "DM、宣傳單張、Banner、海報、說明書、社群主視覺與互動企劃 — 所有平面與社群內容類作品。":
    "Brochures, flyers, banners, posters, manuals, social key visuals and interactive campaigns — all print and social content work.",
  "平面與社群是品牌跟使用者最直接的兩種對話形式。\n\nDM 在有限的版面內結構化大量資訊；社群則是品牌每天的聲音，需要一套可重複使用的內容系統，讓在地團隊能持續產出。\n\n兩者共用一套思考方式：先決定「該說什麼、不該說什麼」，再決定怎麼說。":
    "Print and social are the two most direct ways a brand talks to people.\n\nA brochure structures a lot of information in a limited space; social is the brand's daily voice, and needs a reusable content system so a local team can keep producing.\n\nBoth share one way of thinking: first decide what to say and what not to say, then decide how to say it.",
  "BSIS 盲點資訊系統 DM（奇美車電）": "BSIS Blind-Spot Information System brochure (Chimei Motor)",
  "為奇美車電的 BSIS 盲點資訊系統設計的產品宣傳 DM。\n\n資訊量大、認證徽章多、技術規格繁雜 — 在單頁內結構化呈現「應用情境 → 認證 → 規格 → 功能特色」四大區塊，讓專業客戶能一眼掃讀。\n\n使用紫色為主色凸顯科技感，搭配實際攝影與插畫示意圖。Taiwan Excellence 2022 入選作品。":
    "A product brochure for Chimei Motor's BSIS blind-spot information system.\n\nDense information, many certification badges and complex specs — structured on a single page into four blocks: use cases → certifications → specs → features, so professional buyers can scan it at a glance.\n\nPurple as the main colour for a technological feel, paired with real photography and illustrated diagrams. Selected for Taiwan Excellence 2022.",
  "場地預約系統 DM（威爾動力）": "Venue Booking System brochure (Will Power)",
  "為威爾動力高爾夫場地預約系統設計的宣傳 DM。\n\n搭配 UI 截圖呈現「我的會員」與「便捷預約」兩大介面亮點，金色標題 + 紫色基底傳達高端俱樂部的調性。\n\n小尺寸 mockup 安排在主視覺四角 — 讓功能展示不搶走核心訊息「場地預約系統」的視覺主導。":
    "A promotional brochure for Will Power's golf venue booking system.\n\nUI screenshots highlight the two key interfaces, 'My Membership' and 'Quick Booking'; gold headlines on a purple base set the tone of a high-end club.\n\nSmall mock-ups sit in the four corners of the key visual so the feature showcase never overpowers the core message: 'venue booking system'.",
  "AI DSM 數位側視鏡系統 DM（奇美車電 / 日文版）": "AI DSM Digital Side Mirror brochure (Chimei Motor / Japanese edition)",
  "為奇美車電 AI DSM 系統設計的日文版產品 DM。\n\n上半部用實境攝影 + 設備合成傳達「裝在 A 柱上」的真實使用情境，下半部用 6 個圖示拆解產品優勢，最下方用實機畫面 + 偵測示意圖佐證。\n\n配合日本市場偏好的乾淨高對比版面，黑白為主、加入網點裝飾呼應產品科技感。":
    "The Japanese-edition product brochure for Chimei Motor's AI DSM system.\n\nThe upper half combines location photography with the device to show it mounted on the A-pillar in a real scenario; the lower half breaks the product's advantages into six icons, backed at the bottom by actual screens and detection diagrams.\n\nTo suit the clean, high-contrast layouts the Japanese market prefers: mostly black and white, with halftone-dot details echoing the product's technical character.",
  "說明書範例（偵測範圍設定）": "Manual sample (detection range settings)",
  "車載感測器的說明書頁面 — 偵測範圍設定。\n\n左側用簡潔線條插圖呈現車輛側視圖與安裝高度，右側用設備正視圖搭配色塊區分偵測範圍、表格列出尺寸數據。\n\n操作手冊的關鍵：每個參數都要能讓現場人員「一眼讀懂、不需查其他頁」。":
    "A manual page for an in-vehicle sensor — detection range settings.\n\nOn the left, clean line illustrations show the vehicle side view and mounting height; on the right, a front view of the device with colour blocks marking detection zones and a table of dimensions.\n\nThe key to an operating manual: every parameter must be readable at a glance by the people on site, without flipping to another page.",
  "DM 改版前後對照。原版資訊擁擠、層次混亂；改版重新組織資訊架構，讓主訴求一眼可見、次要資訊作為支援。":
    "Before-and-after of a brochure redesign. The original was crowded with a muddled hierarchy; the redesign reorganises the information architecture so the main message is seen first and secondary details support it.",
  "DM": "Brochure",
  "DM 1": "Brochure 1",
  "DM 2": "Brochure 2",
  "DM 3": "Brochure 3",
  "說明書": "Manual",
  "把長篇說明書拆解成模組化的閱讀單位，讓使用者能跳著讀、找到要找的資訊就走。":
    "Breaking a long manual into modular reading units, so people can skip around, find what they need and leave.",
  "社群主視覺 01": "Social key visual 01",
  "節慶系列主視覺 — 把同一套品牌語言延伸到不同節氣，讓使用者在不同時節都能認出是同一個品牌。":
    "A seasonal series of key visuals — one brand language extended across the year's festivals, so people recognise the same brand in every season.",
  "社群主視覺 03": "Social key visual 03",
  "社群主視覺": "Social key visual",
  "年度社群主視覺 — 一套可拆解成多種比例（IG 貼文、限動、橫幅）的素材模組，讓團隊一次素材多平台用。":
    "The annual social key visual — a set of assets that breaks down into multiple formats (IG posts, stories, banners), so the team produces once and publishes everywhere.",
  "聖誕節拉霸機企劃": "Christmas slot-machine campaign",
  "為聖誕節企劃的社群互動 — 拉霸機概念，使用者抽到專屬祝福並可分享。\n\n引起公司內部好評，社群互動數較平日提升 10%。\n\n證明趣味互動比單純的節慶宣傳圖更能帶動社群熱度。":
    "A social interaction for Christmas — a slot-machine concept where people pull a personal blessing and share it.\n\nWell received inside the company, with social engagement up 10% over ordinary days.\n\nProof that a playful interaction drives more buzz than a plain festive graphic.",

  // ===== gallery.ts — UI / UX =====
  "UI / UX & 前端": "UI / UX & Front-end",
  "訂位系統、營運後台、會員介面、響應式網站。不只是設計畫面，也親手寫前端。":
    "Booking systems, operations back-ends, member interfaces, responsive websites. Not just designing screens — I write the front-end too.",
  "設計不只是好看的畫面，是可以被使用、能解決真實問題的工具。\n\n我同時做設計與寫前端，因為兩端都得親自經驗才能做出真正可用的產品 — 知道哪些畫面工程上難實作、哪些互動成本高、哪些細節在使用情境中根本不重要。\n\n好的 UI 是讓人感覺不到設計的存在。":
    "Design isn't just a good-looking screen; it's a tool that can be used and solves a real problem.\n\nI do both design and front-end, because you have to experience both ends to make something genuinely usable — knowing which screens are hard to build, which interactions are costly, and which details don't matter at all in real use.\n\nGood UI is the kind you don't notice.",
  "拼拼 — 低負擔的心情日記 App": "Pinpin — A Low-Pressure Mood Diary App",
  "為「容易停下來的記錄者」設計的日記 App — 先留白再引導、花獸收藏與微獎勵、匿名單向回信、填色共創與圖轉音樂。以展示視窗依頁序呈現研究、策略、動態原型、色彩計畫與成果。":
    "A diary app for people who tend to stop writing — blank first, guidance when stuck; flower-beast collection and micro-rewards; anonymous one-way replies; collaborative colouring and picture-to-music. The window walks through research, strategy, motion prototypes, the colour plan and outcomes in page order.",
  "專案概覽": "Project overview",
  "競品研究與取捨": "Competitor research & trade-offs",
  "使用情境與問題定義": "Use cases & problem definition",
  "產品策略與取捨": "Product strategy & trade-offs",
  "兩條回訪路徑": "Two paths back",
  "適時引導": "Timely guidance",
  "兩種表達方式": "Two ways to express",
  "情緒辨識與主導權": "Emotion recognition & agency",
  "花獸收藏與微獎勵": "Flower-beast collection & micro-rewards",
  "花獸 IP 設計": "Flower-beast IP design",
  "花獸互動與感官體驗": "Flower-beast interaction & senses",
  "低負擔匿名交流": "Low-pressure anonymous exchange",
  "填色共創與回訪": "Collaborative colouring & return visits",
  "圖轉音樂與迭代": "Picture-to-music & iteration",
  "長期紀錄與回看": "Long-term records & review",
  "色彩計畫": "Colour plan",
  "產品與行銷策略": "Product & marketing strategy",
  "產品成果與協作分工": "Outcomes & collaboration",
  "TFA Redesign — 前端重製案": "TFA Redesign — Front-end Rebuild",
  "親手刻的響應式網站重製案，從版型結構、互動到動效全程實作。":
    "A hand-coded responsive website rebuild — layout structure, interaction and motion all implemented end to end.",
  "uslink — Discovery 探索頁": "uslink — Discovery Page",
  "揪夥旅遊與技能交換社群平台的探索頁面 — 分類瀏覽、搜尋、即時互動。":
    "The discovery page of a travel-group and skill-swap community platform — category browsing, search and real-time interaction.",
  "顧火喵 — 產品官網（現行版）": "StoveGuard Cat — Product Website (Current)",
  "防乾燒提醒小物「顧火喵」的一頁式官網，給擔心爸媽忘記關火的子女看。\n\n現行版把說服順序重新排過：先用對話喚起共鳴，再用火災成因數據說明問題有多常見，接著才介紹產品怎麼運作。\n\n新增阿嬤的一個下午 Before／After 對話、煎煮炒炸適用情境、四色選擇與早鳥登記表單，常見問題也從 6 題擴充到涵蓋安裝、電池與清潔。":
    "A one-page site for 顧火喵, a small boil-dry alert for the stove, written for adult children who worry their parents will forget to turn off the gas.\n\nThe current version reorders the argument: familiar family quotes first, then fire-cause statistics to show how common the problem is, and only then how the product works.\n\nIt adds a before/after chat of one afternoon at grandma's, the cooking styles it covers, four colour options and an early-bird sign-up form, and grows the FAQ from 6 questions to cover mounting, batteries and cleaning.",
  "顧火喵 — 產品官網（初版）": "StoveGuard Cat — Product Website (First Version)",
  "官網的第一版，用來對照迭代前後的差異。\n\n初版的結構是：痛點對話 → 運作原理 → 六項特色 → 與其他方法比較 → 早鳥方案 → 常見問題。\n\n視覺語言在這版就定下來：暖橘與靛藍配色、波浪分段、圓角卡片與插畫人物，讓安全產品看起來親切而不是嚇人。":
    "The first version of the site, kept here to show the iteration.\n\nIts structure: pain-point quotes → how it works → six features → comparison with other methods → early-bird plans → FAQ.\n\nThe visual language was set here: warm orange with indigo, wave-shaped section breaks, rounded cards and illustrated characters, so a safety product feels friendly rather than alarming.",
  "時時夠夫 — 場地預約系統 Venue Booking System": "時時夠夫 — Golf Venue Booking System",
  "預約系統的會員端與後台一次規劃 — 從會員介面、預約流程到管理後台都同步設計。重點是讓「要預約」這件事的步驟最少、選擇最清楚。":
    "Member side and back-end of a booking system planned together — member interface, booking flow and admin back-end designed in sync. The point is to make booking take the fewest steps with the clearest choices.",
  "汽機車充電站 — 預約充電系統 Pre-View": "EV & Scooter Charging Station — Booking System Preview",
  "從 HMI 介面、ZALO mini APP 到後台運維，覆蓋整套使用情境。色彩採用科技藍紫，傳達「精準、可靠」的設備感。":
    "From the HMI and the Zalo mini app to back-end operations, covering the whole usage scenario. A tech blue-violet palette conveys precision and reliability.",

  // ===== works.ts — 礁坑社區 =====
  "礁坑社區包裝再造": "Jiaokeng Community Packaging Renewal",
  "礁坑社區發展協會": "Jiaokeng Community Development Association",
  "包裝設計": "Packaging",
  "為礁坑社區做的完整包裝再造 — 從橄欖氣泡飲、菜單、展版到社群行銷圖一貫串起。":
    "A complete packaging renewal for the Jiaokeng community — olive sparkling drink, menu, exhibition boards and social marketing graphics in one consistent line.",
  "包裝設計 · 插畫 · 視覺統籌": "Packaging · Illustration · Visual direction",
  "橄欖氣泡飲": "Olive sparkling drink",
  "橄欖菜單": "Olive menu",
  "展版設計": "Exhibition boards",
  "社群行銷圖": "Social marketing graphics",
  "礁坑社區為典型的農村社區，社區老化嚴重再加上年輕人外移，社區中剩下的多是沒有經濟基礎的老人。日治時期種植的錫蘭橄欖經過復育後發展觀光，成為社區重新被看見的契機。":
    "Jiaokeng is a typical farming community: an ageing population and young people moving away leave mostly elders without an economic base. Ceylon olives planted during the Japanese era have been revived and developed for tourism, giving the community a chance to be seen again.",
  "橄欖氣泡飲設計": "Olive Sparkling Drink",
  "自行繪製橄欖與橄欖花插圖呈現清爽感。": "Hand-drawn olive and olive-blossom illustrations for a fresh, light feel.",
  "橄欖氣泡飲包裝 1": "Olive sparkling drink packaging 1",
  "橄欖氣泡飲包裝 2": "Olive sparkling drink packaging 2",
  "橄欖菜單設計": "Olive Menu",
  "使用中式風格並加大文字，使老年人較易看清楚。": "A Chinese-style layout with enlarged type so older guests can read it easily.",
  "橄欖菜單設計 1": "Olive menu design 1",
  "橄欖菜單設計 2": "Olive menu design 2",
  "展場用大尺寸視覺，延續包裝的色票與插畫語彙。": "Large-format visuals for the venue, carrying over the packaging's palette and illustration vocabulary.",
  "把品牌視覺延伸到線上社群貼文，從產品、線下活動、到線上一體成形。":
    "Extending the brand visuals into social posts — product, offline events and online presence as one whole.",
};
