/* core.js — State aplikasi, pencarian rute (Dijkstra), instruksi belokan */
const S={lang:"id",pos:[40,760],hd:60,tab:"nav",dest:null,hz:null,gps:false,auto:false,sel:null,z:1.5,ovw:false,log:[],g0:null,q:"",arr:false};
const t=k=>T[S.lang][k]??k,b=a=>a[S.lang==="id"?0:1],$=i=>document.getElementById(i);
const dist=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]),brg=(a,c)=>(Math.atan2(c[0]-a[0],-(c[1]-a[1]))*180/Math.PI+360)%360,ad=a=>((a%360)+540)%360-180;
function snap(p){let r=null;E.forEach(([a,c])=>{const A=ND[a],B=ND[c],dx=B[0]-A[0],dy=B[1]-A[1],k=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/(dx*dx+dy*dy))),q=[A[0]+k*dx,A[1]+k*dy],d=dist(p,q);if(!r||d<r.d)r={d,q,a,b:c}});return r}
function route(p,tg){const s=snap(p),N={...ND,S:s.q},adj={},h=S.hz;
const add=(a,c)=>{let w=dist(N[a],N[c]);if(h&&(dist(N[a],h.c)<h.r||dist(N[c],h.c)<h.r))w*=6;(adj[a]=adj[a]||[]).push([c,w]);(adj[c]=adj[c]||[]).push([a,w])};
E.forEach(([a,c])=>{if((a===s.a&&c===s.b)||(a===s.b&&c===s.a)){add(a,"S");add("S",c)}else add(a,c)});
const D={S:0},P={},X={};for(;;){let u=null;for(const k in D)if(!X[k]&&(u===null||D[k]<D[u]))u=k;if(u===null||u===tg)break;X[u]=1;(adj[u]||[]).forEach(([v,w])=>{if(D[v]===undefined||D[u]+w<D[v]){D[v]=D[u]+w;P[v]=u}})}
if(D[tg]===undefined)return null;const path=[];for(let k=tg;k;k=P[k])path.unshift(N[k]);path.unshift(p);let len=0;for(let i=1;i<path.length;i++)len+=dist(path[i-1],path[i]);return{path,len,cost:D[tg]+s.d,tg}}
function best(list){const h=S.hz;let r=null;list.forEach(id=>{if(h&&dist(ND[id],h.c)<h.r)return;const x=route(S.pos,id);if(x&&(!r||x.cost<r.cost))r=x});return r}
function getRoute(){const d=S.dest;if(!d)return null;if(d.k==="evac"){return best([...AP,...GT].filter(i=>i[0]==="A"||i[0]==="G"))}return route(S.pos,d.n)}
function ins(R){const P=R.path;let i=1;while(i<P.length&&dist(P[0],P[i])<1.5)i++;if(i>=P.length)return{end:1,d:0,rel:0};let b0=brg(P[0],P[i]),d=dist(P[0],P[i]),turn=null,j=i;
while(j<P.length-1){const L=dist(P[j],P[j+1]);if(L<1){j++;continue}const dl=ad(brg(P[j],P[j+1])-b0);if(Math.abs(dl)>35){turn=dl>0?"R":"L";break}d+=L;j++}return{d,turn,rel:ad(b0-S.hd),b0}}
function zone(){const u=U.find(u=>S.pos[0]>=u.c[0]&&S.pos[0]<=u.c[0]+u.c[2]&&S.pos[1]>=u.c[1]&&S.pos[1]<=u.c[1]+u.c[3]);if(u)return u.n;let m=null;U.forEach(u=>{const d=dist(S.pos,CTR(u));if(d<110&&(!m||d<m.d))m={d,n:u.n}});return m?m.n:t("road")}
