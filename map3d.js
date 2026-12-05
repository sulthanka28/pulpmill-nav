/* map3d.js — Peta 3D (three.js): bangunan, mesin, tangga */
/* ===== 3D ===== */
let G3=null;const mtc={};
const M=(c,o)=>{const k=c+JSON.stringify(o||{});return mtc[k]||(mtc[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o)))};
const GL=()=>M(0xcfe6f2,{transparent:true,opacity:.3,depthWrite:false}),WH=0xe8edf0,STL=0xaab3ba,DK=0x5b6065,ORG=0xff7a1a,BLU=0x2f7fd1,BRN=0x7a5a34;
function bx(g,x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y+h/2,z);g.add(o);return o}
function cy(g,x,y,z,r,h,m,rt,sg){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt??r,r,h,sg||20),m);o.position.set(x,y+h/2,z);g.add(o);return o}
function hc(g,x,y,z,r,len,m,ax){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,14),m);o.rotation[ax==="x"?"z":"x"]=Math.PI/2;o.position.set(x,y+r,z);g.add(o);return o}
function st(g,x,y,z,n,rise,run,w,rot){const s=new THREE.Group(),m=M(0x7d8a92);for(let i=0;i<n;i++)bx(s,i*run+run/2,0,0,run,rise*(i+1),w,m);const L=Math.hypot(n*run,n*rise),an=Math.atan2(rise,run);[-1,1].forEach(sd=>{bx(s,n*run/2,n*rise/2+2.6,sd*w/2,L,.35,.35,M(0xffd400)).rotation.z=an});s.position.set(x,y,z);s.rotation.y=rot;g.add(s)}
function lab(txt,col,sz){const c=document.createElement("canvas");c.width=384;c.height=64;const x=c.getContext("2d");x.font="700 32px sans-serif";x.textAlign="center";x.fillStyle="rgba(0,0,0,.65)";x.fillRect(0,6,384,52);x.fillStyle=col||"#fff";x.fillText(txt,192,43,364);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(sz||80,(sz||80)/6,1);return s}
const B={
WY(g,[x,z,w,h]){bx(g,x+w/2,0,z+h/2,w,.6,h,M(DK));for(let r=0;r<3;r++)for(let k=0;k<2;k++)for(let l=0;l<3;l++)for(let i=0;i<3-l;i++)hc(g,x+35+k*70,.6+l*4.5,z+28+r*42+(i-(2-l)/2)*5.3,2.6,50,M(BRN),"x");
hc(g,x+175,3,z+45,10,46,M(0x6d7a82),"x");bx(g,x+160,.6,z+45,3,4,18,M(DK));bx(g,x+190,.6,z+45,3,4,18,M(DK));
bx(g,x+130,8,z+110,100,1.2,5,M(0x333b40));for(let i=0;i<6;i++)bx(g,x+85+i*20,.6,z+110,1,7.4,1,M(DK));cy(g,x+190,.6,z+110,22,20,M(0xc9a45c),1,24);cy(g,x+30,.6,z+h-18,16,12,M(0xc9a45c),1,24);
bx(g,x+w-30,.6,z+h-20,24,12,18,M(WH));bx(g,x+w-30,12.6,z+h-20,26,.8,20,M(DK));st(g,x+w-44,.6,z+h-10,10,.5,.8,3,Math.PI)},
DG(g,[x,z,w,h]){bx(g,x+w/2,0,z+h/2,w,.6,h,M(DK));[[10,10],[w-10,10],[10,h-10],[w-10,h-10]].forEach(p=>bx(g,x+p[0],.6,z+p[1],3,44,3,M(0x4a5a66)));bx(g,x+w/2,22,z+h/2,w-12,1.2,h-12,M(0x6d7a82));
cy(g,x+45,.6,z+h/2,14,70,M(0xd9dde0));cy(g,x+45,70.6,z+h/2,14,9,M(0xd9dde0),6);cy(g,x+95,.6,z+36,9,50,M(BLU));cy(g,x+95,.6,z+h-30,9,40,M(BLU));
hc(g,x+70,18,z+h/2,1.4,50,M(ORG),"x");hc(g,x+70,26,z+h/2+10,1.4,60,M(ORG),"x");
[[0,-1],[0,1]].forEach(p=>bx(g,x+w/2,23.2,z+h/2+p[1]*(h/2-6),w-12,1,.4,M(0xffd400)));st(g,x+w+24,.6,z+h-8,30,.72,.9,4,Math.PI)},
BP(g,[x,z,w,h]){bx(g,x+w/2,0,z+h/2,w,.6,h,M(DK));[55,48,42,36].forEach((hh,i)=>{cy(g,x+28+i*38,.6,z+h/2,10,hh,M(0xd7e3ea));cy(g,x+28+i*38,.6+hh,z+h/2,10,1.5,M(STL),12)});
hc(g,x+60,.6,z+h-16,7,70,M(BLU),"x");hc(g,x+60,.6,z+16,5,50,M(0x2fae7a),"x");bx(g,x+w/2,30,z+h/2,w-16,.8,4,M(0x6d7a82));st(g,x+w+4,.6,z+h/2,36,.82,.9,3.5,Math.PI)},
CR(g,[x,z,w,h]){bx(g,x+w/2,0,z+h/2,w,.6,h,M(DK));bx(g,x+60,.6,z+h/2,56,85,70,M(0xb5412f));hc(g,x+60,86,z+h/2,6,52,M(STL),"x");bx(g,x+60,86,z+h/2,56,1,3,M(DK));
bx(g,x+130,.6,z+45,40,26,36,M(0xb0b8bd));cy(g,x+170,.6,z+h-35,6,110,M(0xdadfe2),4.5);cy(g,x+170,72,z+h-35,5.6,8,M(0xd33),5.4);cy(g,x+170,90,z+h-35,5,8,M(0xd33),4.8);
cy(g,x+125,.6,z+110,12,24,M(BLU));cy(g,x+150,.6,z+90,9,18,M(BLU));hc(g,x+100,40,z+h/2,2,70,M(STL),"x");hc(g,x+100,30,z+h/2-12,2,70,M(ORG),"x");
bx(g,x+60,24,z+h/2-38,16,.8,6,M(STL));st(g,x+60,.6,z+h/2-62,30,.78,.9,4,-Math.PI/2)},
PM(g,[x,z,w,h]){const zc=z+h/2,sl=M(0x6d7a82),gl=M(0xcfe6f2,{transparent:true,opacity:.16,depthWrite:false});bx(g,x+w/2,0,zc,w,.6,h,M(0x7d8387));
[[w/2,.5,w,1],[w/2,h-.5,w,1]].forEach(p=>bx(g,x+p[0],.6,z+p[1],p[2],28,.6,gl));[0,w].forEach(p=>bx(g,x+p,.6,zc,.6,28,h,gl));bx(g,x+w/2,28.6,zc,w,.8,h,M(0xcfd6db,{transparent:true,opacity:.3,depthWrite:false}));
for(let i=0;i<=8;i++)[2,h-2].forEach(q=>bx(g,x+i*w/8,.6,z+q,1.4,28,1.4,sl));
bx(g,x+25,.6,zc,22,9,40,M(BLU));bx(g,x+80,.6,zc,70,3,36,M(0x3b4750));for(let i=0;i<8;i++)hc(g,x+50+i*9,3,zc,1.5,38,M(STL),"z");
[0,1].forEach(i=>{hc(g,x+140+i*24,.6,zc,6,38,sl,"z");hc(g,x+140+i*24,12.6,zc,6,38,M(0xc0c7cc),"z")});
for(let i=0;i<9;i++)hc(g,x+190+i*14,15,zc,5.5,40,M(0xcfd6db),"z");for(let i=0;i<8;i++)hc(g,x+197+i*14,2,zc,5.5,40,M(0xb9c1c6),"z");bx(g,x+252,1,zc,150,26,44,M(0xcfe6f2,{transparent:true,opacity:.12,depthWrite:false}));
for(let i=0;i<4;i++)hc(g,x+322,2+i*6,zc,3,38,M(0x7d8a92),"z");hc(g,x+360,.6,zc,9,42,M(0xd9c07a),"z");
bx(g,x+w/2,26,zc,w-10,1.5,3,M(ORG));bx(g,x+w/2,7,z+h-14,w-30,.7,6,sl);st(g,x+w-3,.6,z+h-14,10,.66,.9,4,Math.PI)},
WW(g,[x,z,w,h]){bx(g,x+w/2,0,z+h/2,w,.6,h,M(DK));[0,1].forEach(i=>{const cx=x+48+i*104;cy(g,cx,.6,z+50,38,4,M(0x8a8f94));cy(g,cx,.6,z+50,35,4.5,M(0x3d8fb0));cy(g,cx,.6,z+50,3,9,M(STL));bx(g,cx,5.2,z+50,72,.8,2.4,M(STL))});
bx(g,x+70,.6,z+h-20,130,3,26,M(0x6b7075));bx(g,x+70,3.6,z+h-20,126,.4,22,M(0x4ea3a0));bx(g,x+w-20,.6,z+h-20,26,12,22,M(WH));bx(g,x+w-20,12.6,z+h-20,28,.8,24,M(DK))},
AD(g,[x,z,w,h]){const cx=x+w/2,cz=z+h/2,gl=GL(),wh=M(WH),dk=M(BRN);bx(g,cx,0,cz,w+8,.8,h+8,M(0xb9bec2));
[0,7.6].forEach(y=>{bx(g,cx,y+.8,z,w,6,.5,gl);bx(g,x,y+.8,cz,.5,6,h,gl);bx(g,x+w,y+.8,cz,.5,6,h,gl);if(y){bx(g,cx,y+.8,z+h,w,6,.5,gl)}else{bx(g,x+21,.8,z+h,42,6,.5,gl);bx(g,x+77,.8,z+h,46,6,.5,gl);bx(g,x+48,6.8,z+h,12,1,.6,M(0xd33))}});
bx(g,cx,6.8,cz,w,.8,h,M(0xc9ced1));bx(g,cx,13.6,cz,w+4,.8,h+4,M(DK));
bx(g,x+40,.8,cz,.6,5.6,h-4,wh);bx(g,x+20,.8,z+40,36,5.6,.6,wh);bx(g,x+60,.8,z+48,36,5.6,.6,wh);bx(g,x+88,.8,z+48,20,5.6,.6,wh);bx(g,x+70,.8,z+24,.6,5.6,44,wh);
bx(g,x+14,.8,z+14,8,1.6,16,wh);bx(g,x+14,2.4,z+14,3,.2,8,M(0xd33));bx(g,x+12,.8,z+58,8,1.6,16,wh);bx(g,x+28,.8,z+58,8,1.6,16,wh);bx(g,x+78,.8,z+62,26,2.6,4,dk);bx(g,x+55,.8,z+68,10,1.2,5,M(0x2f6f9f));
[[55,10],[55,32],[88,10],[88,32]].forEach(p=>{bx(g,x+p[0],.8,z+p[1],10,2,5,dk);bx(g,x+p[0],2.8,z+p[1],3,2,.4,M(0x222))});
bx(g,x+26,8.4,z+20,28,1.8,10,dk);for(let i=0;i<4;i++)[-7,7].forEach(s=>bx(g,x+14+i*8,8.4,z+20+s,3,2.4,3,M(0x333b40)));bx(g,x+40,8.4,cz,.6,5.6,h-4,wh);bx(g,x+20,8.4,z+42,36,5.6,.6,wh);
[[55,12],[88,12],[55,38],[88,38]].forEach(p=>bx(g,x+p[0],8.4,z+p[1],10,2,5,dk));bx(g,x+70,8.4,z+46,.6,5.6,60,wh);bx(g,x+20,8.4,z+60,8,1.6,16,M(0xb7d3e0));
bx(g,x+w+3,6.8,z+h-6,6,.6,12,M(STL));st(g,x+w+3,.8,z+h+4.4,13,.52,.8,4,Math.PI/2)}};
function init3(){if(typeof THREE==="undefined")return false;try{
const mp=$("mp"),cv=document.createElement("canvas");cv.id="c3";cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none";mp.insertBefore(cv,mp.firstChild);
const rd=new THREE.WebGLRenderer({canvas:cv,antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio||1,2));const sc=new THREE.Scene();sc.background=new THREE.Color(0x26292d);sc.fog=new THREE.Fog(0x26292d,260,1100);
const cm=new THREE.PerspectiveCamera(62,1,1,4000);sc.add(new THREE.HemisphereLight(0xdfeaff,0x3a3d40,.9));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(300,500,200);sc.add(dl);
G3={rd,sc,cm,cv,dy:new THREE.Group(),us:[],hz:null};sc.add(G3.dy);
const w=new THREE.Group();sc.add(w);bx(w,600,-.5,400,3000,.5,2000,M(0x2c3a33));bx(w,605,0,415,1170,.3,750,M(0x44484d));bx(w,1235,0,400,45,.4,900,M(0x2a6f96));
[[605,40,1170,1],[605,790,1170,1],[20,415,1,750],[1190,415,1,750]].forEach(p=>bx(w,p[0],0,p[1],p[2],3,p[3],M(0xffd400,{transparent:true,opacity:.55})));
bx(w,90,.3,690,120,.3,80,M(0x3a3e42));[0xc0392b,0x2980b9,0xecf0f1,0x27ae60,0xf39c12,0x8e44ad].forEach((c,i)=>bx(w,50+i*18,.6,675+(i%2)*22,8,3.5,14,M(c)));
for(let i=0;i<30;i++){const tx=30+(i*47)%1150,tz=55+((i*131)%28);cy(w,tx,0,tz,1,6,M(0x5a3d22));cy(w,tx,5,tz,7,14,M(0x2f6b45),0.5,8)}
E.forEach(([a,b])=>{const A=ND[a],C=ND[b],L=dist(A,C),sp=a[0]==="D"||b[0]==="D"||a.startsWith("AP")||b.startsWith("AP"),an=-Math.atan2(C[1]-A[1],C[0]-A[0]);
const r=bx(w,(A[0]+C[0])/2,0,(A[1]+C[1])/2,L,.5,sp?9:20,M(0x4a4f55));r.rotation.y=an;if(!sp){const l=bx(w,(A[0]+C[0])/2,.5,(A[1]+C[1])/2,L,.1,.8,M(0xd0d4d8));l.rotation.y=an}});
U.forEach(u=>{const g=new THREE.Group();g.userData.u=u.id;B[u.id](g,u.c);sc.add(g);G3.us.push(g);const c=CTR(u),s=lab(u.n,"#fff",90);s.position.set(c[0],{WY:50,DG:95,BP:75,CR:125,PM:48,WW:30,AD:30}[u.id],c[1]);sc.add(s)});
AP.forEach((a,i)=>{const p=ND[a];cy(sc,p[0],0,p[1],22,.5,M(0x22d06b));bx(sc,p[0],0,p[1],1,26,1,M(DK));bx(sc,p[0],26,p[1],12,9,1,M(0x22d06b));const s=lab("AP "+(i+1),"#22d06b",60);s.position.set(p[0],42,p[1]);sc.add(s)});
GT.forEach((a,i)=>{const p=ND[a];[-14,14].forEach(d=>bx(sc,p[0],0,p[1]+d,3,14,3,M(0xffd400)));bx(sc,p[0],14,p[1],4,3,32,M(0xffd400));const s=lab("GATE "+(i+1),"#ffd400",60);s.position.set(p[0],26,p[1]);sc.add(s)});
const me=new THREE.Group(),co=new THREE.Mesh(new THREE.ConeGeometry(3.2,9,4),new THREE.MeshBasicMaterial({color:0x3aa7ff}));co.rotation.x=-Math.PI/2;me.add(co);const ri=new THREE.Mesh(new THREE.CylinderGeometry(6,6,.4,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));ri.position.y=-2.5;me.add(ri);sc.add(me);G3.me=me;
const hz=new THREE.Mesh(new THREE.CylinderGeometry(1,1,70,40),new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.25,depthWrite:false}));hz.position.y=35;hz.visible=false;sc.add(hz);G3.hzm=hz;
let dn=0,dx=0;cv.addEventListener("pointerdown",e=>{dn=e.clientX;dx=e.clientY});cv.addEventListener("pointerup",e=>{if(Math.hypot(e.clientX-dn,e.clientY-dx)>8)return;const r=cv.getBoundingClientRect(),rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cm);const h=rc.intersectObjects(G3.us,true)[0];if(h){let o=h.object;while(o&&!o.userData.u)o=o.parent;if(o){S.tab="unit";S.sel=o.userData.u;panel()}}});
return true}catch(e){console.error(e);return false}}
const BG3=typeof THREE!=="undefined"?new THREE.BoxGeometry(1,.4,1):null,CG3=typeof THREE!=="undefined"?new THREE.CylinderGeometry(4,4,.4,12):null;
function route3(R){if(!G3)return;const g=G3.dy;while(g.children.length)g.remove(g.children[0]);
if(R){const mt=new THREE.MeshBasicMaterial({color:S.dest.k!=="u"?0x22d06b:0xb05cff});for(let i=1;i<R.path.length;i++){const a=R.path[i-1],b=R.path[i],L=dist(a,b);if(L<.5)continue;const o=new THREE.Mesh(BG3,mt);o.scale.set(L,1,8);o.position.set((a[0]+b[0])/2,1,(a[1]+b[1])/2);o.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(o);const j=new THREE.Mesh(CG3,mt);j.position.set(b[0],1,b[1]);g.add(j)}}
const h=S.hz,m=G3.hzm;m.visible=!!h;if(h){m.position.x=h.c[0];m.position.z=h.c[1];m.scale.set(h.r,1,h.r)}}
function loop(t){requestAnimationFrame(loop);if(!S.m3||!G3)return;const G=G3,cv=G.cv,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(G.w!==w||G.h!==h){G.w=w;G.h=h;G.rd.setSize(w,h,false);G.cm.aspect=w/h;G.cm.updateProjectionMatrix()}
G.p=G.p||[...S.pos];G.p[0]+=(S.pos[0]-G.p[0])*.2;G.p[1]+=(S.pos[1]-G.p[1])*.2;G.a=G.a??S.ru;G.a+=ad(S.ru-G.a)*.15;const a=G.a*Math.PI/180,f=[Math.sin(a),-Math.cos(a)],k=S.z/1.5;let cp,lk;
if(S.ovw){cp=[600,1100/k,400+900/k];lk=[600,0,400];G.sc.fog.far=6000}else{const D=62/k,H=44/k;cp=[G.p[0]-f[0]*D,H,G.p[1]-f[1]*D];lk=[G.p[0]+f[0]*40,6,G.p[1]+f[1]*40];G.sc.fog.far=1100}
G.cm.position.set(cp[0],cp[1],cp[2]);G.cm.lookAt(lk[0],lk[1],lk[2]);G.me.position.set(G.p[0],3,G.p[1]);G.me.rotation.y=-a;if(G.hzm.visible)G.hzm.material.opacity=.2+.1*Math.sin(t/250);G.rd.render(G.sc,G.cm)}
