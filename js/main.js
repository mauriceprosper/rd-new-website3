/* ==========================================================
   Royal Dainties Decorations — Main Script
   ========================================================== */

/* Folder that holds the event videos (relative to the HTML pages). */
const VIDEO_PATH = "assets/";
const POSTER_PATH = "images/posters/";
const vid = f => VIDEO_PATH + encodeURIComponent(f.src);

/* Every film. "src" is the exact video file name in the assets folder,
   "file" is the matching cover image in images/posters. */
const FILMS = [
  { file: "ROYAL_CIVIL_EVENT_2", src: "ROYAL CIVIL EVENT 2.mp4",                      title: "Royal Civil Ceremony",          cat: "weddings",     tag: "Wedding" },
  { file: "AKS_Wedding_Engagement_at_Civic_Center_1", src: "AKS Wedding Engagement at Civic Center.mp4", title: "AKS Engagement, Civic Centre",  cat: "weddings",     tag: "Engagement" },
  { file: "Oluwaseyi__Oluwatosin_Wedding_Party", src: "Oluwaseyi & Oluwatosin Wedding Party.mp4",      title: "Oluwaseyi & Oluwatosin",        cat: "weddings",     tag: "Wedding" },
  { file: "Shayo__Rogba_Wedding_Party", src: "Shayo & Rogba Wedding Party.mp4",               title: "Shayo & Rogba",                 cat: "weddings",     tag: "Wedding" },
  { file: "ROYAL_DENTIES_PROPOSAL", src: "ROYAL DENTIES PROPOSAL.mp4",                   title: "The Proposal",                  cat: "weddings",     tag: "Proposal" },
  { file: "OLASSS_70th_Anniversary_Reunion", src: "OLASSS 70th Anniversary Reunion.mp4",          title: "OLASSS 70th Anniversary",       cat: "celebrations", tag: "Reunion" },
  { file: "Shola_Ojelabi_70th_Birthday_Party", src: "Shola Ojelabi 70th Birthday Party.mp4",        title: "Shola Ojelabi at 70",           cat: "celebrations", tag: "Birthday" },
  { file: "MRS_ADESANYA_C_1", src: "MRS ADESANYA C.mp4",                         title: "Mrs Adesanya Celebration",      cat: "celebrations", tag: "Celebration" },
  { file: "ROYAL_DENTIES_ECOWAS", src: "ROYAL DENTIES ECOWAS.mp4",                     title: "ECOWAS Event",                  cat: "corporate",    tag: "Corporate" },
  { file: "ROYAL_DENTIES_MUTUAL", src: "ROYAL DENTIES MUTUAL.mp4",                     title: "Mutual Corporate Event",        cat: "corporate",    tag: "Corporate" },
  { file: "ROYAL_SAFETY", src: "ROYAL SAFETY.mp4",                             title: "Corporate Showcase",            cat: "corporate",    tag: "Corporate" },
  { file: "ROYAL_COLISEUM", src: "ROYAL COLISEUM.mp4",                           title: "Coliseum Transformation",       cat: "styling",      tag: "Styling" },
  { file: "ROYAL_COLONADE", src: "ROYAL COLONADE.mp4",                           title: "Colonnade Styling",             cat: "styling",      tag: "Styling" },
  { file: "ROYAL_D", src: "ROYAL D.mp4",                                  title: "Signature Setup",               cat: "styling",      tag: "Styling" },
  { file: "ROYAL_DENTIES_N", src: "ROYAL DENTIES N.mp4",                          title: "Royal Evening",                 cat: "styling",      tag: "Styling" },
  { file: "ROYAL_SOLO", src: "ROYAL SOLO.mp4",                               title: "Solo Showcase",                 cat: "styling",      tag: "Showreel" },
  { file: "ROYAL_ACTION_BEAT_1", src: "ROYAL ACTION BEAT.mp4",                      title: "Action Beat Reel",              cat: "styling",      tag: "Showreel" },
];

