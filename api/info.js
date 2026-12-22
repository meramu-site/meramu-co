// Vercel Serverless Function: router for static info pages.
// Serves /pedoman, /koreksi, /beriklan via ?halaman= (one function,
// because Vercel Hobby allows max 12 Serverless Functions).

const SITE_URL = 'https://meramu.site';
const ACCENT = '#0D1B8C';
const GA_ID = 'G-J3BTYYC4X8';

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


const PAGES = {
  pedoman: {
    title: 'Pedoman Pemberitaan',
    description: 'Pedoman pemberitaan Meramu: tunduk pada Pedoman Pemberitaan Media Siber Dewan Pers, verifikasi dua sumber, pemisahan fakta dan opini, dan label advertorial yang tegas.',
    body: `<a class="back" style="margin:0 0 20px" href="/">&larr; Beranda</a>
<div style="margin-top:20px"><span class="chip">Pedoman</span></div>
<h1>Pedoman Pemberitaan</h1>
<div class="meta"><b>Meramu</b><span>•</span><span>Pedoman redaksi</span></div>
<section><p>Meramu adalah media independen. Dalam kerja redaksi sehari-hari, Meramu tunduk pada Pedoman Pemberitaan Media Siber yang ditetapkan Dewan Pers (Peraturan Dewan Pers Nomor 1/Peraturan-DP/III/2012, ditandatangani 3 Februari 2012).</p>
<p>Teks lengkap pedoman: <a href="https://storage.dewanpers.or.id/jdih-prod/documents/lampiran/2012peraturan001.pdf" target="_blank" rel="noreferrer">Peraturan Dewan Pers No. 1/Peraturan-DP/III/2012 (PDF)</a>.</p>
<p>Di bawah ini adalah aturan rumah Meramu yang menjalankan pedoman tersebut.</p></section>
<section><h2>Verifikasi</h2>
<p>Setiap berita Meramu harus melalui verifikasi sebelum diterbitkan. Standar kami: minimal dua sumber untuk satu fakta, dan sumber primer diutamakan (dokumen resmi, pernyataan langsung narasumber, atau data dari lembaga yang berwenang). Satu sumber anonim atau satu tangkapan layar yang beredar saja tidak cukup untuk menjadi berita.</p></section>
<section><h2>Fakta dan Opini</h2>
<p>Meramu memisahkan fakta dan opini dengan tegas. Berita yang kami terbitkan adalah straight news: apa yang terjadi, siapa yang terlibat, dan apa kata sumbernya. Tulisan yang berisi pendapat, tafsir, atau analisis redaksi diberi label yang jelas, "Opini" atau "Analisis", supaya pembaca tidak mengira opini sebagai fakta.</p></section>
<section><h2>Iklan dan Advertorial</h2>
<p>Produk berita dan iklan dibedakan dengan tegas. Setiap artikel, post, atau isi lain yang merupakan iklan atau isi berbayar wajib mencantumkan label "Advertorial" sehingga pembaca langsung tahu bahwa isinya adalah pesan sponsor, bukan liputan redaksi. Pengiklan tidak memengaruhi isi redaksi Meramu.</p></section>
<section><p>Penilaian akhir atas sengketa mengenai pelaksanaan pedoman ini diselesaikan oleh Dewan Pers.</p></section>
<a class="back" href="/">&larr; Kembali ke Beranda</a>`,
  },
  koreksi: {
    title: 'Kebijakan Koreksi & Hak Jawab',
    description: 'Kebijakan koreksi dan hak jawab Meramu: kirim ke sapa@meramu.site, respons maksimal 1x24 jam, koreksi dimuat di artikel yang sama.',
    body: `<a class="back" style="margin:0 0 20px" href="/">&larr; Beranda</a>
<div style="margin-top:20px"><span class="chip">Koreksi</span></div>
<h1>Kebijakan Koreksi &amp; Hak Jawab</h1>
<div class="meta"><b>Meramu</b><span>•</span><span>Kebijakan redaksi</span></div>
<section><p>Meramu terbuka terhadap koreksi dan melayani hak jawab. Ralat, koreksi, dan hak jawab mengacu pada Undang-Undang Pers, Kode Etik Jurnalistik, dan Pedoman Hak Jawab yang ditetapkan Dewan Pers.</p></section>
<section><h2>Cara Mengajukan</h2>
<p>Kirimkan koreksi atau hak jawab ke <a href="mailto:sapa@meramu.site">sapa@meramu.site</a> dengan menyertakan:</p>
<ol><li>URL artikel Meramu yang dimaksud</li><li>Bagian yang keliru, dikutip kalimatnya</li><li>Sumber pendukung yang menunjukkan kekeliruan tersebut</li></ol></section>
<section><h2>Respons</h2>
<p>Redaksi merespons maksimal 1x24 jam sejak pengaduan diterima.</p></section>
<section><h2>Cara Kami Memuatnya</h2>
<p>Koreksi dimuat di artikel yang sama, pada bagian yang dikoreksi, dan waktu pembaruan dicantumkan di artikel tersebut. Hak jawab diproses secara berimbang sesuai Pedoman Media Siber: dimuat dan ditautkan ke artikel yang diberi hak jawab, sehingga pembaca bisa membaca berita awal dan jawabannya berdampingan.</p></section>
<a class="back" href="/">&larr; Kembali ke Beranda</a>`,
  },
  beriklan: {
    title: 'Beriklan di Meramu',
    description: 'Beriklan di Meramu: artikel advertorial berlabel, post Instagram dan Threads, dan paket promo event. Pengiklan tidak memengaruhi isi redaksi.',
    body: `<a class="back" style="margin:0 0 20px" href="/">&larr; Beranda</a>
<div style="margin-top:20px"><span class="chip">Beriklan</span></div>
<h1>Beriklan di Meramu</h1>
<div class="meta"><b>Meramu</b><span>•</span><span>Layanan komersial</span></div>
<section><p>Meramu adalah media independen yang membaca pop culture, musik, lifestyle, sports, dan ekonomi kreatif untuk Gen Z dan urban millennial. Kami membuka ruang kerja sama promosi, dengan satu garis yang tidak bisa ditawar: pengiklan tidak memengaruhi isi redaksi.</p></section>
<section><h2>Format yang Tersedia</h2>
<ol><li><b>Artikel advertorial di portal meramu.site</b> — ditulis dengan standar redaksi Meramu, diberi label "Advertorial" yang jelas.</li><li><b>Post Instagram @meramufeed</b> — format kartu feed Meramu.</li><li><b>Post Threads @meramufeed</b> — format utas Meramu.</li><li><b>Paket promo event</b> — gabungan artikel portal dan post media sosial untuk satu event.</li></ol>
<p>Tarif dan paket menyusul sesuai kebutuhan kampanye. Meramu belum menampilkan angka audiens di halaman ini; data trafik dan demografi pembaca tersedia atas permintaan.</p></section>
<section><h2>Hubungi Kami</h2>
<p>Untuk beriklan, hubungi redaksi melalui <a href="mailto:iklan@meramu.site">iklan@meramu.site</a> atau DM Instagram <a href="https://instagram.com/meramufeed" target="_blank" rel="noreferrer">@meramufeed</a>.</p></section>
<a class="back" href="/">&larr; Kembali ke Beranda</a>`,
  },
};

