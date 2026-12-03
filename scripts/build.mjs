import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from './projects.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const esc = (text) => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const arrow = '<span aria-hidden="true">↗</span>';
const nav = [['index.html', 'Home'], ['projects.html', 'Projects'], ['about.html', 'About'], ['experience.html', 'Experience'], ['resume.html', 'Resume'], ['contact.html', 'Contact']];
const email = 'danielzhou987@gmail.com';
const linkedin = 'https://www.linkedin.com/in/daniel-zhou-39221b285/';
const resume = (version) => `assets/resumes/Daniel_Zhou_${version}_Resume.pdf`;
const external = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${arrow}<span class="sr-only"> (opens in a new tab)</span></a>`;
const button = (url, label, secondary = false) => `<a class="button ${secondary ? 'button-secondary' : ''}" href="${url}">${label} ${arrow}</a>`;
const tags = (items) => `<ul class="tags" aria-label="Technologies">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const focus = {
  evhunter: ['Full-stack engineering', 'API design, session security, and reliable records'],
  'night-shift': ['Co-op survival systems', 'Shared repairs, line of sight, and timed extraction'],
  'college-comparison': ['Interactive data visualization', 'Linking college costs, student debt, and outcomes across four charts'],
  'damd-wallet': ['Collaborative development', 'Contract integration and transaction UX'],
  'student-success': ['Data exploration', 'Preprocessing, clustering, and coordinated visualization'],
  gex: ['Streaming analytics', 'Pricing calculations, shared polling, and failure handling'],
  'robinhood-agent': ['Agent workflows', 'Authenticated tools and explicit execution controls'],
  candleview: ['Modular architecture', 'Separate data, strategy, risk, and execution layers'],
  'trend-pullback': ['Rule-based systems', 'Configurable signals and explicit state transitions']
};

function projectImage(media, prefix, loading = 'lazy') {
  const { file, alt, width, height } = media;
  return `<img src="${prefix}assets/projects/${esc(file)}" alt="${esc(alt)}" width="${width}" height="${height}" loading="${loading}" decoding="async">`;
}

function projectFigure(media, loading) {
  const path = `../assets/projects/${esc(media.file)}`;
  return `<figure class="project-figure">
    ${projectImage(media, '../', loading)}
    <figcaption><span>${esc(media.caption)}</span><a href="${path}">Open full image</a></figcaption>
  </figure>`;
}

