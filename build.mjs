// Writes index.html, 404.html, sitemap.xml and work/<slug>/index.html from work.js.
// No packages needed: node build.mjs
import {mkdirSync, writeFileSync} from 'node:fs'
import {projects, services, shots, career, skills} from './work.js'

const SITE = 'https://selrach84.github.io/portfolio/'
const CODE = 'https://github.com/Selrach84/selected-projects'
const LINKEDIN = 'https://www.linkedin.com/in/charles-denzel-segovia-6453b740/'
const EMAIL = 'csegovia3409702@gmail.com'
const TITLE = 'Charles Denzel Segovia · AI Systems Engineer'
const ABOUT = 'I build AI agents for order intake, search and CRM updates, and check their work against the records your team uses. Based in Cebu, working remotely.'

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const mail = subject => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`
const person = '<span class="square" aria-hidden="true"></span>'

function page({path = '', root = '', title, description, body, home = false, extra = ''}) {
  const to = home ? '' : root || './'
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Charles Denzel Segovia. I build AI agents that know when to call a person.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#14b4e8">
  <link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
  <link rel="preload" as="font" type="font/woff2" href="${root}assets/geist.woff2" crossorigin>
  <script>try{const t=localStorage.getItem('cds-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}</script>
  <link rel="stylesheet" href="${root}style.css">
  <script type="module" src="${root}app.js"></script>${extra}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="bar">
    <a class="logo" href="${to}#top"><svg viewBox="0 0 100 48" aria-hidden="true"><use href="#cds"/></svg><span>Charles Denzel Segovia</span></a>
    <nav aria-label="Main">
      <a href="${to}#cases">Work</a>
      <a class="roomy" href="${to}#code">Code</a>
      <a class="roomy" href="${to}#services">Services</a>
      <a href="${to}#about">About</a>
      <a href="${to}#contact">Contact</a>
      <button id="theme" type="button" aria-label="Switch between light and dark" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z"/></svg></button>
    </nav>
  </header>
  <main id="main" tabindex="-1">
${body}
  </main>
  <footer class="wrap foot">
    <span>Charles Denzel Segovia, Lapu-Lapu City, Cebu</span>
    <nav aria-label="Footer">
      <a href="https://github.com/Selrach84">GitHub</a>
      <a href="${LINKEDIN}">LinkedIn</a>
      <a href="${root}assets/Charles-Segovia-Resume.pdf">Résumé</a>
      <a href="#top">Back to top</a>
    </nav>
  </footer>
  <svg width="0" height="0" class="defs" aria-hidden="true"><symbol id="cds" viewBox="0 0 100 48"><g transform="translate(15,8) skewX(-18)" fill="currentColor"><path d="M27 0H12Q0 0 0 12v8q0 12 12 12h12v-8H13q-5 0-5-5v-6q0-5 5-5h14Z"/><path fill-rule="evenodd" d="M30 0h15q14 0 14 14v4q0 14-14 14H30Zm8 8v16h6q7 0 7-7v-2q0-7-7-7Z"/><path d="M87 0H71q-10 0-10 10t10 10h6q4 0 4 2t-4 2H61v8h17q11 0 11-10T78 12h-6q-3 0-3-2t3-2h15Z"/><path fill="#ffc230" d="M-4-3h7v7h-7z"/></g></symbol></svg>
</body>
</html>
`
}

/* Figures. Each one draws a number from the project's stated result. */

// 51 x 31 = 1,581 squares. 99.4% accuracy leaves about 10 misses.
function notesFigure() {
  const cols = 51, rows = 31, misses = [97, 268, 401, 577, 733, 846, 1012, 1190, 1333, 1502]
  const cell = i => `M${(i % cols) * 10} ${Math.floor(i / cols) * 10}h8v8h-8z`
  const all = Array.from({length: cols * rows}, (_, i) => i)
  return `<figure class="fig squares">
    <svg viewBox="0 0 508 308" role="img" aria-label="1,581 squares, one for each note. About 10 are marked as misses.">
      <path class="mark" d="${all.filter(i => !misses.includes(i)).map(cell).join('')}"/>
      ${misses.map((n, i) => `<path class="miss" style="--i:${i}" d="${cell(n)}"/>`).join('')}
    </svg>
    <figcaption>One square for each of the 1,581 notes. <span class="square miss" aria-hidden="true"></span> About 10 got the wrong label (positions are illustrative). Of the notes it flagged, 98.2% were real issues.</figcaption>
  </figure>`
}
const bars = (rows, caption) => `<figure class="fig bars">
    <dl>${rows.map(([label, value, share]) => `<div><dt>${label}</dt><dd><span class="barline" style="--share:${share}"></span><b>${value}</b></dd></div>`).join('')}</dl>
    <figcaption>${caption}</figcaption>
  </figure>`
