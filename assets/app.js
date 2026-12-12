const $ = (s) => document.querySelector(s);
const bg = (a) => "--c1:" + C[a.c][0] + ";--c2:" + C[a.c][1];
const BN = Object.keys(PHONES);
const params = new URLSearchParams(location.search);

const U = (n, w) => "https://images.unsplash.com/photo-" + IM[Math.abs(n) % IM.length] + "?w=" + w + "&q=70&auto=format&fit=crop";
const imx = (t, n, w) => SP[t]
  ? '<img src="https://images.unsplash.com/photo-' + SP[t] + '?w=' + w + '&q=70&auto=format&fit=crop" alt="' + t + '" loading="lazy" onerror="this.remove()">'
  : '<img src="' + U(n, w) + '" alt="' + t + '" loading="lazy" onerror="this.remove()">';

const PH = (a) => {
  const k = a.c % 4;
  const pad = /pad/.test(a.id || "");
  const o = "rgba(255,255,255,.9)";
  const cam = [
    '<rect x="112" y="40" width="62" height="62" rx="18" fill="#10161b"/><circle cx="130" cy="58" r="11" fill="#2a3640"/><circle cx="130" cy="58" r="5" fill="#0a0d10"/><circle cx="156" cy="58" r="8" fill="#2a3640"/><circle cx="143" cy="85" r="8" fill="#2a3640"/><circle cx="162" cy="86" r="3" fill="#ffd36b"/>',
    '<rect x="108" y="38" width="70" height="70" rx="12" fill="#10161b"/><circle cx="127" cy="57" r="11" fill="#2a3640"/><circle cx="159" cy="57" r="11" fill="#2a3640"/><circle cx="127" cy="89" r="11" fill="#2a3640"/><circle cx="159" cy="89" r="5" fill="#ffd36b"/>',
    '<rect x="110" y="38" width="32" height="76" rx="16" fill="#10161b"/><circle cx="126" cy="56" r="9" fill="#2a3640"/><circle cx="126" cy="76" r="9" fill="#2a3640"/><circle cx="126" cy="96" r="9" fill="#2a3640"/>',
    '<circle cx="144" cy="72" r="34" fill="#10161b"/><circle cx="144" cy="72" r="22" fill="#2a3640"/><circle cx="144" cy="72" r="10" fill="#0a0d10"/><circle cx="176" cy="46" r="5" fill="#ffd36b"/>'
  ][k];
  const body = pad
    ? '<rect x="30" y="60" width="240" height="160" rx="16" fill="#1d262d"/><rect x="38" y="68" width="224" height="144" rx="8" fill="' + C[a.c][1] + '"/><path d="M38 212L150 68 262 68 262 150 200 212Z" fill="rgba(255,255,255,.22)"/><rect x="236" y="228" width="8" height="52" rx="4" fill="#e8ecef" transform="rotate(35 240 254)"/>'
    : '<defs><linearGradient id="g' + (a.id || "x") + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + C[a.c][1] + '"/><stop offset="1" stop-color="' + C[a.c][0] + '"/></linearGradient></defs><rect x="92" y="12" width="116" height="236" rx="22" fill="url(#g' + (a.id || "x") + ')" stroke="#0c1115" stroke-width="5"/>' + cam + '<rect x="124" y="226" width="52" height="5" rx="2.5" fill="' + o + '" opacity=".5"/>';
  const n = DATA.indexOf(a);
  const ph = n >= 0 ? imx(a.t, n, 800) : "";
  return '<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + a.t + '">' + body + "</svg>" + ph;
};

const sc = (a) => (a.s ? '<span class="score">' + a.s + "</span>" : "");
const ofCat = (c) => DATA.filter((a) => a.cat === c);
const catUrl = (b) => "categories.html?brand=" + encodeURIComponent(b);
const phoneUrl = (b, i) => "phone.html?brand=" + encodeURIComponent(b) + "&id=" + i;

const card = (a) => '<a class="card" href="index.html#' + a.id + '"><div class="img" style="' + bg(a) + '">' + PH(a) + '<span class="tag">' + a.tag + '</span></div><div class="b"><div class="meta">' + a.d + " " + sc(a) + "</div><h3>" + a.t + "</h3><p>" + a.x + "</p></div></a>";
const row = (a) => '<a class="row" href="index.html#' + a.id + '"><div class="th" style="' + bg(a) + '">' + PH(a) + '</div><div><div class="meta">' + a.d + " " + sc(a) + "</div><h3>" + a.t + "</h3><p>" + a.x + "</p></div></a>";
const tile = (a, k) => '<a class="tile ' + k + '" href="index.html#' + a.id + '" style="' + bg(a) + '">' + PH(a) + '<div class="t"><div class="meta">' + a.d + "</div><h2>" + a.t + "</h2></div></a>";