function projectVisual(p, prefix = '') {
  const cover = p.media?.[0];
  if (cover) {
    return `<div class="project-visual project-screenshot">${projectImage(cover, prefix)}<span class="visual-caption">${esc(cover.label || cover.caption)}</span></div>`;
  }
  let graphic = '';
  if (p.visual === 'odds') {
    graphic = `<rect x="44" y="36" width="332" height="210" rx="12" fill="#111b2b" stroke="#4c627e"/><path d="M44 75h332" stroke="#35445d"/><circle cx="62" cy="55" r="4" fill="#00e676"/><text x="77" y="59">EVHUNTER / COMPARISON</text>${[100, 141, 182].map((y,i)=>`<rect x="62" y="${y}" width="296" height="30" rx="5" fill="${i === 1 ? '#1c4a38' : '#1e293b'}"/><path d="M78 ${y+15}h45m22 0h65m28 0h38" stroke="#8297b2" stroke-width="5"/><path d="m315 ${y+15}7 6 13-12" fill="none" stroke="#00e676" stroke-width="2"/>`).join('')}<text x="64" y="230">MATCH → COMPARE → TRACK</text>`;
  } else if (p.visual === 'wallet') {
    graphic = `<rect x="88" y="80" width="244" height="150" rx="14" fill="#111b2b" stroke="#4c627e"/><text x="111" y="111">TREASURY / PROPOSAL</text><path d="M111 131h122" stroke="#8297b2" stroke-width="6"/><rect x="109" y="158" width="202" height="46" rx="6" fill="#1e293b"/><text x="130" y="186">APPROVE → WAIT → EXECUTE</text>${[132,210,288].map((x,i)=>`<circle cx="${x}" cy="47" r="20" fill="${i===2?'#27364b':'#00e676'}"/><path d="m${x-6} 47 4 4 9-9" fill="none" stroke="${i===2?'#b3c0d2':'#0b0f19'}" stroke-width="2"/><path d="M${x} 67v13" stroke="#6c8ba8"/>`).join('')}`;
  } else if (p.visual === 'scatter') {
    graphic = `<path d="M63 36v194h302" fill="none" stroke="#6c8ba8"/><text x="60" y="256">PRINCIPAL COMPONENTS</text>${Array.from({length:39},(_,i)=>{const group=i%3; const x=110+group*79+Math.sin(i*2.3)*31; const y=138+Math.cos(i*1.7)*48+(group===1?-28:17); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${['#00e676','#71c5ec','#b8c9dc'][group]}" opacity=".8"/>`;}).join('')}<g stroke="#35445d" stroke-dasharray="3 6"><path d="M63 80h302m-302 70h302M160 36v194m105-194v194"/></g>`;
  } else if (p.visual === 'agent' || p.visual === 'pipeline') {
    graphic = `${[0,1,2].map((i)=>`<rect x="${34+i*130}" y="89" width="110" height="102" rx="10" fill="${i===1?'#00e676':'#111b2b'}" stroke="#6c8ba8"/><text x="${48+i*130}" y="121" style="fill:${i===1?'#0b0f19':'#00e676'}">0${i+1}</text><text x="${48+i*130}" y="158" style="fill:${i===1?'#0b0f19':'#00e676'}">${(p.visual==='agent'?['PROMPT','AGENT','TOOLS']:['DATA','STRATEGY','EXECUTION'])[i]}</text>${i<2?`<path d="m${147+i*130} 140h14m-4-4 4 4-4 4" stroke="#6c8ba8" fill="none"/>`:''}`).join('')}<text x="35" y="237">${p.visual==='agent'?'ANALYZE FIRST / EXECUTION OPT-IN':'MODULAR INPUTS / EXPLICIT RISK'}</text>`;
  } else {
    graphic = `<g stroke="#35445d"><path d="M40 80h340M40 140h340M40 200h340" opacity=".5"/></g><path d="m40 204 27-19 25 7 27-43 25 13 26-32 28 7 23-34 27 9 27-41 28 12 25-34 32 8" fill="none" stroke="#00e676" stroke-width="3"/><path d="M40 211q70-15 127-61t110-35 83-42" fill="none" stroke="#71c5ec" stroke-width="2" stroke-dasharray="6 5"/><circle cx="221" cy="113" r="9" fill="#00e676"/><text x="42" y="41">TREND / PULLBACK / STATE</text><text x="42" y="256">LONG → FLAT → SHORT</text>`;
  }
  return `<div class="project-visual ${p.color}"><svg viewBox="0 0 420 280" role="img" aria-label="${esc(p.name)} project schematic"><g font-family="ui-monospace, monospace" font-size="9" fill="#c2cee0">${graphic}</g></svg><span class="visual-caption">Project schematic</span></div>`;
}

function card(p, prefix = '') {
  const search = [p.name,p.category,p.summary,...p.stack,...p.filters].join(' ');
  return `<article class="project-card reveal" data-categories="${esc(p.filters.join('|'))}" data-search="${esc(search)}"><a class="project-visual-link" href="${prefix}projects/${p.slug}.html" aria-label="Explore ${esc(p.name)}">${projectVisual(p,prefix)}</a><div class="project-card-body"><div class="eyebrow">${esc(p.category)}</div><h3><a href="${prefix}projects/${p.slug}.html">${esc(p.name)} ${arrow}</a></h3><p>${esc(p.summary)}</p>${tags(p.stack.slice(0,3))}<div class="card-focus"><span>Engineering focus</span><strong>${esc(focus[p.slug][0])}</strong></div></div></article>`;
}

function layout({title, description, page, body, prefix = '', fullTitle = false}) {
  const full = fullTitle ? title : `${title} — Daniel Zhou`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(full)}</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta name="theme-color" content="#0b0f19"><link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}css/styles.css"><script type="module" src="${prefix}js/main.js"></script></head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="nav-wrap"><a class="brand" href="${prefix}index.html" aria-label="Daniel Zhou home"><span class="brand-icon" aria-hidden="true">dz.</span><span>Daniel Zhou<span class="brand-sub">Software · Data · Business</span></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="site-nav" hidden>Menu <span aria-hidden="true">+</span></button><nav id="site-nav" aria-label="Main navigation">${nav.map(([href,label])=>`<a href="${prefix}${href}"${page===href?' aria-current="page"':''}>${label}</a>`).join('')}</nav><a class="nav-contact" href="mailto:${email}" aria-label="Email Daniel">Let’s talk ${arrow}</a></div></header>
<main id="main" tabindex="-1">${body}</main>
<footer class="site-footer"><div class="container footer-top"><a class="brand" href="${prefix}index.html"><span class="brand-icon" aria-hidden="true">dz.</span><span>Good ideas deserve<br>thoughtful software.</span></a><div class="footer-links">${external('https://github.com/PlasmaZero','GitHub')}${external(linkedin,'LinkedIn')}<a href="mailto:${email}">Email ${arrow}</a></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Daniel Zhou</span><span>Built with curiosity. Based in Queens, NY.</span><a href="${prefix}resume.html">View resume ${arrow}</a></div></footer></body></html>`;
}