function orderFigure() {
  const p = projects.find(p => p.figure === 'order')
  return `<figure class="fig order">
    <ol>${p.steps.map(([, name], i) => `<li${i === p.person ? ' class="human"' : ''}><b>${name}</b><span>${['Email or Telegram request', 'Matched to one customer', 'Sales order draft', 'Staff submit the order'][i]}</span></li>`).join('')}<li class="slip" aria-hidden="true"><i></i><span class="going">Purchase order</span><span class="stopped">Waiting for staff</span></li></ol>
    <figcaption>The assistant does the first three steps. ${person} The last one belongs to staff.</figcaption>
  </figure>`
}
const figures = {
  notes: notesFigure,
  order: orderFigure,
  stale: () => bars([['Before', '10 min', 1], ['After', '90 sec', .15]], 'How long search could return out-of-date content. After the rebuild, 21,044 vectors matched 21,044 chunks of text.'),
  latency: () => bars([['Before', '1,260 ms', 1], ['After', '63 ms', .05]], 'Time to run the measured command. All 29 regression tests passed.')
}

/* The hero demo. Both verdicts are in the page and CSS shows one, so it works without scripts. */
const k = s => `<mark class="k">${s}</mark>`, m = s => `<mark class="m">${s}</mark>`
const notes = [
  [`Checked under the kitchen sink. ${m(`No ${k('leak')} found`)}.`, 1, 'Nothing wrong'],
  [`Water heater ${k('leak')} ${m('repaired last visit')}. Dry today.`, 1, 'Already fixed'],
  [`Bathroom ceiling ${m('still dripping')}. ${k('Leak')} from the unit above.`, 1, 'Open', true],
  [`Tenant mentioned a ${k('leak')} ${m('from 2024, since resolved')}.`, 1, 'In the past'],
  ['Replaced the smoke alarm battery.', 0, 'Nothing wrong']
]
const demo = `<div class="demo">
        <fieldset>
          <legend>Which note needs someone today?</legend>
          <div class="switch">
            <label><input type="radio" name="reader" value="words" checked><span>Search for “leak”</span></label>
            <label><input type="radio" name="reader" value="meaning"><span>Read the note</span></label>
          </div>
        </fieldset>
        <ul>${notes.map(([text, hit, verdict, open], i) => `
          <li class="${hit ? 'hit' : ''}${open ? ' open' : ''}" style="--i:${i}"><p>${text}</p>
            <span class="v words">${hit ? 'Flagged' : 'Not flagged'}</span><span class="v meaning">${open ? 'Call a person' : verdict}</span></li>`).join('')}
        </ul>
        <div class="tally">
          <p class="words"><b>4 flagged, 3 of them false alarms.</b> Keep this up and operators stop trusting the flags.</p>
          <p class="meaning"><b>1 flagged, and it’s the real one.</b> An operator gets the alert.</p>
        </div>
        <p class="fine">Sample notes written for this page. The <a href="work/qa-classifier/">real classifier</a> scored 99.4% on 1,581 hand-reviewed notes.</p>
      </div>`

const work = p => `work/${p.slug}/`
const caseRow = p => `
        <article class="case">
          <div>
            <h3><a href="${work(p)}">${p.name}</a></h3>
            <p class="lead">${p.summary}</p>
            <p>${p.problem}</p>
            <p>${p.solution}</p>
            <a class="more" href="${work(p)}">${{notes: 'How the classifier works', order: 'How the assistant works', stale: 'How I repaired the search'}[p.figure]}</a>
          </div>
          ${figures[p.figure]()}
        </article>`

