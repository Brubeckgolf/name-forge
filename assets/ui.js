{
const C=window.PAGE,$=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem('nf_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('nf_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const O=Object.assign({style:C.styles[0].id},store.get(C.kind+'_opts',{}));
if(!C.styles.some(s=>s.id===O.style))O.style=C.styles[0].id;
let favs=store.get('favs_'+C.kind,[]);
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),1600)};

if(C.styles.length<2){$('styles').hidden=true;$('stl').hidden=true}
$('styles').innerHTML=C.styles.map(s=>`<button class="chip" type="button" data-id="${s.id}" aria-pressed="${O.style===s.id}">${esc(s.label)}</button>`).join('');
$('styles').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;O.style=b.dataset.id;for(const c of $('styles').children)c.setAttribute('aria-pressed',c===b);save();run()});
for(const el of document.querySelectorAll('[data-opt]')){
  const k=el.dataset.opt;
  if(el.type==='checkbox')el.checked=!!O[k];else if(O[k]!=null)el.value=O[k];
  el.addEventListener(el.tagName==='SELECT'||el.type==='checkbox'?'change':'input',()=>{O[k]=el.type==='checkbox'?el.checked:el.value;save();if(el.tagName==='SELECT'||el.type==='checkbox')run()});
}
function save(){store.set(C.kind+'_opts',O)}

function links(n){
  const q=encodeURIComponent(n.replace(/\s+\[.*\]$/,'')),slug=n.replace(/\s+\[.*\]$/,'').toLowerCase().replace(/^the /,'').replace(/[^a-z0-9]/g,'');
  const L=[];
  if(C.check==='spotify')L.push(`<a href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Taken on Spotify?</a>`);
  if(C.check==='podcasts')L.push(`<a href="https://podcasts.apple.com/search?term=${q}" target="_blank" rel="noopener">Taken on Apple Podcasts?</a>`);
  if(C.check)L.push(`<a href="https://www.namecheap.com/domains/registration/results/?domain=${slug}.com" target="_blank" rel="noopener">${esc(slug)}.com free?</a>`);
  return L.join('');
}
function card(n){
  const fav=favs.includes(n);
  return `<li class="nc"><span class="nm">${esc(n)}</span><span class="acts"><button type="button" class="ic" data-a="copy" aria-label="Copy ${esc(n)}"><svg viewBox="0 0 20 20" width="18" height="18"><rect x="6" y="6" width="10" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 13V4.5A1.5 1.5 0 0 1 5.5 3H13" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button><button type="button" class="ic fav" data-a="fav" aria-pressed="${fav}" aria-label="Save ${esc(n)}"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 17s-6.5-4-6.5-8.6A3.6 3.6 0 0 1 10 6a3.6 3.6 0 0 1 6.5 2.4C16.5 13 10 17 10 17z" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"/></svg></button></span>${C.check?`<span class="lk">${links(n)}</span>`:''}</li>`;
}
let current=[];
function run(){
  const o=Object.assign({},O);
  current=NG.generate(C.kind,o,12);
  $('out').innerHTML=current.length?current.map(card).join(''):'<li class="empty">No names match those filters. Try a different letter or fewer limits.</li>';
  $('out').classList.remove('pop');void $('out').offsetWidth;$('out').classList.add('pop');
}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Copy didn\'t work here. Long-press to select the name.')}}
$('out').addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;
  const n=b.closest('.nc').querySelector('.nm').textContent;
  if(b.dataset.a==='copy')copy(n);
  else{const i=favs.indexOf(n);if(i<0)favs.unshift(n);else favs.splice(i,1);store.set('favs_'+C.kind,favs);b.setAttribute('aria-pressed',i<0);b.querySelector('path').setAttribute('fill',i<0?'currentColor':'none');drawFavs();toast(i<0?'Saved to your list':'Removed')}
});
function drawFavs(){
  $('favCount').textContent=favs.length;
  $('favList').innerHTML=favs.length?favs.map(n=>`<li><span>${esc(n)}</span><button type="button" class="ic" data-n="${esc(n)}" aria-label="Remove ${esc(n)}">×</button></li>`).join(''):'<li class="empty">Tap the heart on any name to keep it here.</li>';
  $('favTools').hidden=!favs.length;
}
$('favList').addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;favs=favs.filter(x=>x!==b.dataset.n);store.set('favs_'+C.kind,favs);drawFavs();run()});
$('copyAll').addEventListener('click',()=>copy(favs.join('\n')));
$('clearFavs').addEventListener('click',()=>{favs=[];store.set('favs_'+C.kind,favs);drawFavs();run()});
$('go').addEventListener('click',run);
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName)){e.preventDefault();run()}});
for(const el of document.querySelectorAll('input[type=text][data-opt]'))el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run()}});
drawFavs();run();
}
