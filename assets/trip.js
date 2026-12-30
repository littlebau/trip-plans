const T=window.TRIP, $=id=>document.getElementById(id);

function linkify(text){
  if(!T.links || !text) return text;
  const names=Object.keys(T.links).sort((a,b)=>b.length-a.length);
  let out='', rest=String(text);
  while(rest){
    let best=null, bestIdx=-1;
    for(const n of names){ const i=rest.indexOf(n); if(i>=0 && (bestIdx<0||i<bestIdx||(i===bestIdx&&n.length>best.length))){best=n;bestIdx=i;} }
    if(!best){ out+=rest; break; }
    out+=rest.slice(0,bestIdx)+'<a href="'+T.links[best]+'" target="_blank" rel="noopener">'+best+'</a>';
    rest=rest.slice(bestIdx+best.length);
  }
  return out;
}
const money=n=>'NT$'+n.toLocaleString('zh-TW');
$('cover').src=T.cover;$('dates').textContent=T.dates;$('title').textContent=T.title;$('subtitle').textContent=T.subtitle;
$('daysLabel').textContent=T.daysLabel;$('updated').textContent=T.updated;$('updated2').textContent=T.updated;$('purpose').textContent=T.purpose;
$('panel-overview').classList.add('active');
$('route').innerHTML=T.route.map((x,i)=>(i?'<i>→</i>':'')+'<span>'+x+'</span>').join('');



