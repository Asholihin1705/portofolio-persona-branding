const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const icons = {
  truck: '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  wa: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'
};
const icon = (n, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;

// Pola garis kontur peta tambang (dipakai sebagai latar)
const contour = (cls) => `<svg class="${cls}" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">${
  Array.from({ length: 11 }, (_, k) => {
    const r = 40 + k * 34;
    return `<path d="M${400 - r * 1.5} 300 C ${400 - r * 1.4} ${300 - r * 0.9}, ${400 + r * 0.6} ${300 - r * 1.1}, ${400 + r * 1.45} ${300 - r * 0.2} S ${400 + r * 0.2} ${300 + r * 1.05}, ${400 - r * 1.5} 300 Z" transform="rotate(${k * 4} 400 300)"/>`;
  }).join('')}</g></svg>`;

const months = (s, e) => { const [a, b] = s.split('-').map(Number); const now = new Date(); const [c, d] = e ? e.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]; return (c - a) * 12 + (d - b) + 1; };
const fmtDur = (m, t) => { const y = Math.floor(m / 12), r = m % 12; return [y ? `${y} ${t.durYear}` : '', r ? `${r} ${t.durMonth}` : ''].filter(Boolean).join(' '); };

export function render(site, lang, root, articles = []) {
  const t = site.lang[lang];
  const S = t.sections;
  const other = lang === 'id' ? 'en' : 'id';
  const otherHref = lang === 'id' ? 'en/' : '../';
  const url = lang === 'id' ? site.siteUrl : site.siteUrl + 'en/';
  const c = site.contact;
  const wa = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.waMessage)}`;
  const cats = Object.keys(site.categories);
  const mining = t.experience.filter(e => e.mining);
  const totalMining = fmtDur(mining.reduce((n, e) => n + months(e.start, e.end), 0), t);
  const navKeys = ['about', 'experience', 'skills', 'certs', 'projects', 'insights', 'contact'];
  const nav = navKeys.map(k => `<li><a href="#${S[k][0]}">${esc(S[k][1])}</a></li>`).join('');
  const statFmt = s => (s.decimals ? s.value.toFixed(s.decimals).replace('.', lang === 'id' ? ',' : '.') : s.value);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: t.role, url,
    image: site.siteUrl + 'assets/img/hero.jpg', email: 'mailto:' + c.email, sameAs: [c.linkedin],
    worksFor: { '@type': 'Organization', name: 'PT Mandala Karya Prima' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Dian Nuswantoro' },
    address: { '@type': 'PostalAddress', addressLocality: 'Semarang', addressRegion: 'Jawa Tengah', addressCountry: 'ID' }
  };

  return `<!doctype html>
