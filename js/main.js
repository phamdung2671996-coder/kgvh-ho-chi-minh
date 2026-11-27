(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const has = (v) => typeof v === "string" && v.trim() !== "";
  const ph = (label) => `<div class="ph">${esc(label)}<br>(bổ sung trong js/data.js)</div>`;
  const phText = (label) => `<span class="ph-text">[${esc(label)}]</span>`;

  /* ---------- THÔNG TIN CHUNG ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => {
    el.textContent = SITE[el.dataset.site] || "";
  });
  const heroDesc = $("#heroDesc");
  const moTa = (Array.isArray(SITE.moTa) ? SITE.moTa : [SITE.moTa]).filter(has);
  if (moTa.length) heroDesc.innerHTML = moTa.map((t) => `<span class="hero__line">${esc(t)}</span>`).join("");
  else { heroDesc.textContent = "[Câu giới thiệu – bổ sung trong js/data.js]"; heroDesc.classList.add("empty"); }
  /* Tiêu đề trang đầu luôn nằm trên 1 dòng: tự co cỡ chữ cho vừa khung */
  const title = $(".hero__title");
  const fitTitle = () => {
    title.style.fontSize = "";
    const max = parseFloat(getComputedStyle(title).fontSize);
    const avail = title.closest(".hero__content").clientWidth;
    if (title.scrollWidth > avail) title.style.fontSize = Math.floor(max * avail / title.scrollWidth) + "px";
  };
  fitTitle();
  window.addEventListener("resize", fitTitle);
  if (document.fonts) document.fonts.ready.then(fitTitle);

  /* Công an hiệu trên thanh menu */
  if (has(SITE.congAnHieu)) ["#navLogo", "#footLogo"].forEach((id) => { const lg = $(id); if (lg) { lg.src = SITE.congAnHieu; lg.hidden = false; } });

  /* Ảnh trang đầu – tự chuyển ảnh */
  const portrait = $("#heroPortrait");
  const slides = (typeof ANH_TRANG_DAU !== "undefined" ? ANH_TRANG_DAU : []).filter((a) => has(a.src));
  if (!slides.length) {
    portrait.innerHTML = `<div class="frame"><div class="ph-hero"><span>Ảnh Chủ tịch Hồ Chí Minh</span><small>(thêm ảnh vào ANH_TRANG_DAU trong js/data.js)</small></div></div>`;
  } else {
    portrait.innerHTML = `<div class="frame">${slides.map((a, i) =>
      `<img class="slide${i ? "" : " on"}" src="${esc(a.src)}" alt="${esc(a.chuThich || "Chủ tịch Hồ Chí Minh")}" style="object-position:${esc(a.viTri || "50% 50%")}">`).join("")}</div>
      <figcaption><strong id="slideStage"></strong><span id="slideCap"></span></figcaption>
      ${slides.length > 1 ? `<div class="dots">${slides.map((_, i) => `<button aria-label="Ảnh ${i + 1}" data-i="${i}"></button>`).join("")}</div>` : ""}`;
    const imgs = portrait.querySelectorAll(".slide"), dots = portrait.querySelectorAll(".dots button");
    let si = 0, timer;
    const go = (i) => {
      si = (i + slides.length) % slides.length;
      imgs.forEach((im, k) => im.classList.toggle("on", k === si));
      dots.forEach((d, k) => d.classList.toggle("on", k === si));
      $("#slideStage").textContent = slides[si].giaiDoan || "";
      $("#slideCap").textContent = slides[si].chuThich || "";
    };
    const start = () => { clearInterval(timer); if (slides.length > 1) timer = setInterval(() => go(si + 1), 6000); };
    dots.forEach((d) => d.onclick = () => { go(+d.dataset.i); start(); });
    go(0); start();
  }

  /* Mặt trống đồng làm nền – dùng ảnh thật, khai báo SITE.anhTrongDong */
  const drum = $("#drum");
  if (has(SITE.anhTrongDong)) { drum.src = SITE.anhTrongDong; drum.hidden = false; }

  /* Hàng hoa sen chân trang đầu */
  const lotus = (x) => `<g transform="translate(${x} 100)">
    <path d="M0 0 C-6 -14 -4 -30 0 -40 C4 -30 6 -14 0 0Z"/>
    <path d="M0 0 C-14 -8 -20 -22 -18 -32 C-10 -24 -4 -12 0 0Z" opacity=".85"/>
    <path d="M0 0 C14 -8 20 -22 18 -32 C10 -24 4 -12 0 0Z" opacity=".85"/>
    <path d="M0 0 C-20 -2 -30 -12 -32 -20 C-20 -16 -8 -8 0 0Z" opacity=".7"/>
    <path d="M0 0 C20 -2 30 -12 32 -20 C20 -16 8 -8 0 0Z" opacity=".7"/></g>`;
  $("#lotusRow").innerHTML = [100, 300, 500, 700, 900, 1100].map(lotus).join("");

  $("#year").textContent = new Date().getFullYear();

  const contact = [];
  if (has(SITE.diaChi)) contact.push(`<p><strong>Địa chỉ:</strong> ${esc(SITE.diaChi)}</p>`);
  if (has(SITE.dienThoai)) contact.push(`<p><strong>Điện thoại:</strong> <a href="tel:${esc(SITE.dienThoai.replace(/[^\d+]/g, ""))}">${esc(SITE.dienThoai)}</a></p>`);
  if (has(SITE.facebook)) contact.push(`<p><a href="${esc(SITE.facebook)}" target="_blank" rel="noopener">Fanpage Facebook</a></p>`);
  if (has(SITE.zalo)) contact.push(`<p><a href="${esc(SITE.zalo)}" target="_blank" rel="noopener">Zalo OA</a></p>`);
  $("#footerContact").innerHTML = contact.length ? contact.join("") : `<p class="footer__muted">[Địa chỉ, điện thoại, Fanpage, Zalo OA]</p>`;

  /* ---------- TIỂU SỬ ---------- */
  $("#bioPhoto").innerHTML = has(TIEU_SU.anh)
    ? `<img src="${esc(TIEU_SU.anh)}" alt="${esc(TIEU_SU.chuThichAnh || "Chân dung")}">${has(TIEU_SU.chuThichAnh) ? `<figcaption>${esc(TIEU_SU.chuThichAnh)}</figcaption>` : ""}`
    : ph("Ảnh chân dung");
  const paras = (TIEU_SU.doanVan || []).filter(has);
  $("#bioText").innerHTML = (paras.length
    ? paras.map((p) => `<p>${esc(p)}</p>`).join("")
    : `<div class="ph" style="min-height:260px">Nội dung tiểu sử</div>`) +
    (has(TIEU_SU.nguon) ? `<p class="source">Nguồn: ${has(TIEU_SU.nguonLink) ? `<a href="${esc(TIEU_SU.nguonLink)}" target="_blank" rel="noopener">${esc(TIEU_SU.nguon)}</a>` : esc(TIEU_SU.nguon)}</p>` : "");

  /* ---------- DÒNG THỜI GIAN ---------- */
  const paraHtml = (arr) => (arr || []).filter(has).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#tlIntro").innerHTML = typeof DONG_THOI_GIAN_MO_DAU !== "undefined" ? paraHtml(DONG_THOI_GIAN_MO_DAU) : "";
  $("#timeline").innerHTML = DONG_THOI_GIAN.map((m) => {
    const filled = has(m.moc) || has(m.noiDung) || has(m.tieuDe);
    return `
    <li class="tl-item reveal">
      <div class="tl-year">${has(m.moc) ? esc(m.moc) : phText("Mốc thời gian")}</div>
      <div class="tl-card">
        ${has(m.tieuDe) ? `<h4>${esc(m.tieuDe)}</h4>` : (filled ? "" : `<h4>${phText("Tiêu đề sự kiện")}</h4>`)}
        <p>${has(m.noiDung) ? esc(m.noiDung) : phText("Nội dung sự kiện")}</p>
        ${has(m.anh) ? `<img src="${esc(m.anh)}" alt="${esc(m.moc)}" loading="lazy">` : ""}
      </div>
    </li>`;
  }).join("");
  const src = typeof DONG_THOI_GIAN_NGUON !== "undefined" ? DONG_THOI_GIAN_NGUON : null;
  $("#tlOutro").innerHTML = (typeof DONG_THOI_GIAN_KET !== "undefined" ? paraHtml(DONG_THOI_GIAN_KET) : "") +
    (src && has(src.ten) ? `<p class="source">Nguồn: ${has(src.link) ? `<a href="${esc(src.link)}" target="_blank" rel="noopener">${esc(src.ten)}</a>` : esc(src.ten)}</p>` : "");

  /* ---------- LỜI DẠY NỔI BẬT ---------- */
  const items = (LOI_DAY_NOI_BAT.danhSach || []).filter(has);
  $("#featured").innerHTML = `
    <p class="featured__label">${has(LOI_DAY_NOI_BAT.nhan) ? esc(LOI_DAY_NOI_BAT.nhan) : "[Nhãn – ví dụ tên văn bản]"}</p>
    ${items.length ? `<ol>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>` : ph("Lời dạy nổi bật – ghi đúng nguyên văn")}
    ${has(LOI_DAY_NOI_BAT.nguon) ? `<p class="source">Nguồn: ${esc(LOI_DAY_NOI_BAT.nguon)}</p>` : ""}`;

  /* ---------- CHỦ ĐỀ ---------- */
  $("#themes").innerHTML = CHU_DE_TU_TUONG.map((c) => `
    <article class="card reveal">
      ${has(c.chuDe) || has(c.noiDung)
        ? `<h4>${has(c.chuDe) ? esc(c.chuDe) : phText("Tên chủ đề")}</h4><p>${has(c.noiDung) ? esc(c.noiDung) : phText("Diễn giải")}</p>`
        : ph("Chủ đề tư tưởng")}
    </article>`).join("");

  /* ---------- TRÍCH DẪN ---------- */
  $("#quotes").innerHTML = TRICH_DAN.map((q) => `
    <figure class="quote reveal">
      ${has(q.loi)
        ? `<blockquote>“${esc(q.loi)}”</blockquote><cite>${has(q.nguon) ? "— " + esc(q.nguon) : phText("Thiếu nguồn trích dẫn")}</cite>`
        : ph("Trích dẫn lời Bác + nguồn")}
    </figure>`).join("");

  /* Ẩn mục Chủ đề tư tưởng / Trích dẫn khi chưa có nội dung */
  const hideIfEmpty = (arr, keys, ids) => {
    const any = (arr || []).some((x) => keys.some((k) => has(x[k])));
    if (!any) ids.forEach((id) => { const el = document.getElementById(id); if (el) el.style.display = "none"; });
  };
  hideIfEmpty(CHU_DE_TU_TUONG, ["chuDe", "noiDung"], ["themesHead", "themes"]);
  hideIfEmpty(TRICH_DAN, ["loi"], ["quotesHead", "quotes"]);

  /* ---------- THƯ VIỆN ẢNH ---------- */
  const photos = THU_VIEN_ANH.filter((a) => has(a.src));
  $("#gallery").innerHTML = THU_VIEN_ANH.map((a) => {
    if (!has(a.src)) return ph("Ảnh tư liệu");
    const idx = photos.indexOf(a);
    return `<figure class="reveal" data-idx="${idx}"><img src="${esc(a.src)}" alt="${esc(a.chuThich)}" loading="lazy"${has(a.viTri) ? ` style="object-position:${esc(a.viTri)}"` : ""}>${has(a.chuThich) ? `<figcaption>${esc(a.chuThich)}</figcaption>` : ""}</figure>`;
  }).join("");

  const gN = typeof THU_VIEN_ANH_NGUON !== "undefined" ? THU_VIEN_ANH_NGUON : null;
  if (gN && has(gN.ten)) $("#galleryNguon").innerHTML = `Nguồn: <a href="${esc(gN.link)}" target="_blank" rel="noopener">${esc(gN.ten)}</a>`;

  /* ---------- SÁCH ---------- */
  $("#books").innerHTML = THU_VIEN_SACH.map((b) => {
    if (!has(b.tieuDe)) return `<div class="book">${ph("Sách")}</div>`;
    const cover = has(b.bia)
      ? `<div class="book__cover"><img src="${esc(b.bia)}" alt="${esc(b.tieuDe)}" loading="lazy"></div>`
      : `<div class="book__cover book__cover--auto">${esc(b.tieuDe)}</div>`;
    const inner = `${cover}<h4>${esc(b.tieuDe)}</h4>${has(b.tacGia) ? `<p>${esc(b.tacGia)}</p>` : ""}`;
    return has(b.link)
      ? `<a class="book reveal" href="${esc(b.link)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="book reveal">${inner}</div>`;
  }).join("");

  /* Ẩn tab Sách khi chưa có sách; còn 1 tab thì ẩn luôn thanh tab */
  if (!THU_VIEN_SACH.some((b) => has(b.tieuDe))) {
    document.querySelector('.tab[data-tab="sach"]').remove();
    $("#tab-sach").remove();
  }
  if (document.querySelectorAll(".tab").length < 2) document.querySelector(".tabs").style.display = "none";

  /* ---------- TABS ---------- */
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("is-active", x === t));
    document.querySelectorAll(".tabpanel").forEach((p) => p.classList.toggle("is-active", p.id === "tab-" + t.dataset.tab));
  }));

  /* ---------- LIGHTBOX ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let cur = 0;
  const show = (i) => {
    cur = (i + photos.length) % photos.length;
    lbImg.src = photos[cur].src;
    lbImg.alt = photos[cur].chuThich || "";
    lbCap.textContent = photos[cur].chuThich || "";
  };
  $("#gallery").addEventListener("click", (e) => {
    const f = e.target.closest("figure[data-idx]");
    if (!f) return;
    show(+f.dataset.idx);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  });
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  $("#lbClose").onclick = close;
  $("#lbPrev").onclick = () => show(cur - 1);
  $("#lbNext").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  /* ---------- NAV, CUỘN ---------- */
  const nav = $("#nav"), toTop = $("#toTop"), links = $("#navLinks");
  const onScroll = () => {
    nav.classList.toggle("is-solid", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.onclick = () => window.scrollTo({ top: 0 });
  $("#navToggle").onclick = () => links.classList.toggle("open");
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("open"); });

  /* ---------- HIỆN DẦN KHI CUỘN ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }
})();