const bySlug = slug => projects.find(p => p.slug === slug)
const timeline = `<div class="career">
        <h3>Twenty years of work</h3>${career.map(([group, jobs]) => `
        <h4>${group}</h4>
        <ol>${jobs.map(([when, role, place, made]) => `
          <li><span class="when">${when}</span><div><b>${role}</b><p>${place}</p>${made.length ? `<ul>${made.map(s => `<li><a href="work/${s}/">${bySlug(s).name}</a></li>`).join('')}</ul>` : ''}</div></li>`).join('')}
        </ol>`).join('')}
      </div>`

const home = `
    <section id="top" class="hero">
      <div class="wrap">
        <div class="pitch">
          <h1>I build AI agents that know when to call a person.</h1>
          <p>I’m Charles Denzel Segovia, an AI systems engineer in Cebu, working remotely. I connect agents to order intake, search and CRM updates, then check their work against the records your team uses.</p>
          <div class="acts"><a class="btn" href="#contact">Talk about a role or project</a><a class="more" href="assets/Charles-Segovia-Resume.pdf">Résumé (PDF)</a><a class="more" href="${LINKEDIN}">LinkedIn</a></div>
        </div>
      ${demo}
      </div>
    </section>

    <section id="cases" class="wrap">
      <h2>Three problems I’ve solved</h2>${projects.slice(0, 3).map(caseRow).join('')}
    </section>

    <section id="work" class="wrap">
      <h2>Nine more projects</h2>
      <ul class="index">${projects.slice(3).map(p => `
        <li><a href="${work(p)}"><b>${p.name}</b><span>${p.summary}</span><small>${p.origin}</small></a></li>`).join('')}
      </ul>
    </section>

    <section id="code" class="wide">
      <div class="wrap head"><h2>Code you can run</h2>
        <p>I keep 20 projects in a public repository, each with its own README. <a href="${CODE}">See all 20 on GitHub</a></p></div>
      <ul class="shots wrap">${shots.map(([dir, img, name, text, alt, w, h]) => `
        <li><a href="${CODE}/tree/main/${dir}"><img src="assets/shot-${img}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"><b>${name}</b><span>${text}</span></a></li>`).join('')}
      </ul>
    </section>

    <section id="services" class="wrap">
      <h2>What I build and maintain</h2>
      <dl class="services">${services.map(([, name, text, i]) => `
        <div><dt>${name}</dt><dd>${text} <a href="${work(projects[i])}">See ${projects[i].name}</a></dd></div>`).join('')}
      </dl>
    </section>

    <section id="about" class="wrap">
      <div class="bio">
        <img src="assets/charles.webp" alt="Charles Denzel Segovia" width="716" height="716" loading="lazy" decoding="async">
        <div>
          <h2>I used to train the people who handled the exceptions.</h2>
          <p class="lead">Now I build software that knows when to call them in.</p>
          <p>I’m the founder and principal engineer at MagnifAI, and I work remotely from Lapu-Lapu City, Cebu. I’ve also led training and client success teams, wrote onboarding guides and worked through service issues.</p>
          <p>That experience shapes the questions I ask before I automate a process. Who owns the next step? What should happen if the data is wrong?</p>
          <p>I studied computer engineering at the University of San Carlos in Cebu. I speak English, Filipino and Cebuano.</p>
        </div>
      </div>
      ${timeline}
      <div class="tools"><h3>Tools I work with</h3>
        <dl>${skills.map(([group, items]) => `<div><dt>${group}</dt><dd>${items}</dd></div>`).join('')}</dl></div>
    </section>

    <section id="contact">
      <div class="wrap">
        <h2>Where does the work get stuck?</h2>
        <p>Tell me about the role you’re hiring for or the task your team keeps doing by hand. It helps to know which tools are involved.</p>
        <div class="acts"><a class="btn" href="${mail('A role for Charles')}">Email about a role</a><a class="btn" href="${mail('A task we do by hand')}">Email about a project</a></div>
        <p class="direct"><a href="mailto:${EMAIL}">${EMAIL}</a> <button id="copy" type="button" hidden>Copy address</button> <a href="${LINKEDIN}">LinkedIn</a></p>
      </div>
    </section>`

