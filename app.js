'use strict'
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const art={
  news:'<rect x="6.5" y="3" width="14" height="17" rx="2"/><path d="M6.5 7.5H4a1 1 0 0 0-1 1V19a2 2 0 0 0 2 2h12M10 7h7v3h-7zm0 6h7m-7 3h5"/>',
  tools:'<path d="M14.1 6.3 17.7 10l4-4A6 6 0 0 1 14 13.6l-7.6 7.5a2.45 2.45 0 0 1-3.5-3.5l7.55-7.5A6 6 0 0 1 18 2.4z"/>',
  github:'<path d="M9 21v-3.2c-3.8 1.2-4.1-1.4-5.5-2.1M15 21v-3.5c0-1-.3-1.8-.9-2.3 3-.4 6.1-1.5 6.1-6.3 0-1.3-.5-2.4-1.3-3.3.2-.7.4-1.9-.1-3.3 0 0-1-.3-3.5 1.2a12.6 12.6 0 0 0-6.6 0C6.2 2 5.2 2.3 5.2 2.3c-.5 1.4-.3 2.6-.1 3.3a4.9 4.9 0 0 0-1.3 3.3c0 4.8 3.1 5.9 6.1 6.3-.5.4-.9 1.3-.9 2.3"/>',
  papers:'<path d="M4 5c4-2 6-1 8 1 2-2 4-3 8-1v14c-4-2-6-1-8 1-2-2-4-3-8-1zm8 1v14"/>',
  medical:'<path d="M20 13c5-6-2-13-8-7C6 0-1 7 4 13l8 8zM3 12h5l2-3 3 6 2-3h6"/>',
  bookmark:'<path d="m12 2.7 3 6.1 6.7.98-4.85 4.72L18 21.2l-6-3.16-6 3.16 1.15-6.7L2.3 9.78 9 8.8z"/>',
  moon:'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',top:'<path d="m6 15 6-6 6 6"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bulb:'<path d="M9 17h6m-5 4h4M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8"/>'
}
const icon=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">'+(art[name]||art.news)+'</svg>'
const esc=str=>String(str??'').replace(/[&<>"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
const rich=str=>esc(str).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
const labels={news:'AI 热点新闻',tools:'AI 技能发掘',github:'GitHub 热门 AI 项目',papers:'arXiv AI 论文速递',medical:'医疗诊断学术前沿'}
const shortLabels={news:'热点',tools:'技能',github:'GitHub',papers:'论文',medical:'医疗'}
const tones={news:'red',tools:'amber',github:'violet',papers:'teal',medical:'blue'}
const niceDate=d=>d.replace(/^(\d+)-(\d+)-(\d+)$/,(_,y,m,day)=>y+'年'+(+m)+'月'+(+day)+'日')
const shortDate=d=>d.replaceAll('-','.')
const safeLink=url=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u:null}catch{return null}}
function read(key,fallback){try{return localStorage.getItem(key)??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,value);return true}catch{return false}}
const FAV_KEY='ai-insights-favorites'
let issues=[],all=[],byID=new Map(),saved=[],page='daily',index=0,category='all',query='',timer
const count=()=>saved.length
const isSaved=id=>saved.some(s=>s.id===id)
function reloadSaved(){
  let f
  try{f=JSON.parse(read(FAV_KEY,'[]'))}catch{}
  saved=Array.isArray(f)?f.filter(a=>byID.has(a?.id)):[]
  updateCount()
}
function updateCount(){$('#savedCount').textContent=count()||''}
function tell(text){
  const el=$('#toast');el.textContent=text;el.classList.add('visible')
  clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('visible'),2000)
}
function theme(dark){
  document.documentElement.dataset.theme=dark?'dark':'light'
  const button=$('#theme');button.innerHTML=icon(dark?'sun':'moon',20)
  button.title=dark?'切换浅色模式':'切换夜间模式';button.setAttribute('aria-label',button.title)
}
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
theme(read('brief-theme','light')==='dark')
$('#theme').onclick=()=>{let dark=document.documentElement.dataset.theme!=='dark';theme(dark);write('brief-theme',dark?'dark':'light')}
function prepare(data){
  issues=data.records.filter(r=>r?.date&&r.modules).sort((a,b)=>b.date.localeCompare(a.date))
  if(!issues.length)throw Error('no records')
  all=issues.flatMap((r,issue)=>{
    r.items=Object.entries(r.modules).flatMap(([key,m])=>{
      if(!Object.hasOwn(labels,key))return []
      return m.items.map((item,i)=>({...item,issue,id:r.date+'|'+key+'|'+i,date:r.date,key,module:m.title,color:m.color}))
    })
    return r.items
  })
  byID=new Map(all.map(e=>[e.id,e]))
  reloadSaved()
}
function savedButton(id){
  const yes=isSaved(id),label=yes?'取消收藏':'收藏'
  return '<button class="icon save" data-save="'+esc(id)+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+yes+'">'+icon('bookmark',19)+'</button>'
}
function toggle(id){
  const item=byID.get(id)
  if(!item)return
  const was=isSaved(id)
  if(was)saved=saved.filter(s=>s.id!==id)
  else saved.unshift({id:item.id,favoritedAt:new Date().toISOString()})
  const ok=write(FAV_KEY,JSON.stringify(saved))
  tell(!ok?'浏览器未允许存储，仅在此页面保留':was?'已取消收藏':'已加入我的收藏')
  updateCount()
  $$('[data-save]').filter(el=>el.dataset.save===id).forEach(el=>{
    el.setAttribute('aria-pressed',!was)
    el.title=was?'收藏':'取消收藏'
    el.setAttribute('aria-label',el.title)
  })
  if(page==='saved'&&!query)render()
}
function external(item){
  const u=safeLink(item.link)
  if(!u)return ''
  return '<a href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer" class="source" title="查看原文 · '+esc(u.hostname)+'">'+icon('link',14)+'查看原文</a>'
}
function card(item,flat=false){
  const meta=flat?'<span class="where">'+icon(item.key,16)+esc(labels[item.key])+'<time>'+shortDate(item.date)+'</time></span>':''
  return '<article class="card '+tones[item.key]+'">'+meta+savedButton(item.id)+
    '<h3><button data-open="'+esc(item.id)+'" title="专注阅读">'+esc(item.title)+'</button></h3>'+
    '<p class="summary">'+rich(item.description)+'</p>'+
    '<p class="note"><span class="take">'+rich(item.highlight)+'</span> '+external(item)+'</p></article>'
}
function showDetail(id){
  const item=byID.get(id)
  if(!item)return
  const d=$('#detail')
  d.className=tones[item.key]
  d.innerHTML='<div class="dialog-head"><span class="where">'+icon(item.key)+esc(labels[item.key])+'<time>'+niceDate(item.date)+'</time></span>'+
    '<div class="tools">'+savedButton(item.id)+'<button class="icon" data-close aria-label="关闭">'+icon('close',21)+'</button></div></div>'+
    '<div class="story"><h2 id="articleTitle">'+esc(item.title)+'</h2><p>'+rich(item.description)+'</p><div class="quote"><b>'+icon('bulb')+
    '要点</b><p>'+rich(item.highlight)+'</p></div></div><div class="dialog-foot">'+external(item)+'<button data-issue="'+item.issue+'">查看当期简报</button></div>'
  d.showModal();d.querySelector('.story').scrollTop=0
  d.querySelector('[data-close]').focus({preventScroll:true})
}
function dateList(){
  return issues.map((r,n)=>'<button class="issue" data-issue="'+n+'" aria-current="'+(n===index?'date':'false')+'"><span>'+
      niceDate(r.date)+'</span><time>'+esc(r.weekday)+'</time><span>'+r.items.length+' 条</span></button>').join('')
}
function picker(){
  const d=$('#picker')
  d.innerHTML='<div class="dialog-head"><h2 id="pickerTitle">选择日期</h2><button class="icon" data-close aria-label="关闭">'+icon('close',22)+'</button></div><div class="dates">'+dateList()+'</div>'
  d.showModal();d.querySelector('[aria-current="date"]')?.scrollIntoView({block:'nearest'})
}
function mast(){
  const r=issues[index]
  const mast=$('#mast')
  if(page==='daily'){
    mast.innerHTML='<div class="dateTools">'+
      '<button aria-label="上一期" title="上一期" data-issue="'+(index+1)+'" '+(index===issues.length-1?'disabled':'')+'>'+icon('prev',18)+'</button>'+
      '<button data-picker title="选择日期" aria-label="选择日期，'+niceDate(r.date)+' '+esc(r.weekday)+'"><time datetime="'+esc(r.date)+'">'+niceDate(r.date)+'</time> '+esc(r.weekday)+'</button>'+
      '<button aria-label="下一期" title="下一期" data-issue="'+(index-1)+'" '+(!index?'disabled':'')+'>'+icon('next',18)+'</button></div>'+
      (index?'<button class="latest" data-issue="0">最新一期</button>':'')
  }else{
    mast.innerHTML='<button class="back" data-page="daily">'+icon('calendar',17)+'返回简报</button>'
  }
}
function groups(items){
  const keys=[...new Set(items.map(x=>x.key))]
  if(category!=='all'&&!keys.includes(category))category='all'
  return ['all',...keys].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(k===category)+'">'+
    (shortLabels[k]||'全部')+'<span>'+(k==='all'?items.length:items.filter(x=>x.key===k).length)+'</span></button>').join('')
}
function lane(items,key){
  const title=labels[key]
  return '<section class="lane '+tones[key]+'"><h2><button class="heading" aria-label="单独查看'+title+'" title="单独查看'+title+'" data-filter="'+key+'">'+
    '<span class="badge">'+icon(key,19)+'</span>'+title+'<span class="total">'+items.length+' 条</span></button></h2>'+
    items.map(i=>card(i)).join('')+'</section>'
}
function daily(r){
  const keys=[...new Set(r.items.map(x=>x.key))]
  const sections=keys.map(k=>lane(r.items.filter(i=>i.key===k),k))
  // Keep each category together. On narrow screens use the original reading order.
  if(sections.length===3){
    return '<div class="lanes"><div class="column">'+sections[0]+'</div><div class="column">'+sections.slice(1).join('')+'</div></div>'
  }
  return '<div class="lanes">'+sections.join('')+'</div>'
}
function render(){
  if(!issues.length)return
  $$('nav [data-page]').forEach(b=>b.setAttribute('aria-current',!query&&page===b.dataset.page?'page':'false'))
  const panel=$('#panel'),feed=$('#feed')
  panel.innerHTML=''
  mast()
  const r=issues[index]
  if(!query&&page==='daily'&&category!=='all'&&!r.items.some(item=>item.key===category))category='all'
  if(!query&&page==='archive'){
    panel.innerHTML='<div class="result"><h2>往期归档</h2><small>'+issues.length+' 期 · '+all.length+' 条</small></div>'
    feed.innerHTML='<div class="archive">'+issues.map((issue,i)=>'<button class="archiveRow" data-issue="'+i+'"><span class="when"><b>'+niceDate(issue.date)+'</b><span>'+esc(issue.weekday)+'</span></span><span class="lead">'+esc(issue.items[0]?.title)+'</span><span class="qty">'+issue.items.length+' 条</span>'+icon('next')+'</button>').join('')+'</div>'
  }else if(!query&&page==='daily'&&category==='all'){
    panel.innerHTML='<div class="filters mobileFilters">'+groups(r.items)+'</div>'
    feed.innerHTML=daily(r)
  }else{
    const items=query?all.filter(m=>[m.title,m.description,m.highlight,m.module,m.date,m.link].join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase())):
      page==='saved'?saved.map(s=>byID.get(s.id)).filter(Boolean):r.items
    const tools='<div class="saveActions"><button data-transfer>导入收藏</button>'+(count()?'<button data-export>导出收藏</button>':'')+'</div>'
    const head=query?'<div class="result"><h2>搜索结果</h2><small>'+items.length+' 条</small></div>':
      page==='saved'?'<div class="result"><h2>我的收藏</h2><small>'+count()+' 条 · 保存在当前浏览器</small>'+tools+'</div>':''
    panel.innerHTML=head+(items.length?'<div class="filters">'+groups(items)+'</div>':'')
    if(!items.length){
      feed.innerHTML='<div class="message">'+icon(query?'search':'bookmark',32)+'<h2>'+(query?'没有匹配的内容':'还没有收藏')+'</h2><p>'+(query?'试试其他关键词，或输入日期搜索往期。':'点击文章右上角的星标，即可在这里继续阅读。')+'</p><button data-page="daily">浏览每日简报</button></div>'
    }else if(!query&&page==='daily'){
      feed.innerHTML=lane(items.filter(i=>category===i.key),category)
    }else{
      feed.innerHTML='<div class="grid">'+items.filter(i=>category==='all'||category===i.key).map(i=>card(i,true)).join('')+'</div>'
    }
  }
  $('#footer').textContent='AI 每日洞察　·　共 '+issues.length+' 期　·　最新收录于 '+niceDate(issues[0].date)
}
function go(p,i=index){
  if(!issues[i])return
  clearTimeout(pending)
  closeSearch()
  page=p;index=i;category='all';query='';$('#search').value=''
  history.replaceState(null,'',p==='daily'?'#daily/'+issues[i].date:'#'+p)
  render();window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button, #brand')
  if(!btn)return
  const d=btn.dataset
  if(btn.id==='brand'){e.preventDefault();go('daily',0)}
  else if(d.page)go(d.page===page&&!query?'daily':d.page)
  else if('issue' in d){btn.closest('dialog')?.close();go('daily',Number(d.issue))}
  else if('picker' in d)picker()
  else if('close' in d)btn.closest('dialog').close()
  else if('save' in d)toggle(d.save)
  else if('open' in d)showDetail(d.open)
  else if('filter' in d){category=d.filter;render();window.scrollTo(0,0)}
  else if('clear' in d){go(page);$('#searchButton').focus()}
  else if('retry' in d)location.reload()
  else if('transfer' in d)importPanel()
  else if('export' in d)exportList()
})
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}))
const search=$('#search')
function openSearch(){
  $('#searchBox').hidden=false
  $('#searchButton').setAttribute('aria-expanded','true')
  search.focus()
}
function closeSearch(){
  $('#searchBox').hidden=true
  $('#searchButton').setAttribute('aria-expanded','false')
}
$('#searchButton').onclick=()=>$('#searchBox').hidden?openSearch():go(page)
let pending
search.addEventListener('input',()=>{
  clearTimeout(pending)
  pending=setTimeout(()=>{query=search.value.trim();category='all';render();window.scrollTo(0,0)},100)
})
window.addEventListener('keydown',e=>{
  if(e.isComposing||e.altKey||e.metaKey||e.ctrlKey||$('dialog[open]'))return
  if(e.key==='Escape'&&!$('#searchBox').hidden){go(page);$('#searchButton').focus();return}
  if(e.key==='/'&&search!==document.activeElement){e.preventDefault();openSearch();return}
  if(page!=='daily'||query||search===document.activeElement)return
  if(e.key==='ArrowLeft')go('daily',index+1)
  if(e.key==='ArrowRight')go('daily',index-1)
})
window.addEventListener('storage',e=>{if(e.key===FAV_KEY){reloadSaved();render()}})
window.addEventListener('scroll',()=>$('#toTop').hidden=scrollY<560,{passive:true})
$('#toTop').onclick=()=>window.scrollTo(0,0)
async function load(){
  try{
    prepare(INSIGHTS_DATA)
    const [tab,date]=location.hash.substring(1).split('/')
    index=Math.max(0,issues.findIndex(r=>r.date===date))
    page=['archive','saved'].includes(tab)?tab:'daily'
    query=search.value.trim()
    if(query)openSearch()
    render()
  }catch{
    $('#feed').innerHTML='<div class="message">暂时无法加载简报 <button data-retry>重新加载</button></div>'
  }
}
load()

