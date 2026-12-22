import {projects, services} from './work.js'

const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="assets/icons.svg#${name}"/></svg>`
const number = value => String(value).padStart(2, '0')
const count = index => `${number(index + 1)} / ${projects.length}`
const tags = p => `<div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const mobile = matchMedia('(max-width: 960px)')
$$('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon))
$('#count').textContent = projects.length
$('#case-list').innerHTML = projects.slice(0,3).map((p,i) => `
  <article><span class="label">${p.tags[0]}</span><h3>${p.name}</h3>
    <h4>Problem</h4><p>${p.problem}</p>
    <h4>What I built</h4><p>${p.solution}</p>
    <button data-project="${i}" class="link">Read the case study ${icon('arrow-right')}</button>
  </article>`).join('')

$('#service-list').innerHTML = services.map(([area,name,description,i],n) => `
  <article style="--order:${n}">
    <div class="label"><span>${number(n+1)} &nbsp; ${area}</span><span>${projects[i].stack}</span></div>
    <h3>${name}</h3><p>${description}</p>
    <button class="link" data-project="${i}">View project ${icon('arrow-up-right')}</button>
  </article>`).join('')

$('#skills').innerHTML = [
  ['Development','Python','JavaScript','Node.js','SQL','Bash'],
  ['AI & retrieval','LLM agents','RAG','SQLite-vec','FTS5'],
  ['Integration','REST','MCP','OAuth 2.0','Webhooks'],
  ['Automation','ERPNext','GoHighLevel','n8n','Make','Zapier'],
  ['Operations','Linux','Docker','systemd','PostgreSQL']
].map(([group,...items],i) => `<div><b>${number(i+1)}</b>${group}<p>${items.map(x=>`<span>${x}</span>`).join('')}</p></div>`).join('')

// The preview and the interactive walkthrough share the same four workflow steps.
function diagram(p, interactive=false){
  const tag = interactive ? 'button' : 'span'
  return `<span class="diagram">${p.steps.map(([glyph,label],i) =>
    `<${tag} class="node" ${interactive ? `data-step="${i}"` : ''}><span>${icon(glyph)}</span>${label}</${tag}>`
  ).join('')}</span>`
}
let current = 0
function display(index, direction=0) {
  current = (index + projects.length) % projects.length
  const p = projects[current]
  $('#current').innerHTML = `<span class="counter">${count(current)}</span><h3>${p.name}</h3>${tags(p)}<p>${p.summary}</p>`
  $('#card').innerHTML = `<span class="grid">${diagram(p)}</span>
    <span class="caption"><span class="counter">${count(current)}</span><strong>${p.name}</strong><span>${p.stack}</span></span>`
  $('#card').setAttribute('aria-label', 'Open ' + p.name)
  if(direction && !reduced.matches){
    $('#card').animate([{opacity:0,translate:`${direction*50}px -12px`,rotate:`${direction*4}deg`},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:320,easing:'ease-out'})
    $('#current').animate([{opacity:.2,translate:'0 7px'},{opacity:1,translate:'0 0'}],240)
  }
}
display(0)
$('#prev').onclick = () => display(current-1,-1)
$('#next').onclick = () => display(current+1,1)
$('#steps').onclick = () => showProject(current)
$('#card').onclick = () => showProject(current)
$('#work').addEventListener('keydown',e=>{
  if(e.key==='ArrowRight') $('#next').click()
  if(e.key==='ArrowLeft') $('#prev').click()
})
let start
$('#card').addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true})
$('#card').addEventListener('touchend',e=>{
  const dx = start.clientX-e.changedTouches[0].clientX
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY)){
    if(e.cancelable) e.preventDefault()
    display(current+Math.sign(dx),Math.sign(dx))
  }
},{passive:false})

