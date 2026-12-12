export const EV_AD_FPS = 30;
export const EV_AD_WIDTH = 1080;
export const EV_AD_HEIGHT = 1920;
export const EV_AD_SOURCE_SECONDS = 50;
export const EV_AD_SOURCE_DURATION = EV_AD_FPS * EV_AD_SOURCE_SECONDS;
export const EV_AD_SPEED = 1.2;
export const EV_AD_DURATION_SECONDS = EV_AD_SOURCE_SECONDS / EV_AD_SPEED;
export const EV_AD_DURATION = Math.round(EV_AD_SOURCE_DURATION / EV_AD_SPEED);

export const BRAND_NAME = "VOLTIFY";
export const BRAND_TAGLINE = "Petrol to Electric. One conversion.";

export const SCENES = {
  oldCar: { from: 0, duration: 6 * EV_AD_FPS },
  problem: { from: 6 * EV_AD_FPS, duration: 7 * EV_AD_FPS },
  future: { from: 13 * EV_AD_FPS, duration: 6 * EV_AD_FPS },
  question: { from: 19 * EV_AD_FPS, duration: 6 * EV_AD_FPS },
  solution: { from: 25 * EV_AD_FPS, duration: 9 * EV_AD_FPS },
  result: { from: 34 * EV_AD_FPS, duration: 9 * EV_AD_FPS },
  brand: { from: 43 * EV_AD_FPS, duration: 7 * EV_AD_FPS },
} as const;

export const TITLES = {
  oldCar: "പഴയ കാർ അല്ലേ?",
  problem: "Petrol വില, Maintenance ചെലവ്...",
  future: "ലോകം Electric ആകുന്നു!",
  question: "നിങ്ങളുടെ കാറിനും അതാകാം!",
  solution: "Petrol to Electric. One conversion.",
  result: "നിങ്ങളുടെ പഴയ കാർ. പുതിയ യാത്ര.",
  brand: "Upgrade your car. Not your car payment.",
} as const;

export const VOICEOVER_DURATION_SECONDS = 36.68;
export const VOICEOVER_END_FRAME = Math.round(
  VOICEOVER_DURATION_SECONDS * EV_AD_FPS,
);

export const CAPTIONS: { from: number; to: number; text: string }[] = [
  { from: 0, to: 55, text: "നിങ്ങളുടെ പഴയ കാർ ഇഷ്ടമാണ്." },
  {
    from: 68,
    to: 172,
    text: "പക്ഷേ പെട്രോൾ വില കൂടുന്നു, maintenance ചെലവും കൂടി വരുന്നു.",
  },
  {
    from: 184,
    to: 242,
    text: "ഇനി ഒരു പുതിയ Electric Car വാങ്ങണോ?",
  },
  { from: 254, to: 302, text: "അതിന് ലക്ഷങ്ങൾ ചെലവാക്കണോ?" },
  { from: 314, to: 370, text: "പക്ഷേ ഒരു കാര്യം ചിന്തിച്ചിട്ടുണ്ടോ?" },
  {
    from: 382,
    to: 456,
    text: "നിങ്ങളുടെ ഇപ്പോഴുള്ള കാറിനെ തന്നെ Electric ആക്കിയാലോ?",
  },
  {
    from: 468,
    to: 734,
    text: "അതെ! പഴയ Petrol അല്ലെങ്കിൽ Diesel Engine മാറ്റി, Electric Motor-ഉം Battery-യും install ചെയ്ത് കാറിനെ EV ആക്കാം.",
  },
  {
    from: 746,
    to: 853,
    text: "പുതിയ കാർ വാങ്ങേണ്ട. ഇഷ്ടപ്പെട്ട പഴയ കാർ ഉപേക്ഷിക്കേണ്ട.",
  },
  {
    from: 863,
    to: 945,
    text: "നിങ്ങളുടെ കാറിന് ഒരു പുതിയ ജീവിതം നൽകാം.",
  },
  { from: 956, to: 1015, text: "പഴയ കാർ. പുതിയ ഭാവി." },
  {
    from: 1027,
    to: 1100,
    text: "കൂടുതൽ അറിയാൻ താഴെയുള്ള button click ചെയ്യൂ.",
  },
];

export const COLORS = {
  night: "#070b10",
  cream: "#f4efe6",
  gold: "#e2b15a",
  amber: "#ff9a3c",
  rust: "#c45a2a",
  cyan: "#3ce0ff",
  mint: "#7dffc3",
  ink: "#10161d",
};