const chips = () => '<div class="chips">' + BN.map((b) => '<a href="' + catUrl(b) + '">' + b + "</a>").join("") + "</div>";
const side = () => '<aside class="side"><h3>Latest news</h3>' + ofCat("news").map((a) => '<a href="index.html#' + a.id + '">' + a.t + "</a>").join("") + "</aside>";
const head = (h, p) => '<div class="pagehead"><h1>' + h + "</h1><p>" + p + "</p></div>";

function specs(b, p, i) {
  const x = X[b][i] || [];
  return [
    ["Released", p[1]],
    ["Display", p[2]],
    ["Chipset", p[3]],
    ["RAM and storage", x[0]],
    ["Battery", p[4]],
    ["Charging", x[1]],
    ["Main camera", p[5]],
    ["Selfie camera", x[2]],
    ["Software", x[3]],
    ["Weight", x[4]]
  ].filter((r) => r[1]);
}

function phoneCard(b, p, i) {
  const idx = BN.indexOf(b);
  const o = { id: "p-" + idx + "-" + i, t: p[0], c: (idx + i) % C.length };
  const keySpecs = specs(b, p, i).slice(1, 4).concat(specs(b, p, i).filter((r) => r[0] === "Battery" || r[0] === "Main camera"));
  return '<a class="card ph" href="' + phoneUrl(b, i) + '"><div class="img" style="' + bg(o) + '">' + PH(o) + '</div><div class="b"><div class="meta">' + b + " · " + p[1] + "</div><h3>" + p[0] + '</h3><table class="sp">' + keySpecs.map((r) => "<tr><th>" + r[0] + "</th><td>" + r[1] + "</td></tr>").join("") + '</table><span style="color:var(--teal);font-weight:600;font-size:14px">Full specs</span></div></a>';
}

function renderHome(q) {
  if (q) return renderSearch(q);
  const h = location.hash.slice(1) || "home";
  if (h === "reviews") return renderList("reviews", "Reviews", "Hands-on tests of the latest phones and tablets.");
  if (h === "news") return renderList("news", "News", "Launches, updates and rumors from the phone world.");
  if (h === "featured") return renderList("featured", "Featured", "Buying guides, comparisons and explainers.");
  const artItem = DATA.find((x) => x.id === h);
  if (artItem) {
    document.title = artItem.t + " | mobilehub.asia";
    return renderArticle(artItem);
  }
  const r = ofCat("reviews");
  const sec = (c, title) => '<h2 class="sec">' + title + '</h2><div class="cards">' + ofCat(c).slice(0, 3).map(card).join("") + '</div><p><a href="index.html#' + c + '" style="color:var(--teal);font-weight:600">See all ' + title.toLowerCase() + "</a></p>";
  return '<div class="hero">' + tile(r[0], "big") + tile(r[1], "s") + tile(r[2], "s") + '</div><h2 class="sec">Browse by Brand</h2>' + chips() + sec("news", "Latest news") + sec("featured", "Featured") + sec("reviews", "Reviews");
}

function renderList(c, h, p) {
  const it = ofCat(c);
  return head(h, p) + '<div class="two"><div class="' + (c === "news" ? "" : "cards") + '">' + it.map(c === "news" ? row : card).join("") + "</div>" + side() + "</div>";
}

function renderArticle(a) {
  const rel = ofCat(a.cat).filter((x) => x !== a).slice(0, 3);
  const sp = a.sp ? '<table class="sp">' + Object.entries(a.sp).map(([k, v]) => "<tr><th>" + k + "</th><td>" + v + "</td></tr>").join("") + "</table>" : "";
  return '<div class="two"><article class="art"><div class="cover" style="' + bg(a) + '">' + PH(a) + '</div><div class="meta">' + a.tag + " · " + a.d + " " + sc(a) + "</div><h1>" + a.t + "</h1>" + sp + a.b.map((p) => "<p>" + p + "</p>").join("") + "</div>" + side() + '</div><h2 class="sec">Related</h2><div class="cards">' + rel.map(card).join("") + "</div>";
}

function renderCategories(q) {
  if (q) return renderSearch(q);
  const brandParam = params.get("brand");
  const matchedBrand = BN.find((b) => b.toLowerCase() === (brandParam || "").toLowerCase());
  if (!matchedBrand) {
    document.title = "Phone Categories | mobilehub.asia";
    return head("Phone Categories", "Choose a brand to view all models and specifications.") + '<div class="bgrid">' + BN.map((b) => '<a href="' + catUrl(b) + '"><b>' + b + "</b><span>" + PHONES[b].length + " phones</span></a>").join("") + "</div>";
  }
  const idx = BN.indexOf(matchedBrand);
  const col = C[idx % C.length];
  const relatedArticles = DATA.filter((a) => (a.t + a.x).toLowerCase().includes(matchedBrand.toLowerCase())).slice(0, 3);
  document.title = matchedBrand + " Phones | mobilehub.asia";
  return '<div class="banner" style="--c1:' + col[0] + ";--c2:" + col[1] + '">' + imx(matchedBrand, idx, 1200) + "<div><h1>" + matchedBrand + " phones</h1><p>" + PHONES[matchedBrand].length + " models in this category</p></div></div>"
    + '<div class="cards">' + PHONES[matchedBrand].map((p, i) => phoneCard(matchedBrand, p, i)).join("") + "</div>"
    + (relatedArticles.length ? '<h2 class="sec">' + matchedBrand + ' stories</h2><div class="cards">' + relatedArticles.map(card).join("") + "</div>" : "")
    + '<h2 class="sec">All categories</h2>' + chips()
    + '<p class="note">Specs are for reference and may vary by region.</p>';
}