const modal = $('#dialog')
const content = $('#content')
let cycle
function openDialog(label,title,html){
  clearInterval(cycle)
  $('#dialog-label').textContent = label
  $('#dialog-title').textContent = title
  content.innerHTML = html
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  $('#close').focus({preventScroll:true})
}
$('#close').onclick = ()=>modal.close()
modal.onclick = e=>{
  if(e.target!==modal) return
  const {left,top,right,bottom}=modal.getBoundingClientRect()
  if(e.clientX<left || e.clientX>right || e.clientY<top || e.clientY>bottom) modal.close()
}
modal.addEventListener('close',()=>clearInterval(cycle))

function showProject(i){
  const p=projects[i]
  openDialog('Selected work  /  '+count(i),p.name,`
    ${tags(p)}
    <div class="story"><div><h4>Problem</h4><p>${p.problem}</p></div><div><h4>What I built</h4><p>${p.solution}</p></div></div>
    <div class="grid">${diagram(p,true)}</div>
    <div class="walk"><span class="label">Workflow steps</span><button id="play"></button></div>
    <div id="explain"></div>
    <div class="result"><h4>Outcome</h4><p>${p.result}</p></div>
    <p class="stack">${p.stack}</p>
    <div class="pager"><button data-project="${(i+projects.length-1)%projects.length}" aria-label="Previous project">${icon('arrow-left')}</button>
    <button data-index>All ${projects.length} projects</button>
    <button data-project="${(i+1)%projects.length}" aria-label="Next project">${icon('arrow-right')}</button></div>`)
  let step=0
  function highlight(n){
    step=n
    $$('[data-step]').forEach((node,k)=>node.setAttribute('aria-pressed',k===n))
    $('#explain').innerHTML=`<b>${number(n+1)} &nbsp; ${p.steps[n][1]}</b><p>${p.steps[n][2]}</p>`
  }
  function play(run){
    clearInterval(cycle)
    cycle = run ? setInterval(()=>highlight((step+1)%p.steps.length),5000) : null
    $('#play').innerHTML = run ? icon('pause')+' Pause' : icon('play')+' Play'
  }
  $$('[data-step]').forEach((button,n)=>button.onclick=()=>{play(false);highlight(n)})
  $('#play').onclick=()=>play(!cycle)
  highlight(0)
  play(!reduced.matches)
}
function projectIndex(){
  openDialog('Portfolio','Explore my work',`
    <label class="filter">${icon('search')}<input type="search" placeholder="Search projects, skills or tools" aria-label="Search projects"></label>
    <div id="matches"></div>`)
  const input=$('.filter input')
  function filter(){
    const q=input.value.trim().toLowerCase()
    $('#matches').innerHTML=projects.map((p,i)=>JSON.stringify(Object.values(p)).toLowerCase().includes(q)?
      `<button data-project="${i}"><span class="counter">${number(i+1)}</span><span><strong>${p.name}</strong><small>${p.stack}</small></span>${icon('arrow-up-right')}</button>`:''
    ).join('')||'<p>No matching projects. Try “CRM” or “agents”.</p>'
  }
  input.oninput=filter
  input.onkeydown=e=>{if(e.key==='Enter') $('#matches button')?.click()}
  filter()
  input.focus()
}
function hire(){
  openDialog('Remote  /  Cebu, Philippines','Work with Charles',`
    <p class="intro">I’m an AI systems engineer and founder of MagnifAI. I build agents, test their decisions and connect them to the tools your team uses.</p>
    <div class="hire-list">${[0,1,5].map(i=>`<button data-project="${i}">${icon(projects[i].steps[1][0])}<span>${projects[i].summary}</span>${icon('arrow-up-right')}</button>`).join('')}</div>
    <div class="buttons"><a class="btn primary" href="mailto:csegovia3409702@gmail.com?subject=AI%20systems%20opportunity">Email Charles ${icon('mail')}</a><a class="btn" href="assets/Charles-Segovia-Resume.pdf" target="_blank" rel="noopener">View résumé ${icon('arrow-up-right')}</a></div>`)
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button,a')
  if(!btn) return
  if(btn.matches('[data-project]')) showProject(+btn.dataset.project)
  if(btn.matches('[data-index],[data-search]')) projectIndex()
  if(btn.matches('[data-hire]')) hire()
})