/* Instagram reels (shortcodes) */
const IG_REELS = ["CvhRGiytf1Q", "DfHmCXeRuRp", "DUViBNAjP_h", "Cyu_Y1ys3U7", "CwAGIDzMvdt", "Cv6s0Z5ueLp"];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia("(hover: none)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Preloader ---------- */
window.addEventListener("load", () => setTimeout(() => $(".preloader")?.classList.add("done"), 350));
setTimeout(() => $(".preloader")?.classList.add("done"), 3500); // safety net

/* ---------- Nav: scrolled / hide on scroll down / mobile ---------- */
(() => {
  const nav = $(".nav"); if (!nav) return;
  let last = 0;
  const progress = $(".progress"), toTop = $(".to-top");
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 40);
    nav.classList.toggle("hidden", y > last && y > 500 && !nav.classList.contains("open"));
    last = y;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    toTop?.classList.toggle("show", y > 800);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $(".nav__toggle")?.addEventListener("click", () => {
    nav.classList.toggle("open");
    document.body.classList.toggle("no-scroll", nav.classList.contains("open"));
  });
  $$(".nav__links a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); document.body.classList.remove("no-scroll"); }));
  toTop?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  const page = location.pathname.split("/").pop() || "index.html";
  $$(".nav__links a").forEach(a => { if (a.getAttribute("href") === page) a.classList.add("active"); });
})();

/* ---------- Custom cursor ---------- */
(() => {
  if (isTouch) return;
  const dot = $(".cursor-dot"), ring = $(".cursor-ring"); if (!dot) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; document.body.classList.add("has-cursor"); dot.style.transform = `translate(${mx}px,${my}px)`; });
  document.addEventListener("mouseleave", () => document.body.classList.remove("has-cursor"));
  (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e => ring.classList.toggle("hover", !!e.target.closest("a, button, .tile, .pf-item, .reel, .svc-card, .feature-film")));
})();

/* ---------- Scroll reveal ---------- */
function observeReveals(root = document) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: .14, rootMargin: "0px 0px -60px 0px" });
  $$("[data-reveal], .process", root).forEach(el => io.observe(el));
  // stagger children
  $$("[data-stagger]", root).forEach(group => $$("[data-reveal]", group).forEach((el, i) => el.style.setProperty("--d", `${i * .12}s`)));
}

/* ---------- Parallax ---------- */
function initParallax() {
  const els = $$("[data-parallax]"); if (!els.length || reduceMotion) return;
  let ticking = false;
  const run = () => {
    els.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const speed = parseFloat(el.dataset.parallax) || .2;
      const offset = (r.top + r.height / 2 - innerHeight / 2) * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(run); ticking = true; } }, { passive: true });
  run();
}

/* ---------- Counters ---------- */
function initCounters() {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const start = performance.now(), dur = 1800;
    const step = t => {
      const p = Math.min((t - start) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * e) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step); io.unobserve(el);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => io.observe(el));
}

/* ---------- Word-by-word lighting (philosophy quote) ---------- */
function initWordLight() {
  const q = $("[data-words]"); if (!q) return;
  const words = $$(".word", q);
  const run = () => {
    const r = q.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * .85 - r.top) / (r.height + innerHeight * .4), 0), 1);
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("lit", i < n));
  };
  addEventListener("scroll", run, { passive: true }); run();
}

/* ---------- Hero video controls ---------- */
(() => {
  const v = $(".hero__video"); if (!v) return;
  v.muted = true; v.play().catch(() => {});
  // pause hero video when scrolled out of view to free bandwidth for the rest of the page
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { if (!v.dataset.userPaused) v.play().catch(() => {}); }
    else v.pause();
  }, { threshold: .05 }).observe(v);
  const playBtn = $("[data-hero-play]"), muteBtn = $("[data-hero-mute]");
  playBtn?.addEventListener("click", () => {
    if (v.paused) { delete v.dataset.userPaused; v.play(); playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>'; }
    else { v.dataset.userPaused = 1; v.pause(); playBtn.innerHTML = '<i class="fa-solid fa-play"></i>'; }
  });
  muteBtn?.addEventListener("click", () => {
    v.muted = !v.muted;
    muteBtn.innerHTML = v.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
  });
})();

