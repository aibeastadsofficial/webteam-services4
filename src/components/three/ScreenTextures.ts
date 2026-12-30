import * as THREE from "three";

export type ScreenKind =
  | "hero"
  | "web"
  | "seo"
  | "app"
  | "mobile"
  | "ecommerce"
  | "ai-video"
  | "software"
  | "marketing";

export function createWidescreenWebsiteTexture(
  kind: ScreenKind
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const isLight = kind === "web" || kind === "ecommerce";

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  if (isLight) {
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.6, "#F5F5F5");
    grad.addColorStop(1, "#FFE6D8");
  } else {
    grad.addColorStop(0, "#080808");
    grad.addColorStop(0.6, "#121212");
    grad.addColorStop(1, "#2A0C00");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Orange radial glow
  const orb = ctx.createRadialGradient(840, 520, 20, 840, 520, 360);
  orb.addColorStop(
    0,
    isLight ? "rgba(255, 81, 0, 0.25)" : "rgba(255, 81, 0, 0.52)"
  );
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 1024, 640);

  // Top browser chrome
  ctx.fillStyle = isLight ? "rgba(8,8,8,0.04)" : "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 0, 1024, 54);
  ctx.strokeStyle = isLight ? "rgba(8,8,8,0.08)" : "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 54);
  ctx.lineTo(1024, 54);
  ctx.stroke();

  ["#FF5100", "#FF7020", isLight ? "#A1A1A1" : "rgba(255,255,255,0.35)"].forEach(
    (col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(34 + i * 22, 27, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  );

  // URL bar
  ctx.fillStyle = isLight ? "rgba(255,255,255,0.85)" : "rgba(8,8,8,0.75)";
  roundRect(ctx, 130, 12, 340, 30, 15);
  ctx.fill();
  ctx.fillStyle = isLight ? "#080808" : "#A1A1A1";
  ctx.font = "500 13px Inter, sans-serif";
  ctx.fillText("webteamservices.com  ·  IT & Software", 150, 32);

  // Brand
  ctx.fillStyle = isLight ? "#080808" : "#FFFFFF";
  ctx.font = "700 17px Space Grotesk, Inter, sans-serif";
  ctx.fillText("WEBTEAMSERVICES", 56, 104);

  // Badge
  ctx.fillStyle = isLight ? "rgba(255,81,0,0.12)" : "rgba(255,81,0,0.22)";
  roundRect(ctx, 56, 126, 290, 32, 16);
  ctx.fill();
  ctx.fillStyle = "#FF5100";
  ctx.font = "600 13px Inter, sans-serif";
  const badgeMap: Record<ScreenKind, string> = {
    hero: "IT & SOFTWARE ENGINEERING",
    web: "WEB DEVELOPMENT PLATFORM",
    seo: "TECHNICAL SEO & ANALYTICS",
    app: "MOBILE & CLOUD APPLICATION",
    mobile: "ANDROID & IOS APPS",
    ecommerce: "E-COMMERCE STOREFRONT",
    "ai-video": "CREATIVE MEDIA STUDIO",
    software: "ENTERPRISE SOFTWARE",
    marketing: "DIGITAL GROWTH ENGINE",
  };
  ctx.fillText(badgeMap[kind], 74, 147);

  // Headline
  ctx.fillStyle = isLight ? "#080808" : "#FFFFFF";
  ctx.font = "600 44px Space Grotesk, Inter, sans-serif";
  const titles: Record<ScreenKind, [string, string]> = {
    hero: ["Technology that", "drives growth."],
    web: ["Websites Built", "for Performance."],
    seo: ["Search Authority.", "Organic Reach."],
    app: ["Mobile & Web", "Applications."],
    mobile: ["Android & iOS", "Experiences."],
    ecommerce: ["Digital Commerce", "Ready to Scale."],
    "ai-video": ["Intelligent", "Visual Stories."],
    software: ["Custom Systems", "Built to Scale."],
    marketing: ["Campaigns That", "Convert Leads."],
  };
  ctx.fillText(titles[kind][0], 56, 218);
  ctx.fillStyle = "#FF5100";
  ctx.fillText(titles[kind][1], 56, 268);

  // Subtitle
  ctx.fillStyle = isLight ? "rgba(8,8,8,0.68)" : "#A1A1A1";
  ctx.font = "400 16px Inter, sans-serif";
  ctx.fillText("Web · Mobile Apps · E-Commerce · SEO · Digital Marketing", 56, 308);

  // Right-side modular dashboard block
  ctx.fillStyle = isLight ? "rgba(8,8,8,0.04)" : "rgba(255,255,255,0.05)";
  roundRect(ctx, 560, 96, 412, 262, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,81,0,0.38)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (kind === "seo" || kind === "marketing") {
    const bars = [72, 108, 96, 142, 174, 202];
    bars.forEach((h, i) => {
      const g = ctx.createLinearGradient(0, 326 - h, 0, 326);
      g.addColorStop(0, "#FF7020");
      g.addColorStop(1, "#FF5100");
      ctx.fillStyle = g;
      roundRect(ctx, 594 + i * 58, 326 - h, 36, h, 10);
      ctx.fill();
    });
  } else {
    ctx.fillStyle = "rgba(255,81,0,0.22)";
    roundRect(ctx, 588, 126, 172, 92, 16);
    ctx.fill();
    ctx.fillStyle = isLight ? "rgba(8,8,8,0.07)" : "rgba(255,255,255,0.08)";
    roundRect(ctx, 774, 126, 170, 92, 16);
    ctx.fill();
    ctx.fillStyle = isLight ? "rgba(8,8,8,0.05)" : "rgba(255,255,255,0.06)";
    roundRect(ctx, 588, 234, 356, 98, 16);
    ctx.fill();

    ctx.fillStyle = isLight ? "#080808" : "#FFFFFF";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText("Next.js + 3D", 608, 172);
    ctx.fillText("Cloud & APIs", 794, 172);
    ctx.fillStyle = "#FF7020";
    ctx.fillText("System Status: Production Ready", 608, 288);
  }

  // Bottom 3 service modules
  const cards = [
    { label: "01 · Web Platforms", sub: "Next.js · TypeScript · CMS" },
    { label: "02 · Mobile & Commerce", sub: "Flutter · React Native · Stores" },
    { label: "03 · SEO & Growth", sub: "Search · Meta & Google Ads" },
  ];
  cards.forEach((c, idx) => {
    const x = 56 + idx * 310;
    ctx.fillStyle = isLight ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.05)";
    roundRect(ctx, x, 408, 292, 138, 20);
    ctx.fill();
    ctx.strokeStyle = isLight ? "rgba(8,8,8,0.08)" : "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "#FF5100";
    ctx.font = "600 15px Inter, sans-serif";
    ctx.fillText(c.label, x + 22, 460);

    ctx.fillStyle = isLight ? "rgba(8,8,8,0.72)" : "#A1A1A1";
    ctx.font = "400 14px Inter, sans-serif";
    ctx.fillText(c.sub, x + 22, 496);
  });

  ctx.fillStyle = isLight ? "rgba(8,8,8,0.58)" : "#A1A1A1";
  ctx.font = "500 14px Inter, sans-serif";
  ctx.fillText(
    "WEBTEAMSERVICES  ·  Building Digital Experiences That Drive Growth.",
    56,
    598
  );

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createScreenTexture(kind: ScreenKind): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  grad.addColorStop(0, "#080808");
  grad.addColorStop(0.55, "#141414");
  grad.addColorStop(1, "#2A0B00");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  const orb = ctx.createRadialGradient(580, 220, 20, 580, 220, 340);
  orb.addColorStop(0, "rgba(255, 81, 0, 0.45)");
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 768, 1024);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px Space Grotesk, Inter, sans-serif";
  ctx.fillText("WEBTEAMSERVICES", 56, 86);

  ctx.fillStyle = "rgba(255,81,0,0.2)";
  roundRect(ctx, 56, 126, 290, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#FF7020";
  ctx.font = "600 17px Inter, sans-serif";
  const badgeMap: Record<ScreenKind, string> = {
    hero: "MOBILE APP SUITE",
    web: "WEB ARCHITECTURE",
    seo: "SEO VISIBILITY",
    app: "FLUTTER · REACT NATIVE",
    mobile: "IOS & ANDROID APPS",
    ecommerce: "SHOPPING APP",
    "ai-video": "AI MEDIA",
    software: "CLOUD SAAS",
    marketing: "GROWTH ENGINE",
  };
  ctx.fillText(badgeMap[kind], 80, 153);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 52px Space Grotesk, Inter, sans-serif";
  const titles: Record<ScreenKind, [string, string]> = {
    hero: ["Connected", "Mobile App."],
    web: ["Websites That", "Drive Growth."],
    seo: ["Search", "Visibility."],
    app: ["Android & iOS", "Experiences."],
    mobile: ["Fluid Native", "Interfaces."],
    ecommerce: ["Seamless", "Storefronts."],
    "ai-video": ["AI Video", "Production."],
    software: ["Software Built", "Around You."],
    marketing: ["Turn Attention", "Into Leads."],
  };
  ctx.fillText(titles[kind][0], 56, 248);
  ctx.fillStyle = "#FF7020";
  ctx.fillText(titles[kind][1], 56, 314);

  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  roundRect(ctx, 56, 380, 656, 360, 32);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,81,0,0.38)";
  ctx.lineWidth = 2;
  ctx.stroke();

  if (kind === "seo" || kind === "marketing") {
    const heights = [110, 155, 140, 200, 245, 285];
    heights.forEach((h, i) => {
      const barGrad = ctx.createLinearGradient(0, 690 - h, 0, 690);
      barGrad.addColorStop(0, "#FF7020");
      barGrad.addColorStop(1, "#FF5100");
      ctx.fillStyle = barGrad;
      roundRect(ctx, 108 + i * 94, 690 - h, 56, h, 14);
      ctx.fill();
    });
  } else {
    ctx.fillStyle = "rgba(255,81,0,0.28)";
    roundRect(ctx, 92, 420, 280, 128, 22);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    roundRect(ctx, 396, 420, 280, 128, 22);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    roundRect(ctx, 92, 574, 584, 126, 22);
    ctx.fill();
  }

  ctx.fillStyle = "#A1A1A1";
  ctx.font = "500 20px Inter, sans-serif";
  ctx.fillText("Your Vision. Our Technology.", 56, 840);
  ctx.fillStyle = "#FF7020";
  ctx.fillText("WEBTEAMSERVICES · Global Delivery", 56, 886);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
