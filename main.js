/* main.js — event tombol utama, inisialisasi, dan service worker */
$("lg").onclick=()=>{S.lang=S.lang==="id"?"en":"id";document.documentElement.lang=S.lang;build();panel();if(S.hz)$("bn").textContent="⚠ "+t(S.hz.type)+" · "+S.hz.u.n+" — "+t("ev2");tickNow()};
$("sosb").onclick=sosAsk;
$("tb").onclick=e=>{const b=e.target.closest("[data-tab]");if(b){S.tab=b.dataset.tab;S.sel=null;panel()}};
$("zi").onclick=()=>{S.ovw=false;S.z=Math.min(4,S.z*1.3);cam()};$("zo").onclick=()=>{S.ovw=false;S.z=Math.max(.5,S.z/1.3);cam()};$("ov2").onclick=$("ov3").onclick=()=>{S.ovw=!S.ovw;cam()};$("gpsb").onclick=gpsMenu;$("hq").onclick=()=>{S.tab="em";panel()};
$("wg").addEventListener("click",e=>{const u=e.target.closest("[data-u]");if(u){S.tab="unit";S.sel=u.dataset.u;panel()}});
addEventListener("resize",cam);
build();S.m3=init3();$("m3b").textContent=S.m3?"2D":"3D";$("m3b").onclick=()=>{if(!G3)return;S.m3=!S.m3;$("m3b").textContent=S.m3?"2D":"3D";cam()};panel();tickNow();setInterval(tick,200);requestAnimationFrame(loop);
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