const heading = (kicker, title, description) => `<section class="page-heading container"><div class="eyebrow"><span class="small-cross" aria-hidden="true">✳</span> ${kicker}</div><h1>${title}</h1><p class="lead">${description}</p></section>`;
const cta = (prefix = '') => `<section class="container contact-strip reveal"><div><div class="eyebrow">WHAT’S NEXT</div><h2>Let’s build something<br><em>worth exploring.</em></h2></div>${button(`${prefix}contact.html`, 'Get in touch')}</section>`;

const heroPortrait = `<figure class="hero-portrait"><div class="portrait-frame"><img src="assets/daniel-zhou.png" alt="Daniel Zhou wearing glasses and a navy suit" width="1254" height="1254" fetchpriority="high" decoding="async"></div><span class="portrait-accent" aria-hidden="true">✳</span><figcaption><span class="portrait-name">Daniel Zhou</span><span>COMPUTER SCIENCE × BUSINESS</span></figcaption><span class="portrait-side" aria-hidden="true">CURIOUS BY DEFAULT. BUILDING WITH INTENT.</span></figure>`;
const featuredProjects = ['night-shift', 'college-comparison'].map(slug => projects.find(project => project.slug === slug));
const gex = projects.find(project=>project.slug==='gex');
const spotlight = `<article class="project-spotlight reveal"><a class="spotlight-screen" href="projects/gex.html" aria-label="Explore the GEX Dashboard project"><div class="screen-top"><span aria-hidden="true">● ● ●</span><span>GEX / OPTIONS ANALYTICS</span><span class="screen-badge">SIMULATION MODE</span></div><img src="assets/projects/gex-dashboard.png" alt="Actual GEX dashboard with options exposure charts using simulated data" width="2880" height="3592" loading="lazy" decoding="async"></a><div class="spotlight-copy"><div class="eyebrow">FEATURED / STREAMING ANALYTICS</div><h3>Complex data.<br><em>A clearer picture.</em></h3><p>GEX turns an options chain into an explorable dashboard, with shared upstream polling and browser updates streamed through Server-Sent Events.</p><ul class="spotlight-points"><li>Black-Scholes pricing calculations</li><li>Canvas visualizations by strike</li><li>Feed failures and restart tests</li></ul>${tags(gex.stack)}<a class="text-link" href="projects/gex.html">Inside the GEX build ${arrow}</a></div></article>`;

