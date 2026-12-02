"use strict";
/* ===== Settings you can edit ===== */
const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6812446704?ct=radio-site&mt=8";

// OneLanguage Telegram channel (German word of the day). Empty = Telegram links stay hidden.
const TELEGRAM_URL = "https://t.me/almania_A1_B2";

// OneLanguage links get this tag so visits from the radio site can be recognised.
const ONELANGUAGE_REF = "utm_source=radio-maroc-live&utm_medium=referral";

// Categories shown as tabs above the stations.
const BANDS = [
  { id:"all",     label:"Toutes les radios" },
  { id:"hits",    label:"Hits" },
  { id:"urban",   label:"Rap & Urbain" },
  { id:"chaabi",  label:"Chaabi & Tarab" },
  { id:"amazigh", label:"Amazigh" },
  { id:"talk",    label:"Infos & Sport" },
  { id:"fav",     label:"★ Mes favoris" },
];

// Moroccan stations (list from radio-maroc.org). Streams are the broadcasters' own,
// found in the free Radio Browser directory. "uuid" lets the page fetch each station's
// latest stream link and health check from Radio Browser on every visit.
// Logos are stored in img/logos/ (150×150 px).
const STATIONS = [
  { name:"Hit Radio", logo:"img/logos/hit-radio.png", band:"hits", about:"Hits pop & urbains", url:"https://hitradio-maroc.ice.infomaniak.ch/hitradio-maroc-128.mp3", uuid:"5a23e61f-3313-469d-9346-b07b63ca5b2b" },
  { name:"Medi1 Hits", logo:"img/logos/medi1-hits.png", band:"hits", about:"Hits internationaux & arabes", url:"https://cdn.live.easybroadcast.io/medi1radio/Hits", uuid:"7401ca62-221f-42eb-9115-5aed9e71dddd" },
  { name:"U Radio", logo:"img/logos/u-radio.png", band:"hits", about:"Pop des années 80 à nos jours", url:"https://uradio-aac.ice.infomaniak.ch/uradio.aac", uuid:"0bb1d938-2f1e-4ff5-8c43-2fa25ae65f68" },
  { name:"Radio Star Maroc", logo:"img/logos/radio-star-maroc.png", band:"hits", about:"Pop & hits marocains", url:"https://a2.asurahosting.com:6100/radio.mp3", uuid:"3537590f-8d22-40b9-82d8-cd7dd1a5de44" },
  { name:"MFM Radio", logo:"img/logos/mfm-radio.png", band:"hits", about:"Hits & musique marocaine", url:"https://a5.asurahosting.com:7980/radio.mp3", uuid:"948f53ca-9253-4383-8339-83aea217ec17" },
  { name:"Ness Radio", logo:"img/logos/ness-radio.png", band:"hits", about:"Musique éclectique", url:"https://radio.nessradio.net:8212/nessradio-hd", uuid:"4e98fd49-4a3b-4b9a-b9ad-ec28914a3951" },
  { name:"R212", logo:"img/logos/r212.png", band:"hits", about:"Web radio marocaine", url:"https://listen.radioking.com/radio/330070/stream/390475", uuid:"0867f945-ce8d-423f-b4b4-52030b28ad6e" },
  { name:"Aswat", logo:"img/logos/aswat.png", band:"hits", about:"Pop arabe & classiques", url:"https://broadcast.ice.infomaniak.ch/aswat-high.mp3", uuid:"125ec344-a2a1-4e36-8f66-77401f457d20" },
  { name:"Skyrock Casablanca", logo:"img/logos/skyrock-casablanca.jpg", band:"urban", about:"Rap & hip-hop, Casablanca", url:"https://icecast.skyrock.net/s/casa_aac_64k", uuid:"66c753bc-f48c-4ad9-bdea-b272c7125fa8" },
  { name:"Rap Lbeldi Maroc", logo:"img/logos/rap-lbeldi-maroc.jpg", band:"urban", about:"Rap marocain FR & AR", url:"https://stream.zeno.fm/ivdufrl7q0quv", uuid:"6a11c952-ea0c-4887-99a3-96b0139ee3fc" },
  { name:"DJ Tekness Mixes", logo:"img/logos/dj-tekness-mixes.jpg", band:"urban", about:"House & techno marocaine", url:"https://stream.zeno.fm/xcmv558wquhvv", uuid:"a1506bae-2b7d-439b-97d2-b733efbce499" },
  { name:"Tarab Radio", logo:"img/logos/tarab-radio.png", band:"chaabi", about:"Tarab & oldies", url:"https://stream.zeno.fm/fy8achbq97zuv", uuid:"26c23dc4-1b31-473c-a9c4-746d9c7ae77b" },
  { name:"Medi1 Tarab", logo:"img/logos/medi1-tarab.png", band:"chaabi", about:"Tarab oriental", url:"https://cdn.live.easybroadcast.io/medi1radio/Tarab", uuid:"2067f466-399f-440b-9b32-70d8832eb46b" },
  { name:"Yabiladi Chaabi", logo:"img/logos/yabiladi-chaabi.png", band:"chaabi", about:"Chaabi non-stop", url:"https://radio.yabiladi.com:8102/;stream.mp3", uuid:"9d874da9-550c-4176-a595-8ee83e0c72bc" },
  { name:"Zine Bladi", logo:"img/logos/zine-bladi.png", band:"chaabi", about:"Classiques marocains", url:"https://asmaki.ma:8000/radio.mp3", uuid:"e68ac2a4-9abc-4eea-a390-b0426864e503" },
  { name:"Chada FM", logo:"img/logos/chada-fm.png", band:"chaabi", about:"Musique marocaine & arabe", url:"https://stream.bodkas.com/playlist?id=chadafmradio", uuid:"f622d310-df86-4ffb-850e-4941e364c22b" },
  { name:"Adwaa FM", logo:"img/logos/adwaa-fm.png", band:"chaabi", about:"Musique marocaine", url:"https://stream.zeno.fm/5bxh2nh0x1zuv", uuid:"13d978d5-c986-476d-9434-12d29c98a592" },
  { name:"Radio Azawan", logo:"img/logos/radio-azawan.png", band:"amazigh", about:"Musique amazighe", url:"https://az-maroc.ice.infomaniak.ch/az-maroc-128.mp3", uuid:"49545fc3-653c-4e36-b250-359024629b45" },
  { name:"Radio Atbir", logo:"img/logos/radio-atbir.png", band:"amazigh", about:"Chansons amazighes du Souss", url:"https://stream-156.zeno.fm/bqdbb6hd0neuv?zs=VGAZo-zKSX-08bLa8RiUVg", uuid:"b02d5054-6f8e-474e-84e3-960ae08dae8e" },
  { name:"Radio Mars", logo:"img/logos/radio-mars.png", band:"talk", about:"Radio 100% sport", url:"https://radiomars.ice.infomaniak.ch/radiomars-128.mp3", uuid:"f437a938-2f30-4109-8f52-cbb599e11b03" },
  { name:"Med Radio", logo:"img/logos/med-radio.png", band:"talk", about:"Infos & débats", url:"https://medradio.ice.infomaniak.ch/medradio-128.mp3", uuid:"a5acbf43-ebe5-41b9-aba0-a21388484e39" },
  { name:"Atlantic Radio", logo:"img/logos/atlantic-radio.png", band:"talk", about:"Infos, économie & musique", url:"https://atlantic-sonic.nindohost.net:9300/stream", uuid:"59e32ce5-1f43-4062-b244-efea57ba40cf" },
  { name:"Medina FM", logo:"img/logos/medina-fm.png", band:"talk", about:"Débats & musique marocaine", url:"https://medinafm.ice.infomaniak.ch/medinafm-64.mp3", uuid:"0502df2d-a93e-4d8a-8547-ae9d341a1128" },
  { name:"CAP Radio", logo:"img/logos/cap-radio.png", band:"talk", about:"Infos & musique", url:"https://listen.radioking.com/radio/710810/stream/776366", uuid:"ee24e505-e4e1-4a52-b036-544358008808" },
  { name:"Radio Manarat", logo:"img/logos/radio-manarat.png", band:"talk", about:"Culture & éducation", url:"https://listen.radioking.com/radio/252934/stream/297385", uuid:"2c260d07-110c-473c-8a7f-df4b937b31a8" }
];
const MIRRORS = ["https://de1.api.radio-browser.info","https://fi1.api.radio-browser.info","https://de2.api.radio-browser.info"];
// Logo tile colours used when a station has no logo.
const TILE_COLORS = ["#C1272D","#006233","#1F6FEB","#8B5CF6","#D97706","#0EA5A4","#DB2777"];
/* ================================= */

