(()=>{
const DEF=`Good evening, and thank you for coming out in the rain. /

I was asked to say a few words about the old library, and I promised to keep it under two minutes. My sister is timing me. /

When this building opened, it held *four hundred* books and one very strict cat. ~Both were on loan from the same family.~ /

What it holds now is harder to count. First dates. Tax returns. A chess club that has been playing *one game* since 2009. /

So here is what I am asking. Do not save the library because it is old. Save it because on any given Tuesday, ~somebody walks in with nowhere else to be,~ / and walks out with somewhere to go. /

Thank you. The cat's great-great-granddaughter is at the front desk. She accepts donations.`;
const tx=$('#tx');tx.value=store.get('tx',DEF);let L=store.get('lg',[]),run=null;const words=()=>tx.value.replace(/[\/*~]/g,' ').split(/\s+/).filter(Boolean).length,secs=()=>words()/$('#w').value*60+(tx.value.match(/\//g)||[]).length*.8+(tx.value.match(/~[^~]+~/g)||[]).reduce((a,p)=>a+p.split(/\s+/).length*.15,0),mm=q=>{q=Math.round(q);return`${q/60|0}:${String(q%60).padStart(2,'0')}`};
function up(){const t=secs(),g=$('#t').value*60,w=$('#w').value;$('#rt').textContent=mm(t);const d=t-g;$('#wc').textContent=`${words()} words. `+(Math.abs(d)<g*.06?'Right on target.':d>0?`Cut about ${Math.round(d*w/60)} words to hit ${mm(g)}.`:`Room for about ${Math.round(-d*w/60)} more words.`);$('#wl').textContent=w+' wpm';$('#fl').textContent=$('#f').value+' px';$('#tl').textContent=$('#t').value;$('#lg').replaceChildren(...(L.length?L.slice(-6).map(q=>h('li',{},h('b',{},mm(q)),h('i',{css:`width:${clamp(q/g*70,3,100)}%`}))):[h('li',{css:'display:block'},'Run it once and your time lands here.')]));store.set('tx',tx.value)}
function render(){const x=$('#x');x.replaceChildren(...tx.value.split(/\n\s*\n/).map(p=>{const e=h('p',{css:'margin-bottom:.9em'});p.split(/(\*[^*]+\*|~[^~]+~|\/)/).forEach(q=>{if(q==='/')e.append(h('span',{class:'br'},' ◦ '));else if(/^\*.+\*$/.test(q))e.append(h('em',{},q.slice(1,-1)));else if(/^~.+~$/s.test(q))e.append(h('span',{class:'sl'},q.slice(1,-1)));else e.append(q)});return e}));x.style.fontSize=Math.min($('#f').value,innerWidth/9)+'px'}
let y=0,el=0,pa=false;$('#go').onclick=()=>{render();$('#pr').hidden=false;document.body.style.overflow='hidden';y=0;el=0;pa=false;$('#pp').textContent='Pause';const x=$('#x');run=loop(dt=>{if(!pa){el+=dt;y+=x.offsetHeight/secs()*dt}x.style.top=`calc(36vh - ${y}px)`;$('#tm').textContent=`${mm(el)} of ${mm(secs())}`;if(y>x.offsetHeight+80)fin()});$('#pp').focus();document.documentElement.requestFullscreen?.().catch(()=>{})};
const fin=()=>{if(!run)return;run();run=null;$('#pr').hidden=true;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen();if(el>8){L.push(el);store.set('lg',L);toast('Logged '+mm(el))}up()};const sp=d=>{$('#w').value=+$('#w').value+d;up();toast($('#w').value+' words a minute')};const ps=()=>{pa=!pa;$('#pp').textContent=pa?'Resume':'Pause'};
$('#pp').onclick=ps;$('#sl').onclick=()=>sp(-6);$('#fa').onclick=()=>sp(6);$('#mi').onclick=()=>$('#pr').classList.toggle('m');$('#rs').onclick=()=>{y=el=0};$('#en').onclick=fin;addEventListener('keydown',e=>{if(!run)return;const k={' ':ps,PageDown:ps,ArrowUp:()=>sp(6),ArrowDown:()=>sp(-6),Escape:fin,ArrowLeft:()=>y=Math.max(0,y-innerHeight*.3)}[e.key];if(k){e.preventDefault();k()}});['#tx','#w','#f','#t'].forEach(q=>$(q).addEventListener('input',up));up();
})();