const schema = `
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person', name: 'Charles Denzel Segovia', jobTitle: 'AI Systems Engineer',
    url: SITE, image: SITE + 'assets/charles.webp', worksFor: {'@type': 'Organization', name: 'MagnifAI'},
    alumniOf: 'University of San Carlos', address: {'@type': 'PostalAddress', addressLocality: 'Lapu-Lapu City', addressRegion: 'Cebu', addressCountry: 'PH'},
    knowsLanguage: ['en', 'fil', 'ceb'], sameAs: [LINKEDIN, 'https://github.com/Selrach84']
  })}</script>`

writeFileSync('index.html', page({title: TITLE, description: ABOUT, body: home, home: true, extra: schema}))

projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length], prev = projects[(i + projects.length - 1) % projects.length]
  const body = `
    <article id="top" class="story">
      <header class="hero">
        <div class="wrap">
          <a class="more" href="../../#cases">All projects</a>
          <h1>${p.name}</h1>
          <p>${p.summary}</p>
        </div>
      </header>
      <div class="wrap">
        <div class="pair">
          <section><h2>The problem</h2><p>${p.problem}</p></section>
          <section><h2>What I built</h2><p>${p.solution}</p></section>
        </div>
        <section class="outcome"><h2>What happened</h2><p>${p.result}</p>${p.figure && p.figure !== 'order' ? figures[p.figure]() : ''}</section>
        ${p.deep ? `<section class="deep"><h2>${p.deep[0]}</h2><div>${p.deep.slice(1).map(t => `<p>${t}</p>`).join('')}</div></section>` : ''}
        <section class="how"><h2>How it works</h2>
          <ol>${p.steps.map(([, name, text], n) => `
            <li${n === p.person ? ' class="human"' : ''}><h3>${name}</h3><p>${text}</p>${n === p.person ? `<small>${p.personNote}</small>` : ''}</li>`).join('')}
          </ol></section>
        <dl class="facts">${p.who ? `<div><dt>For</dt><dd>${p.who}</dd></div>` : ''}${p.when ? `<div><dt>When</dt><dd>${p.when}</dd></div>` : ''}<div><dt>Status</dt><dd>${p.tags[0]}</dd></div><div><dt>Field</dt><dd>${p.tags.slice(1).join(', ')}</dd></div><div><dt>Built with</dt><dd>${p.stack}</dd></div>${p.code ? `<div><dt>Code</dt><dd><a href="${CODE}/tree/main/${p.code}">Public edition on GitHub</a>${p.codeNote ? `. ${p.codeNote}` : ''}</dd></div>` : ''}${p.notes ? `<div><dt>Write-up</dt><dd><a href="${p.notes}">${p.notesLabel || 'Design notes on GitHub'}</a></dd></div>` : ''}</dl>
        <aside class="ask"><p>Have a similar problem?</p><a class="btn" href="${mail('About ' + p.name)}">Email Charles</a></aside>
        <nav class="turn" aria-label="More projects"><a href="../${prev.slug}/"><small>Previous</small>${prev.name}</a><a href="../${next.slug}/"><small>Next</small>${next.name}</a></nav>
      </div>
    </article>`
  mkdirSync(`work/${p.slug}`, {recursive: true})
  writeFileSync(`work/${p.slug}/index.html`, page({
    path: work(p), root: '../../', title: `${p.name} · Charles Denzel Segovia`, description: `${p.summary} ${p.solution}`, body
  }))
})

// GitHub Pages serves this at any depth, so its links are absolute.
writeFileSync('404.html', page({
  path: '404.html', root: '/portfolio/', title: 'Page not found · Charles Denzel Segovia', description: 'This page doesn’t exist.',
  body: `
    <section id="top" class="hero lost"><div class="wrap"><h1>There’s no page here.</h1><p>The address may have changed. All ${projects.length} projects are still listed on the home page.</p><div class="acts"><a class="btn" href="/portfolio/#cases">See the projects</a></div></div></section>`
}))
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...projects.map(work)].map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`)
console.log(`Wrote the home page, ${projects.length} project pages, 404.html and sitemap.xml`)
