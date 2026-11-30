(function () {
  const $ = (id) => document.getElementById(id);
  const app = $("app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (p) => (typeof p === "string" ? { file: p, caption: "" } : p);
  const src = (s, file) => `photos/${s.slug}/${file}`;

  $("site-name").textContent = SITE.name;
  $("footer").textContent = `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`;

  // ---------- 페이지 ----------
  function home() {
    document.title = SITE.name;
    if (!SERIES.length) return `<p class="empty">아직 게시된 작업이 없습니다.</p>`;
    return `<div class="covers">${SERIES.map((s) => `
      <a class="cover" href="#/${esc(s.slug)}">
        <img src="${esc(src(s, s.cover || norm(s.photos[0]).file))}" alt="" loading="lazy">
        <span class="title">${esc(s.title)}${s.year ? `<small>${esc(s.year)}</small>` : ""}</span>
      </a>`).join("")}</div>`;
  }

  function series(s) {
    document.title = `${s.title} — ${SITE.name}`;
    const photos = s.photos.map(norm);
    return `<div class="series">
      <aside class="series-info">
        <h1>${esc(s.title)}</h1>
        ${s.year ? `<p class="year">${esc(s.year)}</p>` : ""}
        <p class="desc">${esc(s.description)}</p>
        <nav class="series-nav">${SERIES.filter((o) => o !== s)
          .map((o) => `<a href="#/${esc(o.slug)}">→ ${esc(o.title)}</a>`).join("")}</nav>
      </aside>
      <div class="grid">${photos.map((p, i) => `
        <button data-i="${i}" aria-label="${esc(p.caption || `${s.title} ${i + 1}`)}">
          <img src="${esc(src(s, p.file))}" alt="${esc(p.caption)}" loading="lazy">
        </button>`).join("")}</div>
    </div>`;
  }

  function about() {
    document.title = `About — ${SITE.name}`;
    const links = [];
    if (SITE.email) links.push(`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
    if (SITE.instagram) links.push(`<a href="https://instagram.com/${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
    return `<div class="about"><p>${esc(SITE.about)}</p>
      ${links.length ? `<div class="links">${links.join("")}</div>` : ""}</div>`;
  }

  // ---------- 라우팅 (#/, #/about, #/<slug>) ----------
  let current = null;
  function route() {
    closeLb();
    const path = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    let nav = "works";
    current = null;
    if (path === "about") { app.innerHTML = about(); nav = "about"; }
    else if (path) {
      current = SERIES.find((s) => s.slug === path);
      app.innerHTML = current ? series(current) : `<p class="empty">페이지를 찾을 수 없습니다. <a href="#/">← Works</a></p>`;
    } else app.innerHTML = home();
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === nav));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  app.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (b && current) openLb(+b.dataset.i);
  });

  // ---------- 라이트박스 ----------
  const lb = $("lightbox");
  let idx = 0;
  function show() {
    const list = current.photos.map(norm);
    const p = list[idx];
    $("lb-img").src = src(current, p.file);
    $("lb-img").alt = p.caption || "";
    $("lb-caption").textContent = p.caption || current.title;
    $("lb-count").textContent = `${idx + 1} / ${list.length}`;
  }
  function openLb(i) { idx = i; show(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  function step(d) { const n = current.photos.length; idx = (idx + d + n) % n; show(); }

  lb.querySelector(".lb-close").onclick = closeLb;
  lb.querySelector(".lb-prev").onclick = () => step(-1);
  lb.querySelector(".lb-next").onclick = () => step(1);
  $("lb-img").onclick = () => step(1);
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  route();
})();