function renderPhonePage(q) {
  if (q) return renderSearch(q);
  const brandParam = params.get("brand");
  const idIndex = Number(params.get("id"));
  const matchedBrand = BN.find((b) => b.toLowerCase() === (brandParam || "").toLowerCase());
  const modelList = matchedBrand ? PHONES[matchedBrand] : null;
  const p = modelList && Number.isInteger(idIndex) && idIndex >= 0 && idIndex < modelList.length ? modelList[idIndex] : null;
  if (!p) {
    document.title = "Phone Not Found | mobilehub.asia";
    return '<div class="empty">Phone not found. <a href="categories.html" style="color:var(--teal)">Browse categories</a></div>';
  }
  const idx = BN.indexOf(matchedBrand);
  const o = { id: "p-" + idx + "-" + idIndex, t: p[0], c: (idx + idIndex) % C.length };
  const others = modelList.map((_, k) => k).filter((k) => k !== idIndex);
  document.title = p[0] + " specs | mobilehub.asia";
  return '<div class="two"><article class="art"><div class="cover" style="' + bg(o) + '">' + PH(o) + '</div><div class="meta"><a href="' + catUrl(matchedBrand) + '" style="color:var(--teal)">' + matchedBrand + "</a> · " + p[1] + "</div><h1>" + p[0] + "</h1><p>" + p[0] + " is a " + p[1] + " phone from " + matchedBrand + " with a " + p[2] + " display, " + p[3] + " processor, and " + p[4] + ' battery.</p><table class="sp">' + specs(matchedBrand, p, idIndex).map((r) => "<tr><th>" + r[0] + "</th><td>" + r[1] + "</td></tr>").join("") + '</table><p class="note">Specs may vary by variant or region. Verify before purchase.</p></article>' + side() + "</div>"
    + (others.length ? '<h2 class="sec">More ' + matchedBrand + ' phones</h2><div class="cards">' + others.map((k) => phoneCard(matchedBrand, modelList[k], k)).join("") + "</div>" : "");
}

function renderSearch(q) {
  const ql = q.toLowerCase();
  const articles = DATA.filter((a) => (a.t + " " + a.x).toLowerCase().includes(ql));
  const phoneCards = [];
  BN.forEach((b) => PHONES[b].forEach((p, i) => {
    if ((b + " " + p[0] + " " + p[2] + " " + p[3]).toLowerCase().includes(ql)) {
      phoneCards.push(phoneCard(b, p, i));
    }
  }));
  const total = articles.length + phoneCards.length;
  document.title = "Search: " + q + " | mobilehub.asia";
  return head("Search: " + q, total + " result(s)") + (total
    ? '<div class="cards">' + articles.map(card).join("") + phoneCards.join("") + "</div>"
    : '<div class="empty">No matching phones or articles found.</div>');
}

function initChrome(activeKey) {
  $("#nav").innerHTML = NAV_ITEMS.map((item) => '<a href="' + item.href + '" class="' + (item.key === activeKey ? "on" : "") + '">' + item.label + "</a>").join("");
  $("#foot").innerHTML = NAV_ITEMS.map((item) => '<a href="' + item.href + '">' + item.label + '</a>').join("")
    + "<p>© " + new Date().getFullYear() + " mobilehub.asia — mobile phone reviews, news and guides. Photos from Unsplash.</p>";
  $("#sf").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("#q").value.trim();
    const nextUrl = new URL(location.href);
    if (val) nextUrl.searchParams.set("q", val);
    else nextUrl.searchParams.delete("q");
    location.href = nextUrl.toString();
  });
}

(function boot() {
  const path = location.pathname.split("/").pop() || "index.html";
  const q = (params.get("q") || "").trim();
  if ($("#q") && q) $("#q").value = q;

  let activeKey = "home";
  if (path === "categories.html") {
    activeKey = "categories";
    initChrome(activeKey);
    $("#app").innerHTML = renderCategories(q);
  } else if (path === "phone.html") {
    activeKey = "categories";
    initChrome(activeKey);
    $("#app").innerHTML = renderPhonePage(q);
  } else {
    const h = location.hash.slice(1);
    if (["reviews", "news", "featured"].includes(h)) activeKey = h;
    initChrome(activeKey);
    $("#app").innerHTML = renderHome(q);
    addEventListener("hashchange", () => {
      const hashKey = location.hash.slice(1);
      initChrome(["reviews", "news", "featured"].includes(hashKey) ? hashKey : "home");
      $("#app").innerHTML = renderHome((params.get("q") || "").trim());
      scrollTo(0, 0);
    });
  }
})();