// 海報風路線圖（模板功能：map.poster + points 的 px/py 百分比座標）
if (T.map && T.map.poster) {
  const pts=T.map.points;
  const path=pts.map((p,i)=>(i?'L':'M')+p.px+' '+p.py).join(' ');
  const pins=pts.map((p,i)=>'<div class="poster-pin'+(p.px>80?' flip':'')+'" style="left:'+p.px+'%;top:'+p.py+'%"><span class="poster-num">'+(i+1)+'</span><span class="poster-label">'+p.label+'<small>'+p.sub+'</small></span></div>').join('');
  $('route').insertAdjacentHTML('afterend',
    '<div class="route-map poster-map"><img src="'+T.map.poster+'" alt="路線海報示意圖">'
    +'<svg viewBox="0 0 100 75" preserveAspectRatio="none"><path d="'+path.replace(/([ML])(\d+) (\d+)/g,(m,c,x,y)=>c+x+' '+(y*0.75))+'" fill="none" stroke="#fffdf7" stroke-width="1.1" stroke-dasharray="2.2 1.6" stroke-linecap="round" opacity=".9"/><path d="'+path.replace(/([ML])(\d+) (\d+)/g,(m,c,x,y)=>c+x+' '+(y*0.75))+'" fill="none" stroke="#b4552d" stroke-width=".55" stroke-dasharray="2.2 1.6" stroke-linecap="round"/></svg>'
    +pins+'<div class="cap">'+(T.map.caption||'')+'</div></div>');
} else // OpenStreetMap 真地圖（模板功能：map.points 有 lat/lng 時優先使用）
if (T.map && T.map.points && T.map.points[0] && T.map.points[0].lat && window.L) {
  const pts = T.map.points;
  $('route').insertAdjacentHTML('afterend',
    '<div class="route-map"><div id="osmMap" class="osm-map"></div><div class="cap">'+(T.map.caption||'')+'</div></div>');
  const map = L.map('osmMap', {scrollWheelZoom:false});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);
  const latlngs = pts.map(p=>[p.lat,p.lng]);
  L.polyline(latlngs, {color:'#c48b7a', weight:4, dashArray:'10 8'}).addTo(map);
  pts.forEach((p,i)=>{
    L.marker([p.lat,p.lng], {icon: L.divIcon({className:'', html:'<div class="num-pin">'+(i+1)+'</div>', iconSize:[30,30], iconAnchor:[15+(p.dx||0),15+(p.dy2||0)]})})
      .addTo(map)
      .bindPopup('<b>'+(i+1)+'. '+p.label+'</b><br>'+p.sub)
      .bindTooltip(p.label, {permanent:true, direction:p.tip||'top', offset:p.tip==='bottom'?[0,16]:p.tip==='right'?[16,0]:[0,-16]});
  });
  map.fitBounds(L.latLngBounds(latlngs).pad(0.12));
} else // 路線地圖示意圖備援
if (T.map && T.map.points && T.map.points.length) {
  const pts = T.map.points;
  const path = pts.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' ');
  const pins = pts.map((p,i)=>{
    const tx = p.anchor==='end' ? p.x-16 : p.anchor==='start' ? p.x+16 : p.x;
    const ty = p.y + (p.dy || 34);
    return '<circle cx="'+p.x+'" cy="'+p.y+'" r="15" fill="#718c68" stroke="#fffdf7" stroke-width="3"/>'
      + '<text x="'+p.x+'" y="'+(p.y+5)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">'+(i+1)+'</text>'
      + '<text x="'+tx+'" y="'+ty+'" text-anchor="'+p.anchor+'" font-size="21" font-weight="800" fill="#263238">'+p.label+'</text>'
      + '<text x="'+tx+'" y="'+(ty+20)+'" text-anchor="'+p.anchor+'" font-size="15" fill="#6b7168">'+p.sub+'</text>';
  }).join('');
  const legs = (T.map.legs||[]).map((t,i)=>{
    if(!t || !pts[i+1]) return '';
    const mx=(pts[i].x+pts[i+1].x)/2, my=(pts[i].y+pts[i+1].y)/2;
    return '<text x="'+mx+'" y="'+(my+(i===0?-34:-8))+'" text-anchor="middle" font-size="13" fill="#8a6d4b" style="paint-order:stroke" stroke="#f8f3e4" stroke-width="4">'+t+'</text>';
  }).join('');
  const mapHtml = '<div class="route-map"><svg viewBox="0 0 800 440" role="img" aria-label="路線地圖示意圖">'
    + '<path d="M60 90 Q240 30 430 70 T760 60 L760 440 L60 440 Z" fill="#e7efdd"/>'
    + '<path d="M690 260 Q790 300 770 440 L560 440 Q620 350 690 260Z" fill="#cfe0e8"/>'
    + '<ellipse cx="105" cy="285" rx="34" ry="78" fill="#b9d2de" transform="rotate(12 105 285)"/>'
    + '<text x="105" y="392" text-anchor="middle" font-size="14" fill="#38647d">加達湖</text>'
    + '<text x="712" y="425" text-anchor="middle" font-size="14" fill="#38647d">亞得里亞海</text>'
    + '<g fill="#a9bfa0" opacity=".85"><path d="M300 150 L345 82 L390 150Z"/><path d="M385 165 L435 88 L485 165Z"/><path d="M540 150 L590 78 L640 150Z"/><path d="M455 205 L495 140 L535 205Z"/></g>'
    + '<g fill="#fffdf7"><path d="M332 104 L345 82 L358 104 L348 98 L340 108Z"/><path d="M422 110 L435 88 L448 110 L438 104 L430 114Z"/><path d="M577 100 L590 78 L603 100 L593 94 L585 104Z"/></g>'
    + '<text x="468" y="66" text-anchor="middle" font-size="16" letter-spacing="4" fill="#718c68" font-weight="800">多 洛 米 蒂</text>'
    + '<path d="'+path+'" fill="none" stroke="#c48b7a" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>'
    + legs + pins + '</svg>'
    + '<div class="cap">'+(T.map.caption||'')+'</div></div>';
  $('route').insertAdjacentHTML('afterend', mapHtml);
}

$('flights').innerHTML=T.flights.map(f=>'<p><b>'+f[0]+'</b><br>'+f[1]+'<br><span class="note">'+f[2]+'</span></p>').join('');
const baseRows=T.bases.map(b=>'<tr>'+b.map(x=>'<td>'+linkify(x)+'</td>').join('')+'</tr>').join('');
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
 '<p>'+linkify(d.summary)+'</p>'+
 (d.photos.length?'<div class="photos">'+d.photos.map(p=>'<img loading="lazy" src="images/'+p+'.webp" alt="'+d.title+' 參考照片">').join('')+'</div><div class="note">照片來源見下方參考網誌連結。</div>':'')+
 '<div class="facts"><div class="fact"><b>餐食</b>'+linkify(d.meals)+'</div><div class="fact"><b>住宿</b>'+linkify(d.stay)+'</div></div>'+
 '<h3>當天時間安排</h3><ul class="timeline">'+d.timeline.map(t=>'<li><time>'+t[0]+'</time><span>'+linkify(t[1])+'</span></li>').join('')+'</ul>'+
 (d.backup?'<div class="backup"><b>彈性備案：</b>'+linkify(d.backup)+'</div>':'')+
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