<html lang="${t.htmlLang}" class="no-js">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.remove("no-js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#0b1424">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="id" href="${site.siteUrl}">
<link rel="alternate" hreflang="en" href="${site.siteUrl}en/">
<link rel="alternate" hreflang="x-default" href="${site.siteUrl}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.siteUrl}assets/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="preload" as="image" href="${root}assets/img/hero.webp" type="image/webp">
<link rel="stylesheet" href="${root}assets/css/style.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<div class="progress" aria-hidden="true"><span></span></div>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#${S.home[0]}"><span class="brand-mark" aria-hidden="true">AS</span><span class="brand-name">${esc(site.name)}</span></a>
    <nav aria-label="Menu">
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-list"><span class="bars" aria-hidden="true"></span>${esc(t.menu)}</button>
      <ul id="nav-list" class="nav-list">${nav}</ul>
    </nav>
    <a class="lang-switch" href="${otherHref}" hreflang="${other}" lang="${other}" title="${esc(t.switchAria)}">${esc(t.switchLabel)}</a>
  </div>
</header>

<main id="main">
<!-- 01 HOME -->
<section class="hero" id="${S.home[0]}">
  <img class="hero-bg" src="${root}assets/img/pit.svg" alt="" width="1600" height="900">
  ${contour('hero-contour')}
  <div class="container hero-grid">
    <div class="hero-text">
      <p class="hello"><span class="dot"></span>${esc(site.nameWithTitle)}</p>
      <h1>${esc(t.role)}</h1>
      <p class="tagline">${site.tagline.split('|').map(x => `<span>${esc(x.trim())}</span>`).join('')}</p>
      <p class="lead">${esc(t.heroSummary)}</p>
      <ul class="strengths">${t.strengths.map(s => `<li>${icon('check', 'icon icon-sm')}${esc(s)}</li>`).join('')}</ul>
      <div class="cta">
        <a class="btn btn-primary" href="${root}${t.cv.file}" download>${icon('download')}${esc(t.ctaCv)}</a>
        <a class="btn btn-light" href="#${S.contact[0]}">${esc(t.ctaContact)}${icon('arrow')}</a>
      </div>
    </div>
    <div class="hero-visual">
      <figure class="portrait">
        <picture>
          <source srcset="${root}assets/img/hero.webp" type="image/webp">
          <img src="${root}assets/img/hero.jpg" width="822" height="900" alt="${esc(t.heroAlt)}" fetchpriority="high">
        </picture>
      </figure>
      <div class="float float-a"><strong>${esc(t.stats[1].prefix || '')}700</strong><span>${esc(t.stats[1].label)}</span></div>
      <div class="float float-b">${icon('shield', 'icon')}<span>POP · AK3 Umum<br><small>BNSP</small></span></div>
      <p class="float float-c">${icon('pin', 'icon icon-sm')}${esc(t.available)}</p>
    </div>
  </div>
  <div class="container">
    <ul class="stats">${t.stats.map(s => `<li><strong>${esc(s.prefix || '')}<span class="count" data-to="${s.value}" data-dec="${s.decimals || 0}" data-sep="${lang === 'id' ? ',' : '.'}">${esc(statFmt(s))}</span>${esc(s.suffix || '')}</strong><span class="stat-label">${esc(s.label)}</span></li>`).join('')}</ul>
  </div>
  <a class="scroll-cue" href="#${S.about[0]}"><span>${esc(t.scroll)}</span></a>
</section>

<!-- 02 ABOUT -->
<section class="section" id="${S.about[0]}">
  <div class="container about-grid">
    <figure class="about-photo reveal">
      <picture>
        <source srcset="${root}assets/img/about.webp" type="image/webp">
        <img src="${root}assets/img/about.jpg" width="700" height="1050" alt="${esc(t.about.alt)}" loading="lazy">
      </picture>
      <figcaption><strong>${esc(totalMining)}</strong><span>${esc(t.totalMining)}</span></figcaption>
    </figure>
    <div>
      <p class="kicker">${esc(t.about.kicker)}</p>
      <h2 class="reveal">${esc(t.about.title)}</h2>
      <div class="reveal">${t.about.profile.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <h3 class="sub">${esc(t.about.pillarsTitle)}</h3>
      <div class="pillars">
        ${t.about.pillars.map((p, k) => `<article class="pillar reveal">${icon(k ? 'cpu' : 'truck')}<h4>${esc(p.title)}</h4><p>${esc(p.text)}</p></article>`).join('')}
      </div>
      <div class="edu reveal">${icon('cap')}<div><span class="mini">${esc(t.eduLabel)}</span><strong>${esc(t.education.degree)} · ${esc(t.education.school)}</strong><span>${esc(t.education.period)} · ${esc(t.education.detail)}</span></div></div>
    </div>
  </div>
  <div class="container">
    <h3 class="sub">${esc(t.about.journeyTitle)}</h3>
    <ol class="journey reveal">${t.about.journey.map(([y, x]) => `<li><span class="yr">${esc(y)}</span><span>${esc(x)}</span></li>`).join('')}</ol>
    <div class="goal reveal">${icon('target')}<div><h3>${esc(t.about.goalTitle)}</h3><p>${esc(t.about.goal)}</p></div></div>
  </div>
</section>

<!-- 03 EXPERIENCE -->
<section class="section section-dark" id="${S.experience[0]}">
  ${contour('section-contour')}
  <div class="container">
    <p class="kicker">${esc(t.expKicker)}</p>
    <div class="head-row">
      <h2>${esc(t.expTitle)}</h2>
      <p class="total-mining">${esc(t.totalMining)}: <strong data-total-mining='${JSON.stringify(mining.map(e => [e.start, e.end]))}' data-y="${esc(t.durYear)}" data-m="${esc(t.durMonth)}">${esc(totalMining)}</strong></p>
    </div>
    <ol class="timeline">
      ${t.experience.map(e => `<li class="job reveal${e.current ? ' is-current' : ''}${e.mining ? ' is-mining' : ''}">
        <div class="job-side">
          <span class="period">${esc(e.period)}</span>
          <span class="dur"${e.current ? ` data-start="${e.start}" data-y="${esc(t.durYear)}" data-m="${esc(t.durMonth)}"` : ''}>${esc(fmtDur(months(e.start, e.end), t))}</span>
          ${e.current ? `<span class="badge">${esc(t.present)}</span>` : ''}
        </div>
        <div class="job-card">
          <h3>${esc(e.role)}</h3>
          <p class="company">${esc(e.company)} <span>· ${esc(e.industry)}</span></p>
          ${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}
          <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      </li>`).join('\n      ')}
    </ol>
  </div>
</section>

<!-- 04 SKILLS -->
<section class="section" id="${S.skills[0]}">
  <div class="container">
    <p class="kicker">${esc(t.skillsKicker)}</p>
    <h2>${esc(t.skillsTitle)}</h2>
    <div class="skills">
      ${t.skills.map((s, k) => `<article class="skill reveal">
        <div class="skill-top"><span class="skill-icon">${icon(s.icon)}</span><span class="skill-no">${String(k + 1).padStart(2, '0')}</span></div>
        <h3>${esc(s.title)}</h3>
        <ul>${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- 05 CERTIFICATIONS -->
<section class="section section-tint" id="${S.certs[0]}">
  <div class="container">
    <p class="kicker">${esc(t.certKicker)}</p>
    <h2>${esc(t.certTitle)}</h2>
    <ul class="certs">
      ${t.certs.map(x => `<li class="cert reveal"><span class="cert-seal">${icon('award')}</span><div><span class="cert-tag">${esc(x.tag)}</span><strong>${esc(x.name)}</strong><span class="issuer">${esc(x.issuer)}</span>${x.valid ? `<span class="valid">${esc(t.validLabel)} ${esc(x.valid)}</span>` : ''}</div></li>`).join('\n      ')}
    </ul>
    <p class="fine">${esc(t.certNote)}</p>
  </div>
</section>

<!-- 06 PROJECTS -->
<section class="section" id="${S.projects[0]}">
  <div class="container">
    <p class="kicker">${esc(t.projKicker)}</p>
    <h2>${esc(t.projTitle)}</h2>
    <div class="filters" role="group" aria-label="Filter">
      <button class="filter is-active" data-filter="all" aria-pressed="true">${esc(t.filterAll)}</button>
      ${cats.map(k => `<button class="filter" data-filter="${k}" aria-pressed="false">${esc(site.categories[k][lang])}</button>`).join('\n      ')}
    </div>
    <div class="projects">
      ${t.projects.map(p => `<article class="project reveal" data-cat="${p.cat}">
        <span class="tag tag-${p.cat}">${esc(site.categories[p.cat][lang])}</span>
        <h3>${esc(p.title)}</h3>
        <p class="problem"><b>${esc(t.labels.problem)}.</b> ${esc(p.problem)}</p>
        <details>
          <summary>${esc(t.labels.open)}</summary>
          <ol class="steps">
            <li><b>${esc(t.labels.solution)}</b>${esc(p.solution)}</li>
            <li><b>${esc(t.labels.process)}</b>${esc(p.process)}</li>
            <li><b>${esc(t.labels.result)}</b>${esc(p.result)}</li>
          </ol>
        </details>
      </article>`).join('\n      ')}
      <article class="project project-soon reveal" data-cat="${t.soon.cat}">
        <span class="tag tag-soon">${esc(t.soon.badge)}</span>
        <h3>${esc(t.soon.title)}</h3>
        <p>${esc(t.soon.text)}</p>
      </article>
    </div>
  </div>
</section>

<!-- 07 INSIGHTS -->
<section class="section section-tint" id="${S.insights[0]}">
  <div class="container">
    <p class="kicker">${esc(t.insKicker)}</p>
    <h2>${esc(t.insTitle)}</h2>
    <p class="intro">${esc(t.insIntro)}</p>
    <div class="insights">
      ${articles.map(a => { const x = a[lang]; const href = (lang === 'id' ? 'artikel/' : 'insights/') + a.slug[lang] + '/'; return `<a class="insight insight-link reveal" href="${href}"><span class="ins-cat">${esc(x.cat)}</span><h3>${esc(x.title)}</h3><p>${esc(x.excerpt)}</p><span class="ins-more">${esc(t.art.more)} · ${a.read} ${esc(t.art.read)}${icon('arrow', 'icon icon-sm')}</span></a>`; }).join('\n      ')}
      ${t.insights.map(([cat, title]) => `<article class="insight insight-soon reveal"><span class="ins-cat">${esc(cat)}</span><h3>${esc(title)}</h3><span class="ins-soon">${icon('pen', 'icon icon-sm')}${esc(t.insBadge)}</span></article>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- 08 CONTACT -->
<section class="section section-dark contact" id="${S.contact[0]}">
  ${contour('section-contour')}
  <div class="container contact-grid">
    <div>
      <p class="kicker">${esc(t.contact.kicker)}</p>
      <h2>${esc(t.contact.title)}</h2>
      <p class="lead">${esc(t.contact.text)}</p>
      <div class="channels">
        <a class="channel" href="${c.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}<span><small>LinkedIn</small>${esc(c.linkedinDisplay)}</span></a>
        <a class="channel" href="mailto:${c.email}">${icon('mail')}<span><small>Email</small>${esc(c.email)}</span></a>
        <a class="channel" href="${wa}" target="_blank" rel="noopener">${icon('wa')}<span><small>WhatsApp</small>${esc(c.whatsappDisplay)}</span></a>
      </div>
      <a class="btn btn-primary" href="${root}${t.cv.file}" download>${icon('download')}${esc(t.ctaCv)}</a>
    </div>
    <form class="form" id="contact-form" data-wa="${c.whatsapp}" data-mail="${c.email}" data-subject="${esc(t.contact.mailSubject)}" data-greeting="${esc(t.contact.greeting)}" novalidate>
      <h3>${esc(t.contact.formTitle)}</h3>
      <label>${esc(t.contact.name)}<input name="name" autocomplete="name" required></label>
      <label>${esc(t.contact.company)}<input name="company" autocomplete="organization"></label>
      <label>${esc(t.contact.purpose)}<select name="purpose">${t.contact.purposes.map(p => `<option>${esc(p)}</option>`).join('')}</select></label>
      <label>${esc(t.contact.message)}<textarea name="message" rows="4" required></textarea></label>
      <div class="form-actions">
        <a class="btn btn-wa" id="send-wa" href="${wa}" target="_blank" rel="noopener">${icon('wa')}${esc(t.contact.sendWa)}</a>
        <a class="btn btn-outline" id="send-mail" href="mailto:${c.email}">${icon('mail')}${esc(t.contact.sendMail)}</a>
      </div>
      <p class="fine">${esc(t.contact.formNote)}</p>
    </form>
  </div>
</section>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <p><strong>${esc(site.name)}</strong> · ${esc(t.footerNote)} · ${esc(t.location)}</p>
    <p>© <span data-year>2026</span> · <a href="${otherHref}" hreflang="${other}" lang="${other}">${other === 'en' ? 'English' : 'Bahasa Indonesia'}</a></p>
  </div>
</footer>
<a class="to-top" href="#${S.home[0]}" aria-label="${esc(t.backTop)}">${icon('up')}</a>
<a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a>
<script src="${root}assets/js/main.js" defer></script>
</body>
</html>
`;
}

const fmtDate = (iso, t) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${t.art.months[m - 1]} ${y}`; };

export function renderArticle(site, lang, art, articles) {
  const t = site.lang[lang];
  const x = art[lang];
  const root = lang === 'id' ? '../../' : '../../../';
  const home = lang === 'id' ? '../../' : '../../';
  const otherLang = lang === 'id' ? 'en' : 'id';
  const otherHref = lang === 'id' ? `../../en/insights/${art.slug.en}/` : `../../../artikel/${art.slug.id}/`;
  const url = site.siteUrl + (lang === 'id' ? `artikel/${art.slug.id}/` : `en/insights/${art.slug.en}/`);
  const altId = site.siteUrl + `artikel/${art.slug.id}/`, altEn = site.siteUrl + `en/insights/${art.slug.en}/`;
  const c = site.contact;
  const body = x.body.map(([k, v]) => k === 'h' ? `<h2>${esc(v)}</h2>` : k === 'p' ? `<p>${esc(v)}</p>` : k === 'f' ? `<p class="formula">${esc(v)}</p>` : `<ul>${v.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('\n    ');
  const others = articles.filter(a => a !== art).map(a => `<a class="insight insight-link" href="../${a.slug[lang]}/"><span class="ins-cat">${esc(a[lang].cat)}</span><h3>${esc(a[lang].title)}</h3><span class="ins-more">${esc(t.art.more)}${icon('arrow', 'icon icon-sm')}</span></a>`).join('');
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: x.title, description: x.excerpt, datePublished: art.date, inLanguage: lang, author: { '@type': 'Person', name: site.name, url: site.siteUrl }, mainEntityOfPage: url, image: site.siteUrl + 'assets/img/og-image.jpg' };
  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.remove("no-js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(x.title)} – ${esc(site.name)}</title>
<meta name="description" content="${esc(x.excerpt)}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#0b1424">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="id" href="${altId}">
<link rel="alternate" hreflang="en" href="${altEn}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(x.title)}">
<meta property="og:description" content="${esc(x.excerpt)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.siteUrl}assets/img/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${root}assets/css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="article-page">
<a class="skip" href="#main">${esc(t.skip)}</a>
<div class="progress" aria-hidden="true"><span></span></div>
<header class="site-header is-solid">
  <div class="container header-inner">
    <a class="brand" href="${home}"><span class="brand-mark" aria-hidden="true">AS</span><span class="brand-name">${esc(site.name)}</span></a>
    <a class="back" href="${home}#${t.sections.insights[0]}">← ${esc(t.art.back)}</a>
    <a class="lang-switch" href="${otherHref}" hreflang="${otherLang}" lang="${otherLang}" title="${esc(t.switchAria)}">${esc(t.switchLabel)}</a>
  </div>
</header>
<main id="main">
<header class="article-hero">
  ${contour('hero-contour')}
  <div class="container narrow">
    <span class="ins-cat">${esc(x.cat)}</span>
    <h1>${esc(x.title)}</h1>
    <p class="lead">${esc(x.excerpt)}</p>
    <p class="meta"><img src="${root}assets/img/hero.webp" width="44" height="44" alt=""> <span>${esc(t.art.by)} <strong>${esc(site.name)}</strong><br>${esc(fmtDate(art.date, t))} · ${art.read} ${esc(t.art.read)}</span></p>
  </div>
</header>
<article class="container narrow prose">
    ${body}
</article>
<section class="container narrow">
  <div class="goal">${icon('target')}<div><h3>${esc(t.art.cta)}</h3><p><a class="btn btn-primary" href="${home}#${t.sections.contact[0]}">${esc(t.art.ctaBtn)}</a></p></div></div>
  <h2 class="sub">${esc(t.art.other)}</h2>
  <div class="insights insights-3">${others}</div>
</section>
</main>
<footer class="site-footer">
  <div class="container footer-inner">
    <p><strong>${esc(site.name)}</strong> · ${esc(t.footerNote)} · ${esc(t.location)}</p>
    <p>© <span data-year>2026</span></p>
  </div>
</footer>
<a class="wa-float" href="https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.waMessage)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a>
<script src="${root}assets/js/main.js" defer></script>
</body>
</html>
`;
}
