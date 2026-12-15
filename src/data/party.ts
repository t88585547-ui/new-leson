/* =====================================================================
   NEW LESSON — CONTENT FILE  (แก้เนื้อหาเว็บไซต์ทั้งหมดที่ไฟล์นี้)
   ---------------------------------------------------------------------
   • Add a member    → copy one { ... } block in `members`, paste at the end, edit.
   • Remove a member → delete their { ... } block.
   • Change a photo  → put the file in /public/images and update `image`.
   • Wrap words in *asterisks* in headings for the italic accent style.

   After editing: `npm run dev` shows changes instantly.
   With Docker: `docker compose up -d --build`.
   ===================================================================== */

export type Member = {
  /** Profile URL segment. Use dashes between words. */
  slug: string;
  /** Previous profile URL segment(s) for redirects. */
  legacySlug?: string | string[];
  number: string;
  name: string;
  nameLang?: "th" | "en";
  nameThai?: string;
  nickname?: string;
  position: string;
  positionThai?: string;
  classroom?: string;
  image?: string;
  description: string;
  responsibilities?: string[];
  slogan?: string;
  socials?: { instagram?: string; facebook?: string };
  /** "a" | "b" | "c" | "d" — leave out to rotate automatically */
  layout?: "a" | "b" | "c" | "d";
};

export type Policy = {
  title: string;
  category: string;
  icon: IconName;
  description: string;
};

export type IconName =
  | "book" | "chat" | "leaf" | "star" | "drop" | "heart" | "users" | "trophy"
  | "wifi" | "bus" | "sun" | "calendar";

export type SocialPlatform = "instagram" | "facebook" | "tiktok" | "line" | "youtube" | "x";