const home = `<section class="hero hero-personal container"><div class="hero-copy"><div class="eyebrow"><span class="status-dot"></span> SOFTWARE ENGINEERING · DATA · FINTECH</div><h1>Hi, I’m Daniel.<br>I turn ideas into<br><em>working software.</em></h1><p class="hero-intro">I build full-stack applications, analytical tools, and interactive systems—with a business perspective on the problems they solve.</p><p class="hero-detail">Computer Science & Business Management at Stony Brook University. Finance specialization. Graduating May 2027.</p><div class="button-row">${button('projects.html','Explore my work')}${button('resume.html','View resume',true)}</div><div class="hero-meta"><span>Queens, New York</span>${external('https://github.com/PlasmaZero','GitHub')}${external(linkedin,'LinkedIn')}</div></div>${heroPortrait}</section>
<section class="container profile-snapshot" aria-label="At a glance"><div><span class="eyebrow">THE FOUNDATION</span><p>Computer Science <em>+ Business</em></p></div><div><span class="eyebrow">THE WORK</span><p>Web apps, data tools <em>+ systems</em></p></div><div><span class="eyebrow">THE NEXT CHAPTER</span><a href="contact.html">Entry-level opportunities ${arrow}</a></div></section>
<section class="section container"><div class="section-heading reveal"><div><h2>Selected <em>projects.</em></h2></div><a class="text-link" href="projects.html">Browse all ${projects.length} projects ${arrow}</a></div><div class="project-grid home-projects">${featuredProjects.map(p=>card(p)).join('')}</div>${spotlight}</section>
<section class="about-preview container reveal"><div class="about-preview-title"><span class="eyebrow">02 / BEHIND THE WORK</span><h2>A technical foundation.<br><em>A wider lens.</em></h2></div><div><p>Studying code and business together shapes the questions I ask: Who is this for? What does the data actually tell us? What happens when something goes wrong?</p><p>From researching partnerships at FundingWire to helping customers at Warby Parker, I’ve learned to start by understanding what someone needs.</p><a class="text-link" href="about.html">Meet the person behind the projects ${arrow}</a></div></section>${cta()}`;

const categories = ['All work','Full-stack','Data & finance','Games','AI & automation'];
const projectsPage = `${heading('PROJECT INDEX', 'Software, data <em>& games.</em>', 'Compare college outcomes, explore an options chain, or step inside a co-op horror game. Each project includes a look at how it works.')}<section class="container projects-section" aria-labelledby="collection-title"><h2 id="collection-title" class="sr-only">Project collection</h2><div class="project-search" hidden><label for="project-search">Find something interesting</label><div class="search-field"><span aria-hidden="true">⌕</span><input type="search" id="project-search" maxlength="160" placeholder="Search projects, technologies, or topics…" autocomplete="off" aria-controls="projects-grid"><button type="button" id="clear-search" aria-label="Clear search" hidden>×</button></div></div><div class="project-toolbar"><div class="filters" role="group" aria-label="Filter projects" hidden>${categories.map((c,i)=>`<button type="button" data-filter="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div><p id="project-count" role="status" aria-live="polite">${projects.length} projects</p></div><div class="project-grid" id="projects-grid">${projects.map(p=>card(p)).join('')}</div><div class="empty-projects" hidden><span aria-hidden="true">⌕</span><h3>No matches just yet.</h3><p>Try another technology or explore the full collection.</p><button class="button button-secondary" id="reset-projects" type="button">Show all projects <span aria-hidden="true">↗</span></button></div></section>${cta()}`;