/* ---------- Reels carousel (auto-advance every 4s, muted autoplay) ---------- */
function initReels() {
  const wrap = $(".reels"), track = $(".reels__track"); if (!track) return;
  const limit = +track.dataset.limit || FILMS.length;
  const list = FILMS.slice(0, limit);
  track.innerHTML = list.map((f, i) => `
    <article class="reel" data-i="${i}">
      <video muted loop playsinline preload="none" poster="${POSTER_PATH}${f.file}.jpg" data-src="${vid(f)}"></video>
      <div class="reel__top">
        <span class="reel__tag">${f.tag}</span>
        <div class="reel__btns">
          <button class="reel__mute" aria-label="Toggle sound"><i class="fa-solid fa-volume-xmark"></i></button>
          <button class="reel__expand" aria-label="Open full screen"><i class="fa-solid fa-expand"></i></button>
        </div>
      </div>
      <div class="reel__info"><h4>${f.title}</h4><span><i class="fa-solid fa-crown"></i> Royal Dainties</span></div>
      <div class="reel__bar"><i></i></div>
    </article>`).join("");

  const reels = $$(".reel", track), dots = $(".reels__dots");
  if (dots) dots.innerHTML = reels.map((_, i) => `<button aria-label="Reel ${i + 1}"></button>`).join("");
  const dotBtns = dots ? $$("button", dots) : [];
  let idx = 0, timer = null, paused = false, hover = false;

  // play videos that are in view, pause others (keeps bandwidth sane)
  const vio = new IntersectionObserver(entries => entries.forEach(en => {
    const v = $("video", en.target);
    if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: .35 });
  reels.forEach(r => vio.observe(r));

  const setActive = i => {
    idx = (i + reels.length) % reels.length;
    reels.forEach((r, k) => { r.classList.toggle("active", k === idx); const b = $(".reel__bar i", r); b.style.animation = "none"; b.offsetWidth; b.style.animation = ""; });
    dotBtns.forEach((d, k) => d.classList.toggle("on", k === idx));
  };
  const goTo = i => {
    setActive(i);
    const r = reels[idx];
    track.scrollTo({ left: r.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: "smooth" });
  };
  const tick = () => { if (!paused && !hover) goTo(idx + 1); };
  const restart = () => { clearInterval(timer); timer = setInterval(tick, 4000); };

  $("[data-reel-next]")?.addEventListener("click", () => { goTo(idx + 1); restart(); });
  $("[data-reel-prev]")?.addEventListener("click", () => { goTo(idx - 1); restart(); });
  const pb = $("[data-reel-pause]");
  pb?.addEventListener("click", () => {
    paused = !paused; wrap.classList.toggle("paused", paused); pb.classList.toggle("is-paused", paused);
    pb.innerHTML = paused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
  });
  dotBtns.forEach((d, i) => d.addEventListener("click", () => { goTo(i); restart(); }));
  track.addEventListener("mouseenter", () => { hover = true; wrap.classList.add("paused"); });
  track.addEventListener("mouseleave", () => { hover = false; if (!paused) wrap.classList.remove("paused"); });

  // mute toggles: only one reel can have sound at a time
  reels.forEach((r, i) => {
    $(".reel__mute", r).addEventListener("click", e => {
      e.stopPropagation();
      const v = $("video", r), turnOn = v.muted;
      reels.forEach(o => { $("video", o).muted = true; $(".reel__mute", o).innerHTML = '<i class="fa-solid fa-volume-xmark"></i>'; });
      if (turnOn) { if (!v.src) v.src = v.dataset.src; v.muted = false; v.play().catch(() => {}); $(".reel__mute", r).innerHTML = '<i class="fa-solid fa-volume-high"></i>'; }
    });
    $(".reel__expand", r).addEventListener("click", e => { e.stopPropagation(); openLightbox(list.map(filmItem), i); });
    r.addEventListener("click", () => { goTo(i); restart(); });
  });

  // drag to scroll (desktop)
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; track.classList.add("dragging"); } track.scrollLeft = sl - dx; });
  addEventListener("pointerup", () => { if (!down) return; down = false; track.classList.remove("dragging"); if (moved) restart(); });
  track.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

  // start only when section is visible
  new IntersectionObserver(([en]) => { if (en.isIntersecting) restart(); else clearInterval(timer); }, { threshold: .2 }).observe(wrap);
  setActive(0);
}