export const party = {
  /* ---------- Party & school ---------- */
  partyName: "NEW LESSON",
  partyNameThai: "พรรคนิวเลสซั่น",
  slogan: "A New Chapter. A Better School.",
  sloganThai: "บทเรียนใหม่ เพื่อโรงเรียนที่ดีกว่า",
  schoolName: "Ko Samui School",
  schoolNameThai: "โรงเรียนเกาะสมุย",
  ballotNumber: "1",
  electionDate: "วันเลือกตั้ง 12 ธันวาคม 2569",
  /** ISO date (YYYY-MM-DD) used for Google structured data. Leave "" to hide. */
  electionDateISO: "2026-12-12",

  /* ---------- SEO (Google) ----------
     These texts appear in Google results and link previews (LINE, Facebook).
     Use the words people will actually type into Google. */
  seo: {
    title: "NEW LESSON (พรรคนิวเลสซั่น) — พรรคสภานักเรียน โรงเรียนเกาะสมุย",
    titleTemplate: "%s | NEW LESSON · โรงเรียนเกาะสมุย",
    description:
      "รู้จักทีมผู้สมัคร นโยบาย และวันเลือกตั้งของพรรค NEW LESSON เบอร์ 1 ในการเลือกตั้งสภานักเรียนโรงเรียนเกาะสมุย ปี 2569",
    keywords: [
      "NEW LESSON", "พรรค NEW LESSON", "พรรคนิวเลสซั่น", "นิวเลสซั่น",
      "โรงเรียนเกาะสมุย", "Ko Samui School", "สภานักเรียน", "สภานักเรียนโรงเรียนเกาะสมุย",
      "เลือกตั้งสภานักเรียน", "ประธานนักเรียน", "นโยบายสภานักเรียน", "student council",
      "เกาะสมุย", "สุราษฎร์ธานี", "Koh Samui",
    ],
    locale: "th_TH",
    /** School location — helps local search ("เกาะสมุย") */
    locality: "Ko Samui",
    region: "Surat Thani",
    country: "TH",
  },

  /* ---------- Images (files live in /public/images) ---------- */
  logo: "/images/new-lesson-logo.png",
  heroImage: "/images/hero-background.jpg",
  heroForeground: "/images/hero-island.png",
  cloudImages: ["/images/cloud-01.png", "/images/cloud-02.png"],

  /* ---------- Colours ---------- */
  theme: {
    primary: "#69BDF5",    // Sky Blue
    secondary: "#B9E1FF",  // Light Blue
    background: "#FFFFFF", // White
    text: "#173B63",       // Deep Navy
    accent: "#EAF6FF",     // Soft Blue
  },

  /* ---------- Section 1: Hero ---------- */
  hero: {
    eyebrow: "Student Council Election 2026",
    eyebrowThai: "เลือกตั้งสภานักเรียน 2569",
    headline: "A NEW LESSON *BEGINS.*",
    subtitle: "A New Chapter. A Better School.",
    scrollLabel: "รู้จักทีมผู้สมัคร",
  },

  /* ---------- Section 2: About the party ---------- */
  intro: {
    kicker: "Chapter 01 — The Party",
    title: "School is where we learn. Student council is where we *learn to lead.*",
    statement:
      "พรรค NEW LESSON คือทีมนักเรียนโรงเรียนเกาะสมุยที่เชื่อว่าทุกเสียงมีความหมาย เราพร้อมรับฟัง วางแผน และลงมือทำเรื่องเล็ก ๆ ที่จับต้องได้ เพื่อให้ทุกวันที่โรงเรียนดีขึ้นกว่าเดิม",
    philosophy:
      "นักเรียนทุกคนเรียนรู้จากกันและกันได้ ไอเดียดี ๆ สำหรับโรงเรียนมาจากคนที่ใช้ชีวิตอยู่ที่นี่ทุกวัน",
    vision:
      "เราอยากให้โรงเรียนเติบโตไปพร้อมกับนักเรียน ให้ทุกคนภูมิใจในโรงเรียน รู้ว่ามีคนฟัง และอยากมาเรียนในแต่ละวัน",
    mission:
      "เริ่มจากฟังเสียงนักเรียน ลงมือทำอย่างโปร่งใส เปลี่ยนไอเดียให้เป็นโครงการจริง และรายงานความคืบหน้าทุกคำสัญญา",
    sloganMarquee: "A New Chapter ✦ A Better School ✦ The Future Starts With Us ✦",
  },

  /* ---------- Pledge (big pinned typography between About and Team) ----------
     Each line slides in while you scroll. Use *asterisks* for the serif accent. */
  pledge: {
    kicker: "The council pledge",
    lines: [
      { text: "Listen *first.*", thai: "ฟังเสียงนักเรียนก่อนเสมอ" },
      { text: "Act *openly.*", thai: "ลงมือทำอย่างโปร่งใส" },
      { text: "Report *back.*", thai: "รายงานผลทุกคำสัญญา" },
    ],
  },

  /* ---------- Section headings ---------- */
  teamSection: {
    kicker: "Chapter 02 — Meet the Team",
    title: "The people writing *the next chapter.*",
    lead: "เรามีเป้าหมายเดียวกัน และแต่ละคนมีความถนัดต่างกัน เลื่อนลงไปทำความรู้จักผู้สมัครทีละคน",
  },
  policySection: {
    kicker: "Chapter 03 — Our Promises",
    title: "Promises we will *actually keep.*",
    lead: "ไอเดียที่ทำได้จริงจากการพูดคุยกับเพื่อนนักเรียนทุกระดับชั้น",
  },

  /* ---------- Section 3: Members ---------- */
  members: [
    {
      slug: "เศรษฐกิจ-ศิริวงศ์",
      legacySlug: "thanakorn-wongsawat",
      number: "01",
      name: "นาย เศรษฐกิจ ศิริวงศ์",
      nameLang: "th",
      nickname: "พอเพียง",
      position: "Student Council President",
      positionThai: "ประธานนักเรียน",
      classroom: "ม.4/3",
      image: "/images/member-01.jpg",
      description:
        "พอเพียงดูภาพรวมของทีมสภานักเรียน รับฟังเรื่องที่เพื่อน ๆ อยากให้โรงเรียนปรับปรุง และนำข้อเสนอไปคุยกับทางโรงเรียน",
      responsibilities: [
        "นำการประชุมและกำหนดลำดับงานร่วมกับทีมสภานักเรียน",
        "เป็นตัวแทนนักเรียนในการพูดคุยกับครูและผู้บริหารโรงเรียน",
        "ติดตามงานตามนโยบายและแจ้งความคืบหน้าให้นักเรียนทราบ",
      ],
      slogan: "Leaders listen first.",
      socials: { instagram: "", facebook: "" },
    },
    {
      slug: "ชัชวาลย์-เงินยวง",
      legacySlug: "pimchanok-srisuk",
      number: "02",
      name: "นาย ชัชวาลย์ เงินยวง",
      nameLang: "th",
      nickname: "ปันปัน",
      position: "Vice President",
      positionThai: "รองประธานนักเรียน",
      classroom: "ม.4/3",
      image: "/images/member-05.jpg",
      description:
        "ปันปันช่วยประธานประสานงานกับตัวแทนแต่ละระดับชั้น เพื่อให้ข้อเสนอของเพื่อน ๆ ไปถึงทีมที่ดูแลและได้รับการติดตาม",
      responsibilities: [
        "ช่วยงานประธานและนำการประชุมสภานักเรียนเมื่อจำเป็น",
        "รวบรวมข้อเสนอจากตัวแทนนักเรียนแต่ละระดับชั้น",
        "ส่งต่อเรื่องให้ฝ่ายที่รับผิดชอบและติดตามผล",
      ],
      slogan: "Small steps, big chapters.",
      socials: { instagram: "", facebook: "" },
    },
    {
      slug: "รุจิภาส-ศรีสมุทร",
      legacySlug: "napat-chaiyaporn",
      number: "03",
      name: "นาย รุจิภาส ศรีสมุทร",
      nameLang: "th",
      nickname: "ซีเวียร์",
      position: "Vice President",
      positionThai: "รองประธานนักเรียน",
      classroom: "ม.4/3",
      image: "/images/member-03.jpg",
      description:
        "ซีเวียร์ช่วยประธานประสานงานด้านกิจกรรม ตั้งแต่คุยเรื่องแผนกับทีมจัดงานไปจนถึงสรุปผลหลังจบกิจกรรม",
      responsibilities: [
        "ช่วยวางแผนกิจกรรมและแบ่งงานร่วมกับฝ่ายที่เกี่ยวข้อง",
        "ประสานกับครูและทีมจัดงานเพื่อติดตามความพร้อม",
        "รวบรวมข้อเสนอแนะหลังจบงานสำหรับปรับปรุงกิจกรรมครั้งต่อไป",
      ],
      slogan: "Turn good plans into action.",
      socials: { instagram: "", facebook: "" },
    },
    {
      slug: "สายธาร-ตากลม",
      legacySlug: "kanokwan-rattanakul",
      number: "04",
      name: "นางสาว สายธาร ตากลม",
      nameLang: "th",
      nickname: "น้ำ",
      position: "Secretary",
      positionThai: "เลขานุการ",
      classroom: "ม.4/3",
      image: "/images/member-04.jpg",
      description:
        "น้ำดูแลเอกสารและสรุปการประชุมของสภานักเรียน เพื่อให้ทุกคนรู้ว่าที่ประชุมตกลงอะไร ใครรับผิดชอบ และต้องทำอะไรต่อ",
      responsibilities: [
        "จัดเตรียมวาระและเอกสารสำหรับการประชุม",
        "บันทึกมติ ผู้รับผิดชอบ และกำหนดส่งของแต่ละงาน",
        "ดูแลปฏิทินการประชุมและส่งสรุปให้ผู้เกี่ยวข้อง",
      ],
      slogan: "Clear notes. Clear next steps.",
      socials: { instagram: "", facebook: "" },
    },
    {
      slug: "จิรดา-คล้ายพันธุ์",
      legacySlug: ["siwakorn-thongdee", "จิรดา-คล้ายพันธ์ุ"],
      number: "05",
      name: "นางสาว จิรดา คล้ายพันธุ์",
      nameLang: "th",
      nickname: "มาย",
      position: "Upper Secondary Academics",
      positionThai: "วิชาการ ม.ปลาย",
      classroom: "ม.4/3",
      image: "/images/member-02.jpg",
      description:
        "มายดูแลงานวิชาการสำหรับนักเรียน ม.ปลาย รับฟังปัญหาเรื่องการเรียนและประสานกับครูเพื่อให้เพื่อน ๆ เข้าถึงข้อมูลที่จำเป็น",
      responsibilities: [
        "รวบรวมคำถามและข้อเสนอเรื่องการเรียนจากนักเรียน ม.ปลาย",
        "ประสานกับครูเรื่องกิจกรรมทบทวนบทเรียนและแหล่งเรียนรู้",
        "แจ้งข่าวกิจกรรมวิชาการและโอกาสศึกษาต่อให้นักเรียน ม.ปลาย",
      ],
      slogan: "Learn with purpose. Go further.",
      socials: { instagram: "", facebook: "" },
    },
    {
      slug: "พิไลวรรณ-นรการกิตติ",
      legacySlug: "chanisa-boonmee",
      number: "06",
      name: "นางสาว พิไลวรรณ นรการกิตติ",
      nameLang: "th",
      nickname: "ปาย",
      position: "Lower Secondary Academics",
      positionThai: "วิชาการ ม.ต้น",
      classroom: "ม.4/2",
      image: "/images/member-06.jpg",
      description:
        "ปายดูแลงานวิชาการสำหรับนักเรียน ม.ต้น ช่วยรวบรวมคำถามเรื่องการเรียนและประสานกับครูให้น้อง ๆ เข้าถึงความช่วยเหลือได้ง่ายขึ้น",
      responsibilities: [
        "รับฟังปัญหาและข้อเสนอเรื่องการเรียนจากนักเรียน ม.ต้น",
        "ประสานกับครูและรุ่นพี่เพื่อช่วยแนะนำการเรียนและการปรับตัว",
        "แจ้งข่าวกิจกรรมและแหล่งเรียนรู้ที่เหมาะกับนักเรียน ม.ต้น",
      ],
      slogan: "A strong start goes a long way.",
      socials: { instagram: "", facebook: "" },
    },
  ] satisfies Member[] as Member[],

  /* ---------- Section 4: Policies ----------
     icons: book, chat, leaf, star, drop, heart, users, trophy, wifi, bus, sun, calendar */
  policies: [
    { title: "สภารับเรื่อง", category: "เสียงนักเรียน", icon: "chat",
      description: "เปิดช่องทางให้ส่งข้อความถึงแอดมินเพจสภานักเรียนผ่านลิงก์ Google เพื่อแจ้งปัญหาหรือเรื่องที่อยากขอความช่วยเหลือ โดยสภานักเรียนจะรับฟังอย่างไม่ตัดสิน" },
    { title: "Samui Gamer", category: "กิจกรรม", icon: "wifi",
      description: "สภานักเรียนจะจัดกิจกรรมอีสปอร์ต ให้นักเรียนได้สนุกและพัฒนาทักษะไปด้วยกัน" },
    { title: "Samui TikToker", category: "กิจกรรม", icon: "star",
      description: "เปิดโอกาสให้นักเรียนโรงเรียนเกาะสมุยสร้างคอนเทนต์ที่สนุกและสร้างสรรค์ พร้อมมอบรางวัลให้ผลงานที่สร้างชื่อเสียงให้โรงเรียน" },
    { title: "Samui Contest", category: "กิจกรรม", icon: "trophy",
      description: "สภานักเรียนจะจัดประกวดเต้นและประกวดร้องเพลง ให้นักเรียนได้สนุก แสดงความสามารถ และพัฒนาทักษะเพื่อต่อยอดสู่อาชีพ" },
    { title: "ความสะอาดและสุขอนามัยของห้องน้ำ", category: "สิ่งอำนวยความสะดวก", icon: "drop",
      description: "เพิ่มน้ำยาทำความสะอาดบริเวณห้องน้ำโรงเรียน พร้อมเตรียมวัสดุสำหรับห่อผ้าอนามัยก่อนทิ้ง เพื่อให้นักเรียนใช้งานได้สะดวกและถูกสุขอนามัย" },
    { title: "Samui Sport", category: "กิจกรรม", icon: "trophy",
      description: "จัดการแข่งขันกีฬาหลายประเภท เช่น ฟุตบอล บาสเกตบอล วอลเลย์บอล และแบดมินตัน เพื่อให้นักเรียนที่สนใจต่างกันได้เลือกเข้าร่วม" },
    { title: "ขยะแลกจุ่ม", category: "สิ่งแวดล้อม", icon: "leaf",
      description: "นำขยะที่เก็บได้ตามเกณฑ์ที่สภานักเรียนกำหนดมาแลกสิทธิ์ลุ้นรับของรางวัล" },
    { title: "เพิ่มเสียงเตือนแจ้งเวลาหมดคาบ", category: "สิ่งอำนวยความสะดวก", icon: "calendar",
      description: "เพิ่มเสียงสัญญาณเตือนเมื่อหมดคาบเรียน เพื่อให้นักเรียนและครูทราบว่าถึงเวลาเปลี่ยนคาบ" },
    { title: "Samui Radio / เสียงตามสาย", category: "สื่อสารในโรงเรียน", icon: "wifi",
      description: "เปิดเพลงช่วงพักกลางวัน ให้นักเรียนส่งรายชื่อเพลงที่อยากฟัง ข้อความอวยพรวันเกิด หรือกำลังใจให้เพื่อน ๆ ผ่านระบบเสียงตามสายของโรงเรียน" },
  ] satisfies Policy[] as Policy[],

  /* ---------- Section 5: Closing ---------- */
  closing: {
    kicker: "Chapter 04 — Your Vote",
    headline: "THE FUTURE STARTS *WITH US.*",
    text: "วันเลือกตั้งนี้ ชวนเพื่อน ๆ มาใช้สิทธิ์ เลือกพรรค NEW LESSON แล้วเขียนบทต่อไปของโรงเรียนเกาะสมุยด้วยกัน",
    ctaLabel: "ดูนโยบายของเรา",
    ctaLink: "#policies",
    /** Countdown to party.electionDateISO (shown above the button). */
    countdownLabel: "นับถอยหลังสู่วันเลือกตั้ง",
    countdownDone: "ถึงวันเลือกตั้งแล้ว อย่าลืมไปใช้สิทธิ์",
    countdownEnded: "วันเลือกตั้งผ่านไปแล้ว ขอบคุณทุกคนที่มาใช้สิทธิ์",
  },

  footerNote: "เว็บไซต์หาเสียงสภานักเรียน จัดทำโดยนักเรียนเพื่อเพื่อนนักเรียน",

  /* ---------- Social media (replace "#" with real links) ----------
     Real links are also given to Google as "sameAs" — this helps Google
     connect your website with your Instagram / Facebook pages. */
  socials: [
    { platform: "instagram", label: "Instagram", url: "#" },
    { platform: "facebook", label: "Facebook", url: "#" },
    { platform: "tiktok", label: "TikTok", url: "#" },
    { platform: "line", label: "LINE OpenChat", url: "#" },
  ] satisfies { platform: SocialPlatform; label: string; url: string }[] as { platform: SocialPlatform; label: string; url: string }[],
};

export type Party = typeof party;
