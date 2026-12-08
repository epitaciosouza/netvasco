const base='https://www.netvasco.com.br'
export function parse(html){
let day='',items=[]
for(let m of html.matchAll(/<span id="data\d+" class="data">([^<]+)|<a href="(\/n\/\d+\/[\w%-]+)"><span class="noticia-hora">([\d:]+)<\/span>(.*?)<\/a>/gs)){
if(m[1])day=m[1];else items.push([day,m[2],m[3],m[4].replace(/<[^>]*>|&nbsp;/g,'').trim()])
}return items}
let featured; let cache=[],time=0
export default {async fetch(){
if(Date.now()-time>120000)try{
let r=await fetch(base+'/',{signal:AbortSignal.timeout(8000)})
let html=await r.text(),a=parse(html);if(a.length){featured=top(html);cache=a;time=Date.now()}
}catch{}
let d='',rows=''
for(let [day,url,h,t] of cache.length?cache:fallback){
if(day!==d){rows+='<h2>'+day+'</h2>';d=day}
rows+='<a target="_blank" rel="noopener" href="'+base+url+'"><time>'+h+'</time><strong>'+t+'</strong><i>↗</i></a>'
}
return new Response(`<!doctype html><html lang=pt-BR><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%226%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20fill%3D%22%23df001b%22%20d%3D%22M6%202H26Q21%208%2020%2012Q24%2011%2030%206V26Q24%2021%2020%2020Q21%2024%2026%2030H6Q11%2024%2012%2020Q8%2021%202%2026V6Q8%2011%2012%2012Q11%208%206%202Z%22%2F%3E%3C%2Fsvg%3E"><title>Giro Vascaíno</title><style>
*{box-sizing:border-box}body{margin:0;background:#faf9f6;color:#17181b;font:16px Arial}main,header{max-width:880px;margin:auto;padding:0 5%}nav{background:#161719;color:white;border-top:5px solid #ce2035}header,section,a{display:flex;align-items:center;gap:16px}header{height:85px;font:bold 25px Georgia}b{color:#ff3848;font:38px Georgia}header a{margin-left:auto;color:white;font:12px Arial}a{text-decoration:none;color:inherit}section{justify-content:space-between;flex-wrap:wrap;margin:34px 0 24px}h1{font: bold 36px Georgia;margin:0}input,button{background:white;border:1px solid #ccc;border-radius:7px;padding:11px;font-size:15px}button{cursor:pointer}h2{font: bold 12px Arial;letter-spacing:1px;text-transform:uppercase;color:#ac1528;border-bottom:2px solid #202124;padding-bottom:12px;margin:32px 0 0}article a{padding:17px 0;border-bottom:1px solid #ddd;line-height:1.45}article a:hover{color:#ad1427}time{font:14px monospace;color:#aa172a}i{margin-left:auto;color:#888}small{color:#666}[hidden]{display:none}main{padding-bottom:60px}@media(max-width:550px){header{font-size:20px}a,header{gap:10px}strong{font-size:15px}h1{font-size:30px}}
nav{position:sticky;top:0;z-index:10;background:#090909}main,header{max-width:1220px}aside{display:grid;grid-template-columns:2.1fr 1fr 1fr;gap:18px;margin-top:26px}aside a{display:block;font:bold 16px/1.25 Arial}aside a:hover{color:#ad1427}aside a:first-child{grid-row:span 2;font:bold 28px/1.15 Georgia}aside img{width:100%;aspect-ratio:2;object-fit:cover;display:block;margin-bottom:9px;border-radius:6px}footer{display:grid;grid-template-columns:1fr 1fr;background:white;text-align:center;padding:15px 0;border-bottom:1px solid #ddd}footer>div+div{border-left:1px solid #ddd}footer div div{display:flex;align-items:center;justify-content:center;gap:16px;font:bold 26px Georgia;margin:9px 0}footer img{width:30px;height:30px;object-fit:contain}footer small,em{display:block;margin:5px;font:13px Arial}em{font-weight:bold;color:#ac1528}@media(max-width:760px){aside{grid-template-columns:1fr 1fr;gap:14px}aside a:first-child{grid-column:span 2;font-size:23px}aside a{font-size:14px}footer div div{gap:7px;font-size:21px}footer strong{font-size:14px}}</style><nav><header><b>✠</b> Giro Vascaíno<a href="${base}" target="_blank">NETVASCO ↗</a></header></nav><main>${featured||backup}<section><h1>Últimas notícias</h1><div><input type=search placeholder="Buscar notícias" aria-label="Buscar notícias"> <button onclick="location.reload()" aria-label="Atualizar">↻</button></div></section><small>${time&&Date.now()-time<120000?'Atualizado':'Cópia salva • atualização indisponível'} em ${new Date(time||saved).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</small><article>${rows}</article><p hidden>Nenhuma notícia encontrada.</p></main><script>
const q=document.querySelector('input'),norm=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase()
q.oninput=()=>{let n=0,k=0;for(let e of [...document.querySelector('article').children].reverse()){if(e.tagName=='H2'){e.hidden=!k;k=0}else if(!(e.hidden=!norm(e.textContent).includes(norm(q.value)))){k++;n++}}document.querySelector('p').hidden=!!n}
</script></html>`,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store'}})}}
export function top(html){
let clean=s=>s.replace(/<[^>]*>/g,'').trim()
let cards=Array.from(html.matchAll(/titulo-destaque-(?:grande|menor)"><a href="(?:https:\/\/www.netvasco.com.br)?(\/n\/[\w%-]+\/[\w%-]+)"><img[^>]*src="(?:\.\.|https:\/\/www.netvasco.com.br)?(\/img\/[\w./-]+)"[^>]*>(.*?)<\/a>/gs),([,url,img,title])=>`<a href="${base+url}" target="_blank" rel="noopener"><img referrerpolicy="no-referrer" src="${base+img}" alt="">${clean(title)}</a>`)
let games=Array.from(html.matchAll(/class="titulo">(ÚLTIMO JOGO|PRÓXIMO JOGO)<\/div>(.*?)<div class="links">/gs),([,label,s])=>{
let l=Array.from(s.matchAll(/<li>(.*?)<\/li>/gs),m=>clean(m[1]))
let [a,b]=Array.from(s.replaceAll(base,'').matchAll(/src="(\/img\/escudos\/[\w.-]+)"/g),m=>'<img alt="" src="'+base+m[1]+'">')
return `<div><em>${label}</em><small>${l.slice(0,2).join(' · ')}</small><div>${a||''} ${l[3]||'x'} ${b||''}</div><strong>${clean(s.match(/<strong>(.*?)<\/strong>/s)?.[1]||'')}</strong><small>${l[5]||''}</small></div>`
})
return '<aside>'+cards.slice(0,5).join('')+'</aside><h2>Jogos do Vasco</h2><footer>'+games.slice(0,2).join('')+'</footer>'
}
const saved=0,fallback=[],backup=''