function setMenu(open){
  document.body.classList.toggle('menu-open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('main').inert=open
  $('.mobile').inert=open
  if(open) $('#close-menu').focus()
  else if(mobile.matches) $('#menu').focus({preventScroll:true})
}
$('#menu').onclick=()=>setMenu(true)
$('#close-menu').onclick=$('#shade').onclick=()=>setMenu(false)
$('#side').addEventListener('click',e=>{
  if(mobile.matches && e.target.closest('a,[data-hire]')) setMenu(false)
})
mobile.addEventListener('change',()=>setMenu(false))
document.addEventListener('keydown',e=>{
  if(modal.open) return
  if(e.key==='Escape' && document.body.classList.contains('menu-open')) setMenu(false)
  if(e.key==='/' && !e.metaKey && !e.ctrlKey){e.preventDefault();projectIndex()}
})
$('#collapse').onclick=()=>{
  const slim=document.body.classList.toggle('slim')
  $('#collapse').setAttribute('aria-expanded',!slim)
  $('#collapse').setAttribute('aria-label',slim?'Expand sidebar':'Collapse sidebar')
}
const theme=$('#mode')
function setTheme(dark){
  document.documentElement.dataset.theme=dark?'dark':'light'
  theme.setAttribute('aria-checked',dark)
  theme.querySelector('svg').outerHTML=icon(dark?'moon':'sun')
  $('meta[name=theme-color]').content=dark?'#00040b':'#f2faff'
}
setTheme(document.documentElement.dataset.theme!=='light')
theme.onclick=()=>{
  setTheme(theme.getAttribute('aria-checked')!=='true')
  try{localStorage.setItem('cds-theme',document.documentElement.dataset.theme)}catch{}
}
const sections=$$('main section')
function syncNav(){
  const active=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.33).pop()
  $$('nav a').forEach(a=>{
    if(a.hash==='#'+active?.id) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',syncNav,{passive:true})
window.addEventListener('resize',syncNav)
window.addEventListener('load',()=>{
  const target=sections.find(s=>'#'+s.id===location.hash)
  if(target) target.scrollIntoView({behavior:'instant'})
  syncNav()
})
syncNav()

// Sparse, drifting points echo the links between notes in a knowledge graph.
const canvas=$('#stars'), ctx=canvas.getContext('2d')
let points=[], frame, last=0
function resize(){
  const ratio=Math.min(devicePixelRatio,2)
  canvas.width=innerWidth*ratio
  canvas.height=innerHeight*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
  let seed=37
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  points=Array.from({length:Math.min(85,Math.round(innerWidth*innerHeight/22800))},()=>[random()*innerWidth,random()*innerHeight,random()*6])
  cancelAnimationFrame(frame)
  draw(0)
}
function draw(t){
  if(!reduced.matches) frame=requestAnimationFrame(draw)
  if(t && t-last<50) return
  last=t
  ctx.clearRect(0,0,innerWidth,innerHeight)
  const dots=points.map(([x,y,a])=>[x+Math.cos(t/9000+a)*18,y+Math.sin(t/11000+a)*22])
  ctx.setLineDash([4,9])
  dots.forEach(([x,y],i)=>{
    for(let j=0;j<i;j++){
      const [u,v]=dots[j], d=Math.hypot(x-u,y-v)
      if(d>155) continue
      ctx.strokeStyle='rgba(0,177,230,'+(.12*(1-d/155))+')'
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
    }
    for(const r of [6.5,1.6]){
      ctx.fillStyle=r>2?'#00bdf214':'#00bdf222'
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
    }
  })
}
window.addEventListener('resize',resize)
reduced.addEventListener('change',resize)
resize()
