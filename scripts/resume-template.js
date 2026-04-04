import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function buildResumeHtml(data) {
  const { personal, skills, experience, projects, education, achievements, languages } = data;

  const skillsByCategory = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s.name);
    return acc;
  }, {});

  const skillsHtml = Object.entries(skillsByCategory)
    .map(([cat, names]) => `
      <div class="skill-row">
        <span class="skill-cat">${cat}:</span>
        <span>${names.join(', ')}</span>
      </div>
    `).join('');

  const expHtml = experience.map(exp => `
    <div class="entry">
      <div class="entry-header">
        <div>
          <strong>${exp.position}</strong> &mdash; ${exp.company}
          ${exp.location ? `<span class="location">&bull; ${exp.location}</span>` : ''}
        </div>
        <span class="date">${exp.duration}</span>
      </div>
      <p class="entry-desc">${exp.description}</p>
      ${exp.highlights ? `<ul>${exp.highlights.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
    </div>
  `).join('');

  const projectsHtml = projects.map(proj => `
    <div class="entry">
      <div class="entry-header">
        <div>
          <strong>${proj.title}</strong>
          ${proj.featured ? '<span class="location">&bull; Featured NPM Package</span>' : ''}
          <span class="location">&bull; ${proj.tech.join(', ')}</span>
        </div>
        ${proj.link && proj.link !== '#' ? `<span class="date">${proj.link.replace('https://', '').replace('www.', '')}</span>` : ''}
      </div>
      <p class="entry-desc">${proj.description}</p>
    </div>
  `).join('');

  const eduHtml = education.map(edu => `
    <div class="entry">
      <div class="entry-header">
        <div>
          <strong>${edu.school}</strong>
          <span class="location">&bull; ${edu.degree} ${edu.note ? `(${edu.note})` : ''}</span>
        </div>
        <span class="date">${edu.year}</span>
      </div>
    </div>
  `).join('');

  const achievementHtml = achievements ? achievements.map(ach => `<li>${ach}</li>`).join('') : '';
  const languagesHtml = languages ? languages.join(', ') : '';

  const contactItems = [
    personal.phone ? `<span>${personal.phone}</span>` : null,
    personal.email ? `<a href="mailto:${personal.email}">${personal.email}</a>` : null,
    personal.location ? `<span>${personal.location}</span>` : null,
    ...personal.socials.map(s => `<a href="${s.url}">${s.url.replace('https://', '').replace('http://', '').replace('www.', '')}</a>`)
  ].filter(Boolean).join(' &nbsp;&bull;&nbsp; ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${personal.name} - Resume</title>
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 10.5pt;
      color: #000;
      background: #fff;
      line-height: 1.25;
    }
    
    @page {
      size: A4;
      margin: 15mm 16mm;
    }

    body {
      width: 100%;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .header { text-align: center; margin-bottom: 8pt; }
    .header h1 { font-size: 20pt; font-weight: 700; text-transform: uppercase; }
    .header .role { font-size: 11pt; font-weight: 700; margin-top: 2pt; color: #111; }
    .header .contact { font-size: 9.5pt; margin-top: 4pt; }
    hr { border: none; border-top: 1px solid #000; margin: 6pt 0 6pt; }
    .section-title {
      font-size: 10.5pt;
      font-weight: 700;
      text-transform: uppercase;
      border-bottom: 1px solid #000;
      padding-bottom: 1pt;
      margin-bottom: 6pt;
      margin-top: 8pt;
    }
    .skill-row { font-size: 10pt; margin-bottom: 2pt; }
    .skill-cat { font-weight: 700; }
    .entry { margin-bottom: 6pt; page-break-inside: avoid; }
    .entry-header { display: flex; justify-content: space-between; align-items: baseline; }
    .entry-header strong { font-size: 10.5pt; }
    .location { font-size: 9.5pt; margin-left: 4pt; font-style: italic; }
    .date { font-size: 10pt; font-style: italic; white-space: nowrap; }
    .entry-desc { font-size: 10pt; margin-top: 1pt; margin-bottom: 2pt; }
    ul { padding-left: 14pt; margin-top: 1pt; }
    ul li { font-size: 10pt; margin-bottom: 1pt; }
    .summary-text { font-size: 10pt; line-height: 1.35; }
    .lang-text { font-size: 10pt; }
  </style>
</head>
<body>
    <div class="header">
      <h1>${personal.name}</h1>
      <div class="role">${personal.role}</div>
      <div class="contact">${contactItems}</div>
    </div>

    <hr />

    <div class="section-title">Summary</div>
    <p class="summary-text">${personal.bio}</p>

    <div class="section-title">Technical Skills</div>
    ${skillsHtml}

    <div class="section-title">Professional Experience</div>
    ${expHtml}

    <div class="section-title">Projects</div>
    ${projectsHtml}

    <div class="section-title">Education</div>
    ${eduHtml}

    ${achievements ? `
    <div class="section-title">Achievements & Awards</div>
    <ul>${achievementHtml}</ul>
    ` : ''}

    ${languages ? `
    <div class="section-title">Languages</div>
    <p class="lang-text">${languagesHtml}</p>
    ` : ''}
</body>
</html>`;
}
