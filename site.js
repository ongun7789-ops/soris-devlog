const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const store='https://sorigaming.itch.io/';
const games=[
 ['Ultimate Edition','5Y2vePNEDuo','miami','duel','Unreal Engine 5 · Windows','In development. Follow Alex as he investigates his father’s last race. Planned launch price $7.50, then $9.99.','Geliştirme aşamasında. Alex, babasının son yarışını araştırıyor. Planlanan çıkış fiyatı $7.50, normal fiyat $9.99.'],
 ['Standard Edition','3oqUxe4eECs','coast','race','Windows · Single-player','Drive new cars across Miami, play the five-chapter story or take a break in free roam.','Yeni araçlarla Miami sokaklarına çık. Beş bölümlük hikâyeyi oyna veya serbest sürüşte şehri keşfet.','sori-gaming-miami-standart-edition'],
 ['Free Demo','2QxR2PmvROo','demo','gold','Windows · Free','Try one car on half the map. Explore at your own pace before starting the story in Standard.','Tek araçla haritanın yarısını keşfet. Standard sürümündeki hikâyeye başlamadan önce sürüşü ücretsiz dene.','sori-world-miami-demo']
];

let tr=false,index=0;
try{tr=localStorage.lang==='tr'}catch{}
const t=(a,b)=>tr?b:a;
const nameOf=i=>i===2&&tr?'Ücretsiz Demo':games[i][0];
const pic=(id,label)=>'<img loading="lazy" src="assets/'+id+'.webp" alt="'+label+'">';
all('[data-tr]').forEach(e=>e.dataset.en=e.textContent);
function change(n){
 index=(n+3)%3;
 $('.back').style.backgroundImage='url("assets/'+games[index][2]+'.webp")';
 $('#tag').textContent=nameOf(index);$('#num').textContent='0'+(index+1);
 $('.meter').style.setProperty('--fill',100*(index+1)/3+'%');
 $('.intro button').dataset.film=index;
}
function render(){
 document.documentElement.lang=tr?'tr':'en';
 all('[data-tr]').forEach(e=>e.textContent=tr?e.dataset.tr:e.dataset.en);
 $('#cards').innerHTML=games.map((g,i)=>'<article>'+pic(g[2],nameOf(i))+'<div><h3>'+nameOf(i)+'</h3><strong>'+g[4].replace('Free',t('Free','Ücretsiz')).replace('Single-player',t('Single-player','Tek oyunculu'))+'</strong><p>'+t(g[5],g[6])+'</p>'+(i?'<a class="btn" href="'+store+g[7]+'">'+(i===1?t('View on itch.io ↗','itch.io’da gör ↗'):t('Get free demo ↗','Demoyu indir ↗'))+'</a>':'<button class="btn" data-film="0">'+t('Watch teaser','Tanıtımı izle')+'</button>')+'</div></article>').join('');
 $('#movies').innerHTML=games.map((g,i)=>'<button class="tile" data-film="'+i+'">'+pic(g[3],'')+'<span>'+nameOf(i)+'</span><i></i></button>').join('');
 $('#gallery').innerHTML=['night','city','sky','blue','port','drive'].map((id,i)=>'<button data-img="'+id+'" class="tile">'+pic(id,'Miami / 0'+(i+1))+'</button>').join('');
 change(index);
}
render();
$('#lang').onclick=()=>{tr=!tr;try{localStorage.lang=tr?'tr':'en'}catch{}render()};
$('#prev').onclick=()=>change(index-1);$('#next').onclick=()=>change(index+1);
const dialog=$('dialog');
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-film],[data-img]');
 if(btn){
  const i=btn.dataset.film;
  if(i!==undefined){
   const id=games[i][1];$('#caption').textContent=nameOf(+i);
   $('#viewer').innerHTML='<iframe title="'+nameOf(+i)+'" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><a class="link" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+id+'">'+t('Open on YouTube ↗','YouTube’da aç ↗')+'</a>';
  }else{
   $('#caption').textContent=btn.firstChild.alt;$('#viewer').innerHTML=pic(btn.dataset.img,btn.firstChild.alt);
  }
  dialog.showModal();
 }
 if(e.target===dialog||e.target.closest('#close'))dialog.close();
 const menu=e.target.closest('#menu')&&!$('#links').classList.contains('open');
 $('#links').classList.toggle('open',!!menu);$('#menu').setAttribute('aria-expanded',String(!!menu));
});
dialog.onclose=()=>$('#viewer').replaceChildren();
const sections=all('main section');
function highlight(){
 const active=sections.filter(e=>e.getBoundingClientRect().top<=135).pop()||sections[0];
 all('nav a').forEach(e=>e.classList.toggle('active',e.hash==='#'+active.id))
}
highlight();addEventListener('scroll',highlight,{passive:true});
const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('show');observer.unobserve(item.target)}}));
all('article,.tile,.split').forEach(e=>observer.observe(e));

$('#support-form').addEventListener('submit',e=>{e.preventDefault();const category=$('#category').value;const subject=$('#subject').value.trim();const message=$('#message').value.trim();if(!subject||!message)return;const body=[`Category: ${category}`,`Edition: ${$('#edition').value}`,`Version / PC specs: ${$('#specs').value.trim()||'Not provided'}`,'',message].join('\r\n');window.location.href='mailto:sori.contact.support@gmail.com?subject='+encodeURIComponent('[SoriGaming] '+category+' - '+subject)+'&body='+encodeURIComponent(body);});
