const T=window.TRIP, $=id=>document.getElementById(id);
const money=n=>'NT$'+n.toLocaleString('zh-TW');
$('cover').src=T.cover;$('dates').textContent=T.dates;$('title').textContent=T.title;$('subtitle').textContent=T.subtitle;
$('daysLabel').textContent=T.daysLabel;$('updated').textContent=T.updated;$('updated2').textContent=T.updated;$('purpose').textContent=T.purpose;
$('route').innerHTML=T.route.map((x,i)=>(i?'<i>→</i>':'')+'<span>'+x+'</span>').join('');
$('flights').innerHTML=T.flights.map(f=>'<p><b>'+f[0]+'</b><br>'+f[1]+'<br><span class="note">'+f[2]+'</span></p>').join('');
const baseRows=T.bases.map(b=>'<tr>'+b.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('');
$('bases').innerHTML=baseRows;$('bases2').innerHTML=baseRows;
const tabs=[['overview','總覽'],['days','每日行程'],['costs','費用'],['stay','住宿與交通'],['backups','備案／待確認']];
$('tabs').innerHTML=tabs.map((t,i)=>'<button class="tab'+(i?'':' active')+'" data-tab="'+t[0]+'">'+t[1]+'</button>').join('');
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));
 document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+b.dataset.tab));
 window.scrollTo({top:document.querySelector('.tabs').offsetTop,behavior:'smooth'});
});
$('panel-overview').classList.add('active');
function renderDay(i){
 const d=T.days[i];
 document.querySelectorAll('.day-btn').forEach((b,j)=>b.classList.toggle('active',j===i));
 $('dayCard').innerHTML=
 '<div class="day-head"><div><div class="note">Day '+d.n+' · '+d.date+' · 住 '+d.base+'</div><h2>'+d.title+'</h2></div><span class="badge">體力：'+d.effort+'</span></div>'+
 '<p>'+d.summary+'</p>'+
 (d.photos.length?'<div class="photos">'+d.photos.map(p=>'<img loading="lazy" src="trips/italy-dolomites-2027/images/'+p+'.webp" alt="'+d.title+' 參考照片">').join('')+'</div><div class="note">照片來源見下方參考網誌連結。</div>':'')+
 '<div class="facts"><div class="fact"><b>餐食</b>'+d.meals+'</div><div class="fact"><b>住宿</b>'+d.stay+'</div></div>'+
 '<h3>當天時間安排</h3><ul class="timeline">'+d.timeline.map(t=>'<li><time>'+t[0]+'</time><span>'+t[1]+'</span></li>').join('')+'</ul>'+
 (d.backup?'<div class="backup"><b>彈性備案：</b>'+d.backup+'</div>':'')+
 (d.links.length?'<div class="links">'+d.links.map(l=>'<a href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+'</a>').join('')+'</div>':'');
}
$('dayPicker').innerHTML=T.days.map((d,i)=>'<button class="day-btn" data-i="'+i+'"><b>Day '+d.n+' '+d.date+'</b><small>'+d.base+'</small></button>').join('');
document.querySelectorAll('.day-btn').forEach(b=>b.onclick=()=>renderDay(+b.dataset.i));
renderDay(0);
$('costRows').innerHTML=T.costs.map(c=>'<tr><td><b>'+c[0]+'</b></td><td>'+c[1]+'</td><td>'+money(c[2])+'</td><td>'+c[3]+'</td></tr>').join('');
const total=T.costs.reduce((s,c)=>s+c[2],0);
$('costTotal').textContent=money(total);
$('costPer').innerHTML='四人已知項目小計，每人約 <b>'+money(Math.round(total/4))+'</b>。';
$('costNotes').innerHTML=T.costNotes.map(n=>'<p class="note">'+n+'</p>').join('');
$('backupCards').innerHTML=T.backups.map(b=>'<div class="card span4"><h3>'+b[0]+'</h3><p>'+b[1]+'</p></div>').join('');