// ---------------------------------------------------------------------------
// Jadwal Event module (Nov 2026). Events live in ONE repo JSON file,
// data/events.json (no new api/ file: Vercel Hobby allows max 12
// Serverless Functions and api/ already holds 11). This router renders
// /jadwal (hub) and /jadwal/<slug> (detail) through the same shell below.
// Status is DERIVED at render time from the Asia/Jakarta date; the stored
// "status" field in JSON is only authoritative for "cancelled" (a stored
// cancelled event never revives). Countdown = whole days from server
// today to startDate; 0 = "Hari ini".
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MONTHS_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function loadEvents() {
  const candidates = [];
  try { candidates.push(fileURLToPath(new URL('../data/events.json', import.meta.url))); } catch { /* ignore */ }
  try { candidates.push(path.join(process.cwd(), 'data/events.json')); } catch { /* ignore */ }
  for (const p of candidates) {
    try {
      const raw = fs.readFileSync(p, 'utf8');
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.events)) return d.events;
    } catch { /* try next candidate */ }
  }
  return [];
}

function todayJakarta() {
  try {
    return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Jakarta' }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function deriveStatus(ev, today) {
  if (ev.status === 'cancelled') return 'cancelled';
  const end = ev.endDate || ev.startDate;
  if (today > end) return 'done';
  if (ev.startDate <= today && today <= end) return 'ongoing';
  return 'upcoming';
}

function daysUntil(ev, today) {
  const ms = Date.parse(`${ev.startDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`);
  return Math.round(ms / 86400000);
}

function statusChip(st, ev, today) {
  if (st === 'cancelled') return 'Dibatalkan';
  if (st === 'done') return 'Sudah berlangsung';
  if (st === 'ongoing') return 'Berlangsung sekarang';
  const d = daysUntil(ev, today);
  return d <= 0 ? 'Hari ini' : `${d} hari lagi`;
}

function eventStatusSchema(st) {
  return {
    upcoming: 'https://schema.org/EventScheduled',
    ongoing: 'https://schema.org/EventInProgress',
    done: 'https://schema.org/EventCompleted',
    cancelled: 'https://schema.org/EventCancelled',
  }[st] || 'https://schema.org/EventScheduled';
}

function fmtDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return `${d} ${MONTHS_ID[(m || 1) - 1]} ${y}`;
}

function fmtRange(ev) {
  if (!ev.endDate || ev.endDate === ev.startDate) return fmtDate(ev.startDate);
  const [y1, m1, d1] = ev.startDate.split('-').map(Number);
  const [y2, m2, d2] = ev.endDate.split('-').map(Number);
  if (y1 === y2 && m1 === m2) return `${d1}–${d2} ${MONTHS_ID[m1 - 1]} ${y1}`;
  return `${fmtDate(ev.startDate)} – ${fmtDate(ev.endDate)}`;
}

function fmtMonth(yyyyMm) {
  const [y, m] = String(yyyyMm).split('-').map(Number);
  return `${MONTHS_ID[(m || 1) - 1]} ${y}`;
}

function fmtDayMonth(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return { day: d, mon: MONTHS_SHORT[(m || 1) - 1], year: y };
}

