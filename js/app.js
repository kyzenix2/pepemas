(function () {
  const cfg = window.PEPEMAS_CONFIG || {};
  const ca = (cfg.CONTRACT_ADDRESS || "").trim();
  const hasCa = ca.length > 0;

  // Bind CA displays
  const caDisplay = document.getElementById("ca-display");
  const specCa = document.getElementById("spec-ca");
  const copyBtn = document.getElementById("copy-ca-btn");
  const copyLabel = document.getElementById("copy-ca-label");

  if (caDisplay) caDisplay.textContent = hasCa ? ca : "CA: TBA — Launching on Ethereum";
  if (specCa) specCa.textContent = hasCa ? ca : "TBA";

  if (copyBtn && copyLabel) {
    if (!hasCa) {
      copyLabel.textContent = "TBA";
      copyBtn.setAttribute("aria-disabled", "true");
      copyBtn.addEventListener("click", () => {
        copyLabel.textContent = "SOON ON ETH";
        setTimeout(() => { copyLabel.textContent = "TBA"; }, 1600);
      });
    } else {
      copyLabel.textContent = "COPY CA";
      copyBtn.removeAttribute("aria-disabled");
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(ca);
          copyLabel.textContent = "COPIED";
          setTimeout(() => { copyLabel.textContent = "COPY CA"; }, 1800);
        } catch {
          copyLabel.textContent = "COPY CA";
        }
      });
    }
  }

  // Bind social & market links (strictly hidden when empty)
  const linkMap = [
    ["nav-x", cfg.X_URL],
    ["nav-tg", cfg.TELEGRAM_URL],
    ["hero-x", cfg.X_URL],
    ["hero-tg", cfg.TELEGRAM_URL],
    ["hero-uniswap", cfg.UNISWAP_URL],
    ["hero-dex", cfg.DEXSCREENER_URL],
    ["hero-etherscan", cfg.ETHERSCAN_URL],
    ["footer-x", cfg.X_URL],
    ["footer-tg", cfg.TELEGRAM_URL],
  ];

  linkMap.forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const clean = (url || "").trim();
    if (!clean) {
      el.hidden = true;
    } else {
      el.hidden = false;
      el.setAttribute("href", clean);
    }
  });

  // Christmas 2026 Countdown (Dec 25, 2026 00:00:00 UTC)
  const target = Date.UTC(2026, 11, 25, 0, 0, 0);
  const dEl = document.getElementById("cd-days");
  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-mins");
  const sEl = document.getElementById("cd-secs");

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    if (dEl) dEl.textContent = String(days).padStart(2, "0");
    if (hEl) hEl.textContent = String(hours).padStart(2, "0");
    if (mEl) mEl.textContent = String(mins).padStart(2, "0");
    if (sEl) sEl.textContent = String(secs).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);

  // Subtle 3D Mouse Parallax on Hero Frame
  const heroFrame = document.getElementById("hero-frame");
  if (heroFrame && window.matchMedia("(pointer: fine)").matches) {
    heroFrame.addEventListener("mousemove", (e) => {
      const r = heroFrame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroFrame.style.transform = "rotateY(" + (x * 9).toFixed(2) + "deg) rotateX(" + (-y * 9).toFixed(2) + "deg)";
    });
    heroFrame.addEventListener("mouseleave", () => {
      heroFrame.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // Snow + Sparkle Burst Canvas
  const canvas = document.getElementById("fx-canvas");
  let rallyMode = false;
  const bursts = [];

  function spawnBurst(cx, cy) {
    const colors = ["#4ade80", "#facc15", "#fb7185", "#38bdf8", "#ffffff"];
    for (let i = 0; i < 34; i++) {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.25;
      const speed = 2.2 + Math.random() * 5.2;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 2.2 + Math.random() * 3,
        color: colors[i % colors.length],
        life: 1,
      });
    }
  }

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const flakes = [];
    const COUNT = 64;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.7,
        vy: Math.random() * 0.8 + 0.3,
        vx: (Math.random() - 0.5) * 0.4,
        a: Math.random() * 0.55 + 0.2,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const mult = rallyMode ? 2.4 : 1;
      for (const f of flakes) {
        f.y += f.vy * mult;
        f.x += f.vx * mult;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x > w + 6) f.x = -6;
        if (f.x < -6) f.x = w + 6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = rallyMode ? "rgba(134, 239, 172," + Math.min(0.85, f.a + 0.2) + ")" : "rgba(226, 232, 240," + f.a + ")";
        ctx.fill();
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.12;
        b.life -= 0.022;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.size, b.size);
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Santa Rally Mode Toggle
  const rallyBtns = document.querySelectorAll("[data-rally-toggle]");
  function setRally(next) {
    rallyMode = next;
    document.body.classList.toggle("rally-mode", rallyMode);
    rallyBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(rallyMode));
      const lbl = btn.querySelector("span");
      if (lbl) lbl.textContent = rallyMode ? "Santa Rally: ON" : "Santa Rally Mode";
    });
    if (rallyMode) {
      spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.28);
    }
  }
  rallyBtns.forEach((btn) => {
    btn.addEventListener("click", () => setRally(!rallyMode));
  });

  // Interactive Gift Vault
  const gifts = [
    {
      title: "The God Candle Wish",
      body: "Forget socks and coal. Pepe's only Christmas list item is one towering emerald candle lighting up the December timeline.",
      tag: "UNWRAPPED • GIFT 01",
    },
    {
      title: "Ugly Sweater Conviction",
      body: "Holiday knit zipped, string-light scarf plugged in, candy cane locked. Pure meme energy with zero overcomplicated gimmicks.",
      tag: "UNWRAPPED • GIFT 02",
    },
    {
      title: "Ethereum Sleigh Pass",
      body: "Pepe belongs on Ethereum. $PEPEMAS brings festive frog culture straight to ERC-20 mainnet for the 2026 holiday season.",
      tag: "UNWRAPPED • GIFT 03",
    },
  ];

  const giftCards = document.querySelectorAll(".gift-card");
  function unwrapCard(card, idx, ev) {
    if (card.classList.contains("unwrapped")) return;
    card.classList.add("unwrapped");
    const data = gifts[idx];
    const badge = card.querySelector(".gift-badge");
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    const cta = card.querySelector(".gift-cta");
    if (badge) badge.textContent = data.tag;
    if (h3) h3.textContent = data.title;
    if (p) p.textContent = data.body;
    if (cta) cta.textContent = "FESTIVE PERK REVEALED";
    if (ev && ev.clientX) {
      spawnBurst(ev.clientX, ev.clientY);
    } else {
      const r = card.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2);
    }
  }

  giftCards.forEach((card, idx) => {
    card.addEventListener("click", (ev) => unwrapCard(card, idx, ev));
  });

  const unwrapAllBtn = document.getElementById("unwrap-all-btn");
  if (unwrapAllBtn) {
    unwrapAllBtn.addEventListener("click", () => {
      giftCards.forEach((card, idx) => unwrapCard(card, idx));
      setRally(true);
    });
  }
})();