function importPanel(){
  const d=$('#picker')
  d.innerHTML='<div class="dialog-head"><h2 id="pickerTitle">导入收藏</h2><button class="icon" data-close aria-label="关闭">'+icon('close')+'</button></div>'+
  '<div class="transfer"><p>从原页面的「我的收藏」复制文章标题或整页文字，粘贴到这里。只会在本机匹配已收录的文章，不会上传粘贴内容。</p>'+
  '<textarea id="paste" aria-label="收藏内容" placeholder="粘贴标题或收藏列表"></textarea>'+
  '<label class="importFile">也可选择导出的 JSON 文件<input id="choose" type="file" accept=".json,application/json"></label>'+
  '<p role="status" id="matches">已收藏的文章会自动跳过。</p><button id="confirm" disabled>添加到我的收藏</button></div>'
  const submit=$('#confirm'),status=$('#matches')
  let match=[]
  function scan(text){
    match=[]
    submit.disabled=true
    if(text.length>2e6){status.textContent='内容太长，请分批导入。';return}
    const compact=x=>x.replace(/[\s*]/gu,'').toLowerCase()
    let data
    try{data=JSON.parse(text)}catch{}
    const ids=Array.isArray(data)?new Set(data.map(x=>typeof x==='string'?x:x?.id)):null
    const body=compact(text)
    const known=all.filter(item=>ids?ids.has(item.id):body.includes(compact(item.title)))
    match=known.filter(i=>!isSaved(i.id))
    status.textContent=known.length?'已匹配 '+known.length+' 条，可新增 '+match.length+' 条。':'没有匹配到文章，请检查是否包含完整标题。'
    submit.disabled=!match.length
  }
  $('#paste').oninput=e=>scan(e.target.value)
  $('#choose').onchange=async e=>{
    const f=e.target.files[0]
    if(!f)return
    if(f.size>2e6){submit.disabled=true;status.textContent='文件不能超过 2 MB。';return}
    try{scan(await f.text())}catch{submit.disabled=true;status.textContent='文件读取失败。'}
  }
  submit.onclick=()=>{
    const next=[...match.map(i=>({id:i.id,favoritedAt:new Date().toISOString()})),...saved]
    if(!write(FAV_KEY,JSON.stringify(next))){status.textContent='无法保存，请检查浏览器的存储权限。';return}
    saved=next;d.close();updateCount();go('saved');tell('已新增 '+match.length+' 条收藏')
  }
  d.showModal()
}
function exportList(){
  const blob=new Blob([JSON.stringify(saved.map(({id,favoritedAt})=>({id,favoritedAt})),null,2)],{type:'application/json'})
  const a=document.createElement('a')
  a.download='ai-insight-favorites.json'
  a.href=URL.createObjectURL(blob)
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('#picker').addEventListener('close',()=>$('#picker').replaceChildren())
