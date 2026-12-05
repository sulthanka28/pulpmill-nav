/* gps.js — GPS, kompas, dan mode langkah */
function gpsMenu(){if(S.gps){navigator.geolocation.clearWatch(S.wid);S.gps=false;panel();$("gpsb").style.outline="";return}
const o=[["G1",t("g1")],["G2",t("g2")],["AP1","AP 1"],["AP2","AP 2"],["AP3","AP 3"],...U.map(u=>[u.d,u.n])];
ovl(`<h2>📡 GPS</h2><p style="font-size:18px">${t("gpsQ")}</p><div class="rw">${o.map(x=>`<button class="bt" data-gp="${x[0]}" style="flex:1 1 40%">${x[1]}</button>`).join("")}</div><button class="bt" id="gx" style="width:100%;margin-top:10px">${t("cx")}</button>`,"sos");
$("gx").onclick=()=>{$("ov").className=""};document.querySelectorAll("[data-gp]").forEach(e=>e.onclick=()=>{$("ov").className="";S.pos=[...ND[e.dataset.gp]];startGps()})}
function startGps(){if(!navigator.geolocation){gst(t("g2x"));return}S.auto=false;S.g0=null;S.gerr=null;S.gps=true;S.gn=0;gst(t("gw"));compass();$("gpsb").style.outline="2px solid #22d06b";
S.wid=navigator.geolocation.watchPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude;S.acc=p.coords.accuracy;S.gn++;gst(`GPS ±${Math.round(S.acc)} m · #${S.gn}`);if(!S.g0)S.g0={la,lo,p:[...S.pos]};S.g0.last=[la,lo];const k=S.gs||1,c=(v,m)=>Math.max(0,Math.min(m,v)),dx=(lo-S.g0.lo)*111320*Math.cos(S.g0.la*Math.PI/180)*k,dy=-(la-S.g0.la)*110540*k,np=[c(S.g0.p[0]+dx,1200),c(S.g0.p[1]+dy,800)];
if(!S.cmp){if(p.coords.heading!=null&&p.coords.speed>.5)S.hd=p.coords.heading;else if(dist(np,S.pos)>2)S.hd=brg(S.pos,np)}
S.pos=[S.pos[0]+(np[0]-S.pos[0])*.6,S.pos[1]+(np[1]-S.pos[1])*.6];tickNow()},e=>{S.gps=false;S.gerr=e.message;$("gpsb").style.outline="";gst(t(e.code===1?"g1x":e.code===3?"g3x":"g2x"));panel()},{enableHighAccuracy:true,maximumAge:0,timeout:20000});panel()}
function gst(x){const e=$("gs");e.textContent=x||"";e.style.display=x?"block":"none"}
function stepMode(){if(S.sm){removeEventListener("devicemotion",dm);S.sm=false;gst("");panel();return}
const go=()=>{S.auto=false;S.sm=true;S.lt=0;S.dms=false;addEventListener("devicemotion",dm);compass();gst(t("mw"));panel();setTimeout(()=>{if(S.sm&&!S.dms)gst(t("mx"))},4000)};
try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission)DeviceMotionEvent.requestPermission().then(r=>{if(r==="granted")go();else gst(t("mx"))});else go()}catch(e){gst(t("mx"))}}
function dm(e){const a=e.accelerationIncludingGravity;if(!a)return;if(!S.dms){S.dms=true;gst(t("mo"))}const m=Math.hypot(a.x||0,a.y||0,a.z||0),now=Date.now();S.fl=(S.fl||9.8)*.9+m*.1;if(m-S.fl>2&&now-S.lt>350){S.lt=now;mv(.75*(S.gs||1));tickNow()}}
function compass(){const on=()=>{S.cmp=true;addEventListener("deviceorientationabsolute",oh,true);addEventListener("deviceorientation",oh,true)};try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")on()});else on()}catch(e){}}
function oh(e){const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null&&e.absolute?360-e.alpha:null);if(h!=null)S.hd=h}
