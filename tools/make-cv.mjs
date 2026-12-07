// Membuat CV (ID & EN) dari content/site.json.
// Pakai: node tools/make-cv.mjs  -> tools/out/cv-id.html & cv-en.html
// Lalu cetak ke PDF, mis.: google-chrome --headless --print-to-pdf=static/files/cv-ahmad-sholihin-id.pdf --no-pdf-header-footer tools/out/cv-id.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const out = new URL('./out/', import.meta.url); mkdirSync(out, { recursive: true });
const c = site.contact;
for (const lang of ['id', 'en']) {
  const t = site.lang[lang], v = t.cv;
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>CV ${esc(site.name)}</title><style>
@page{size:A4;margin:14mm 15mm}
*{box-sizing:border-box}body{margin:0;font:10.2pt/1.45 Arial,Helvetica,sans-serif;color:#1b2433}
h1{font-size:21pt;margin:0;color:#0f1f3a;letter-spacing:-.01em}
.role{font-size:11.5pt;font-weight:700;color:#7a4d00;margin:2px 0 4px}
.contact{font-size:9.2pt;color:#3a4558;border-bottom:2.5px solid #0f1f3a;padding-bottom:7px;margin-bottom:4px}
.contact a{color:#3a4558;text-decoration:none}
h2{break-after:avoid;font-size:10.5pt;text-transform:uppercase;letter-spacing:.06em;color:#0f1f3a;border-bottom:1px solid #cfd6e2;padding-bottom:2px;margin:11px 0 5px}
p{margin:0 0 4px}
.job{margin-bottom:7px;break-inside:avoid}
.job-h{display:flex;justify-content:space-between;gap:10px}
.job-h strong{color:#0f1f3a}
.muted{color:#5b6678}
ul{margin:2px 0 0;padding-left:15px}li{margin-bottom:1px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:2px 18px}
.skill b{color:#0f1f3a}
</style></head><body>
<h1>${esc(site.nameWithTitle)}</h1>
<div class="role">${esc(t.role)} · ${esc(site.tagline)}</div>
<div class="contact">${esc(t.location)} · ${esc(c.whatsappDisplay)} · <a href="mailto:${c.email}">${esc(c.email)}</a> · <a href="${c.linkedin}">${esc(c.linkedinDisplay)}</a> · ${esc(v.web)}: <a href="${site.siteUrl}${lang === 'en' ? 'en/' : ''}">${esc(site.siteUrl.replace('https://', ''))}${lang === 'en' ? 'en/' : ''}</a></div>
<h2>${esc(v.summaryTitle)}</h2>
${t.about.profile.map(p => `<p>${esc(p)}</p>`).join("")}
<h2>${esc(v.expTitle)}</h2>
${t.experience.map(e => `<div class="job"><div class="job-h"><span><strong>${esc(e.role)}</strong> · ${esc(e.company)}</span><span class="muted">${esc(e.period)}</span></div>
<div class="muted">${esc(e.industry)}${e.note ? ' · ' + esc(e.note) : ''}</div><ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}
<h2>${esc(v.skillsTitle)}</h2>
${t.skills.map(s => `<p class="skill"><b>${esc(s.title)}:</b> ${esc(s.items.join(', '))}</p>`).join('')}
<h2>${esc(v.certTitle)}</h2>
<div class="grid">${t.certs.map(x => `<div>• ${esc(x.name)} <span class="muted">– ${esc(x.issuer)}${x.valid ? ' · ' + esc(t.validLabel) + ' ' + esc(x.valid) : ''}</span></div>`).join('')}</div>
<h2>${esc(v.eduTitle)}</h2>
<div class="job-h"><span><strong>${esc(t.education.degree)}</strong> · ${esc(t.education.school)}</span><span class="muted">${esc(t.education.period)}</span></div>
<p class="muted">${esc(t.education.detail)}</p>
<h2>${esc(v.extraTitle)}</h2>
<ul>${v.extra.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
</body></html>`;
  writeFileSync(new URL(`cv-${lang}.html`, out), html);
}
console.log('CV HTML dibuat di tools/out/');