function hargaText(ev) {
  if (typeof ev.harga === 'number') return `Mulai Rp${ev.harga.toLocaleString('id-ID')}`;
  if (ev.harga === 'gratis') return 'Gratis';
  return 'Belum diumumkan';
}

function imgVariant(posterUrl, w) {
  return String(posterUrl || '').replace(/\.webp$/, `-${w}.webp`);
}

function ogVariant(posterUrl) {
  return String(posterUrl || '').replace(/\.webp$/, '-1200.jpg');
}

function schemaDescription(ev) {
  const first = String(ev.description || '').split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
  if (first.length <= 200) return first;
  const cut = first.slice(0, 200);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 120 ? cut.slice(0, lastSpace) : cut).trim();
}

function eventJsonLd(ev, st) {
  const offers = { '@type': 'Offer', url: ev.ticketUrl || ev.sumberUrl, priceCurrency: 'IDR', availability: 'https://schema.org/InStock' };
  if (typeof ev.harga === 'number') offers.price = ev.harga;
  else if (ev.harga === 'gratis') offers.price = 0;
  const o = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: ev.title,
    description: schemaDescription(ev),
    startDate: ev.startDate,
    eventStatus: eventStatusSchema(st),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: ev.venue, address: { '@type': 'PostalAddress', addressLocality: ev.kota } },
    performer: (ev.lineup || []).map((n) => ({ '@type': 'PerformingGroup', name: n })),
    offers,
    image: ogVariant(ev.posterUrl),
  };
  if (ev.endDate) o.endDate = ev.endDate;
  return o;
}

function breadcrumbJsonLd(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t[0], item: `${SITE_URL}${t[1]}` })),
  };
}

const JADWAL_CSS = `<style>
.jadwal-filters{margin:20px 0 8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.jadwal-filters b{font-size:13px;margin-right:2px}
.jadwal-filters a{padding:6px 14px;border:1px solid #e5e5e5;border-radius:999px;font-size:13px;font-weight:600;color:#404040;text-decoration:none}
.jadwal-filters a.active{background:${ACCENT};color:#fff;border-color:${ACCENT}}
.jadwal-month{font-size:20px;margin:32px 0 12px}
.jadwal-card{display:flex;gap:0;text-decoration:none;color:inherit;background:#fff;border:1px solid #e5e5e5;border-radius:16px;overflow:hidden;margin:0 0 16px}
.jadwal-date{width:88px;flex:none;background:${ACCENT};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 8px}
.jadwal-date b{font-size:30px;line-height:1}
.jadwal-date span{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-top:4px}
.jadwal-body{padding:16px;flex:1;min-width:0}
.jadwal-cat{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${ACCENT}}
.jadwal-body h3{font-size:18px;line-height:1.35;margin:6px 0}
.jadwal-venue{font-size:13px;color:#737373}
.jadwal-chip{display:inline-block;margin-top:10px;padding:4px 10px;border-radius:999px;background:#f5f5f5;color:#171717;font-size:12px;font-weight:700}
.jadwal-chip.done{background:#e5e5e5;color:#525252}
.jadwal-fig{margin:0 0 20px}
.jadwal-fig img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;border-radius:16px}
.jadwal-fig figcaption{font-size:13px;color:#737373;margin-top:8px}
.jadwal-lineup{padding-left:20px}
.jadwal-tiket{display:inline-block;background:${ACCENT};color:#fff !important;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:999px;margin:8px 12px 8px 0}
.jadwal-meta{font-size:13px;color:#737373;display:flex;gap:8px;flex-wrap:wrap;padding-bottom:20px;border-bottom:1px solid #f5f5f5}
html.dark .jadwal-card{background:#18181b;border-color:rgba(255,255,255,.1)}
html.dark .jadwal-filters a{border-color:rgba(255,255,255,.15);color:#d4d4d8}
html.dark .jadwal-venue,html.dark .jadwal-meta{color:#a3a3a3}
html.dark .jadwal-chip{background:#27272a}
html.dark .jadwal-chip.done{background:#27272a;color:#a3a3a3}
html.dark .jadwal-fig figcaption{color:#a3a3a3}
</style>`;