/* ---------- Instagram embeds ---------- */
function initInstagram() {
  const t = $(".ig-track"); if (!t) return;
  t.innerHTML = IG_REELS.map(code => `
    <div class="ig-card" data-reveal="up">
      <div class="ig-card__ph"><i class="fa-brands fa-instagram"></i></div>
      <iframe loading="lazy" src="https://www.instagram.com/reel/${code}/embed/" title="Royal Dainties on Instagram" allowtransparency="true" allow="autoplay; encrypted-media; picture-in-picture"></iframe>
    </div>`).join("");
}

/* ---------- Lightbox ---------- */
const filmItem = f => ({ type: "video", src: vid(f), poster: POSTER_PATH + f.file + ".jpg", cap: f.title });
let lbItems = [], lbIdx = 0;
function openLightbox(items, i) {
  const lb = $(".lightbox"); if (!lb) return;
  lbItems = items; lbIdx = i; renderLightbox();
  lb.classList.add("open"); document.body.classList.add("no-scroll");
  $$(".reel video").forEach(v => v.pause());
}
function renderLightbox() {
  const it = lbItems[lbIdx], stage = $(".lightbox__stage");
  stage.innerHTML = it.type === "video"
    ? `<video src="${it.src}" poster="${it.poster || ""}" controls autoplay playsinline></video>`
    : `<img src="${it.src}" alt="${it.cap || ""}">`;
  $(".lightbox__cap").textContent = it.cap || "";
}
function closeLightbox() {
  const lb = $(".lightbox"); lb.classList.remove("open"); document.body.classList.remove("no-scroll");
  setTimeout(() => { $(".lightbox__stage").innerHTML = ""; }, 400);
}
(() => {
  const lb = $(".lightbox"); if (!lb) return;
  $(".lb-close", lb).addEventListener("click", closeLightbox);
  $(".lb-prev", lb).addEventListener("click", () => { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; renderLightbox(); });
  $(".lb-next", lb).addEventListener("click", () => { lbIdx = (lbIdx + 1) % lbItems.length; renderLightbox(); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") $(".lb-next", lb).click();
    if (e.key === "ArrowLeft") $(".lb-prev", lb).click();
  });
})();

/* Image galleries (home mosaic + any [data-gallery]) */
function initGalleries() {
  $$("[data-gallery]").forEach(g => {
    const tiles = $$("[data-full]", g);
    tiles.forEach((t, i) => t.addEventListener("click", () => {
      const visible = tiles.filter(x => !x.classList.contains("hide"));
      const items = visible.map(x => x.dataset.type === "video"
        ? { type: "video", src: x.dataset.full, poster: x.dataset.poster, cap: x.dataset.cap }
        : { type: "img", src: x.dataset.full, cap: x.dataset.cap });
      openLightbox(items, visible.indexOf(t));
    }));
  });
}