const about = `${heading('A LITTLE ABOUT ME', 'At the intersection<br>of <em>logic and possibility.</em>', 'I’m Daniel Zhou, a student and builder based in Queens, New York.')}<section class="container about-layout"><div class="identity-panel reveal"><figure class="about-portrait"><img src="assets/daniel-zhou.png" alt="Daniel Zhou wearing glasses and a navy suit" width="1254" height="1254" loading="lazy" decoding="async"><figcaption><span class="status-dot"></span> Queens, NY · Stony Brook University</figcaption></figure><div class="identity-caption"><strong>Daniel Zhou</strong><span>Student. Developer. Curious by default.</span></div></div><div class="about-story reveal"><div class="eyebrow">THE SHORT VERSION</div><h2>Understanding the why.<br><em>Then building the how.</em></h2><p>I’m pursuing a B.S. in Computer Science and Business Management at Stony Brook University, with a Finance specialization and an expected graduation of May 2027.</p><p>I enjoy turning data and complex workflows into tools people can understand. That has led me from full-stack odds analytics and options dashboards to shared treasury prototypes and interactive game systems.</p><p>Outside of project work, I’ve researched partnerships at FundingWire, built websites for community programs, helped customers troubleshoot technology, and worked with customers at Warby Parker. Those experiences shape how I approach software: start by understanding what someone needs.</p><div class="button-row">${button('experience.html','Explore my experience',true)}</div></div></section><section class="section container"><div class="section-heading reveal"><div><div class="eyebrow">THE TOOLKIT</div><h2>Tools for <em>connecting the dots.</em></h2></div></div><div class="skill-grid">${[
  ['01','Languages','Python, Java, TypeScript, JavaScript, SQL, C, Solidity, HTML & CSS.'],
  ['02','Applications & systems','React, Next.js, FastAPI, Node.js, REST APIs, ethers.js, and Server-Sent Events.'],
  ['03','Data & delivery','PostgreSQL, Redis, SQLite, pandas, scikit-learn, D3.js, Git, Docker, and GitHub Actions.']
].map(([num,title,text])=>`<article class="skill-block reveal"><span class="eyebrow">${num}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div></section><section class="education-band"><div class="container education-feature">
  <figure class="campus-photo">
    <img src="assets/stony-brook-campus.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="Fountains and red Stony Brook banners along the Academic Mall, beside the Fine Arts Center">
    <figcaption>Academic Mall · <a href="https://commons.wikimedia.org/wiki/File:Stony_Brook_University_Academic_Mall_and_Fine_Arts_Center.jpg">© 2023 Kenneth C. Zirkel</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption>
  </figure>
  <div class="education-copy"><div class="eyebrow">Education</div><h2>Stony Brook<br><em>University.</em></h2><p class="education-degree">B.S. in Computer Science &amp; Business Management</p><p>Finance specialization · Expected May 2027</p><p>Coursework includes software engineering, data science, investment analysis, and principles of finance.</p></div>