function jadwalHubPage(req) {
  const events = loadEvents();
  const today = todayJakarta();
  const q = (req.query || {});
  const kategori = typeof q.kategori === 'string' ? q.kategori : '';
  const kota = typeof q.kota === 'string' ? q.kota : '';
  const cats = [...new Set(events.map((e) => e.kategori))];
  const kotas = [...new Set(events.map((e) => e.kota))];
  const filtered = events.filter((e) => (!kategori || e.kategori === kategori) && (!kota || e.kota === kota));
  const sorted = [...filtered].sort((a, b) => (a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : 0));
  const groups = new Map();
  for (const e of sorted) {
    const k = e.startDate.slice(0, 7);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(e);
  }
  const qs = (kat, ko) => {
    const p = [];
    if (kat) p.push(`kategori=${encodeURIComponent(kat)}`);
    if (ko) p.push(`kota=${encodeURIComponent(ko)}`);
    return p.length ? `?${p.join('&')}` : '';
  };
  const filters = cats.length || kotas.length
    ? `${cats.length ? `<div class="jadwal-filters"><b>Kategori:</b><a href="/jadwal${qs('', kota)}" class="${!kategori ? 'active' : ''}">Semua</a>${cats.map((v) => `<a href="/jadwal${qs(v, kota)}" class="${kategori === v ? 'active' : ''}">${escapeHtml(v)}</a>`).join('')}</div>` : ''}${kotas.length ? `<div class="jadwal-filters"><b>Kota:</b><a href="/jadwal${qs(kategori, '')}" class="${!kota ? 'active' : ''}">Semua</a>${kotas.map((v) => `<a href="/jadwal${qs(kategori, v)}" class="${kota === v ? 'active' : ''}">${escapeHtml(v)}</a>`).join('')}</div>` : ''}`
    : '';
  let listHtml = '';
  for (const [month, items] of groups) {
    listHtml += `<h2 class="jadwal-month">${escapeHtml(fmtMonth(month))}</h2>`;
    listHtml += items.map((e) => {
      const st = deriveStatus(e, today);
      const dm = fmtDayMonth(e.startDate);
      return `<a class="jadwal-card" href="/jadwal/${escapeHtml(e.slug)}"><div class="jadwal-date"><b>${dm.day}</b><span>${dm.mon} ${dm.year}</span></div><div class="jadwal-body"><div class="jadwal-cat">${escapeHtml(e.kategori)}</div><h3>${escapeHtml(e.title)}</h3><div class="jadwal-venue">${escapeHtml(e.venue)}, ${escapeHtml(e.kota)}</div><span class="jadwal-chip${st === 'done' || st === 'cancelled' ? ' done' : ''}">${escapeHtml(statusChip(st, e, today))}</span></div></a>`;
    }).join('');
  }
  if (!listHtml) listHtml = `<p>Belum ada event untuk filter ini. <a href="/jadwal">Lihat semua event</a>.</p>`;
  const nearest = [...events]
    .filter((e) => ['upcoming', 'ongoing'].includes(deriveStatus(e, today)))
    .sort((a, b) => (a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : 0))[0];
  const headline = nearest
    ? `Jadwal Event: ${nearest.title} ${fmtRange(nearest)}`
    : 'Jadwal Event';
  const subline = nearest
    ? `Terdekat: ${nearest.venue}, ${nearest.kota} • ${statusChip(deriveStatus(nearest, today), nearest, today)}`
    : 'Konser, festival, dan esports di Indonesia';
  const body = `<a class="back" style="margin:0 0 20px" href="/">&larr; Beranda</a>
<div style="margin-top:20px"><span class="chip">Jadwal</span></div>
<h1>${escapeHtml(headline)}</h1>
<div class="jadwal-meta"><b>Meramu</b><span>•</span><span>${escapeHtml(subline)}</span></div>
<section><p>Konser, festival, dan pertandingan yang sudah terverifikasi dari sumber resmi promotor atau venue. Event yang sudah lewat tidak dihapus: statusnya berubah menjadi "Sudah berlangsung" dan tetap bisa dibuka.</p></section>
${filters}
${listHtml}
<a class="back" href="/">&larr; Kembali ke Beranda</a>`;
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: events.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/jadwal/${e.slug}`, name: e.title })),
  };
  const extraHead = `${JADWAL_CSS}<script type="application/ld+json">${JSON.stringify(itemList)}</script><script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd([['Beranda', '/'], ['Jadwal Event', '/jadwal']]))}</script>`;
  return {
    title: 'Jadwal Event',
    description: 'Jadwal konser, festival, dan pertandingan esports di Indonesia: tanggal, venue, lineup, dan tautan tiket resmi.',
    canonical: `${SITE_URL}/jadwal`,
    body,
    extraHead,
  };
}

function jadwalDetailPage(req) {
  const events = loadEvents();
  const slug = req.query && req.query.slug;
  const ev = events.find((e) => e.slug === slug);
  if (!ev) return null;
  const today = todayJakarta();
  const st = deriveStatus(ev, today);
  const related = ev.relatedArticleUrl ? `<section><h2>${ev.relatedKind === 'coverage' ? 'Liputan Meramu' : 'Artikel terkait'}</h2><p><a href="${escapeHtml(ev.relatedArticleUrl)}">${escapeHtml(ev.relatedArticleTitle || 'Baca artikel Meramu')}</a>${ev.relatedKind === 'related' ? ' (artikel terkait, bukan liputan event ini)' : ''}</p></section>` : '';
  const cancelNote = st === 'cancelled' ? `<section><h2>Status</h2><p>Event ini dibatalkan oleh penyelenggara.${ev.cancelNote ? ` ${escapeHtml(ev.cancelNote)}` : ''}</p></section>` : '';
  const body = `<a class="back" style="margin:0 0 20px" href="/jadwal">&larr; Jadwal Event</a>
