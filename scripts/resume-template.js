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
    .map(([cat, names]) => `<p class="skill-row"><strong>${cat}:</strong> ${names.join(', ')}</p>`)
    .join('');

  const expHtml = experience.map(exp => `
    <div class="entry">
      <div class="entry-header">
        <span><strong>${exp.position}</strong>, ${exp.company}${exp.location ? ` &ndash; ${exp.location}` : ''}</span>
        <span class="date">${exp.duration}</span>
      </div>
      <ul>
        ${exp.description ? `<li>${exp.description}</li>` : ''}
        ${(exp.highlights || []).map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  const projectsHtml = projects.map(proj => `
    <div class="entry">
      <div class="entry-header">
        <span><strong>${proj.title}</strong>, ${proj.tech.join(', ')}</span>
        ${proj.link && proj.link !== '#' ? `<a class="date link" href="${proj.link}">${proj.link.replace('https://', '').replace('www.', '')}</a>` : ''}
      </div>
      <ul><li>${proj.description}</li></ul>
    </div>
  `).join('');

  const eduHtml = education.map(edu => `
    <div class="entry">
      <div class="entry-header">
        <span><strong>${edu.school}</strong>, ${edu.degree}${edu.note ? ` (${edu.note})` : ''}</span>
        <span class="date">${edu.year}</span>
      </div>
    </div>
  `).join('');

  const achievementHtml = achievements ? achievements.map(ach => `<li>${ach}</li>`).join('') : '';
  const languagesHtml = languages ? languages.join(', ') : '';

  const contactItems = [
    personal.phone ? `<a href="tel:${personal.phone}">${personal.phone}</a>` : null,
    personal.email ? `<a href="mailto:${personal.email}">${personal.email}</a>` : null,
    ...personal.socials.map(s => `<a href="${s.url}">${s.platform === 'LinkedIn' ? 'LinkedIn' : s.url.replace('https://', '').replace('http://', '').replace('www.', '')}</a>`)
  ].filter(Boolean).join(' &nbsp;|&nbsp; ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${personal.name} - Resume</title>
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      font-family: 'Libertinus Serif', 'Times New Roman', Times, serif;
      font-size: 10.5pt;
      color: #000;
      background: #fff;
      line-height: 1.25;
    }
    @page { size: A4; margin: 14mm 15mm; }
    a { color: inherit; text-decoration: none; }

    .header { text-align: center; }
    .header h1 { font-size: 26pt; font-weight: 400; line-height: 1.2; }
    .header .contact { font-size: 10pt; margin-top: 5pt; }
    .header .open-to { font-size: 10pt; font-style: italic; margin-top: 2pt; }

    .section-title {
      font-size: 11.5pt;
      font-weight: 700;
      border-bottom: 0.8pt solid #000;
      padding-bottom: 1pt;
      margin: 11pt 0 5pt;
      break-after: avoid;
      page-break-after: avoid;
    }
    .summary-text { text-align: justify; }
    .skill-row { margin-bottom: 3pt; text-align: justify; }

    .entry { margin-bottom: 7pt; page-break-inside: avoid; }
    .entry-header { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; margin-bottom: 2pt; }
    .date { white-space: nowrap; }
    a.link { text-decoration: underline; }
    ul { padding-left: 12pt; }
    ul li { margin-bottom: 2.5pt; text-align: justify; }
  </style>
</head>
<body>
    <div class="header">
      <h1>${personal.name}</h1>
      <div class="contact">${contactItems}</div>
      ${personal.openTo ? `<div class="open-to">Open to work in ${personal.openTo.join(', ')}</div>` : ''}
    </div>

    <div class="section-title">Profile Summary</div>
    <p class="summary-text">${personal.bio}</p>

    <div class="section-title">Skills</div>
    ${skillsHtml}

    <div class="section-title">Experience</div>
    ${expHtml}

    <div class="section-title">Projects</div>
    ${projectsHtml}

    <div class="section-title">Education</div>
    ${eduHtml}

    ${achievements ? `
    <div class="section-title">Achievements</div>
    <ul>${achievementHtml}</ul>
    ` : ''}

    ${languages ? `
    <div class="section-title">Languages</div>
    <p>${languagesHtml}</p>
    ` : ''}
</body>
</html>`;
}
