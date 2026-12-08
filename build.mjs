import fs from 'node:fs'
import worker from './source.mjs'

let html=await(await worker.fetch()).text()
html=html.replace('</style>','aside a.lida,article a.lida strong{color:#757575}aside a.lida:hover,article a.lida:hover strong{text-decoration:underline}</style>').replace('</script>',`
const links='aside a,article a',key='giro:leituras:',seen=new Set()
function articleId(a){return a.pathname.split('/')[2]}
function paint(){
 for(const a of document.querySelectorAll(links)){
  const id=articleId(a)
  try{if(localStorage.getItem(key+id))seen.add(id)}catch{}
  a.classList.toggle('lida',seen.has(id))
 }
}
function mark(e){
 if(e.type==='auxclick'&&e.button!==1)return
 const a=e.target.closest(links)
 if(!a)return
 const id=articleId(a)
 seen.add(id)
 try{localStorage.setItem(key+id,'1')}catch{}
 paint()
}
document.addEventListener('click',mark,true)
document.addEventListener('auxclick',mark,true)
window.addEventListener('storage',paint)
window.addEventListener('pageshow',paint)
paint()

setInterval(()=>location.reload(),3600000)
async function refresh(){
let status=document.querySelector('main>small')
try{
let r=await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.netvasco.com.br/news/rss.xml?x='+Math.floor(Date.now()/1000),{cache:'no-store'})
let data=await r.json(),list=document.querySelector('article')
if(!data.items?.length)throw Error()
let head=list.querySelector('a'),news=[]
for(let item of data.items){
let u=new URL(item.link)
if(u.hostname!='www.netvasco.com.br'||u.protocol!='https:'||!u.pathname.startsWith('/n/'))continue
if([...list.querySelectorAll('a')].some(a=>a.pathname===u.pathname))continue
let date=new Date(item.pubDate.replace(' ','T')+'Z')
if(!isFinite(date)||date.getTime()<STAMP-86400000)continue
let row=head.cloneNode(true);row.href=u.href;row.querySelector('strong').textContent=item.title;row.querySelector('time').textContent=date.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});news.push(row)
}
if(news.length){let title=document.createElement('h2');title.textContent='Novas notícias';list.prepend(title,...news);paint();q.oninput()}
status.textContent='Última notícia: '+list.querySelector('time').textContent+' | Página gerada em '+new Date(STAMP).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})
}catch{status.textContent+=' · RSS indisponível'}
}
refresh()
</script>`.replaceAll('STAMP',Date.now()))
new Function(html.split('<script>')[1].split('</script>')[0])
if(!html.includes('Atualizado em'))throw Error('Fonte indisponível');fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/index.html',html)