const $ = s => document.querySelector(s);
const audio = $("#audio"), grid = $("#grid"), statusEl = $("#status");

// Store badges everywhere + all links to the App Store
document.querySelectorAll("[data-badges]").forEach(el => el.replaceWith($("#badgesTpl").content.cloneNode(true)));
document.querySelectorAll(".store").forEach(a => { a.href = APP_STORE_URL; a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();
if (TELEGRAM_URL) document.querySelectorAll(".tg-link").forEach(a => {
  a.href = TELEGRAM_URL; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; a.classList.add("on");
});
document.querySelectorAll(".ol-link").forEach(a => {
  const [base, hash] = a.getAttribute("href").split("#");
  a.href = `${base}?${ONELANGUAGE_REF}${hash ? "#" + hash : ""}`; a.target = "_blank"; a.rel = "noopener";
});

function safeGet(k){ try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k,v){ try { localStorage.setItem(k,v); } catch {} }

let favs;
try { favs = new Set(JSON.parse(safeGet("rml-favs") || "[]").filter(x => typeof x === "string")); } catch { favs = new Set(); }
let band = BANDS.find(b => b.id === safeGet("rml-band")) || BANDS[0];
let query = "";
let visible = [];       // stations currently shown (play order)
let current = null;     // station object playing

function initials(name){ return name.replace(/radio/ig,"").trim().split(/\s+/).map(w => w[0]).join("").slice(0,2).toUpperCase() || "R"; }
function color(s){ return TILE_COLORS[STATIONS.indexOf(s) % TILE_COLORS.length]; }

function logoInto(el, s){
  el.innerHTML = "";
  const fallback = () => { el.innerHTML = `<span class="ini">${initials(s.name)}</span>`; el.style.background = color(s); };
  if (!s.logo) return fallback();
  el.style.background = "#fff";
  const img = new Image(); img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
  img.onerror = fallback; img.src = s.logo;
  el.appendChild(img);
}

// ---------- directory refresh (links, logos, health) ----------
async function refreshFromDirectory(){
  const ids = STATIONS.map(s => s.uuid).join(",");
  for (const m of MIRRORS){
    try {
      const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 6000);
      const r = await fetch(`${m}/json/stations/byuuid?uuids=${ids}`, { signal: ctrl.signal }); clearTimeout(t);
      if (!r.ok) continue;
      const info = Object.fromEntries((await r.json()).map(x => [x.stationuuid, x]));
      for (const s of STATIONS){
        const x = info[s.uuid]; if (!x) continue;
        const fresh = x.url_resolved || x.url;
        if (fresh && fresh.startsWith("https://")) s.url = fresh;
        s.down = x.lastcheckok === 0;
        s.mirror = m;
      }
      return true;
    } catch (e) { /* try next mirror */ }
  }
  return false;
}

// ---------- rendering ----------
function renderNav(){
  const nav = $("#nav"); nav.innerHTML = "";
  BANDS.forEach(b => {
    const n = b.id === "all" ? STATIONS.length : b.id === "fav" ? favs.size : STATIONS.filter(s => s.band === b.id).length;
    const btn = document.createElement("button");
    btn.type = "button"; btn.setAttribute("aria-pressed", b === band);
    btn.innerHTML = `<span></span><span class="count">${n}</span>`;
    btn.firstChild.textContent = b.label;
    btn.onclick = () => { band = b; safeSet("rml-band", b.id); renderNav(); renderGrid(); };
    nav.appendChild(btn);
  });
}

function renderGrid(){
  const q = query.toLowerCase();
  visible = STATIONS.filter(s =>
    (band.id === "all" || (band.id === "fav" ? favs.has(s.uuid) : s.band === band.id)) &&
    (!q || (s.name + " " + s.about).toLowerCase().includes(q))
  ).sort((a, c) => (a.down ? 1 : 0) - (c.down ? 1 : 0));

  $("#listTitle").textContent = q ? `Résultats pour « ${query} »` : band.label.replace("★ ","");
  $("#listCount").textContent = `${visible.length} radio${visible.length > 1 ? "s" : ""}`;
  $("#empty").hidden = visible.length > 0;
  $("#empty").textContent = band.id === "fav" && !q ? "Pas encore de favoris. Touchez l'étoile sur une radio pour l'ajouter." : "Aucune radio trouvée.";
  grid.innerHTML = "";

  visible.forEach((s, i) => {
    // Ad 4: a native "station-like" ad tile after the 7th station
    if (i === 7) grid.appendChild(adTile());
    const li = document.createElement("li");
    li.className = "st"; li.setAttribute("aria-current", s === current);
    li.innerHTML = `
      <button class="st-btn" type="button">
        <span class="logo"></span>
        <span class="st-name"></span>
        <span class="st-about"></span>
      </button>
      <button class="fav" type="button" aria-pressed="${favs.has(s.uuid)}" aria-label="Ajouter ${s.name.replace(/"/g,"")} aux favoris">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>
      </button>`;
    const logo = li.querySelector(".logo");
    logoInto(logo, s);
    logo.insertAdjacentHTML("beforeend", `<span class="playing-ov"><span class="eq"><span></span><span></span><span></span><span></span></span></span>`);
    li.querySelector(".st-name").textContent = s.name;
    const ab = li.querySelector(".st-about");
    ab.textContent = s.down ? "Peut-être hors antenne" : s.about;
    if (s.down) ab.classList.add("down");
    li.querySelector(".st-btn").onclick = () => play(s);
    li.querySelector(".fav").onclick = e => {
      favs.has(s.uuid) ? favs.delete(s.uuid) : favs.add(s.uuid);
      safeSet("rml-favs", JSON.stringify([...favs]));
      e.currentTarget.setAttribute("aria-pressed", favs.has(s.uuid));
      renderNav(); if (band.id === "fav") renderGrid();
    };
    grid.appendChild(li);
  });
}

function adTile(){
  const li = document.createElement("li");
  li.className = "st ad-tile";
  li.innerHTML = `<a class="st-btn store" href="${APP_STORE_URL}" target="_blank" rel="noopener">
      <span class="logo"><span class="tag">Pub</span><img src="img/icon.png" alt=""></span>
      <span class="st-name">FitnessNoobies</span>
      <span class="st-about">Votre coach sport · iPhone</span></a>`;
  return li;
}

// ---------- playback ----------
function setPlaying(on){
  document.body.classList.toggle("playing", on);
  $("#icon").innerHTML = on ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4v16l13-8z"/>';
  $("#play").setAttribute("aria-label", on ? "Pause" : "Lecture");
  $("#pState").textContent = on ? "En direct" : (current ? "En pause" : "Prêt");
}

function markCurrent(){
  grid.querySelectorAll(".st:not(.ad-tile)").forEach((li, i) => li.setAttribute("aria-current", visible[i] === current));
}

let fails = 0;
function play(s){
  current = s;
  markCurrent();
  $("#pTitle").textContent = s.name;
  logoInto($("#pLogo"), s);
  statusEl.textContent = "Connexion…";
  audio.src = s.url;
  audio.play().catch(e => { if (e.name !== "AbortError") onError(); });
  if (s.mirror) fetch(`${s.mirror}/json/url/${s.uuid}`).catch(()=>{}); // polite click count
}
function step(dir){
  const list = visible.length ? visible : STATIONS;
  const i = Math.max(0, list.indexOf(current));
  play(list[(i + dir + list.length) % list.length]);
}
function onError(){
  if (!current) return;
  fails++;
  const list = visible.length ? visible : STATIONS;
  if (fails >= list.length){ fails = 0; statusEl.textContent = "Aucune radio ne répond. Vérifiez votre connexion."; setPlaying(false); return; }
  statusEl.textContent = `${current.name} ne répond pas, radio suivante…`;
  step(1);
}

audio.addEventListener("playing", () => { fails = 0; setPlaying(true); statusEl.textContent = current.about; });
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("error", onError);
$("#play").onclick = () => current ? (audio.paused ? play(current) : audio.pause()) : play(visible[0] || STATIONS[0]);
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);
$("#q").oninput = e => { query = e.target.value.trim(); renderGrid(); };
const vol = $("#vol");
vol.value = safeGet("rml-vol") ?? 0.8; audio.volume = +vol.value;
vol.oninput = () => { audio.volume = +vol.value; safeSet("rml-vol", vol.value); };

renderNav(); renderGrid();
refreshFromDirectory().then(ok => { if (ok) { renderGrid(); if (current) logoInto($("#pLogo"), current); } });