</div></section>${cta()}`;

const experienceItems = [
  ['Aug 2025 — Present','Warby Parker','Sales Advisor · Part-time','Translate product details into clear choices, with attention to both the customer and the operational details.', ['Guide customers through frame, lens, fit, and pricing decisions.','Manage order placement, payments, returns, and adjustments while supporting store sales goals.']],
  ['Jul 2026 — Aug 2026','FundingWire','Business Development Intern','Connect market research with practical partnership opportunities for a startup funding-intelligence platform.', ['Researched and qualified partnership targets, tailoring outreach to startup organizers and LinkedIn groups.','Prioritized NYC and virtual speaking, pitching, and conference opportunities; booked partnership meetings for the CEO.']],
  ['Jul 2025 — Aug 2025','Digital Girl Inc.','Intern','Support community programs through web projects, visual materials, and organized event operations.', ['Built and published HTML/CSS websites through Code.org and created digital flyers.','Coordinated guest lists and program logistics, tracking attendance and engagement for reporting.']],
  ['Jul 2024 — Aug 2024','Computer Care and Learning','Intern','Help customers get their devices and everyday software working again.', ['Resolved Outlook and printer issues, maintained backups and file systems, and supported QuickBooks setup.','Supported customers across Macs, iPhones, and Android devices.']]
];
const experience = `${heading('EXPERIENCE & EDUCATION', 'Learning by building.<br><em>Growing by doing.</em>', 'Experiences across customer service, business development, community technology, and technical support.')}<section class="container timeline" aria-label="Work experience">${experienceItems.map(([date,company,role,summary,bullets],i)=>`<article class="experience-row reveal"><div class="experience-date"><span class="timeline-dot" aria-hidden="true"></span>${date}<span class="experience-number">0${i+1}</span></div><div class="experience-copy"><div class="eyebrow">${role}</div><h2>${company}</h2><p>${summary}</p><ul>${bullets.map(t=>`<li>${t}</li>`).join('')}</ul></div></article>`).join('')}</section><section class="container section learning-section"><div><div class="eyebrow">EDUCATION</div><h2>Stony Brook University</h2><p>B.S. in Computer Science & Business Management<br>Finance specialization · Expected May 2027</p></div><div><div class="eyebrow">ADDITIONAL LEARNING</div><h3>Practice beyond the classroom.</h3><p>Citi, Wells Fargo, and JPMorgan Chase software job simulations through Forage.</p><p>Microsoft Office Specialist: Excel & Word Associate (Office 2019), August 2025. AI Literacy, IBM, January 2026.</p></div></section>${cta()}`;

const resumes = [ ['Software_Engineering','Software Engineering','Full-stack applications, system design, and data visualization.','Primary resume'], ['FinTech','FinTech','Financial analytics, blockchain, and software for financial workflows.','Finance-focused edition'] ];
const resumePage = `${heading('RESUME', 'The experience.<br><em>On one page.</em>', 'Two focused editions of my resume. Preview a version below, or download the PDF.')}<section class="container resume-section"><div class="resume-cards">${resumes.map(([id,title,desc,label])=>`<article class="resume-card reveal"><div class="eyebrow">${label}</div><h2>${title}</h2><p>${desc}</p><div class="resume-actions"><a class="button" href="${resume(id)}" download>Download PDF <span aria-hidden="true">↓</span></a>${external(resume(id),'Open PDF','text-link')}</div></article>`).join('')}</div><div class="pdf-preview"><div class="preview-toolbar"><label for="resume-version">Preview version</label><select id="resume-version">${resumes.map(([id,title])=>`<option value="${resume(id)}">${title}</option>`).join('')}</select><a id="preview-open" href="${resume('Software_Engineering')}" target="_blank" rel="noopener noreferrer">Open preview in new tab ${arrow}</a></div><object id="resume-preview" data="${resume('Software_Engineering')}" type="application/pdf" aria-label="Software Engineering resume PDF preview"><p>Your browser may not support an embedded PDF. <a href="${resume('Software_Engineering')}">Open the Software Engineering resume</a> or use either download above.</p></object><p class="preview-note">If the preview is unavailable on your device, use the Open PDF or Download PDF links above.</p></div></section>${cta()}`;

const contact = `${heading('LET’S CONNECT', 'A conversation<br>could be <em>the start.</em>', 'I’m interested in entry-level software engineering, FinTech, and data or financial analyst opportunities.')}<section class="container contact-layout"><div class="contact-main reveal"><div class="eyebrow">SAY HELLO</div><h2>Have an opportunity<br>or an interesting idea?</h2><p>Tell me a little about what you’re working on and how I might contribute.</p><a class="email-link" href="mailto:${email}">${email} ${arrow}</a><button class="copy-email text-link" type="button" data-email="${email}" hidden>Copy email address <span aria-hidden="true">⧉</span></button><p id="copy-status" role="status" aria-live="polite"></p><div class="contact-location"><span class="status-dot"></span> Based in Queens, New York<br><span>Stony Brook University · Class of 2027</span></div></div><div class="contact-options reveal">${[
 ['01','GitHub','Explore the code behind the projects.','https://github.com/PlasmaZero'],
 ['02','LinkedIn','My background and professional updates.',linkedin],
 ['03','Resume','Two focused versions, ready to download.','resume.html']
].map(([n,t,d,url])=>`<a class="contact-option" href="${url}"${url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}><span class="eyebrow">${n} / ${t.toUpperCase()}</span><h3>${t} ${arrow}</h3><p>${d}</p>${url.startsWith('http')?'<span class="sr-only">Opens in a new tab</span>':''}</a>`).join('')}</div></section>`;

const pages = [
 ['index.html','Daniel Zhou — Software, Data & FinTech','Daniel Zhou’s portfolio: software engineering, data analytics, financial technology, and interactive systems.',home,true],
 ['projects.html','Projects','Explore Daniel Zhou’s projects across full-stack development, data analytics, blockchain, games, and AI tooling.',projectsPage],
 ['about.html','About','Meet Daniel Zhou, a Computer Science and Business Management student at Stony Brook University.',about],
 ['experience.html','Experience','Daniel Zhou’s work experience, education, and technical learning.',experience],
 ['resume.html','Resume','Preview and download Daniel Zhou’s Software Engineering and FinTech resumes as PDFs.',resumePage],
 ['contact.html','Contact','Contact Daniel Zhou about software engineering, FinTech, and data analytics opportunities.',contact]
];
for (const [file,title,description,body,fullTitle] of pages) {
  await writeFile(`${root}${file}`,layout({title,description,page:file,body,fullTitle}));
}
await mkdir(`${root}projects`,{recursive:true});
for (let i=0;i<projects.length;i++) {
  const p=projects[i], next=projects[(i+1)%projects.length];
  const actions = p.repo
    ? external(`https://github.com/PlasmaZero/${p.repo}`, 'View source', 'button button-secondary')
    : '<span class="source-note">Course project · Public source not linked</span>';
  const title = esc(p.name).replace(/([a-z])([A-Z])/g, '$1<wbr>$2');
  const headingContent = `<div class="eyebrow">${esc(p.type)}</div><h1>${title}</h1><p class="project-subtitle">${esc(p.subtitle)}</p>
    <div class="project-meta">${tags(p.stack)}${actions}</div>`;
  const cover = p.media?.[0];
  const hero = `<section class="container project-detail-heading"><a class="back-link" href="../projects.html">← All projects</a>
    ${cover
      ? `<div class="case-intro"><div>${headingContent}</div>${projectFigure(cover, 'eager')}</div>`
      : headingContent}
    </section>${cover ? '' : `<div class="container detail-visual reveal">${projectVisual(p,'../')}</div>`}`;
  const body = `${hero}<section class="container project-context" aria-label="Project at a glance"><div><span class="eyebrow">PROJECT CONTEXT</span><p>${esc(p.type)}</p></div><div><span class="eyebrow">ENGINEERING FOCUS</span><p>${esc(focus[p.slug][1])}</p></div><div><span class="eyebrow">EXPLORE THE BUILD</span><a href="#inside-build">Implementation details ↓</a></div></section><section class="container project-narrative"><aside><div class="eyebrow">THE OVERVIEW</div><h2>${esc(p.category)}</h2><p>${esc(p.summary)}</p></aside><div><article class="narrative-block reveal"><h2>What it explores</h2><p>${esc(p.overview)}</p></article><article class="narrative-block reveal"><h2>The problem to solve</h2><p>${esc(p.challenge)}</p></article>${(p.media || []).slice(1).map(media => projectFigure(media, 'lazy')).join('')}<article class="narrative-block reveal"><h2 id="inside-build">Inside the build</h2><div class="build-details">${p.details.map(([title,text],idx)=>`<div><span class="detail-number">0${idx+1}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join('')}</div></article></div></section><section class="container architecture-section reveal"><div class="eyebrow">HOW THE PIECES CONNECT</div><ol class="architecture-flow">${p.architecture.map((step,i)=>`<li><span class="eyebrow">0${i+1}</span><strong>${esc(step)}</strong>${i<2?'<span class="flow-arrow" aria-hidden="true">→</span>':''}</li>`).join('')}</ol><p class="project-note">${esc(p.note)}</p></section><section class="container next-project"><div class="eyebrow">KEEP EXPLORING</div><a href="${next.slug}.html"><h2>${esc(next.name)}</h2><span aria-hidden="true">↗</span></a></section>`;
  await writeFile(`${root}projects/${p.slug}.html`, layout({title:p.name, description:p.summary,page:'projects.html',prefix:'../',body}));
}
// Root-relative paths keep the error page usable even for deeply nested missing URLs.
await writeFile(`${root}404.html`,layout({title:'Page not found',description:'This page could not be found. Explore Daniel Zhou’s portfolio.',prefix:'/Portfolio/',body:`${heading('404 / A SMALL DETOUR','This page took<br><em>a different path.</em>','Let’s get you back to the portfolio.')}<div class="container error-actions">${button('/Portfolio/index.html','Back to home')}${button('/Portfolio/projects.html','Explore projects',true)}</div>`}));
console.log(`Built ${pages.length + projects.length + 1} static pages. No runtime dependencies.`);