<div style="margin-top:20px"><span class="chip">${escapeHtml(ev.kategori)}</span></div>
<h1>${escapeHtml(ev.title)}</h1>
<div class="jadwal-meta"><span>${escapeHtml(fmtRange(ev))}</span><span>•</span><span>${escapeHtml(ev.venue)}, ${escapeHtml(ev.kota)}</span><span>•</span><span class="jadwal-chip${st === 'done' || st === 'cancelled' ? ' done' : ''}" style="margin-top:0">${escapeHtml(statusChip(st, ev, today))}</span></div>
<figure class="jadwal-fig"><img src="${escapeHtml(imgVariant(ev.posterUrl, 1200))}" width="1200" height="675" alt="${escapeHtml(ev.title)}" /><figcaption>${escapeHtml(ev.posterCredit || '')}</figcaption></figure>
<section><p>${escapeHtml(ev.description)}</p></section>
<section><h2>Lineup</h2><ul class="jadwal-lineup">${(ev.lineup || []).map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul></section>
<section><h2>Tiket</h2><p>Harga: ${escapeHtml(hargaText(ev))}</p><p><a class="jadwal-tiket" href="/keluar/${escapeHtml(ev.slug)}" target="_blank" rel="nofollow sponsored">Tiket resmi</a><a href="${escapeHtml(ev.sumberUrl)}" target="_blank" rel="noreferrer">Sumber resmi ↗</a></p></section>
${cancelNote}
${related}
<section><p>Terakhir diperiksa: ${escapeHtml(fmtDate(ev.lastCheckedAt))}. Jadwal dan harga dapat berubah; periksa selalu halaman resmi penyelenggara sebelum membeli.</p></section>
<a class="back" href="/jadwal">&larr; Kembali ke Jadwal Event</a>`;
  const extraHead = `${JADWAL_CSS}<script type="application/ld+json">${JSON.stringify(eventJsonLd(ev, st))}</script><script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd([['Beranda', '/'], ['Jadwal Event', '/jadwal'], [ev.title, `/jadwal/${ev.slug}`]]))}</script>`;
  return {
    title: ev.title,
    description: ev.description.slice(0, 160),
    canonical: `${SITE_URL}/jadwal/${ev.slug}`,
    body,
    ogImage: ogVariant(ev.posterUrl),
    extraHead,
  };
}

function keluarRedirect(req, res) {
  const slug = req.query && req.query.slug;
  const ev = loadEvents().find((e) => e.slug === slug);
  const dest = ev && (ev.ticketUrl || ev.sumberUrl);
  if (!dest) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(404).send('Event tidak ditemukan');
  }
  const ref = (req.headers && req.headers.referer) || '-';
  console.log(`[keluar] slug=${ev.slug} ts=${new Date().toISOString()} referrer=${ref}`);
  res.setHeader('Location', dest);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  return res.status(302).send(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Mengalihkan…</title></head><body><p><a href="${escapeHtml(dest)}">Lanjutkan ke halaman tiket</a></p></body></html>`);
}

