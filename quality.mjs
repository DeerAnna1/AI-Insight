// Checks the submitted sample. The editor must still verify sources,
// article identity, release times and the completeness of each sample.
export const firstRankedDay='2026-12-23'
const specs = {news:[5,360], tools:[4,360], github:[3,190]}
const oneDay=86400000
function requireValue(ok,code) {
  if (!ok) throw new Error('selection:'+code)
}
function minute(s) {
  requireValue(typeof s==='string' && /^\d{4}-\d\d-\d\d (?:[01]\d|2[0-3]):[0-5]\d$/.test(s),'invalid_minute')
  const ms=Date.parse(s.replace(' ','T')+':00+08:00')
  requireValue(Number.isFinite(ms) && new Date(ms+28800000).toISOString().slice(0,10)===s.slice(0,10),'invalid_day')
  return ms
}
function source(s) {
  requireValue(typeof s==='string' && /^https:\/\/[^\s\\]+$/.test(s),'source')
  let u
  try { u=new URL(s) } catch { requireValue(false,'source') }
  requireValue(!u.username && !u.password && u.hostname.includes('.'),'source')
  return u.hostname.replace(/^www\./,'')
}
function lengthOf(s) {
  return Array.from(s.replace(/\*\*|[\s\u200b-\u200d]/gu,'')).length
}
export function checkSelection(edition,now=Date.now()) {
  const {date,generatedAt,modules,selection}=edition
  const end=minute(selection?.cutoff)
  const created=minute(generatedAt)
  requireValue(selection.cutoff.slice(0,10)===date && end<=created && created<=now,'cutoff')
  if (!edition.backfill) requireValue(generatedAt.slice(0,10)===date && created-end<=3600000,'old_snapshot')
  const links=new Set()
  let total=0
  for (const [key,[limit,minChars]] of Object.entries(specs)) {
    const group=selection[key]
    requireValue(Array.isArray(group?.candidates),key+'_candidates')
    const items=modules[key]?.items ?? []
    if (key!=='news' && group.candidates.length) source(group.board)
    const ranks=new Set()
    const ranked=group.candidates.map(c=>{
      source(c.link)
      source(c.eventSource)
      requireValue(!links.has(c.link),'duplicate_candidate')
      links.add(c.link)
      const time=minute(c.eventAt)
      const reference=edition.backfill?end:created
      requireValue(time<=end && time>reference-oneDay,key+'_outside_24h')
      let score
      if (key==='news') {
        requireValue(Array.isArray(c.reports) && c.reports.length>0,'missing_coverage')
        const domains=new Set(c.reports.map(source))
        requireValue(domains.size===c.reports.length && !domains.has(source(c.eventSource)),'duplicate_report')
        score=domains.size
      } else if (key==='tools') {
        requireValue(Number.isSafeInteger(c.rank) && c.rank>0 && !ranks.has(c.rank),'invalid_daily_rank')
        ranks.add(c.rank)
        score=-c.rank
      } else {
        requireValue(source(c.link)==='github.com' && Number.isSafeInteger(c.stars24h) && c.stars24h>0,'invalid_daily_stars')
        score=c.stars24h
      }
      return {c,time,score}
    }).sort((a,b)=>b.score-a.score || b.time-a.time)
    const top=ranked.slice(0,limit)
    requireValue(items.length===top.length,key+'_omitted')
    for (const [i,item] of items.entries()) {
      const {c}=top[i]
      requireValue(item.link===c.link,key+'_order')
      requireValue(key==='news'?c.reports.includes(item.evidence):item.evidence===group.board,key+'_evidence')
      requireValue(lengthOf(item.description)>=minChars,key+'_short')
      requireValue(lengthOf(item.highlight)>=55,key+'_short_comment')
    }
    total+=items.length
  }
  requireValue(total>0,'no_content')
}
