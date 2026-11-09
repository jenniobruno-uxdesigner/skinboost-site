import type { Dict } from "./pt";

/**
 * Textos do site em inglês. Mesma forma de `pt.ts`.
 * Preços seguem em R$: a SkinBoost é uma marca brasileira.
 */

export const en: Dict = {
  meta: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "SkinBoost — Your skin. Your next step.",
    description:
      "Tell us how your skin feels and get a short skincare routine, with the reason behind each pick and the cost on the same screen.",
  },

  common: {
    talk: "Chat now",
    buildRoutine: "Build my routine",
    checkin: "About the check-in",
    seeProducts: "See products",
    seeLine: "See the line",
    add: "Add",
    perks: "Free shipping over R$ 199 · 30-day returns",
  },

  head: {
    skip: "Skip to content",
    home: "home",
    navLabel: "Main",
    nav: ["How it works", "Products", "Trust", "FAQ"],
    openMenu: "Open menu",
    closeMenu: "Close menu",
    lang: "Language",
  },

  suggest: {
    text: "Prefer to read in English?",
    go: "View in English",
    close: "Dismiss suggestion",
  },

  foot: {
    top: "top",
    sig: "Sensitive science. Personal care.",
    perks: ["Free shipping over R$ 199", "30-day returns", "Secure checkout"],
    navLabel: "Footer",
    browse: "Browse",
    help: "Support",
    helpLinks: ["FAQ", "Transparency", "Talk to SkinBoost"],
    social: "Social",
    disclaimer:
      "Concept design project by Jennifer Bruno. SkinBoost is a fictional brand: the products, prices, testimonials and data on this page are for demonstration only and do not represent a real business. AI-generated images.",
    backTop: "Back to top ↑",
  },

  hero: {
    alt: "Woman by the window, behind a sheer curtain, holding the SkinBoost Comfort moisturizer.",
    eyebrow: "Sensitive science. Personal care.",
    h: ["Your skin.", "Your next step."],
    lede: "A routine that starts by understanding you.",
    ask: "What would you like to care for in your skin?",
    addPhoto: "Add photo",
    optional: "optional",
    send: "Send",
    shortcutsLabel: "Shortcuts",
    shortcuts: ["I want to start", "Simplify my routine", "Understand my skin"],
    attached: "Photo attached: {f} · you can remove it later",
    explore: "Rather explore first?",
    example: "See an example",
    seal: "Your context. Your choices.",
    cue: "Care starts here ↓",
  },

  manifesto: {
    label: "Less guessing. More clarity.",
    l1: "You don't need another routine —",
    l2a: "you need yours",
    l2b: ", because no two skins respond the same.",
    l3a: "Your habits, your time and what you've already tried",
    l3b: "come before any product.",
    alts: {
      peleA: "Close-up of skin lit by natural light.",
      peleB: "Close-up of skin on the chin, with its texture intact.",
      rotulo: "SkinBoost Comfort label on textured paper.",
      luz: "Customer applying a SkinBoost product in natural light.",
      editorial: "Editorial composition with the SkinBoost bottle.",
      mao: "Hand reaching for the SkinBoost bottle on a pedestal.",
    },
  },

  como: {
    label: "From your context to your care",
    h: ["Simple to use.", "Attentive to you."],
    lede: "You tell us. We organize it. Every pick comes with a why.",
    passos: [
      { n: "01", t: "Start with a conversation", d: "Goals, habits and what's already by your sink. A photo only if you want." },
      { n: "02", t: "Understand every pick", d: "What it does, why it's there and what was left out, with the total cost in sight." },
      { n: "03", t: "Find your rhythm", d: "A monthly check-in adjusts the next step." },
    ],
    chatLabel: "Sample conversation",
    chatSub: "sample conversation",
    chatInput: "Tell us how your skin feels…",
    s0: [
      "I want a simple routine that fits my mornings.",
      "Got it. How does your skin usually feel by the end of the day?",
      "Oily on my forehead, tight on my cheeks.",
    ],
    s0chips: ["Add photo (optional)", "Continue without photo"],
    s1intro: "For you, two steps in the morning:",
    cleanseWhy: "Cleans without breaking down the barrier",
    comfortWhy: "Hydrates and keeps skin comfortable",
    total: "Total cost",
    s1out: "The Balance serum stays out for now: your barrier needs calm first.",
    s2q: "It's been 30 days. How did your skin respond?",
    s2chips: ["Better", "About the same", "Irritated"],
    s2a: "Great. We keep the morning steps, and Balance can come in at night.",
  },

  rotina: {
    label: "Your routine",
    h: ["Three questions.", "Your own routine."],
    lede: "At the end you see what's in, what's left out and what it costs.",
    perguntas: [
      {
        id: "objetivo",
        t: "What do you want to care for first?",
        o: [
          { v: "oleosidade", t: "Oiliness and shine" },
          { v: "ressecamento", t: "Dryness and tightness" },
          { v: "marcas", t: "Marks and texture" },
          { v: "nao-sei", t: "Not sure yet" },
        ],
      },
      {
        id: "tempo",
        t: "How long can your routine take?",
        o: [
          { v: "rapido", t: "Under 2 minutes" },
          { v: "medio", t: "Up to 5 minutes" },
          { v: "tenho", t: "I have plenty of time" },
        ],
      },
      {
        id: "reacao",
        t: "Does your skin react to new products?",
        o: [
          { v: "reage", t: "Yes, easily" },
          { v: "asvezes", t: "Sometimes" },
          { v: "nao", t: "Not usually" },
        ],
      },
    ],
    back: "Back",
    reset: "Start over",
    hint: "Every routine starts with cleansing. What changes is what comes next — and whether anything does.",
    left: "What was left out",
    total: "Total",
    js: {
      count: "Question {n} of 3",
      next: "Continue",
      last: "See my routine",
      empty: "Your routine shows up here",
      done: "Your routine",
      cleanse: "The base of any routine: it preps your skin for what comes next.",
      balanceOil: "5% niacinamide goes straight at the oiliness you mentioned.",
      balanceMarks: "It's the active step of the line, made for marks and texture.",
      reactsF: "Every other day",
      reactsW: " Since your skin reacts easily, start every other day.",
      sometimesF: "Start 3× a week",
      fxTime: "with under 2 minutes, three steps won't stick.",
      fxUnsure: "without a clear goal, the serum would be a guess. We'll revisit it at your first check-in.",
      fxDry: "your goal is dryness, and this serum targets oiliness and texture.",
      comfortDry: "Goes straight at the dryness you described.",
      comfortSerum: "Closes the routine after the serum and keeps skin comfortable all day.",
      comfortTwo: "In a two-step routine, hydration is what changes your day the most.",
      fxComfort: "the routine stopped at two items to fit your time.",
      fxLine: "<b>{n}</b> was left out: {m} You save {e}.",
    },
  },

  resultados: {
    alt: "Woman applying the SkinBoost Comfort moisturizer to her face in warm late-afternoon light.",
    eyebrow: "Real skin. Real life.",
    h: ["Care changes.", "Your essence stays."],
    itens: [
      { valor: "−38", unidade: "%", rotulo: "Less oiliness" },
      { valor: "+52", unidade: "%", rotulo: "More hydration" },
      { valor: "+29", unidade: "%", rotulo: "More firmness" },
    ],
    metodologia:
      "Self-assessment study with 32 volunteers over 28 days of continuous use of the full routine. Perception reported by participants — not a clinical measurement or a promise of individual results.",
  },

  bento: {
    label: "Made for your life",
    h: ["A little science.", "A lot of you."],
    lede: "Technology to make choosing simpler. And care more your own.",
    a: {
      tag: "Context, not labels",
      t: "You're more than a skin type.",
      d: "Time, preferences and budget are part of the conversation.",
      tagsLabel: "Examples of what people tell us",
      tags: [
        "my routine is rushed",
        "I prefer few steps",
        "I want to understand what I use",
        "it has to fit my budget",
        "I want to stay consistent",
      ],
    },
    b: { tag: "Explained choices", t: "The why comes with it." },
    c: { tag: "Less, with intent", t: "Room for the essentials.", alt: "The full SkinBoost line on a green background." },
    d: { alt: "Minimalist editorial composition with the SkinBoost bottle." },
    e: { tag: "Privacy", t: "Your photo. Your call.", d: "Always optional. Remove it whenever you like." },
    f: { tag: "Continuity", t: "Care doesn't end with the first pick." },
  },

  ritual: {
    alt: "Hand receiving SkinBoost product from the pump.",
    eyebrow: "Meet the line",
    h: ["Your ritual.", "In every detail."],
    lede: "Three bottles, two minutes, no step you can't explain.",
    icones: [
      { icon: "leaf", t: "Botanical extracts" },
      { icon: "drop", t: "Plant oils" },
      { icon: "noscent", t: "Fragrance-free" },
      { icon: "vegan", t: "Vegan formula" },
    ],
  },

  produtos: {
    label: "Few products. Choices that make sense.",
    h: ["Meet your", "next step."],
    lede: "The whole line fits on a small shelf.",
    roledesc: "carousel",
    region: "SkinBoost products",
    prev: "Previous product",
    next: "Next product",
    itens: {
      cleanse: {
        funcao: "Cleanser",
        textura: "Clear gel",
        papel: "Removes what the day left behind without breaking down your skin barrier.",
        alt: "Two SkinBoost Cleanse tubes, one standing and one lying down.",
      },
      balance: {
        funcao: "Serum",
        textura: "Light fluid",
        papel: "The step that answers your goal. 5% niacinamide and panthenol.",
        alt: "SkinBoost Balance bottle next to its box.",
      },
      comfort: {
        funcao: "Moisturizer",
        textura: "Gel cream",
        papel: "Seals the routine and keeps skin comfortable throughout the day.",
        alt: "SkinBoost Comfort bottle.",
      },
    },
  },

  comparador: {
    label: "Your care, over time",
    h: ["Every skin", "has its own pace."],
    lede: "Observe, understand, adjust. The monthly check-in follows what changed — and what doesn't need to.",
    legal: "Illustrative image · results vary from person to person",
    altA: "Skin before using the routine.",
    altB: "Skin after 28 days of using the routine.",
    before: "Before",
    after: "28 days",
    range: "Compare before and after",
    drag: "Drag to compare",
  },

  depoimentos: {
    label: "People who changed their routine",
    h: ["Care is", "part of life."],
    deck: "Customer testimonials",
    rating: "Rated 5 out of 5",
    highlight: "Highlight {n}'s testimonial",
    portrait: "Portrait of {n}, a SkinBoost customer.",
    itens: [
      {
        nome: "Lucas Andrade",
        idade: 26,
        local: "São Paulo, SP",
        rotina: "Cleanse + Comfort",
        fala: "I had six products and didn't know what half of them were for. Now I have two and can explain each one.",
      },
      {
        nome: "Marina Rocha",
        idade: 29,
        local: "Recife, PE",
        rotina: "Full routine",
        fala: "It was the first time a recommendation told me what not to include — and why. That made me trust the rest.",
      },
      {
        nome: "Denise Prado",
        idade: 48,
        local: "Curitiba, PR",
        rotina: "Cleanse + Comfort",
        fala: "Three minutes at night. I've kept it up for four months, which had never happened before.",
      },
    ],
  },

  confianca: {
    label: "Clarity is care too",
    h: ["Trust isn't a seal.", "It's understanding."],
    alt: "Close-up of the SkinBoost Comfort label printed on textured paper.",
    pilares: [
      {
        icon: "flask",
        t: "What's in the product.",
        d: "Origin, composition and evidence you can access, for an informed choice.",
      },
      {
        icon: "spark",
        t: "What guides the pick.",
        d: "AI organizes and explains. The catalog and reviewed rules set the limits of each recommendation.",
      },
      {
        icon: "care",
        t: "Where the limits are.",
        d: "Skincare with context. No diagnoses, made-up formulas or promises of perfect skin.",
      },
    ],
    ficha: [
      { k: "Responsible pharmacist", v: "Dr. Helena Vasques · CRF-SP 41.882" },
      { k: "Manufacturing", v: "Vernier Cosmética Ltda · Jundiaí, Brazil" },
      { k: "Registration", v: "Notified to Anvisa (Brazil) · lookup by batch" },
      { k: "Testing", v: "Dermatologically tested · not tested on animals" },
    ],
  },

  social: {
    h: "Follow us on Instagram",
    alts: [
      "Hand reaching for the SkinBoost bottle on a pedestal.",
      "Customer applying the product in natural light.",
      "SkinBoost packaging in a clean composition.",
      "Three customers with SkinBoost products.",
      "The full SkinBoost line.",
      "SkinBoost box and bottle in the studio.",
      "Hand pressing the SkinBoost bottle pump.",
      "SkinBoost application ritual in soft light.",
    ],
  },

  duvidas: {
    label: "Let's make it clearer",
    h: ["Good questions.", "A good start."],
    faq: [
      {
        q: "Do I need to send a photo?",
        a: "No. The photo is optional and comes after you've already seen a routine. It adds to what you told us, never replaces it — and you can remove it at any time.",
      },
      {
        q: "How does SkinBoost suggest a routine?",
        a: "From what you tell us about your goal, available time and sensitivity, matched against a catalog reviewed by a pharmacist. The rules are visible: you can read all of them before deciding.",
      },
      {
        q: "Does SkinBoost diagnose skin conditions?",
        a: "No. Skincare doesn't diagnose. If what you describe goes beyond cosmetic care, we'll point you to a dermatologist — without pushing a sale along the way.",
      },
      {
        q: "Can I change my choices later?",
        a: "Yes. Every answer can be edited, and the monthly check-in exists precisely to adjust. Changing your mind is part of it.",
      },
      {
        q: "What are the delivery times and return policy?",
        a: "Orders ship within 2 business days, with free shipping over R$ 199. Your first purchase has 30 days for returns, even if the product has been opened.",
      },
    ],
  },

  fechamento: {
    alt: "Customer resting the SkinBoost Comfort bottle against her face in warm late-afternoon light.",
    eyebrow: "Care starts with you",
    h: ["Your skin.", "Your next conversation."],
    lede: "Three questions, no sign-up. You leave with a routine you can explain.",
  },
};
