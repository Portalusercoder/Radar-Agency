import type { BlogPost } from "./types";

/** Used when Sanity credentials are missing or the API is unreachable. */
export const FALLBACK_POSTS: BlogPost[] = [
  {
    slug: "saudi-snapchat",
    category: "journal",
    title: {
      ar: "ليش سناب شات ما زال قناة بيع في السعودية؟",
      en: "Why Snapchat is still a sales channel in Saudi",
    },
    date: { ar: "مارس 2026", en: "March 2026" },
    excerpt: {
      ar: "بينما تيك توك يكبر، سناب يحتفظ بـ 89٪ من البالغين هنا. هذا يغيّر شكل الحملة، مو بس شكل الإعلان.",
      en: "TikTok is growing, but Snapchat still holds about 89% of adults here. That changes the campaign, not just the creative.",
    },
    coverImage: "/media/snap.jpg",
    coverAlt: { ar: "", en: "" },
    bodyFormat: "paragraphs",
    body: [
      {
        ar: "في أغلب الأسواق اختفى سناب لصالح تيك توك. في السعودية الوضع مختلف: المنصتان تعيشان مع بعض، والجمهور يفتح سناب قرابة خمسين مرة في اليوم.",
        en: "In most markets Snapchat faded behind TikTok. In Saudi they sit together, and people open Snapchat dozens of times a day.",
      },
      {
        ar: "إذا نسخت إعلان انستقرام ولصقته في سناب، السوق يعرف. القصة العمودية، العرض الواضح، ورابط السلة أو الواتساب هم اللي يحرّكون الطلب.",
        en: "Paste an Instagram ad into Snapchat and the market can tell. Vertical story, a clear offer, and a Salla or WhatsApp link are what move demand.",
      },
      {
        ar: "نبدأ عادة باختبار سناب مع منصة ثانية — تيك توك أو قوقل — قبل ما نوسّع الميزانية. هذا أرخص من «حضور على ست منصات» من اليوم الأول.",
        en: "We usually test Snapchat with a second platform — TikTok or Google — before we raise the budget. That is cheaper than “being on six platforms” on day one.",
      },
    ],
    seoTitle: {
      ar: "ليش سناب شات ما زال قناة بيع في السعودية؟",
      en: "Why Snapchat is still a sales channel in Saudi",
    },
    seoDescription: {
      ar: "بينما تيك توك يكبر، سناب يحتفظ بـ 89٪ من البالغين هنا. هذا يغيّر شكل الحملة، مو بس شكل الإعلان.",
      en: "TikTok is growing, but Snapchat still holds about 89% of adults here. That changes the campaign, not just the creative.",
    },
    publishedAt: "2026-03-01T00:00:00.000Z",
  },
  {
    slug: "salla-zid",
    category: "journal",
    title: {
      ar: "سلة وزد: وين تصرف الإعلان إذا المتجر يضيّع الطلب؟",
      en: "Salla and Zid: why ads fail when the store leaks demand",
    },
    date: { ar: "فبراير 2026", en: "February 2026" },
    excerpt: {
      ar: "68 ألف تاجر على سلة. المشكلة النادرة مو «ما عندي متجر». المشكلة إن الإعلان يوصل لصفحة بطيئة.",
      en: "68,000 merchants on Salla. The rare problem is not “I have no store.” It is an ad that lands on a slow page.",
    },
    coverImage: "/media/bags.jpg",
    coverAlt: { ar: "", en: "" },
    bodyFormat: "paragraphs",
    body: [
      {
        ar: "التاجر السعودي يبني على سلة أو زد لأن الدفع المحلي والتقسيط والدعم العربي جاهزين. الإعلان ينجح إذا كانت خطوة الشراء قصيرة.",
        en: "Saudi merchants build on Salla or Zid because local pay, installments, and Arabic support are ready. Ads work when checkout is short.",
      },
      {
        ar: "قبل ما نكبّر الصرف نتأكد من البكسل، السلة، وخيارات مدى وآبل باي. بدونها تقرير الـ ROAS يكذب عليك.",
        en: "Before we scale spend we check the pixel, cart, and Mada / Apple Pay. Without that, the ROAS report lies.",
      },
      {
        ar: "إعادة تصميم بسيطة لصفحة المنتج أحيانًا ترفع التحويل أكثر من زيادة الميزانية.",
        en: "A simple product-page redesign often lifts conversion more than a bigger budget.",
      },
    ],
    seoTitle: {
      ar: "سلة وزد: وين تصرف الإعلان إذا المتجر يضيّع الطلب؟",
      en: "Salla and Zid: why ads fail when the store leaks demand",
    },
    seoDescription: {
      ar: "68 ألف تاجر على سلة. المشكلة النادرة مو «ما عندي متجر». المشكلة إن الإعلان يوصل لصفحة بطيئة.",
      en: "68,000 merchants on Salla. The rare problem is not “I have no store.” It is an ad that lands on a slow page.",
    },
    publishedAt: "2026-02-01T00:00:00.000Z",
  },
  {
    slug: "case-laduun",
    category: "cases",
    title: { ar: "دراسة حالة: لدن للعود", en: "Case study: Laduun Oud" },
    date: { ar: "1 فبراير 2024", en: "1 February 2024" },
    excerpt: {
      ar: "متجر عود بغى يتوسّع أونلاين. الزيارات +30٪ والمبيعات +33٪ بعد تحسين التجربة والمحتوى والحملات.",
      en: "An oud store that wanted to grow online. Visits +30% and sales +33% after we fixed experience, content, and campaigns.",
    },
    coverImage: "/media/store.jpg",
    coverAlt: { ar: "", en: "" },
    bodyFormat: "paragraphs",
    body: [
      {
        ar: "العميل: لدن للعود — متجر متخصص بجودة عالية. التحدي: توسيع الوصول والمبيعات الإلكترونية.",
        en: "Client: Laduun Oud — a specialist store. Challenge: expand reach and online sales.",
      },
      {
        ar: "اشتغلنا على تجربة الموقع، خدمة العميل، العروض، التصاميم، المحتوى، والخطة الرقمية.",
        en: "We worked on the site experience, customer care, offers, design, content, and the digital plan.",
      },
      {
        ar: "النتيجة في الفترة الأولى: زيادة زيارات 30٪ وارتفاع مبيعات إلكترونية 33٪. دراسة الحالة الأصلية منشورة على موقع رادار.",
        en: "First-period result: visits up 30% and e-commerce sales up 33%. The original case was published on Radar’s site.",
      },
    ],
    seoTitle: { ar: "دراسة حالة: لدن للعود", en: "Case study: Laduun Oud" },
    seoDescription: {
      ar: "متجر عود بغى يتوسّع أونلاين. الزيارات +30٪ والمبيعات +33٪ بعد تحسين التجربة والمحتوى والحملات.",
      en: "An oud store that wanted to grow online. Visits +30% and sales +33% after we fixed experience, content, and campaigns.",
    },
    publishedAt: "2024-02-01T00:00:00.000Z",
  },
  {
    slug: "always-on",
    category: "journal",
    title: {
      ar: "ليش الحملات الموسمية ما تكفي منشأتك؟",
      en: "Why seasonal bursts are not enough",
    },
    date: { ar: "يناير 2026", en: "January 2026" },
    excerpt: {
      ar: "رمضان واليوم الوطني مهمين. بس السوق السعودي صار يشتري كل يوم، والخوارزميات تتعلم من الاستمرار.",
      en: "Ramadan and National Day matter. But Saudi customers buy year-round, and the algorithms learn from continuity.",
    },
    coverImage: "/media/phone.jpg",
    coverAlt: { ar: "", en: "" },
    bodyFormat: "paragraphs",
    body: [
      {
        ar: "الموسم يرفع الصوت. التشغيل المستمر يعلّم المنصة مين يشتري منك بعد الموسم.",
        en: "A season raises volume. Always-on teaching tells the platform who still buys after the season.",
      },
      {
        ar: "المنشآت اللي توقف الإعلان بعد الحملة ترجع لصفر التعلّم. تكلفة الطلب ترتفع في كل رجعة.",
        en: "Businesses that pause ads after a burst reset the learning. Cost per order rises every time they return.",
      },
      {
        ar: "الأفضل: ميزانية دائمة صغيرة، وتكبير محسوب في المواسم — مو العكس.",
        en: "Better: a small always-on budget, then a planned lift in peak seasons — not the reverse.",
      },
    ],
    seoTitle: {
      ar: "ليش الحملات الموسمية ما تكفي منشأتك؟",
      en: "Why seasonal bursts are not enough",
    },
    seoDescription: {
      ar: "رمضان واليوم الوطني مهمين. بس السوق السعودي صار يشتري كل يوم، والخوارزميات تتعلم من الاستمرار.",
      en: "Ramadan and National Day matter. But Saudi customers buy year-round, and the algorithms learn from continuity.",
    },
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
];
