import fs from 'node:fs'
import worker from './source.mjs'

let html=await(await worker.fetch()).text()
html=html.replace('</script>',`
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
if(news.length){let title=document.createElement('h2');title.textContent='Novas notícias';list.prepend(title,...news);q.oninput()}
status.textContent='Última notícia: '+list.querySelector('time').textContent+' | Página gerada em '+new Date(STAMP).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})
}catch{status.textContent+=' · RSS indisponível'}
}
refresh()
</script>`.replaceAll('STAMP',Date.now()))
new Function(html.split('<script>')[1].split('</script>')[0])
if(!html.includes('Atualizado em'))throw Error('Fonte indisponível');fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/index.html',html)