/* ---------- Portfolio: build film items + filters ---------- */
function initPortfolio() {
  const grid = $(".pf-grid"); if (!grid) return;
  // append film tiles
  grid.insertAdjacentHTML("beforeend", FILMS.map(f => `
    <div class="pf-item" data-cat="${f.cat} films" data-type="video" data-full="${vid(f)}" data-poster="${POSTER_PATH}${f.file}.jpg" data-cap="${f.title}">
      <video muted loop playsinline preload="none" poster="${POSTER_PATH}${f.file}.jpg" data-src="${vid(f)}"></video>
      <span class="pf-item__play"><i class="fa-solid fa-play"></i></span>
      <div class="pf-item__cap"><small>${f.tag} &middot; Film</small><h5>${f.title}</h5></div>
    </div>`).join(""));
  // hover-preview films
  $$(".pf-item video").forEach(v => {
    const item = v.closest(".pf-item");
    item.addEventListener("mouseenter", () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); });
    item.addEventListener("mouseleave", () => v.pause());
  });
  const items = $$(".pf-item", grid);
  $$(".filter").forEach(btn => btn.addEventListener("click", () => {
    $$(".filter").forEach(b => b.classList.remove("on")); btn.classList.add("on");
    const f = btn.dataset.filter;
    items.forEach(it => {
      const show = f === "all" || it.dataset.cat.split(" ").includes(f);
      it.classList.toggle("hide", !show);
      if (show) { it.classList.remove("anim-in"); void it.offsetWidth; it.classList.add("anim-in"); }
    });
  }));
  const hash = location.hash.replace("#", "");
  if (hash) $(`.filter[data-filter="${hash}"]`)?.click();
}

/* ---------- Services page: floating preview on row hover ---------- */
function initRowPreview() {
  const prev = $(".svc-row__preview"); if (!prev || isTouch) return;
  const img = $("img", prev);
  let x = 0, y = 0, cx = 0, cy = 0;
  $$(".svc-row").forEach(row => {
    row.addEventListener("mouseenter", () => { img.src = row.dataset.img; prev.classList.add("show"); });
    row.addEventListener("mouseleave", () => prev.classList.remove("show"));
  });
  addEventListener("mousemove", e => { x = e.clientX + 30; y = e.clientY - 100; });
  (function loop() { cx += (x - cx) * .12; cy += (y - cy) * .12; prev.style.left = cx + "px"; prev.style.top = cy + "px"; requestAnimationFrame(loop); })();
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (isTouch) return;
  $$("[data-magnetic]").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

/* ---------- 3D tilt cards ---------- */
function initTilt() {
  if (isTouch) return;
  $$("[data-tilt]").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(1000px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-8px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

/* ---------- FAQ ---------- */
function initFaq() {
  $$(".faq__item").forEach(item => {
    $(".faq__q", item).addEventListener("click", () => {
      const open = item.classList.toggle("open"), a = $(".faq__a", item);
      a.style.maxHeight = open ? a.scrollHeight + "px" : 0;
    });
  });
}

/* ---------- Contact form -> email ---------- */
function initForm() {
  const form = $("#enquiry"); if (!form) return;
  $$("select", form).forEach(s => s.addEventListener("change", () => s.classList.toggle("filled", !!s.value)));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nEvent type: ${d.type || "-"}\nEvent date: ${d.date || "-"}\nGuests: ${d.guests || "-"}\n\n${d.message}`;
    location.href = `mailto:hello@royaldaintiesdecoration.com?subject=${encodeURIComponent("Event enquiry - " + (d.type || "Royal Dainties"))}&body=${encodeURIComponent(body)}`;
    $(".form__note").innerHTML = '<i class="fa-solid fa-circle-check"></i> Your email app is opening with your enquiry ready to send.';
  });
}

/* ---------- Year ---------- */
$$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
$$("[data-since]").forEach(el => el.dataset.count = new Date().getFullYear() - 2000);

/* ---------- Boot ---------- */
initReels();
initInstagram();
initPortfolio();
observeReveals();
initParallax();
initCounters();
initWordLight();
initGalleries();
initRowPreview();
initMagnetic();
initTilt();
initFaq();
initForm();
