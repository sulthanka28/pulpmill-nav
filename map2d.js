/* map2d.js — Peta 2D (SVG) dan kamera */
function decor(u){const[x,y,w,h]=u.c;let s="";const r=(a,c,w2,h2,f,rx=3)=>s+=`<rect x="${a}" y="${c}" width="${w2}" height="${h2}" rx="${rx}" fill="${f}"/>`,o=(a,c,R,f)=>s+=`<circle cx="${a}" cy="${c}" r="${R}" fill="${f}" stroke="#26292d" stroke-width="2"/>`;
if(u.ty==="w"){for(let i=0;i<4;i++)for(let j=0;j<3;j++)o(x+30+i*45,y+35+j*40,16,"#7a7e82");r(x+10,y+h-22,w-20,8,"#6a6f74")}
if(u.ty==="d"){for(let i=0;i<3;i++)r(x+18+i*40,y+14,28,h-28,"#8d9296",12)}
if(u.ty==="b"){for(let i=0;i<4;i++)o(x+28+i*38,y+h/2,15,"#aeb3b7")}
if(u.ty==="r"){r(x+14,y+16,90,h-32,"#85898d");o(x+w-40,y+40,14,"#9aa7ae");o(x+w-40,y+95,18,"#7d8a92")}
if(u.ty==="p"){for(let i=0;i<9;i++)r(x+10+i*40,y+22,34,h-44,i%2?"#9a9fa4":"#868b90",2)}
if(u.ty==="u"){o(x+45,y+55,32,"#8a8f94");o(x+w-50,y+55,32,"#8a8f94");r(x+30,y+h-24,w-60,12,"#6b7075")}
if(u.ty==="a"){r(x+8,y+8,38,28,"#999");r(x+54,y+8,38,28,"#999");r(x+30,y+44,40,26,"#d33")}
return s}
let LB=[];
function build(){let g=`<rect x="-600" y="-400" width="2400" height="1600" fill="#26292d"/><rect x="20" y="40" width="1170" height="750" fill="#2f3236" stroke="#ffd400" stroke-width="3" stroke-dasharray="14 8"/><rect x="30" y="650" width="120" height="80" fill="#3a3e42" stroke="#55595e"/><text x="90" y="695" fill="#8fa7b1" font-size="14" text-anchor="middle">P</text><path d="M1210,-50 C1230,200 1260,500 1230,900" class="rg" stroke="#34444f" stroke-width="40"/>`;
for(let i=0;i<26;i++){g+=`<circle cx="${30+(i*47)%1150}" cy="${55+((i*131)%30)}" r="9" fill="#2c3a33"/>`}
E.forEach(([a,c])=>{const sp=a[0]==="D"||c[0]==="D"||a[0]==="A"&&a[1]==="P"||c.startsWith("AP");g+=`<line x1="${ND[a][0]}" y1="${ND[a][1]}" x2="${ND[c][0]}" y2="${ND[c][1]}" stroke="#b4b9bd" stroke-width="${sp?9:20}" stroke-linecap="round"/>`});
E.forEach(([a,c])=>g+=`<line x1="${ND[a][0]}" y1="${ND[a][1]}" x2="${ND[c][0]}" y2="${ND[c][1]}" stroke="#7d8286" stroke-width="1.5" stroke-dasharray="8 8"/>`);
U.forEach(u=>{const[x,y,w,h]=u.c;g+=`<g class="un" data-u="${u.id}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#4b4f54" stroke="#9aa0a5" stroke-width="2"/>${decor(u)}</g>`});
AP.forEach((a,i)=>g+=`<g><circle cx="${ND[a][0]}" cy="${ND[a][1]}" r="22" fill="#22d06b" stroke="#fff" stroke-width="3"/><text x="${ND[a][0]}" y="${ND[a][1]+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#06210f">${i+1}</text></g>`);
GT.forEach(a=>g+=`<rect x="${ND[a][0]-16}" y="${ND[a][1]-16}" width="32" height="32" rx="6" fill="#ffd400" stroke="#111" stroke-width="3"/><text x="${ND[a][0]}" y="${ND[a][1]+7}" text-anchor="middle" font-size="18" font-weight="700" fill="#111">⇥</text>`);
g+=`<g id="dyn"></g><g id="lbs"></g><g id="me"><circle r="26" fill="#3aa7ff" opacity=".25"/><path d="M0,-22 L15,14 L0,6 L-15,14Z" fill="#3aa7ff" stroke="#fff" stroke-width="3"/></g>`;$("wg").innerHTML=g;
let l="";U.forEach(u=>{const c=CTR(u);l+=`<text class="lb" data-x="${c[0]}" data-y="${u.c[1]-8}" data-f="${u.n}" data-s="${u.id}" text-anchor="middle" font-weight="700" fill="#fff" stroke="#26292d" stroke-width="4" paint-order="stroke">${u.n}</text>`});AP.forEach((a,i)=>l+=`<text class="lb" data-x="${ND[a][0]}" data-y="${ND[a][1]+40}" text-anchor="middle" font-weight="700" fill="#22d06b" stroke="#26292d" stroke-width="4" paint-order="stroke">AP ${i+1}</text>`);["G1","G2"].forEach((a,i)=>l+=`<text class="lb" data-x="${ND[a][0]}" data-y="${ND[a][1]+34}" text-anchor="middle" font-weight="700" fill="#ffd400" stroke="#26292d" stroke-width="4" paint-order="stroke">${t(i?"g2":"g1")}</text>`);$("lbs").innerHTML=l;LB=[...document.querySelectorAll(".lb")]}
function cam(){S.ru=S.ru??S.hd;S.ru+=ad(S.hd-S.ru);if(S.m3){$("tw").style.display="none";$("c3").style.display="block";return}$("tw").style.display="";if($("c3"))$("c3").style.display="none";$("tw").classList.toggle("f",S.ovw);const vw=$("tw").offsetWidth,vh=$("tw").offsetHeight;S.ru=S.ru??S.hd;S.ru+=ad(S.hd-S.ru);let z=S.z,p=S.pos,rot=S.ru,oy=vh*.62;if(S.ovw){z=Math.min(vw/1250,vh/830);p=[600,400];rot=0;oy=vh/2}
$("wg").style.transform=`translate(${vw/2}px,${oy}px) rotate(${-rot}deg) scale(${z}) translate(${-p[0]}px,${-p[1]}px)`;
LB.forEach(l=>{if(l.dataset.f)l.textContent=S.ovw?l.dataset.f:l.dataset.s;const x=+l.dataset.x,y=+l.dataset.y;l.setAttribute("x",x);l.setAttribute("y",y);l.setAttribute("font-size",12/z);l.setAttribute("stroke-width",4/z);l.setAttribute("transform",`rotate(${rot} ${x} ${y})`)});
$("me").setAttribute("transform",`translate(${S.pos[0]} ${S.pos[1]}) rotate(${S.hd}) scale(${Math.max(.45,1.1/z)})`)}
function dyn(R){let h="";const H=S.hz;if(H)h+=`<circle class="hzc" cx="${H.c[0]}" cy="${H.c[1]}" r="${H.r}" fill="#ff3b30" fill-opacity=".28" stroke="#ff3b30" stroke-width="3"/><text x="${H.c[0]}" y="${H.c[1]+10}" text-anchor="middle" font-size="34">${H.type==="fire"?"🔥":H.type==="gas"?"☣️":"💥"}</text>`;
if(R){const pts=R.path.map(p=>p.join(",")).join(" "),c=S.dest.k!=="u"?"#22d06b":"#b05cff";h+=`<polyline class="rg" points="${pts}" stroke="#000" stroke-opacity=".45" stroke-width="22"/><polyline class="rg" points="${pts}" stroke="${c}" stroke-width="14"/>`}$("dyn").innerHTML=h;route3(R)}