export default async function handler(req, res) {
  const halaman = req.query && req.query.halaman;
  if (halaman === 'keluar') return keluarRedirect(req, res);
  let page = PAGES[halaman];
  if (halaman === 'jadwal') page = jadwalHubPage(req);
  else if (halaman === 'jadwal-detail') page = jadwalDetailPage(req);
  if (!page) {
    const html404 = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Halaman tidak ditemukan — Meramu</title>
<link rel="icon" href="/favicon.ico" />
</head>
<body style="font-family:ui-sans-system,system-ui,sans-serif;padding:40px 20px">
<h1>Halaman tidak ditemukan</h1>
<p><a href="/">Kembali ke Beranda</a></p>
</body>
</html>`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(404).send(html404);
  }
  const title = page.title;
  const description = page.description;
  const canonical = page.canonical || `${SITE_URL}/${halaman}`;
  const body = page.body;
  const ogImage = page.ogImage || 'https://meramu.site/og-image.png';
  const extraHead = page.extraHead || '';

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)} — Meramu</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="alternate" type="application/rss+xml" href="https://meramu.site/feed.xml">
  <meta name="theme-color" content="#0D1B8C">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="icon" href="/favicon.ico" />
<meta name="robots" content="max-image-preview:large" />
<meta property="og:title" content="${escapeHtml(title)} — Meramu" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="${escapeHtml(canonical)}" />
<meta property="og:image" content="${escapeHtml(ogImage)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(title)} — Meramu" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
<meta name="twitter:image" content="${escapeHtml(ogImage)}" />
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Meramu","url":"https://meramu.site","logo":"https://meramu.site/favicon.svg","description":"Baca berita secukupnya, lanjut kerja lagi.","foundingDate":"2026-10-28","sameAs":["https://instagram.com/meramufeed","https://www.threads.net/@meramufeed"]}</script>
${extraHead}
<script>(function(){function meramuLoadGtag(){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config','${GA_ID}');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);}if(document.readyState==='complete'){meramuLoadGtag();}else{window.addEventListener('load',meramuLoadGtag);}})();</script>
<script>(function(){try{if(localStorage.getItem('meramu-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();</script>
<style>
  *{box-sizing:border-box} body{margin:0;font-family:ui-sans-system,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#171717;background:#fff}
  a{color:${ACCENT}} .accent{height:6px;background:${ACCENT}}
  header{border-bottom:1px solid #e5e5e5} .head{max-width:768px;margin:0 auto;padding:16px;display:flex;align-items:center;gap:12px}
  .brand-link{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}
  .badge{width:36px;height:36px;border-radius:10px;background:${ACCENT};color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}
  .brand{font-weight:900;letter-spacing:.02em;color:#0D1B8C} .brand small{display:block;font-size:10px;letter-spacing:normal;color:#000}
  .head nav{margin-left:auto;display:flex;gap:16px;font-size:14px} .head nav a{color:#171717;text-decoration:none;font-weight:600}
  main{max-width:768px;margin:0 auto;padding:28px 20px 56px}
  .chip{display:inline-block;background:${ACCENT};color:#fff;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:999px}
  h1{font-size:30px;line-height:1.2;letter-spacing:-.02em;margin:16px 0 12px}
  .meta{font-size:13px;color:#737373;display:flex;gap:8px;flex-wrap:wrap;padding-bottom:20px;border-bottom:1px solid #f5f5f5}
  .meta b{color:#171717}
  article p{font-size:17px;line-height:1.8;color:#404040;margin:14px 0}
  .social{margin:28px 0;display:flex;gap:8px;flex-wrap:wrap;font-size:14px;font-weight:600}
  .social span{color:#737373}
  .back{display:inline-block;margin-top:32px;font-weight:700;text-decoration:none}
  footer{border-top:1px solid #e5e5e5;padding:24px;text-align:center;font-size:13px;color:#737373}
  @media(max-width:640px){h1{font-size:26px} article p{font-size:16px}}
  html.dark body{background:#09090b;color:#f4f4f5}
  html.dark header{border-bottom-color:rgba(255,255,255,.1)}
  html.dark .brand{color:#8EA2FF}html.dark .brand small{color:#f4f4f5}
  html.dark .head nav a{color:#f4f4f5}
  html.dark .meta{color:#a3a3a3;border-bottom-color:rgba(255,255,255,.1)}
  html.dark .meta b{color:#f4f4f5}
  html.dark article p{color:#d4d4d8}
  html.dark .social span{color:#a3a3a3}
  html.dark footer{border-top-color:rgba(255,255,255,.1);color:#a3a3a3}
  .head-actions{margin-left:0;display:flex;align-items:center;gap:8px;flex:none}
  .meramu-theme-btn,.meramu-menu-btn{width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid #e5e5e5;background:#fff;color:#171717;cursor:pointer;padding:0}
  .meramu-theme-btn svg,.meramu-menu-btn svg{width:20px;height:20px;display:block}
  .meramu-theme-btn .theme-icon-sun{display:none}
  html.dark .meramu-theme-btn .theme-icon-sun{display:inline-flex}
  html.dark .meramu-theme-btn .theme-icon-moon{display:none}
  .meramu-mmenu{
    position: fixed; top: 62px; left: auto; right: 10px; bottom: auto; width: min(420px, calc(100vw - 20px)); max-height: min(72vh, 560px);
    background: #fff; border: 1px solid #ececec; border-radius: 14px;
    box-shadow: 0 12px 28px -14px rgba(0,0,0,.3);
    display: flex; flex-direction: column;
    visibility: hidden; opacity: 0; z-index: 60;
    transition: visibility 300ms ease-in-out, opacity 300ms ease-in-out;
    will-change: opacity;
  }
  .meramu-mmenu.open{ visibility: visible; opacity: 1; }
  .meramu-mmenu-scroll{ overflow: auto; overscroll-behavior: contain;
    padding: 8px 16px; flex: 1; min-height: 0; }
  .meramu-parent{ display: flex; align-items: center; justify-content: space-between;
    width: 100%; min-height: 42px; padding: 10px 0;
    font-family: inherit; font-size: 15.5px; font-weight: 700; color: #171717;
    text-decoration: none; background: none; border: 0; border-bottom: 1px solid #f5f5f5;
    text-align: left; cursor: pointer; }
  .meramu-arrow{ color: #a3a3a3; }
  .meramu-chev{ width: 8px; height: 8px; min-width: 8px;
    border-right: 2px solid currentColor; border-bottom: 2px solid currentColor;
    transform: rotate(45deg); transition: transform 200ms; }
  .meramu-parent-btn[aria-expanded="true"] .meramu-chev{ transform: rotate(-135deg); }
  .meramu-sub{ display: grid; grid-template-rows: 0fr; visibility: hidden;
    transition: grid-template-rows 220ms cubic-bezier(.16,1,.3,1), visibility 220ms; }
  .meramu-sub.open{ grid-template-rows: 1fr; visibility: visible; }
  .meramu-sub>div{ overflow: hidden; min-height: 0; }
  .meramu-cols{ columns: 2; column-gap: 10px; }
  .meramu-child{ break-inside: avoid; display: flex; align-items: center; gap: 7px;
    padding: 6px 2px; font-size: 12.5px; font-weight: 600; color: #4a4a4a;
    text-decoration: none; }
  .meramu-ico{ width: 22px; height: 22px; min-width: 22px; border-radius: 6px;
    background: #0D1B8C; color: #fff; font-size: 9px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center; }
  .meramu-ico svg{width:14px;height:14px;display:block}
  .meramu-kontak-row{ display: flex; align-items: center; gap: 7px;
    padding: 9px 2px; font-size: 13.5px; color: #171717; text-decoration: none; }
  .meramu-handle{ margin-left: auto; font-size: 9.5px; color: #737373; }
  .meramu-mmenu-foot{ flex-shrink: 0; display: flex; align-items: center;
    justify-content: space-between; padding: 12px 16px;
    border-top: 1px solid #e5e5e5; }
  .meramu-mmenu-foot a{ font-size: 14px; font-weight: 600; color: #171717; text-decoration: none; }
  .meramu-foot-theme{ background: none; border: 0; padding: 0;
    font-family: inherit; font-size: 14px; font-weight: 600; color: #171717; cursor: pointer; }
  .scrim{ position: fixed; inset: 0; background: rgba(15,15,20,.28);
    opacity: 0; visibility: hidden; z-index: 55;
    transition: opacity .18s ease; }
  .scrim.open{ opacity: 1; visibility: visible; }
  .meramu-menu-btn{ position: relative; z-index: 70; }
  .meramu-menu-btn::after{ content:""; position:absolute; inset:-4px; }
  .meramu-menu-btn .icon-burger,.meramu-menu-btn .icon-x{ display: inline-flex; }
  .meramu-menu-btn .icon-x{ display: none; }
  .meramu-menu-btn.open .icon-burger{ display: none; }
  .meramu-menu-btn.open .icon-x{ display: inline-flex; }
  html.dark .meramu-theme-btn,html.dark .meramu-menu-btn{background:#18181b;border-color:rgba(255,255,255,.15);color:#f4f4f5}
  html.dark .meramu-mmenu{ background:#18181b; border-color: rgba(255,255,255,.15); }
  html.dark .meramu-parent{ color:#f4f4f5; border-bottom-color:rgba(255,255,255,.1); }
  html.dark .meramu-child{ color:#d4d4d8; }
  html.dark .meramu-kontak-row{ color:#f4f4f5; }
  html.dark .meramu-handle{ color:#a3a3a3; }
  html.dark .meramu-arrow{ color:#a3a3a3; }
  html.dark .meramu-mmenu-foot{ border-top-color:rgba(255,255,255,.1); }
  html.dark .meramu-mmenu-foot a,html.dark .meramu-foot-theme{ color:#f4f4f5; }
  html.dark .scrim{ background: rgba(0,0,0,.5); }
  @media (min-width:769px){
    .meramu-mmenu{ right:max(16px, calc((100vw - 768px)/2 + 16px)); width:380px; }
  }
  @media (prefers-reduced-motion: reduce){
    .meramu-mmenu, .scrim, .meramu-sub, .meramu-chev{ transition: none; }
  }
  @media(max-width:640px){.head nav{display:none}.head-actions{margin-left:auto}}
  section h2{font-size:20px;margin:28px 0 8px}
  section p,section li{font-size:17px;line-height:1.8;color:#404040}
  section p{margin:10px 0} section ul,section ol{padding-left:20px} section li{margin:6px 0}
  html.dark section p,html.dark section li{color:#d4d4d8}
  @media(max-width:640px){section p,section li{font-size:16px}}
</style>
</head>

<body>
<div class="accent"></div>
<header><div class="head"><a href="/" class="brand-link"><div class="badge">M</div><div class="brand">MERAMU<small>Gagasan, kultur, cerita — diramu jadi satu.</small></div></a><nav><a href="/">Beranda</a><a href="https://instagram.com/meramufeed">Instagram</a></nav><div class="head-actions"><button type="button" class="meramu-theme-btn" aria-label="Mode gelap"><span class="theme-icon-moon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></span><span class="theme-icon-sun"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg></span></button><button type="button" class="meramu-menu-btn" aria-label="Menu" aria-expanded="false"><span class="icon-burger"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg></span><span class="icon-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span></button></div></div><nav class="meramu-mmenu"><div class="meramu-mmenu-scroll"><a class="meramu-parent" href="/">Beranda<span class="meramu-arrow">→</span></a><a class="meramu-parent" href="/jadwal">Jadwal Event<span class="meramu-arrow">→</span></a><button type="button" class="meramu-parent meramu-parent-btn" aria-expanded="false" aria-controls="meramu-sub-rubrik">Rubrik<span class="meramu-chev"></span></button><div class="meramu-sub" id="meramu-sub-rubrik"><div><div class="meramu-cols"><a class="meramu-child" href="/kategori/pop-culture"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3L14.5 8.5L20.5 9.3L16.1 13.5L17.2 19.5L12 16.6L6.8 19.5L7.9 13.5L3.5 9.3L9.5 8.5Z"/></svg></span>Pop Culture</a><a class="meramu-child" href="/kategori/ekonomi-kreatif"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.3 11c.7.5 1.3 1.3 1.3 2h4c0-.7.6-1.5 1.3-2A6 6 0 0 0 12 3z"/><path d="M10 18.5h4M10 21h4"/></svg></span>Ekonomi Kreatif</a><a class="meramu-child" href="/kategori/musik"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor" stroke="none"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor" stroke="none"/></svg></span>Musik</a><a class="meramu-child" href="/kategori/entertainment"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg></span>Entertainment</a><a class="meramu-child" href="/kategori/lifestyle"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.5-9-9c-1.5-3.5 1-7 4.5-7 2 0 3.5 1 4.5 2.5C13 5 14.5 4 16.5 4 20 4 22.5 7.5 21 11c-2 4.5-9 9-9 9z"/></svg></span>Lifestyle</a><a class="meramu-child" href="/kategori/tech"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 6V3M15 6V3M9 18v3M15 18v3M6 9H3M6 15H3M18 9h3M18 15h3"/></svg></span>Tech</a><a class="meramu-child" href="/kategori/berita-umum"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h5M8 12h5M8 15h3"/><rect x="14" y="8.5" width="3.5" height="3.5" fill="currentColor" stroke="none"/></svg></span>Berita Umum</a><a class="meramu-child" href="/kategori/sports"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4c-3 5-3 11 0 16M4.5 9.5c4 2 11 2 15 0"/></svg></span>Sports</a><a class="meramu-child" href="/kategori/esports"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 5 5c0 2.5-1.5 4-3.5 4-1.5 0-2-.8-3-1.5h-7c-1 .7-1.5 1.5-3 1.5C3.5 16 2 14.5 2 12a5 5 0 0 1 5-5z"/><circle cx="8" cy="12" r="1" fill="currentColor" stroke="none"/><path d="M15 11v2M14 12h2"/></svg></span>Esports</a><a class="meramu-child" href="/kategori/politik"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-5 9 5M4 20h16M6 20v-7M10 20v-7M14 20v-7M18 20v-7"/></svg></span>Politik</a><a class="meramu-child" href="/"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="6" height="6" rx="1.5"/><rect x="13" y="5" width="6" height="6" rx="1.5"/><rect x="5" y="13" width="6" height="6" rx="1.5"/><rect x="13" y="13" width="6" height="6" rx="1.5"/></svg></span>Semua</a></div></div></div><button type="button" class="meramu-parent meramu-parent-btn" aria-expanded="false" aria-controls="meramu-sub-kontak">Kontak<span class="meramu-chev"></span></button><div class="meramu-sub" id="meramu-sub-kontak"><div><a class="meramu-kontak-row" href="https://instagram.com/meramufeed"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/></svg></span>Instagram<span class="meramu-handle">@meramufeed</span></a><a class="meramu-kontak-row" href="https://www.threads.net/@meramufeed"><span class="meramu-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="Arial, Helvetica, sans-serif">@</text></svg></span>Threads<span class="meramu-handle">@meramufeed</span></a><a class="meramu-kontak-row" href="https://x.com/meramudotco"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></span>X / Twitter<span class="meramu-handle">@meramudotco</span></a><a class="meramu-kontak-row" href="mailto:sapa@meramu.site"><span class="meramu-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7l8 6 8-6"/></svg></span>Email redaksi<span class="meramu-handle">sapa@meramu.site</span></a></div></div><a class="meramu-parent" href="/tentang">Tentang<span class="meramu-arrow">→</span></a><a class="meramu-parent" href="/privasi">Privasi<span class="meramu-arrow">→</span></a><a class="meramu-parent" href="/tentang">Redaksi<span class="meramu-arrow">→</span></a><a class="meramu-parent" href="/beriklan">Beriklan<span class="meramu-arrow">→</span></a></div><div class="meramu-mmenu-foot"><a href="/cari">Cari</a><button type="button" class="meramu-foot-theme">Mode gelap</button></div></nav></header><div class="scrim" aria-hidden="true"></div><script>(function(){var themeBtn=document.querySelector('.meramu-theme-btn');var menuBtn=document.querySelector('.meramu-menu-btn');var menu=document.querySelector('.meramu-mmenu');function syncTheme(){if(!themeBtn)return;var dark=document.documentElement.classList.contains('dark');themeBtn.setAttribute('aria-label',dark?'Mode terang':'Mode gelap');var footTheme=document.querySelector('.meramu-foot-theme');if(footTheme)footTheme.textContent=dark?'Mode terang':'Mode gelap';}syncTheme();if(themeBtn){themeBtn.addEventListener('click',function(){var dark=document.documentElement.classList.toggle('dark');try{localStorage.setItem('meramu-theme',dark?'dark':'light');}catch(e){}syncTheme();});}if(menuBtn&&menu){var scrim=document.querySelector('.scrim');var subBtns=menu.querySelectorAll('.meramu-parent-btn');function setSub(btn,open){var sub=document.getElementById(btn.getAttribute('aria-controls'));if(sub)sub.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false');}function closeSubs(){subBtns.forEach(function(b){setSub(b,false);});}function setMenu(open){menu.classList.toggle('open',open);menuBtn.classList.toggle('open',open);if(scrim)scrim.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',open?'true':'false');if(!open)closeSubs();}menuBtn.addEventListener('click',function(){setMenu(!menu.classList.contains('open'));});if(scrim){scrim.addEventListener('click',function(){setMenu(false);});}subBtns.forEach(function(btn){btn.addEventListener('click',function(){var sub=document.getElementById(btn.getAttribute('aria-controls'));var willOpen=sub&&!sub.classList.contains('open');closeSubs();setSub(btn,!!willOpen);});});menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});var footTheme=menu.querySelector('.meramu-foot-theme');if(footTheme&&themeBtn){footTheme.addEventListener('click',function(){themeBtn.click();});}document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});}})();</script>
<main>${body}</main>

<footer>MERAMU — Portal Berita<br /><a href="/">Beranda</a> • <a href="/tentang">Tentang</a> • <a href="/privasi">Privasi</a> • <a href="/kontak">Kontak</a> • <a href="/pedoman">Pedoman</a> • <a href="/koreksi">Koreksi</a> • <a href="/beriklan">Beriklan</a></footer>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  return res.status(200).send(html);
}
