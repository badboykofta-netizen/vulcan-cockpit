// Vulcan Cockpit – Handy-App (PWA). Erzeugt aus dem Prototyp.
(async()=>{
const RD=await (await fetch('routes.json')).json();
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const SET=Object.assign({demo:true,flip:false,auto:true,autoDrive:true},LS.get('vb_set',{}));
const saveSet=()=>LS.set('vb_set',SET);
const VIS=r=>SET.demo||r.src!='sim';

const $=id=>document.getElementById(id);
const scr=$('scr');
const st={page:'home',drive:false,run:false,mult:1,s:0,v:0,acc:0,head:-90,lean:0,g:0,rpm:0,wait:0,si:0,
 grip:true,gripT:480,ign:false,ignT:0,cover:false,coverT:0,light:false,res:false,
 fuel:6.2,sd:0.8,bright:85,lh:[],gh:[],ht:0,toast:'',toastT:0,chip:'spd',rideId:0,flt:'a',off:{fahrten:0,ampeln:0,lrides:0},lightNo:1,rp:{id:0,t:0,play:false,speed:4},live:null,routeSel:2,hist:[],map:null,delArm:null};
const f=(v,d)=>v.toFixed(d).replace('.',',');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(t){st.toast=t;st.toastT=2.6}
let LASTR=0;const toastSvg=()=>`<g opacity="${Math.min(1,st.toastT*2).toFixed(2)}"><rect x="${Math.max(10,400-st.toast.length*6.5-24)}" y="404" width="${Math.min(780,st.toast.length*13+48)}" height="52" rx="26" fill="#fff"/>${T(400,438,esc(st.toast),'fill="#0a0c0f" font-size="22" text-anchor="middle"')}</g>`;

const DEFS=`<defs>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset="0.45" stop-color="#7d858f"/><stop offset="0.55" stop-color="#565d66"/><stop offset="1" stop-color="#d4d8dd"/></linearGradient>
<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d4d8dd"/><stop offset="0.5" stop-color="#5e6570"/><stop offset="1" stop-color="#f1f3f5"/></linearGradient>
<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171a20"/><stop offset="1" stop-color="#0d0f13"/></linearGradient>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14171c"/><stop offset="1" stop-color="#090b0e"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#252a33" stop-opacity="0.95"/><stop offset="1" stop-color="#13161b" stop-opacity="0.95"/></linearGradient>
<linearGradient id="amberOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb43a" stop-opacity="0.3"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0.07"/></linearGradient>
<linearGradient id="fuel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb43a"/><stop offset="1" stop-color="#3ee08f"/></linearGradient>
<linearGradient id="red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a5f"/><stop offset="0.5" stop-color="#d0202a"/><stop offset="1" stop-color="#8e1118"/></linearGradient>
<radialGradient id="face" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#1c2027"/><stop offset="1" stop-color="#07080a"/></radialGradient>
<radialGradient id="tail" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd0d4"/><stop offset="0.4" stop-color="#ff3b4f"/><stop offset="1" stop-color="#ff3b4f" stop-opacity="0"/></radialGradient>
<radialGradient id="vign" cx="0.5" cy="0.55" r="0.7"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffb43a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0"/></radialGradient>
<pattern id="grid" width="95" height="120" patternUnits="userSpaceOnUse"><rect width="95" height="120" fill="#161b24"/><path d="M0 0 H95 M0 0 V120" stroke="#222a36" stroke-width="10"/></pattern>
<pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#141920"/><path d="M0 0 H40 M0 0 V40" stroke="#1d242e" stroke-width="5"/></pattern>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#3ee08f" fill-opacity="0.25"/><line x1="0" y1="0" x2="0" y2="8" stroke="#3ee08f" stroke-opacity="0.6" stroke-width="3"/></pattern>
<pattern id="haz" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#16181c"/><rect width="7" height="14" fill="#ffb43a"/></pattern>
<pattern id="gridM" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#161b24"/><path d="M0 0 H120 M0 0 V120" stroke="#222a36" stroke-width="14"/></pattern>
<clipPath id="lc"><rect x="10" y="58" width="290" height="418"/></clipPath><clipPath id="upL"><rect x="0" y="300" width="268" height="50"/></clipPath><clipPath id="dnL"><rect x="0" y="350" width="268" height="50"/></clipPath>
<clipPath id="mapclip"><rect x="268" y="0" width="532" height="480"/></clipPath>
<clipPath id="mc"><rect x="304" y="104" width="480" height="128" rx="14"/></clipPath>
<clipPath id="up"><rect x="300" y="400" width="490" height="38"/></clipPath>
<clipPath id="dn"><rect x="300" y="438" width="490" height="36"/></clipPath>
</defs>`;
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" font-family="Inter,sans-serif" ${o}>${t}</text>`;
const card=(x,y,w,h,act,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="url(#glass)" stroke="#fff" stroke-opacity="0.1" ${act?`data-a="${act}" style="cursor:pointer"`:''} ${extra}/>`;
const back=(title)=>`<g data-a="back" style="cursor:pointer"><rect x="0" y="0" width="260" height="52" fill="transparent"/><path d="M30 16 L18 27 L30 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${T(44,36,title,'fill="#fff" font-size="28" font-weight="500"')}</g><rect x="0" y="52" width="800" height="1.5" fill="url(#chrome)" opacity="0.5"/>`;
const batt=(x,y,c)=>`<rect x="${x}" y="${y}" width="24" height="16" rx="3" fill="none" stroke="${c}" stroke-width="2.5"/><rect x="${x+24}" y="${y+5}" width="3" height="6" fill="${c}"/>`;
const flake=(x,y)=>`<g stroke="#ffb43a" stroke-width="2.5" stroke-linecap="round"><line x1="${x}" y1="${y-12}" x2="${x}" y2="${y+12}"/><line x1="${x-10}" y1="${y-6}" x2="${x+10}" y2="${y+6}"/><line x1="${x-10}" y1="${y+6}" x2="${x+10}" y2="${y-6}"/></g>`;
const fuelBar=(x,y,w,h)=>{const sc=w/15,c=st.fuel*sc,u=st.sd*sc;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="#1d2127"/><rect x="${x}" y="${y}" width="${Math.max(h,c-u)}" height="${h}" rx="${h/2}" fill="url(#fuel)"/><rect x="${x+Math.max(0,c-u)}" y="${y}" width="${2*u}" height="${h}" fill="url(#hatch)"/><line x1="${x+c}" y1="${y-4}" x2="${x+c}" y2="${y+h+4}" stroke="#fff" stroke-width="2"/><line x1="${x+2.8*sc}" y1="${y-4}" x2="${x+2.8*sc}" y2="${y+h+4}" stroke="#8a94a1" stroke-width="1.5" stroke-dasharray="3 3"/>`};
const range=()=>`≈ ${Math.round((st.fuel)/0.046/10)*10} km <tspan fill="#8a94a1">±${Math.max(5,Math.round(st.sd/0.046/5)*5)}</tspan>`;
const lowFuel=()=>st.fuel-st.sd<2.8;
function sw(x,y,on,act,dis){return `<g data-a="${act}" style="cursor:pointer"><rect x="${x}" y="${y}" width="72" height="40" rx="20" fill="${on?'#ffb43a':'#2a2e35'}"/><circle cx="${on?x+52:x+20}" cy="${y+20}" r="16" fill="${dis?'#5a626d':'#fff'}"/></g>`}

function pageHome(){
 const vm=st.drive&&st.v>0;let s=`<rect width="800" height="480" fill="url(#bg)"/><rect x="0" y="52" width="800" height="1.5" fill="url(#chrome)" opacity="0.5"/>`;
 s+=T(18,36,'VULCAN','fill="#ffb43a" font-size="26" font-weight="500"')+T(400,36,new Date().toTimeString().slice(0,5),'fill="#fff" font-size="28" font-weight="500" text-anchor="middle"');
 const F=SENS.fix,gcol=SENS.gps=='fix'?(F&&F.acc<15?'#3ee08f':'#ffb43a'):SENS.gps=='aus'?'#5a626d':'#ff4d5e';
 s+=(REC.on?`<circle cx="508" cy="27" r="7" fill="#ff4d5e"/>`+T(520,35,'REC','fill="#ff8a8f" font-size="22"'):'')+`<path d="M640 18 L650 38 L660 18 Z" fill="none" stroke="${gcol}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="650" cy="22" r="3" fill="${gcol}"/>`+(isApp()?'':`<g data-a="full2" style="cursor:pointer"><rect x="584" y="8" width="44" height="38" rx="10" fill="#1a1e24" stroke="#fff" stroke-opacity="0.2"/><path d="${document.fullscreenElement?'M597 18 V24 H591 M615 18 V24 H621 M597 36 V30 H591 M615 36 V30 H621':'M592 22 V16 H598 M614 16 H620 V22 M620 32 V38 H614 M598 38 H592 V32'}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`+(INST?`<g data-a="install" style="cursor:pointer"><rect x="150" y="8" width="150" height="38" rx="19" fill="#ffb43a"/>${T(225,34,'Installieren','fill="#0a0c0f" font-size="19" font-weight="500" text-anchor="middle"')}</g>`:''))+batt(682,19,isFinite(SENS.batt)&&SENS.batt<0.2?'#ff4d5e':'#3ee08f')+T(784,35,isFinite(SENS.batt)?Math.round(SENS.batt*100)+'%':'–','fill="#fff" font-size="24" text-anchor="end"');
 const VR=RIDES.filter(VIS),R0=VR[0];
 if(!R0)s+=card(16,66,376,338,'go:fahrten')+`<g pointer-events="none">${T(36,100,'Fahrten','fill="#fff" font-size="26" font-weight="500"')}${T(204,230,'Noch keine Fahrt','fill="#fff" font-size="24" text-anchor="middle"')}${T(204,262,'Losfahren – die App','fill="#8a94a1" font-size="19" text-anchor="middle"')}${T(204,286,'zeichnet automatisch auf','fill="#8a94a1" font-size="19" text-anchor="middle"')}</g>`;
 else{const M0=mapBox(TPL[R0.ti],32,114,344,96);
 s+=card(16,66,376,338,'go:fahrten')+`<g pointer-events="none">${T(36,100,'Fahrten','fill="#fff" font-size="26" font-weight="500"')}${T(372,100,dayLabel(R0.date),'fill="#8a94a1" font-size="22" text-anchor="end"')}<clipPath id="hm"><rect x="32" y="114" width="344" height="96" rx="12"/></clipPath><g clip-path="url(#hm)">${M0.s}</g>${T(36,244,f(R0.d/1000,1)+'<tspan fill="#8a94a1" font-size="24"> km</tspan>','fill="#fff" font-size="40" font-weight="500"')}${T(210,244,durS(R0.dur).replace(/ (min|h)/,'<tspan fill="#8a94a1" font-size="24"> $1</tspan>'),'fill="#fff" font-size="40" font-weight="500"')}${T(36,280,'Ø '+Math.round(R0.avg)+' km/h','fill="#c3cad3" font-size="24"')}${T(210,280,Math.round(R0.maxL)+'° L · '+Math.round(R0.maxR)+'° R','fill="#ffb43a" font-size="24"')}<line x1="32" y1="298" x2="376" y2="298" stroke="#2a3038" stroke-width="1.5"/>`;
 const day=[0,0,0,0,0,0,0],n0=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());VR.forEach(r=>{const dd=Math.round((n0-new Date(r.date.getFullYear(),r.date.getMonth(),r.date.getDate()))/864e5);if(dd>=0&&dd<7)day[6-dd]+=r.d/1000});const dm=Math.max(1,...day);
 day.forEach((km,i)=>{const h=km/dm*54;s+=`<rect x="${40+i*48}" y="${372-h}" width="26" height="${h}" rx="5" fill="#38a3ff" opacity="${i==6?1:0.55}"/>`});
 s+=`<line x1="36" y1="372" x2="360" y2="372" stroke="#2a3038" stroke-width="1.5"/>${T(36,398,'7 Tage','fill="#8a94a1" font-size="24"')}${T(372,398,Math.round(day.reduce((a,b)=>a+b,0))+' km','fill="#fff" font-size="24" text-anchor="end"')}</g>`}
 s+=card(404,66,380,162,'go:fahrzeug')+`<g pointer-events="none">${T(424,98,'Fahrzeug','fill="#fff" font-size="26" font-weight="500"')}${T(764,98,lowFuel()?'Reserve!':'alles OK',`fill="${lowFuel()?'#ffb43a':'#3ee08f'}" font-size="24" text-anchor="end"`)}${batt(424,114,'#3ee08f')}<rect x="468" y="116" width="160" height="12" rx="6" fill="#1d2127"/><rect x="468" y="116" width="120" height="12" rx="6" fill="#3ee08f"/>${T(764,130,'12,7 V','fill="#fff" font-size="24" text-anchor="end"')}<rect x="424" y="146" width="20" height="24" rx="3" fill="none" stroke="#ffb43a" stroke-width="2.5"/>${fuelBar(468,148,160,20)}${T(764,164,`${f(st.fuel,1)} l <tspan fill="#8a94a1">±${f(st.sd,1)}</tspan>`,'fill="#fff" font-size="24" text-anchor="end"')}${T(468,208,range(),'fill="#c3cad3" font-size="24"')}${T(764,208,'Öl 1.840 km','fill="#fff" font-size="24" text-anchor="end"')}</g>`;
 s+=sensorTile();
 s+=`<g data-a="go:drive" style="cursor:pointer"><rect x="16" y="418" width="290" height="50" rx="25" fill="#fff"/><path d="M44 452 L56 428 L68 452 L56 446 Z" fill="#0a0c0f"/>${T(168,452,'Fahransicht','fill="#0a0c0f" font-size="26" font-weight="500" text-anchor="middle"')}<path d="M266 434 L280 443 L266 452" fill="none" stroke="#0a0c0f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 s+=`<g data-a="go:ampeln" style="cursor:pointer"><rect x="318" y="418" width="466" height="50" rx="25" fill="url(#glass)" stroke="#fff" stroke-opacity="0.1"/><circle cx="346" cy="443" r="11" fill="#1a1e24" stroke="#8a94a1" stroke-width="1.5"/><circle cx="346" cy="437" r="3.5" fill="#ff4d5e"/><circle cx="346" cy="449" r="3.5" fill="#3ee08f"/>${T(368,452,LEARN.n+' Ampeln · '+LEARN.cd+' mit Countdown','fill="#c3cad3" font-size="24"')}<path d="M762 434 L772 443 L762 452" fill="none" stroke="#8a94a1" stroke-width="2.5" stroke-linecap="round"/></g>`;
 return s}

// ---------- gemeinsame Cockpit-Bausteine ----------
function gauges(kmh,rpm){return `<g transform="translate(8 0)">`+gauges0(kmh,rpm)+`</g>`}
function gauges0(kmh,rpm){let s=`<circle cx="340" cy="90" r="76" fill="url(#chrome)"/><circle cx="340" cy="90" r="70" fill="url(#face)"/>${T(340,104,Math.round(kmh),'fill="#fff" font-size="62" font-weight="500" text-anchor="middle"')}${T(340,132,'km/h','fill="#8a94a1" font-size="24" text-anchor="middle"')}`;
 let tk='';for(let k=0;k<=10;k++){const th=(225-27*k)*Math.PI/180,c=Math.cos(th),sn=Math.sin(th);tk+=`<line x1="${(476+50*c).toFixed(1)}" y1="${(76-50*sn).toFixed(1)}" x2="${(476+43*c).toFixed(1)}" y2="${(76-43*sn).toFixed(1)}" stroke="${k>=9?'#ff3b4f':'#e8e2d0'}" stroke-width="2.5" stroke-linecap="round"/>`}
 const ok=isFinite(rpm),th=(225-27*Math.min(10,(ok?rpm:0)/1000))*Math.PI/180;
 s+=`<circle cx="476" cy="76" r="58" fill="url(#chrome)"/><circle cx="476" cy="76" r="53" fill="url(#face)"/><path d="M516.7 90.5 A47 47 0 0 1 509.2 109.2" fill="none" stroke="#ff3b4f" stroke-width="6"/>${tk}${T(454,106,'0','fill="#e8e2d0" font-size="24" text-anchor="middle"')}${T(476,58,'5','fill="#e8e2d0" font-size="24" text-anchor="middle"')}${T(476,128,ok?'x1000':'kein Sig.','fill="#8a94a1" font-size="'+(ok?24:18)+'" text-anchor="middle"')}${ok?`<line x1="476" y1="76" x2="${(476+44*Math.cos(th)).toFixed(1)}" y2="${(76-44*Math.sin(th)).toFixed(1)}" stroke="#ff8a1f" stroke-width="3.5" stroke-linecap="round"/>`:''}<circle cx="476" cy="76" r="6" fill="url(#chrome)"/>`;
 return s}
function turnCard(kind,dist,label){const R='M608 96 L608 62 Q608 48 622 48 L640 48 L640 36 L662 56 L640 76 L640 64 L624 64 L624 96 Z';
 const ar=kind=='r'?`<path d="${R}" fill="#fff"/>`:kind=='l'?`<path transform="translate(1270 0) scale(-1 1)" d="${R}" fill="#fff"/>`:kind=='s'?`<path d="M628 98 L628 58 L614 58 L635 32 L656 58 L642 58 L642 98 Z" fill="#fff"/>`:`<line x1="606" y1="34" x2="606" y2="96" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M609 36 L646 49 L609 62 Z" fill="#3ee08f"/>`;
 const d=dist>=1000?f(dist/1000,1)+' km':Math.max(0,Math.round(dist/10)*10)+' m',lab=label.length>18?label.slice(0,17)+'…':label;
 return `<rect x="556" y="14" width="230" height="100" rx="18" fill="url(#glass)" stroke="#fff" stroke-opacity="0.12"/><g transform="translate(-34 0)">${ar}</g>${T(772,68,d,'fill="#fff" font-size="40" font-weight="500" text-anchor="end"')}${T(772,100,esc(lab),`fill="#c3cad3" font-size="${lab.length>14?17:lab.length>11?19:22}" text-anchor="end"`)}`}
const fv=(v,d)=>isFinite(v)?f(v,d):'–';
// o: lean (L+), g, lh[], gh[], bat, air, eng, tank (Text), low
function leftPanel(o){let s=`<rect x="0" y="0" width="268" height="480" fill="url(#panel)"/><rect x="266" y="0" width="2" height="480" fill="url(#chrome)" opacity="0.7"/>`;
 const L=o.lean,aL=Math.abs(L),gc=o.g>0.02?'#3ee08f':o.g<-0.02?'#ff4d5e':'#8a94a1';
 const ang=-Math.max(-45,Math.min(45,L))*Math.PI/180,ex=134+100*Math.sin(ang),ey=142-100*Math.cos(ang);
 s+=`<path d="M44 132 A100 100 0 0 1 224 132" fill="none" stroke="#262b33" stroke-width="6" stroke-linecap="round"/>${aL>0.5?`<path d="M134 42 A100 100 0 0 ${L<0?1:0} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#ffb43a" stroke-width="6" stroke-linecap="round"/>`:''}`;
 s+=T(14,34,Math.round(aL)+'°','fill="#ffb43a" font-size="34" font-weight="500"')+T(14,62,aL<0.5?'':L>0?'L':'R','fill="#8a94a1" font-size="24"')+T(254,34,(o.g>0.005?'+':o.g<-0.005?'−':'')+f(Math.abs(o.g),1)+' g',`fill="${gc}" font-size="24" text-anchor="end"`);
 const bk=Math.min(Math.max(-o.g,0),0.6)/0.6*96,ac=Math.min(Math.max(o.g,0),0.6)/0.6*96;
 s+=`<rect x="6" y="80" width="8" height="96" rx="4" fill="#1d2127"/><rect x="254" y="80" width="8" height="96" rx="4" fill="#1d2127"/>${bk>1?`<rect x="6" y="${(176-bk).toFixed(1)}" width="8" height="${bk.toFixed(1)}" rx="4" fill="#ff4d5e"/>`:''}${ac>1?`<rect x="254" y="${(176-ac).toFixed(1)}" width="8" height="${ac.toFixed(1)}" rx="4" fill="#3ee08f"/>`:''}`;
 s+=`<ellipse cx="134" cy="182" rx="70" ry="7" fill="#000" opacity="0.5"/><g transform="rotate(${(-L).toFixed(1)} 134 180)"><rect x="118" y="126" width="32" height="56" rx="14" fill="#25292f"/><rect x="123" y="130" width="22" height="48" rx="10" fill="#33383f"/><path d="M98 132 Q98 96 134 92 Q170 96 170 132 L160 134 Q158 108 134 106 Q110 108 108 134 Z" fill="#2c3139" stroke="url(#chrome)" stroke-width="2"/><circle cx="134" cy="112" r="13" fill="url(#tail)" opacity="${o.g<-0.05?1:0.6}"/><circle cx="134" cy="112" r="6" fill="#ff5566"/><rect x="86" y="140" width="16" height="9" rx="4" fill="url(#chrome)"/><rect x="166" y="140" width="16" height="9" rx="4" fill="url(#chrome)"/><path d="M104 92 Q134 70 164 92" fill="#1c2026" stroke="#3a414b" stroke-width="2"/><path d="M66 70 Q90 60 104 72 M202 70 Q178 60 164 72" fill="none" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="54" r="10" fill="url(#chrome)"/><circle cx="206" cy="54" r="10" fill="url(#chrome)"/></g>`;
 const N=o.lh.length,X=i=>34+i*224/Math.max(1,N-1);
 const lp=o.lh.map((v,i)=>X(i).toFixed(1)+','+(254-Math.max(-40,Math.min(40,v))*0.8).toFixed(1)).join(' '),gp=o.gh.map((v,i)=>X(i).toFixed(1)+','+(350-Math.max(-0.5,Math.min(0.5,v))*60).toFixed(1)).join(' ');
 s+=`<rect x="0" y="194" width="268" height="1" fill="#2a3038"/>${T(14,222,'L','fill="#8a94a1" font-size="24"')}${T(14,286,'R','fill="#8a94a1" font-size="24"')}<line x1="34" y1="254" x2="258" y2="254" stroke="#2a3038" stroke-width="1.5"/><path d="M34,254 L${lp.split(' ').join(' L')} L258,254 Z" fill="#ffb43a" fill-opacity="0.18"/><polyline points="${lp}" fill="none" stroke="#ffb43a" stroke-width="2.5"/>`;
 s+=`${T(14,318,'+','fill="#3ee08f" font-size="24"')}${T(14,382,'−','fill="#ff4d5e" font-size="24"')}<line x1="34" y1="350" x2="258" y2="350" stroke="#2a3038" stroke-width="1.5"/><path d="M34,350 L${gp.split(' ').join(' L')} L258,350 Z" fill="#3ee08f" fill-opacity="0.3" clip-path="url(#upL)"/><path d="M34,350 L${gp.split(' ').join(' L')} L258,350 Z" fill="#ff4d5e" fill-opacity="0.3" clip-path="url(#dnL)"/><polyline points="${gp}" fill="none" stroke="#e6ebf0" stroke-width="2"/>`;
 const ice=isFinite(o.air)&&o.air<=3;
 s+=`<rect x="8" y="394" width="122" height="38" rx="12" fill="url(#glass)"/>${batt(20,405,'#3ee08f')}${T(120,423,fv(o.bat,1),'fill="#fff" font-size="28" text-anchor="end"')}<rect x="138" y="394" width="122" height="38" rx="12" fill="url(#glass)" stroke="#ffb43a" stroke-opacity="${ice?0.5:0}"/>${ice?flake(160,413):`<circle cx="160" cy="413" r="8" fill="none" stroke="#c3cad3" stroke-width="2.5"/>`}${T(250,423,isFinite(o.air)?Math.round(o.air)+'°':'–',`fill="${ice?'#ffb43a':'#fff'}" font-size="28" text-anchor="end"`)}<rect x="8" y="438" width="122" height="38" rx="12" fill="url(#glass)"/><line x1="32" y1="444" x2="32" y2="458" stroke="#38a3ff" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="463" r="6" fill="#38a3ff"/>${T(120,467,isFinite(o.eng)?Math.round(o.eng)+'°':'–','fill="#fff" font-size="28" text-anchor="end"')}<rect x="138" y="438" width="122" height="38" rx="12" fill="url(#glass)" stroke="${o.low?'#ffb43a':'#fff'}" stroke-opacity="${o.low?0.6:0}"/><rect x="150" y="446" width="16" height="22" rx="3" fill="none" stroke="#ffb43a" stroke-width="2.5"/>${T(250,467,o.tank,'fill="#fff" font-size="28" text-anchor="end"')}`;
 return s}

// ---------- Echte Daten: OpenStreetMap Berlin (Geofabrik, Stand 07.12.2026) ----------

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const O0=[13.405,52.52],KX=Math.cos(52.5*Math.PI/180)*111320,KY=110540;
const pj=ll=>[(ll[0]-O0[0])*KX,-(ll[1]-O0[1])*KY];
const DIRS=['Norden','Nordosten','Osten','Südosten','Süden','Südwesten','Westen','Nordwesten'];
const dir8=b=>Math.round((((b%360)+360)%360)/45)%8;
const short=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;
function segIdx(tp,s){const c=tp.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<s)lo=m;else hi=m}return lo}
function posAt(tp,s){s=Math.max(0,Math.min(tp.d,s));const lo=segIdx(tp,s),hi=Math.min(tp.cum.length-1,lo+1),t=(s-tp.cum[lo])/Math.max(1e-6,tp.cum[hi]-tp.cum[lo]);return[tp.P[lo][0]+(tp.P[hi][0]-tp.P[lo][0])*t,tp.P[lo][1]+(tp.P[hi][1]-tp.P[lo][1])*t]}
function headOn(tp,s){const a=posAt(tp,s-12),b=posAt(tp,s+12);return Math.atan2(b[1]-a[1],b[0]-a[0])}
function mkTpl(name,ll,cumIn,sp,nm,sigs,w,mv){const P=ll.map(pj);let cum=cumIn;
 if(!cum){cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))}
 const tp={n:name,p:ll,P,cum,d:cum[cum.length-1],sp,nm,w,mv:mv||null,lights:[],turns:[]};
 (sigs||[]).forEach((s,i)=>{const m=RD.signals[s.nid]||SIGIDX.byId[s.nid]||{},dk=dir8(s.brg),r=rng((s.nid%2147483000)+dk*7919);const C=60+Math.round(r()*12)*5;
  tp.lights.push({id:i,pos:s.pos,nid:s.nid,brg:s.brg,dk,key:s.nid+'-'+dk,ll:[m.lon,m.lat],name:m.name||'Ampel',ped:!!m.ped,C,Rd:Math.round(C*(0.3+r()*0.3)),ph:r()*C,act:r()<0.3})});
 const raw=[];for(let s=20;s<tp.d-20;s+=5){const a=headOn(tp,s-15),b=headOn(tp,s+15);let dh=b-a;while(dh>Math.PI)dh-=2*Math.PI;while(dh<-Math.PI)dh+=2*Math.PI;raw.push([s,dh])}
 for(let i=1;i<raw.length-1;i++){const [s,dh]=raw[i];if(Math.abs(dh)>0.35&&Math.abs(dh)>=Math.abs(raw[i-1][1])&&Math.abs(dh)>=Math.abs(raw[i+1][1])){if(tp.turns.length&&s-tp.turns[tp.turns.length-1].pos<25)continue;tp.turns.push({pos:s,ang:-dh,R:Math.max(8,30/Math.abs(dh))})}}
 return tp}
const SIGIDX={byId:{},grid:{},list:[]};
const TPL=RD.routes.map(r=>mkTpl(r.n,r.p,r.cum,r.sp,r.nm,r.sig,r.w,r.mv));
const streetAt=(tp,s)=>tp.nm?tp.nm[Math.min(tp.nm.length-1,segIdx(tp,s))]||'':'';

// ---------- Fahrten simulieren (Schaltzeiten simuliert, Straßen echt) ----------
function simRide(r){const R=rng(r.seed),tp=TPL[r.ti],D=tp.d,agg=0.75+R()*0.5,traffic=r.rush?0.62+R()*0.2:0.85+R()*0.15,epoch=r.date.getTime()/1000-r.date.getTimezoneOffset()*60;
 const corners=tp.turns.map(t=>{const a=Math.abs(t.ang);return{pos:t.pos,ang:t.ang,R:t.R,lc:a>0.8?8+R()*12:12+R()*18}});
 const jams=[];for(let q=300+R()*1500;q<D;q+=900+R()*2500)if(R()<0.22*(r.rush?2:1))jams.push({pos:q,len:80+R()*400,v:1.5+R()*4});
 const vmax=s=>{for(const j of jams)if(s>j.pos&&s<j.pos+j.len)return j.v;const lim=tp.sp?tp.sp[Math.min(tp.sp.length-1,segIdx(tp,s))]:50;return lim/3.6*(lim>=50?traffic:0.95)};
 const L=tp.lights.map(l=>({...l,dec:null}));
 const V=[],A=[],LN=[],RP=[],B=[],S=[],stops=[],passes=[];let s=0,v=0,t=0,li=0,ci=0,wait=0,lf=0;
 while(s<D-0.5&&t<30000){let a=0,lean=0,ds=0;
  if(wait>0){wait--;v=0;if(wait==0)stops[stops.length-1].green=epoch+t}
  else{let vt=vmax(s);
   while(li<L.length&&L[li].pos<s-1){if(!L[li].stopped)passes.push({li:L[li].id,key:L[li].key,time:epoch+t,t});li++}
   const l=L[li];
   if(l&&l.dec===null&&l.pos-s<80){const ta=t+(l.pos-s)/Math.max(3,v);if(l.act)l.dec=R()<0.5;else{const ph=((epoch+ta+l.ph)%l.C+l.C)%l.C;l.dec=ph<l.Rd}}
   if(l&&l.dec)vt=Math.min(vt,Math.sqrt(Math.max(0,5*(l.pos-s))));
   while(ci<corners.length&&corners[ci].pos+corners[ci].R*Math.abs(corners[ci].ang)/2<s)ci++;
   for(let k=ci;k<corners.length&&corners[k].pos<s+300;k++){const c=corners[k],vc=Math.min(vmax(c.pos),Math.sqrt(Math.tan(c.lc*Math.PI/180)*9.81*c.R)),d=c.pos-c.R*Math.abs(c.ang)/2-s;vt=Math.min(vt,d<0?vc:Math.sqrt(vc*vc+5*d))}
   vt=Math.min(vt,Math.sqrt(Math.max(0,5*(D-s)))+0.6);
   a=Math.max(-3.5,Math.min(2.2*agg,(vt-v)*1.2));v=Math.max(0,v+a);ds=v;
   if(l&&l.dec&&l.pos-s<1.5&&v<1.3){let w=0;if(l.act)w=5+Math.round(R()*45);else{const ph=((epoch+t+l.ph)%l.C+l.C)%l.C;w=ph<l.Rd?Math.ceil(l.Rd-ph):0}l.dec=false;if(w>0){v=0;a=0;ds=Math.max(0,l.pos-s);wait=w;l.stopped=true;stops.push({t,w,li:l.id,key:l.key,arr:epoch+t})}}
   const c=corners[ci];if(c){const half=c.R*Math.abs(c.ang)/2;if(s>=c.pos-half&&s<=c.pos+half)lean=Math.sign(c.ang)*Math.atan(v*v/(c.R*9.81))*180/Math.PI}
  }
  lf+=(lean-lf)*0.6;s+=ds;
  const k=v*3.6,gear=Math.min(5,1+Math.floor(k/20)),rpm=k<1?1100:(gear<5?1600+(k-(gear-1)*20)/20*3600:k*62)+(a>0.5?400:0);
  V.push(k);A.push(a/9.81);LN.push(lf);RP.push(rpm/1000);B.push(t==0?12.6:rpm>2000?14.1+R()*0.15:13.3+R()*0.1);S.push(s);t++}
 for(let k=0;k<3&&V.length&&V[V.length-1]>0.5;k++){const k2=V[V.length-1]*0.4;V.push(k2<2?0:k2);A.push(-0.2);LN.push(0);RP.push(k2<2?1.1:1.6);B.push(13.4);S.push(D);t++}
 if(wait>0&&stops.length)stops[stops.length-1].green=epoch+t+wait;
 while(li<L.length){if(!L[li].stopped)passes.push({li:L[li].id,key:L[li].key,time:epoch+t,t});li++}
 return finishRide({passes,stops,air:Math.round(2+R()*10),fuelK:4.4+0.8*(agg-0.75)},{V,A,L:LN,RP,B,S},D)}
function finishRide(o,raw,D){const t=raw.V.length,N=120,bk=t/N,has=a=>a&&a.length;
 const ds=(arr,mode)=>has(arr)?Array.from({length:N},(_,i)=>{const a0=Math.floor(i*bk),a1=Math.max(a0+1,Math.floor((i+1)*bk)),sl=arr.slice(a0,a1);if(mode=='x')return sl.reduce((m,x)=>Math.abs(x)>Math.abs(m)?x:m,0);return sl.reduce((m,x)=>m+x,0)/sl.length}):null;
 const mx=a=>has(a)?Math.max(...a):NaN,mn=a=>has(a)?Math.min(...a):NaN;
 return{...o,dur:t,maxV:mx(raw.V),avg:D/1000/(t/3600),maxL:Math.max(0,mx(raw.L)),maxR:-Math.min(0,mn(raw.L)),wait:o.stops.reduce((m,x)=>m+x.w,0),
  fuel:D/1000*(o.fuelK+0.25*o.stops.length/Math.max(0.3,D/1000))/100,
  raw:{V:Float32Array.from(raw.V),A:Float32Array.from(raw.A),L:Float32Array.from(raw.L),RP:has(raw.RP)?Float32Array.from(raw.RP):null,B:has(raw.B)?Float32Array.from(raw.B):null,S:Float32Array.from(raw.S)},
  ser:{spd:ds(raw.V),rpm:ds(raw.RP),g:ds(raw.A,'x'),lean:ds(raw.L,'x'),bat:ds(raw.B)},maxG:mx(raw.A),minG:mn(raw.A),maxRpm:mx(raw.RP),minB:mn(raw.B),maxB:mx(raw.B)}}
const NOW=new Date(Math.floor(Date.now()/60000)*60000-90000);
const RIDES=(()=>{const R=rng(42),tot=TPL.reduce((m,t)=>m+t.w,0),out=[];let back=0;
 const pick=()=>{let x=R()*tot;for(let i=0;i<TPL.length;i++){x-=TPL[i].w;if(x<0)return i}return 0};
 const ix=n=>TPL.findIndex(t=>t.n==n),bi=ix('Große Berlin-Runde'),ki=ix('Zum Bäcker'),fi=ix('Zum RAW-Gelände'),wi=ix('Zur Arbeit'),wb=ix('Von der Arbeit'),kz=ix('Kiez-Runde');
 const sl=[];while(sl.length<2){const x=1+Math.floor(R()*48);if(!sl.includes(x))sl.push(x)}
 for(let i=0;i<50;i++){let ti=i==0?fi:i==sl[0]?bi:i==sl[1]?ki:pick();
  if(i>0)back+=0.3+R()*1.9;const dt=new Date(NOW.getTime()-back*864e5);
  if(i>0){const wd=dt.getDay(),work=wd>0&&wd<6;if(ti==wi&&work)dt.setHours(7,20+Math.floor(R()*40));else if(ti==wb&&work)dt.setHours(16+Math.floor(R()*2),Math.floor(R()*60));else{if(ti==wi||ti==wb)ti=kz;dt.setHours(10+Math.floor(R()*10),Math.floor(R()*60))}}
  while(dt>NOW)dt.setDate(dt.getDate()-1);
  const hr=dt.getHours(),rush=(hr>=7&&hr<9)||(hr>=16&&hr<19);
  const r={ti,n:TPL[ti].n,d:Math.round(TPL[ti].d),date:dt,rush,seed:1000+i*77,src:'sim'};Object.assign(r,simRide(r));out.push(r)}
 out.sort((a,b)=>b.date-a.date);out.forEach((r,i)=>r.id=i);return out})();

// ---------- Ampel-Lernen ----------
function fitCycle(ev,pass=[]){const Rm=Math.max(...ev.map(q=>q.w))*0.95,res=[];for(let C=50;C<=130;C++){let x=0,y=0;ev.forEach(e=>{const a=2*Math.PI*(e.green%C)/C;x+=Math.cos(a);y+=Math.sin(a)});const R=Math.hypot(x,y)/ev.length,ph=((Math.atan2(y,x)/(2*Math.PI))*C+C)%C;
 const e=ev.reduce((m,q)=>m+Math.abs(((ph-(q.arr%C))%C+C)%C-q.w),0)/ev.length;const viol=pass.filter(p=>((ph-(p%C))%C+C)%C<Rm).length;res.push({C,R,ph,e,viol,sc:e+4*viol})}
 const ok=res.filter(r=>r.R>=0.9);if(!ok.length)return res.reduce((a,b)=>b.R>a.R?b:a);return ok.reduce((a,b)=>b.sc<a.sc-0.5||(Math.abs(b.sc-a.sc)<=0.5&&b.R>a.R)?b:a)}
let LIGHTS=[],LEARN={};
function lightMeta(r,li,key){const tp=TPL[r.ti],l=tp.lights[li];return l?{name:l.name,dk:l.dk,ll:l.ll,ped:l.ped}:{name:'Ampel',dk:0,ll:[NaN,NaN]}}
function rebuildLearning(){const db={};
 RIDES.filter(VIS).sort((a,b)=>a.date-b.date).forEach(r=>{
  const get=(key,li)=>db[key]=db[key]||{key,...lightMeta(r,li,key),visits:0,ev:[],pass:[],log:[]};
  r.passes.forEach(p=>{const e=get(p.key,p.li);e.visits++;e.pass.push(p.time);e.log.push({ride:r,t:p.t,w:0})});
  r.stops.forEach(s=>{const e=get(s.key,s.li);e.visits++;e.ev.push({arr:s.arr,w:s.w,green:s.green||s.arr+s.w});e.log.push({ride:r,t:s.t,w:s.w})})});
 LIGHTS=Object.values(db).map(e=>{const n=e.ev.length,ws=e.ev.map(x=>x.w),avg=n?ws.reduce((a,b)=>a+b,0)/n:0;
  const fit=n>=3?fitCycle(e.ev,e.pass):null;
  const err=[];for(let k=3;k<n;k++){const prev=e.ev.slice(0,k),fp=fitCycle(prev,e.pass.filter(p=>p<e.ev[k].arr)),a=e.ev[k];let pred;if(k>=5&&fp.R>=0.9&&fp.e<=3&&fp.viol==0){pred=((fp.ph-(a.arr%fp.C))%fp.C+fp.C)%fp.C}else pred=prev.reduce((m,x)=>m+x.w,0)/k;err.push(Math.abs(pred-a.w))}
  const status=n>=5&&fit&&fit.R>=0.9&&fit.e<=3&&fit.viol==0?(err.length&&err[err.length-1]>5?'chk':'cd'):n>=5?'avg':'col';
  e.log.sort((a,b)=>b.ride.date-a.ride.date);
  return{...e,n,avg,max:n?Math.max(...ws):0,fit,err,status,conf:fit?Math.min(1,fit.R*Math.min(1,n/5)):0,real:e.log.some(x=>x.ride.src=='gpx')}});
 LIGHTS.sort((a,b)=>b.n-a.n||b.visits-a.visits);LIGHTS.forEach((l,i)=>l.no=i+1);
 LEARN={n:LIGHTS.length,chk:LIGHTS.filter(l=>l.status=='chk').length,cd:LIGHTS.filter(l=>l.status=='cd').length,avg:LIGHTS.filter(l=>l.status=='avg').length,col:LIGHTS.filter(l=>l.status=='col').length,real:LIGHTS.filter(l=>l.real).length}}
rebuildLearning();

// ---------- Hilfen ----------
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
function dayLabel(d){const a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),n=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate()),diff=Math.round((n-a)/864e5),hm=d.toTimeString().slice(0,5);return diff==0?'Heute '+hm:diff==1?'Gestern '+hm:diff<0?String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'. '+hm:WD[d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'. '+hm}
const durS=t=>t<3600?Math.max(1,Math.round(t/60))+' min':Math.floor(t/3600)+':'+String(Math.round(t%3600/60)).padStart(2,'0')+' h';
const kmS=d=>d<1000?Math.round(d)+' m':f(d/1000,1)+' km';
const tS=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function filtered(){const lim={w:7,m:30,a:1e9}[st.flt];return RIDES.filter(r=>VIS(r)&&(new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate(),23,59)-r.date)/864e5<lim)}

// ---------- Echte Karte ----------
let MAPD=null;
function decodeMap(M){const dec=a=>{const pts=[];let x=a[0],y=a[1];pts.push(pj([x/1e5,y/1e5]));for(let i=2;i<a.length;i+=2){x+=a[i];y+=a[i+1];pts.push(pj([x/1e5,y/1e5]))}return pts};
 const bb=pts=>{const b=[1e12,1e12,-1e12,-1e12];pts.forEach(p=>{if(p[0]<b[0])b[0]=p[0];if(p[1]<b[1])b[1]=p[1];if(p[0]>b[2])b[2]=p[0];if(p[1]>b[3])b[3]=p[1]});return b};
 const feat=arr=>arr.map(a=>{const pts=dec(a);return{pts,b:bb(pts)}});
 MAPD={water:feat(M.water),park:feat(M.park),rail:feat(M.rail),roads:M.roads.map(r=>{const pts=dec(r[r.length-1]);return{rank:r[0],pts,b:bb(pts)}})};
 MAPD.G={};['water','park','rail','roads'].forEach(k=>{const G=MAPD.G[k]={};MAPD[k].forEach(f=>{for(let x=Math.floor(f.b[0]/GC);x<=Math.floor(f.b[2]/GC);x++)for(let y=Math.floor(f.b[1]/GC);y<=Math.floor(f.b[3]/GC);y++)(G[x+','+y]=G[x+','+y]||[]).push(f)})})}
const GC=1500;let STAMP=0;
function gq(k,vb){const G=MAPD.G[k],out=[],s=++STAMP;for(let x=Math.floor(vb[0]/GC);x<=Math.floor(vb[2]/GC);x++)for(let y=Math.floor(vb[1]/GC);y<=Math.floor(vb[3]/GC);y++){const a=G[x+','+y];if(a)for(const f of a)if(f.s!==s){f.s=s;out.push(f)}}return out}
const RW=[7,7,6,5,4,3,2.5,2,2],RC=r=>r<=2?'#4a5466':r<=4?'#3b4352':'#2c333f';
function mapLayer(T,vb,ppm){if(!MAPD)return '';const vis=f=>f.b[2]>=vb[0]&&f.b[0]<=vb[2]&&f.b[3]>=vb[1]&&f.b[1]<=vb[3];
 const path=(pts,close)=>{let d='',lx=1e9,ly=1e9;for(let i=0;i<pts.length;i++){const q=T(pts[i]);if(i>0&&i<pts.length-1&&Math.abs(q[0]-lx)<1.6&&Math.abs(q[1]-ly)<1.6)continue;d+=(d?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);lx=q[0];ly=q[1]}return d+(close?'Z':'')};
 const big=f=>Math.max(f.b[2]-f.b[0],f.b[3]-f.b[1])*ppm>3;
 let w='',p='',rl='';gq('water',vb).forEach(f=>{if(vis(f)&&big(f))w+=path(f.pts,true)});gq('park',vb).forEach(f=>{if(vis(f)&&big(f))p+=path(f.pts,true)});
 const maxRank=ppm<0.012?2:ppm<0.03?3:ppm<0.08?4:ppm<0.2?6:8,z=Math.max(0.35,Math.min(1.2,ppm/0.5));
 if(ppm>=0.03)gq('rail',vb).forEach(f=>{if(vis(f))rl+=path(f.pts,false)});
 const byR={};gq('roads',vb).forEach(f=>{if(f.rank<=maxRank&&vis(f))byR[f.rank]=(byR[f.rank]||'')+path(f.pts,false)});
 let s=`<path d="${p}" fill="#14261c"/><path d="${w}" fill="#0f2a40"/>${rl?`<path d="${rl}" fill="none" stroke="#2a3140" stroke-width="${(2*z).toFixed(1)}" stroke-dasharray="6 5"/>`:''}`;
 Object.keys(byR).sort((a,b)=>b-a).forEach(r=>s+=`<path d="${byR[r]}" fill="none" stroke="${RC(+r)}" stroke-width="${(RW[r]*z).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`);
 return s}
const loadingNote=(x,y)=>MAPD?'':T(x,y,'Karte lädt …','fill="#6f7a89" font-size="16"');
function scaleBar(x,y,sc){const steps=[50,100,200,500,1000,2000,5000,10000,20000];let m=steps[0];for(const s of steps)if(s*sc<=110)m=s;const w=m*sc;return `<line x1="${x}" y1="${y}" x2="${(x+w).toFixed(1)}" y2="${y}" stroke="#c3cad3" stroke-width="2"/><line x1="${x}" y1="${y-5}" x2="${x}" y2="${y+3}" stroke="#c3cad3" stroke-width="2"/><line x1="${(x+w).toFixed(1)}" y1="${y-5}" x2="${(x+w).toFixed(1)}" y2="${y+3}" stroke="#c3cad3" stroke-width="2"/>${T(x+w+8,y+6,m>=1000?m/1000+' km':m+' m','fill="#c3cad3" font-size="16"')}`}
const MBC=new Map();function mapBox(tp,x0,y0,w,h,opt={}){const key=tp.n+'|'+tp.d+'|'+x0+','+y0+','+w+','+h+'|'+(opt.focus?opt.focus.join(','):'')+'|'+(!!MAPD);const hit=MBC.get(key);if(hit)return hit;if(MBC.size>40)MBC.clear();const res=mapBox0(tp,x0,y0,w,h,opt);MBC.set(key,res);return res}
function mapBox0(tp,x0,y0,w,h,opt={}){let a=1e12,b=1e12,c=-1e12,d=-1e12;const P=opt.focus?[opt.focus]:tp.P;P.forEach(p=>{a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])});
 const minSpan=opt.focus?400:150,cx=(a+c)/2,cy=(b+d)/2,sw=Math.max(minSpan,c-a),sh=Math.max(minSpan*h/w,d-b),sc=Math.min((w-24)/sw,(h-24)/sh);
 const T2=p=>[x0+w/2+(p[0]-cx)*sc,y0+h/2+(p[1]-cy)*sc],vb=[cx-w/2/sc,cy-h/2/sc,cx+w/2/sc,cy+h/2/sc];
 let s=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="#141920"/>`+mapLayer(T2,vb,sc);
 const pts=tp.P.map(p=>T2(p)).filter((q,i,arr)=>i==0||i==arr.length-1||Math.abs(q[0]-arr[i-1][0])+Math.abs(q[1]-arr[i-1][1])>0.8).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
 s+=`<polyline points="${pts}" fill="none" stroke="#38a3ff" stroke-opacity="0.25" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${pts}" fill="none" stroke="#38a3ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 const s0=T2(tp.P[0]),e0=T2(tp.P[tp.P.length-1]);if(!opt.focus)s+=`<circle cx="${s0[0].toFixed(1)}" cy="${s0[1].toFixed(1)}" r="6" fill="#fff"/><circle cx="${e0[0].toFixed(1)}" cy="${e0[1].toFixed(1)}" r="6" fill="#3ee08f" stroke="#0a0c0f" stroke-width="1.5"/>`;
 s+=scaleBar(x0+14,y0+h-14,sc)+`<g transform="translate(${x0+w-20} ${y0+22})"><path d="M0 -10 L6 6 L0 2 L-6 6 Z" fill="#c3cad3"/>${T(0,22,'N','fill="#c3cad3" font-size="14" text-anchor="middle"')}</g>`+loadingNote(x0+w-120,y0+h-12);
 return{s,map:ll=>T2(pj(ll)),T:T2}}

// ---------- Listen ----------
function listFrame(page,n){const maxOff=Math.max(0,n*100-408);st.off[page]=Math.max(0,Math.min(maxOff,st.off[page]||0));return maxOff}
function scrollBar(page,n,maxOff){if(maxOff<=0)return '';const hh=Math.max(30,408*408/(n*100));return `<rect x="292" y="${(64+(408-hh)*st.off[page]/maxOff).toFixed(1)}" width="4" height="${hh.toFixed(1)}" rx="2" fill="#5a626d"/>`}
const backTo=(title,page)=>`<g data-a="back" style="cursor:pointer"><rect x="0" y="0" width="320" height="52" fill="transparent"/><path d="M30 16 L18 27 L30 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${T(44,36,title,'fill="#fff" font-size="28" font-weight="500"')}</g><rect x="0" y="52" width="800" height="1.5" fill="url(#chrome)" opacity="0.5"/>`;
const gpsTag=(r,x,y)=>r.src=='live'?(()=>{const t=r.test?'TEST':'ECHT',c=r.test?'#38a3ff':'#3ee08f';return `<rect x="${x-8}" y="${y-17}" width="52" height="22" rx="11" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-opacity="0.7"/>`+T(x+18,y,t,`fill="${c}" font-size="14" text-anchor="middle"`)})():r.src=='gpx'?`<rect x="${x}" y="${y-17}" width="44" height="22" rx="11" fill="#3ee08f" fill-opacity="0.2" stroke="#3ee08f" stroke-opacity="0.7"/>${T(x+22,y,'GPS','fill="#3ee08f" font-size="15" text-anchor="middle"')}`:'';

// ---------- Fahrtenbuch ----------
const SERM={spd:{l:'km/h',w:72,c:'#38a3ff'},rpm:{l:'U/min',w:84,c:'#ffb43a'},g:{l:'g',w:44,c:'#e6ebf0',sym:0.45},lean:{l:'Schräglage',w:132,c:'#ffb43a',sym:40},bat:{l:'Volt',w:68,c:'#3ee08f'}};
function pageTrips(){const list=filtered();if(!list.length)return `<rect width="800" height="480" fill="url(#bg)"/>${backTo('Fahrten','home')}`+[['Noch keine Fahrten',250,'#fff',26],[SET.demo?'Filter auf „Alle“ stellen':'Einfach losfahren – ab 10 km/h wird aufgezeichnet',290,'#8a94a1',19]].map(q=>T(400,q[1],q[0],`fill="${q[2]}" font-size="${q[3]}" text-anchor="middle"`)).join('')+[['w','Woche',540,86],['m','Monat',634,78],['a','Alle',720,64]].map(c=>`<g data-a="flt:${c[0]}" style="cursor:pointer"><rect x="${c[2]}" y="10" width="${c[3]}" height="34" rx="17" fill="${st.flt==c[0]?'#fff':'url(#glass)'}"/>${T(c[2]+c[3]/2,35,c[1],`fill="${st.flt==c[0]?'#0a0c0f':'#c3cad3'}" font-size="24" text-anchor="middle"`)}</g>`).join('');
 if(!list.find(r=>r.id==st.rideId))st.rideId=list[0].id;const R=RIDES[st.rideId],tp=TPL[R.ti];
 let s=`<rect width="800" height="480" fill="url(#bg)"/>${backTo('Fahrten','home')}${T(196,35,Math.round(list.reduce((m,r)=>m+r.d,0)/1000)+' km · '+list.length+' Fahrten','fill="#8a94a1" font-size="24"')}`;
 [['w','Woche',540,86],['m','Monat',634,78],['a','Alle',720,64]].forEach(c=>{const on=st.flt==c[0];s+=`<g data-a="flt:${c[0]}" style="cursor:pointer"><rect x="${c[2]}" y="10" width="${c[3]}" height="34" rx="17" fill="${on?'#fff':'url(#glass)'}" stroke="#fff" stroke-opacity="${on?0:0.12}"/>${T(c[2]+c[3]/2,35,c[1],`fill="${on?'#0a0c0f':'#c3cad3'}" font-size="24" text-anchor="middle"`)}</g>`});
 const maxOff=listFrame('fahrten',list.length);
 s+=`<g clip-path="url(#lc)">`;
 list.forEach((r,i)=>{const y=64+i*100-st.off.fahrten;if(y<-100||y>480)return;const on=r.id==st.rideId;
  s+=`<g data-a="ride:${r.id}" style="cursor:pointer"><rect x="16" y="${y}" width="270" height="92" rx="16" fill="${on?'url(#amberOn)':'url(#glass)'}" stroke="${on?'#ffb43a':'#fff'}" stroke-opacity="${on?0.8:0.1}"/>${T(30,y+28,dayLabel(r.date),`fill="#8a94a1" font-size="${dayLabel(r.date).length>13?19:22}"`)}${T(274,y+28,kmS(r.d),'fill="#fff" font-size="22" text-anchor="end"')}${T(30,y+56,esc(short(r.n,r.src!='sim'?16:21)),'fill="#fff" font-size="24"')}${gpsTag(r,228,y+56)}${T(30,y+82,`${durS(r.dur)} · <tspan fill="#ffb43a">${Math.round(Math.max(r.maxL,r.maxR))}°</tspan> · ${r.stops.length} Ampeln`,'fill="#c3cad3" font-size="22"')}</g>`});
 s+=`</g>`+scrollBar('fahrten',list.length,maxOff);
 const real=R.src!='sim',arm=st.delArm&&st.delArm.key==R.key&&performance.now()-st.delArm.t<4000;
 s+=T(304,92,esc(short(R.n,real?15:24)),'fill="#fff" font-size="26" font-weight="500"')+(real?`<g data-a="gpxexp" style="cursor:pointer"><rect x="520" y="64" width="60" height="36" rx="18" fill="#1a1e24" stroke="#fff" stroke-opacity="0.2"/>${T(550,88,'GPX','fill="#fff" font-size="17" text-anchor="middle"')}</g><g data-a="del" style="cursor:pointer"><rect x="586" y="64" width="54" height="36" rx="18" fill="${arm?'#ff4d5e':'#1a1e24'}" stroke="#ff4d5e" stroke-opacity="0.6"/><path d="M604 74 L622 92 M622 74 L604 92" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`:'')+`<g data-a="replay:${R.id}" style="cursor:pointer"><rect x="646" y="64" width="138" height="36" rx="18" fill="#fff"/><path d="M664 73 L678 82 L664 91 Z" fill="#0a0c0f"/>${T(729,89,'Abspielen','fill="#0a0c0f" font-size="21" text-anchor="middle"')}</g>`;
 const M=mapBox(tp,304,104,480,128);s+=`<g clip-path="url(#mc)" data-a="map:ride" style="cursor:pointer">`+M.s;
 const top=[...R.stops].sort((a,b)=>b.w-a.w).slice(0,2);
 R.stops.forEach(q=>{const l=tp.lights[q.li];if(!l)return;const p=M.map(l.ll);s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#ff4d5e"/>`;if(top.includes(q)){const ly=Math.max(108,p[1]-32),lx=Math.min(724,p[0]+8);s+=`<rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="52" height="26" rx="9" fill="#0a0c0f" fill-opacity="0.85"/>${T((lx+26).toFixed(1),(ly+19).toFixed(1),q.w+'s','fill="#fff" font-size="20" text-anchor="middle"')}`}});
 s+=`</g><g data-a="map:ride" style="cursor:pointer"><rect x="708" y="190" width="70" height="34" rx="17" fill="#0a0c0f" fill-opacity="0.85" stroke="#fff" stroke-opacity="0.25"/><path d="M722 199 V194 H727 M738 194 H743 V199 M743 211 V216 H738 M727 216 H722 V211" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>${T(752,213,'Karte','fill="#fff" font-size="13"')}</g>`;
 [[304,f(R.d/1000,1),'km'],[424,R.dur<3600?Math.max(1,Math.round(R.dur/60)):durS(R.dur).replace(' h',''),R.dur<3600?'min':'h'],[544,Math.round(R.avg),'Ø km/h'],[664,Math.round(R.maxV),'max km/h']].forEach(a=>s+=T(a[0],268,a[1],'fill="#fff" font-size="34" font-weight="500"')+T(a[0],292,a[2],'fill="#8a94a1" font-size="24"'));
 s+=T(304,324,`${Math.round(R.maxL)}° L · ${Math.round(R.maxR)}° R`,'fill="#ffb43a" font-size="24"')+T(484,324,`${R.stops.length} Ampeln · ${R.wait<120?R.wait+' s':Math.round(R.wait/60)+' min'}`,'fill="#c3cad3" font-size="24"')+T(784,324,'≈ '+f(R.fuel,1)+' l','fill="#c3cad3" font-size="24" text-anchor="end"');
 let x=304;Object.entries(SERM).forEach(([key,m])=>{const on=key==st.chip;s+=`<g data-a="chip:${key}" style="cursor:pointer"><rect x="${x}" y="338" width="${m.w}" height="34" rx="17" fill="${on?'#fff':'url(#glass)'}" stroke="#fff" stroke-opacity="${on?0:0.12}"/>${T(x+m.w/2,363,m.l,`fill="${on?'#0a0c0f':'#c3cad3'}" font-size="24" text-anchor="middle"`)}</g>`;x+=m.w+8});
 const m=SERM[st.chip],d=R.ser[st.chip];
 if(!d){s+=T(544,430,st.chip=='rpm'?'Drehzahl gibt es nur vom Bordcomputer':'Spannung gibt es nur vom Bordcomputer','fill="#8a94a1" font-size="20" text-anchor="middle"')+T(544,456,'(diese Fahrt kommt aus der Handy-GPS-Aufzeichnung)','fill="#6f7a89" font-size="16" text-anchor="middle"');return s}
 const N=d.length,X=i=>304+i*480/(N-1);let Y,base,info;
 if(st.chip=='spd'){const mx=Math.max(30,Math.ceil(R.maxV/10)*10);base=468;Y=v=>468-v/mx*60;info='max '+Math.round(R.maxV)+' km/h'}
 else if(st.chip=='rpm'){base=468;Y=v=>468-Math.min(7,v)/7*60;info='max '+(Math.round(R.maxRpm*10)*100).toLocaleString('de-DE')+' U/min'}
 else if(st.chip=='bat'){base=468;Y=v=>468-(Math.max(12,Math.min(15,v))-12)/3*60;info=f(R.minB,1)+' – '+f(R.maxB,1)+' V'}
 else if(st.chip=='g'){base=438;Y=v=>438-Math.max(-m.sym,Math.min(m.sym,v))/m.sym*29;info='+'+f(R.maxG,2)+' g · −'+f(-R.minG,2)+' g'}
 else{base=438;Y=v=>438-Math.max(-40,Math.min(40,v))/40*29;info=Math.round(R.maxL)+'° L · '+Math.round(R.maxR)+'° R'}
 const pts2=d.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' '),area=`M${X(0)},${base} L${pts2.split(' ').join(' L')} L${X(N-1)},${base} Z`;
 s+=`<line x1="304" y1="${base}" x2="784" y2="${base}" stroke="#2a3038" stroke-width="1.5"/>`;
 s+=st.chip=='g'?`<path d="${area}" fill="#3ee08f" fill-opacity="0.35" clip-path="url(#up)"/><path d="${area}" fill="#ff4d5e" fill-opacity="0.35" clip-path="url(#dn)"/>`:`<path d="${area}" fill="${m.c}" fill-opacity="0.25"/>`;
 s+=`<polyline points="${pts2}" fill="none" stroke="${m.c}" stroke-width="2" stroke-linejoin="round"/>`;
 R.stops.forEach(q=>s+=`<circle cx="${(304+q.t/R.dur*480).toFixed(1)}" cy="473" r="3.5" fill="#ff4d5e"/>`);
 s+=T(784,398,info,`fill="${st.chip=='g'?'#c3cad3':m.c}" font-size="24" text-anchor="end"`);
 if(m.sym!==undefined){const a=st.chip=='lean'?['L','R']:['+','−'];s+=T(290,420,a[0],'fill="#8a94a1" font-size="18" text-anchor="middle"')+T(290,466,a[1],'fill="#8a94a1" font-size="18" text-anchor="middle"')}
 return s}

// ---------- Ampel-Lernen: Kreuzung + Fahrtrichtung ----------
const STAT={cd:['Countdown','#3ee08f'],chk:['wird geprüft','#38a3ff'],avg:['nur Ø','#ffb43a'],col:['sammelt','#8a94a1']};
const lname=e=>e.name+(e.ped?' (Fußgänger)':'');
function pageLights(){const list=LIGHTS;if(!list.length){return `<rect width="800" height="480" fill="url(#bg)"/>${backTo('Ampel-Lernen','home')}`+T(400,260,'Noch keine Ampeldaten','fill="#8a94a1" font-size="24" text-anchor="middle"')}
 const maxOff=listFrame('ampeln',list.length);if(st.lightNo<1||st.lightNo>list.length)st.lightNo=1;const E=list[st.lightNo-1];
 let s=`<rect width="800" height="480" fill="url(#bg)"/>${backTo('Ampel-Lernen','home')}${T(784,35,`${LEARN.n} Ampeln · <tspan fill="#3ee08f">${LEARN.cd} Countdown</tspan> · <tspan fill="#38a3ff">${LEARN.chk} Prüfung</tspan> · <tspan fill="#ffb43a">${LEARN.avg} Ø</tspan>`,'fill="#8a94a1" font-size="18" text-anchor="end"')}`;
 s+=`<g clip-path="url(#lc)">`;
 list.forEach((e,i)=>{const y=64+i*100-st.off.ampeln;if(y<-100||y>480)return;const on=e.no==st.lightNo,c=STAT[e.status];
  s+=`<g data-a="light:${e.no}" style="cursor:pointer"><rect x="16" y="${y}" width="270" height="92" rx="16" fill="${on?'url(#amberOn)':'url(#glass)'}" stroke="${on?'#ffb43a':'#fff'}" stroke-opacity="${on?0.8:0.1}"/>${T(30,y+28,esc(short(lname(e),24)),'fill="#fff" font-size="20"')}${T(30,y+54,'Richtung '+DIRS[e.dk]+` · ${e.n}× rot`,`fill="#c3cad3" font-size="${DIRS[e.dk].length>7?16:19}"`)}<rect x="30" y="${y+70}" width="120" height="8" rx="4" fill="#1d2127"/><rect x="30" y="${y+70}" width="${(120*e.conf).toFixed(1)}" height="8" rx="4" fill="${c[1]}"/>${T(274,y+80,c[0],`fill="${c[1]}" font-size="19" text-anchor="end"`)}${e.real?gpsTag({src:'gpx'},230,y+54):''}</g>`});
 s+=`</g>`+scrollBar('ampeln',list.length,maxOff);
 const c=STAT[E.status];
 s+=T(304,90,esc(short(lname(E),34)),'fill="#fff" font-size="24" font-weight="500"');
 const fp=isFinite(E.ll[0])?pj(E.ll):null;
 if(fp){const tp={P:[fp],p:[E.ll]};const M=mapBox(tp,304,104,236,128,{focus:fp});s+=`<clipPath id="mcl"><rect x="304" y="104" width="236" height="128" rx="14"/></clipPath><g clip-path="url(#mcl)" data-a="map:light" style="cursor:pointer">`+M.s;
  const q=M.T(fp),a=E.dk*45*Math.PI/180;s+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="12" fill="none" stroke="#ff4d5e" stroke-width="2.5"/><g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${E.dk*45})"><path d="M0 -40 L9 -24 L3 -24 L3 -14 L-3 -14 L-3 -24 L-9 -24 Z" fill="#ffb43a"/></g><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="5" fill="#ff4d5e"/></g>`}
 s+=T(556,124,'Richtung '+DIRS[E.dk],'fill="#ffb43a" font-size="18"');
 const rows=[['Durchfahrten',E.visits],['Rot gestanden',E.n+' ('+Math.round(100*E.n/Math.max(1,E.visits))+' %)'],['Ø Wartezeit',E.n?Math.round(E.avg)+' s':'–'],['längste',E.n?E.max+' s':'–']];
 rows.forEach((r,i)=>s+=T(556,148+i*22,r[0],'fill="#8a94a1" font-size="18"')+T(784,148+i*22,r[1],'fill="#fff" font-size="18" text-anchor="end"'));
 s+=`<rect x="556" y="226" width="228" height="6" rx="3" fill="#1d2127"/><rect x="556" y="226" width="${(228*E.conf).toFixed(1)}" height="6" rx="3" fill="${c[1]}"/>`;
 const why=E.status=='chk'?`Takt ${E.fit.C} s gefunden, letzte Prognose lag ${Math.round(E.err[E.err.length-1])} s daneben`:E.status=='cd'?`fester Takt erkannt: ${E.fit.C} s, Sicherheit ${Math.round(E.fit.R*100)} %`:E.status=='avg'?`kein fester Takt (verkehrsabhängig) – zeigt Ø ${Math.round(E.avg)} s`:`noch ${5-E.n} Halt${5-E.n==1?'':'s'} bis zur ersten Prognose`;
 s+=T(304,262,c[0],`fill="${c[1]}" font-size="24" font-weight="500"`)+T(304,286,why,'fill="#c3cad3" font-size="17"');
 s+=`<g data-a="go:lrides" style="cursor:pointer"><rect x="616" y="240" width="168" height="34" rx="17" fill="#fff"/>${T(700,263,`Fahrten (${E.log.length}) ›`,'fill="#0a0c0f" font-size="18" text-anchor="middle"')}</g>`;
 s+=T(304,316,'Grünstart im Takt','fill="#fff" font-size="19"');
 if(E.fit&&E.n>=3){const C=E.fit.C,x0=304,w=480,y=338;s+=`<line x1="${x0}" y1="${y}" x2="${x0+w}" y2="${y}" stroke="#2a3038" stroke-width="2"/>`;
  if(E.status=='cd'||E.status=='chk'){const red=E.max,g0=E.fit.ph,rs=((g0-red)%C+C)%C,seg=(a,b)=>`<rect x="${(x0+a/C*w).toFixed(1)}" y="${y-6}" width="${((b-a)/C*w).toFixed(1)}" height="12" rx="3" fill="#ff4d5e" fill-opacity="0.35"/>`;s+=rs<g0?seg(rs,g0):seg(rs,C)+seg(0,g0);s+=`<line x1="${(x0+g0/C*w).toFixed(1)}" y1="${y-12}" x2="${(x0+g0/C*w).toFixed(1)}" y2="${y+12}" stroke="#3ee08f" stroke-width="2.5"/>`}
  E.ev.forEach(ev=>{s+=`<circle cx="${(x0+(ev.green%C)/C*w).toFixed(1)}" cy="${y}" r="5" fill="#fff" fill-opacity="0.85"/>`});
  s+=T(x0,y+24,'0 s','fill="#8a94a1" font-size="15"')+T(x0+w,y+24,C+' s','fill="#8a94a1" font-size="15" text-anchor="end"')+T(x0+w/2,y+24,E.status=='cd'||E.status=='chk'?'Punkte übereinander = fester Takt':'Punkte verstreut = kein fester Takt','fill="#8a94a1" font-size="15" text-anchor="middle"')}
 else s+=T(304,344,'zu wenige Halts für eine Auswertung','fill="#8a94a1" font-size="18"');
 s+=T(304,390,'Vorhersagefehler je Halt','fill="#fff" font-size="19"');
 if(E.err.length){const mx=Math.max(10,...E.err),bw=Math.min(36,440/E.err.length);E.err.forEach((er,i)=>{const h=er/mx*56;s+=`<rect x="${(304+i*(bw+4)).toFixed(1)}" y="${(466-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,h).toFixed(1)}" rx="3" fill="${er<=3?'#3ee08f':er<=10?'#ffb43a':'#ff4d5e'}"/>`});
  s+=`<line x1="304" y1="466" x2="784" y2="466" stroke="#2a3038" stroke-width="1.5"/>`+T(784,390,`zuletzt ±${Math.round(E.err[E.err.length-1])} s`,'fill="#c3cad3" font-size="18" text-anchor="end"')}
 else s+=T(304,420,'ab dem 4. Halt wird jede Prognose geprüft','fill="#8a94a1" font-size="18"');
 return s}
// Welche Fahrten liefern die Daten für diese Ampel?
function pageLightRides(){const E=LIGHTS[st.lightNo-1];if(!E)return pageLights();const list=E.log,maxOff=listFrame('lrides',list.length);
 let s=`<rect width="800" height="480" fill="url(#bg)"/>${backTo('Fahrten dieser Ampel','ampeln')}`;
 s+=`<g clip-path="url(#lc)">`;
 list.forEach((x,i)=>{const y=64+i*100-st.off.lrides;if(y<-100||y>480)return;const red=x.w>0;
  s+=`<g data-a="lride:${x.ride.id}:${Math.round(x.t)}" style="cursor:pointer"><rect x="16" y="${y}" width="270" height="92" rx="16" fill="url(#glass)" stroke="${red?'#ff4d5e':'#3ee08f'}" stroke-opacity="0.5"/>${T(30,y+28,dayLabel(x.ride.date),'fill="#8a94a1" font-size="20"')}${gpsTag(x.ride,232,y+28)}${T(30,y+56,esc(short(x.ride.n,21)),'fill="#fff" font-size="22"')}<circle cx="38" cy="${y+76}" r="6" fill="${red?'#ff4d5e':'#3ee08f'}"/>${T(52,y+82,red?`rot · ${x.w} s gewartet`:'grün · durchgefahren','fill="#c3cad3" font-size="19"')}${T(274,y+82,'▶','fill="#fff" font-size="18" text-anchor="end"')}</g>`});
 s+=`</g>`+scrollBar('lrides',list.length,maxOff);
 const reds=list.filter(x=>x.w>0),greens=list.length-reds.length;
 s+=T(304,90,esc(short(lname(E),34)),'fill="#fff" font-size="24" font-weight="500"')+T(304,116,'Richtung '+DIRS[E.dk],'fill="#ffb43a" font-size="18"');
 s+=T(304,160,`${list.length} Fahrten liefern Daten`,'fill="#fff" font-size="22"')+T(304,190,`${reds.length}× rot · ${greens}× grün`,'fill="#c3cad3" font-size="20"')+T(304,218,`davon ${list.filter(x=>x.ride.src=='gpx').length} echte GPS-Fahrten`,'fill="#3ee08f" font-size="18"');
 // Wartezeiten je Fahrt, älteste links
 const W=list.slice().reverse(),mx=Math.max(10,...W.map(x=>x.w)),bw=Math.max(4,Math.min(30,460/Math.max(1,W.length)-4));
 s+=T(304,262,'Wartezeit je Durchfahrt (älteste links)','fill="#fff" font-size="18"');
 W.forEach((x,i)=>{const h=x.w/mx*150;s+=x.w>0?`<rect x="${(304+i*(bw+4)).toFixed(1)}" y="${(448-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(2,h).toFixed(1)}" rx="3" fill="#ff4d5e" fill-opacity="0.8"/>`:`<rect x="${(304+i*(bw+4)).toFixed(1)}" y="444" width="${bw.toFixed(1)}" height="4" rx="2" fill="#3ee08f"/>`});
 s+=`<line x1="304" y1="448" x2="784" y2="448" stroke="#2a3038" stroke-width="1.5"/>`+T(304,470,'rot = gewartet · grün = durchgefahren · links tippen = abspielen','fill="#8a94a1" font-size="15"');
 return s}

// ---------- Wiedergabe / Live-Fahrt ----------
function rpSample(R,t){const i=Math.max(0,Math.min(R.dur-1,Math.floor(t))),j=Math.min(R.dur-1,i+1),u=t-i,g=a=>a?a[i]+(a[j]-a[i])*u:NaN;return{v:g(R.raw.V),a:g(R.raw.A),l:g(R.raw.L),rpm:g(R.raw.RP),b:g(R.raw.B),s:g(R.raw.S)}}
function driveView(R,t,mode){const tp=TPL[R.ti],c=rpSample(R,t),pos=posAt(tp,c.s),h=headOn(tp,c.s),rot=-90-h*180/Math.PI;
 const ppm=Math.max(0.16,Math.min(0.9,0.9-c.v*0.0075)),ra=rot*Math.PI/180,co=Math.cos(ra),si=Math.sin(ra);
 const toS=q=>{const dx=(q[0]-pos[0])*ppm,dy=(q[1]-pos[1])*ppm;return[534+dx*co-dy*si,392+dx*si+dy*co]};
 const lim=760/ppm,vb=[pos[0]-lim,pos[1]-lim,pos[0]+lim,pos[1]+lim],near=q=>Math.abs(q[0]-pos[0])<lim&&Math.abs(q[1]-pos[1])<lim;
 let s=`<rect width="800" height="480" fill="#0a0c0f"/><g clip-path="url(#mapclip)"><rect x="268" y="0" width="532" height="480" fill="#141920"/>`+mapLayer(toS,vb,ppm);
 const done=[],ahead=[];tp.P.forEach((q,i)=>{(tp.cum[i]<=c.s?done:ahead).push(q)});done.push(pos);ahead.unshift(pos);
 const line=arr=>{let d='',run=false;for(let i=0;i<arr.length;i++){const k=near(arr[i])||(i>0&&near(arr[i-1]))||(i<arr.length-1&&near(arr[i+1]));if(k){const q=toS(arr[i]);d+=(run?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);run=true}else run=false}return d};
 const dD=line(done),dA=line(ahead);
 s+=`<path d="${dD}" fill="none" stroke="#5b6577" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${dA}" fill="none" stroke="#38a3ff" stroke-opacity="0.25" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${dA}" fill="none" stroke="#38a3ff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${dA}" fill="none" stroke="#bfe3ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
 const stopIdx=new Set(R.stops.map(q=>q.li));
 tp.lights.forEach(l=>{const q=posAt(tp,l.pos);if(!near(q))return;const p=toS(q);s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${stopIdx.has(l.id)?6:4}" fill="${stopIdx.has(l.id)?'#ff4d5e':'#8a94a1'}" stroke="#0a0c0f" stroke-width="1.5"/>`});
 if(mode=='replay'&&st.rp.focus!=null&&tp.lights[st.rp.focus]){const q=posAt(tp,tp.lights[st.rp.focus].pos);if(near(q)){const p=toS(q);s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="17" fill="none" stroke="#ffb43a" stroke-width="3"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="25" fill="none" stroke="#ffb43a" stroke-opacity="0.4" stroke-width="2"/>`}}
 const cur=R.stops.find(q=>t>=q.t&&t<q.t+q.w);
 if(cur&&tp.lights[cur.li]){const p=toS(posAt(tp,tp.lights[cur.li].pos)),rem=Math.ceil(cur.t+cur.w-t);s+=`<rect x="${(p[0]+18).toFixed(1)}" y="${(p[1]-54).toFixed(1)}" width="100" height="42" rx="10" fill="#0a0c0f" stroke="#ff4d5e" stroke-width="2"/><circle cx="${(p[0]+40).toFixed(1)}" cy="${(p[1]-33).toFixed(1)}" r="10" fill="#ff4d5e"/>${T((p[0]+110).toFixed(1),(p[1]-22).toFixed(1),rem+'s','fill="#fff" font-size="28" text-anchor="end"')}`}
 s+=`<rect x="268" y="0" width="532" height="480" fill="url(#vign)"/><circle cx="534" cy="392" r="26" fill="#38a3ff" fill-opacity="0.18"/><path d="M534 370 L553 412 L534 401 L515 412 Z" fill="#fff"/>`+loadingNote(560,250)+`</g>`;
 s+=gauges(c.v,c.rpm*1000);
 let nt=null;
 if(tp.mv){const m=tp.mv.find(x=>x[0]>c.s+3);if(m)nt={pos:m[0],k:Math.abs(m[1])<40?'s':m[1]>0?'r':'l',nm:m[2]}}
 else{const g=tp.turns.find(x=>x.pos>c.s+5&&Math.abs(x.ang)>0.5);if(g)nt={pos:g.pos,k:g.ang>0?'l':'r',nm:streetAt(tp,g.pos+25)}}
 s+=nt&&nt.pos<tp.d-30?turnCard(nt.k,nt.pos-c.s,nt.nm||(nt.k=='l'?'links':nt.k=='r'?'rechts':'geradeaus')):turnCard('f',tp.d-c.s,'Ziel');
 const street=streetAt(tp,c.s);if(street&&!(mode=='replay'&&!st.rp.play&&t>=R.dur-1.01)){const sw2=Math.min(300,short(street,28).length*9.5+28);s+=`<rect x="${(534-sw2/2).toFixed(1)}" y="328" width="${sw2.toFixed(1)}" height="30" rx="15" fill="#0a0c0f" fill-opacity="0.75"/>`+T(534,349,esc(short(street,28)),'fill="#c3cad3" font-size="17" text-anchor="middle"')}
 if(mode=='replay'){const prog=t/(R.dur),tx=456,tw=316,ended=!st.rp.play&&t>=R.dur-1.01;
  s+=`<g data-a="back" style="cursor:pointer"><rect x="278" y="178" width="${backLabel().length*11+52}" height="44" rx="22" fill="#fff"/><path d="M300 190 L290 200 L300 210" fill="none" stroke="#0a0c0f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${T(310,207,backLabel(),'fill="#0a0c0f" font-size="20" font-weight="500"')}</g>`;
  s+=`<rect x="278" y="232" width="${(R.src=='gpx'?'GPS-Fahrt · ':'Wiedergabe · ').length*8.4+dayLabel(R.date).replace(/ \d\d:\d\d$/,'').length*8.4+24}" height="28" rx="14" fill="#0a0c0f" fill-opacity="0.7"/>`+T(290,252,(R.src=='gpx'?'GPS-Fahrt · ':'Wiedergabe · ')+dayLabel(R.date).replace(/ \d\d:\d\d$/,''),'fill="#ffb43a" font-size="16"');
  s+=`<rect x="278" y="410" width="512" height="64" rx="32" fill="url(#glass)" stroke="#fff" stroke-opacity="0.14"/>`;
  s+=`<g data-a="back" style="cursor:pointer"><circle cx="310" cy="442" r="25" fill="#1a1e24"/><path d="M315 430 L303 442 L315 454" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  s+=`<g data-a="rp:play" style="cursor:pointer"><circle cx="366" cy="442" r="25" fill="#fff"/>${st.rp.play?'<rect x="357" y="431" width="6" height="22" rx="1.5" fill="#0a0c0f"/><rect x="369" y="431" width="6" height="22" rx="1.5" fill="#0a0c0f"/>':ended?'<path d="M376 436 A11 11 0 1 0 377 446" fill="none" stroke="#0a0c0f" stroke-width="3.5" stroke-linecap="round"/><path d="M372 430 L378 437 L370 440 Z" fill="#0a0c0f"/>':'<path d="M359 430 L379 442 L359 454 Z" fill="#0a0c0f"/>'}</g>`;
  s+=`<g data-a="rp:spd" style="cursor:pointer"><rect x="398" y="424" width="50" height="36" rx="18" fill="#1a1e24"/>${T(423,448,st.rp.speed+'×','fill="#ffb43a" font-size="18" text-anchor="middle"')}</g>`;
  s+=`<g data-a="seek" style="cursor:pointer"><rect x="${tx-6}" y="418" width="${tw+12}" height="48" fill="transparent"/><rect x="${tx}" y="439" width="${tw}" height="7" rx="3.5" fill="#1d2127"/><rect x="${tx}" y="439" width="${(tw*prog).toFixed(1)}" height="7" rx="3.5" fill="#38a3ff"/>`;
  R.stops.forEach((q,k)=>s+=`<rect x="${(tx+q.t/R.dur*tw-1).toFixed(1)}" y="434" width="3" height="17" rx="1" fill="${q.li===st.rp.focus?'#ffb43a':'#ff4d5e'}"/>`);
  s+=`<circle cx="${(tx+tw*prog).toFixed(1)}" cy="442.5" r="10" fill="#fff"/></g>`;
  s+=`<rect x="566" y="374" width="222" height="28" rx="14" fill="#0a0c0f" fill-opacity="0.7"/>`+T(778,394,`${tS(t)} / ${tS(R.dur)} · ${f(c.s/1000,1)} km`,'fill="#c3cad3" font-size="18" text-anchor="end"');
  const fs=st.rp.focus!=null?R.stops.find(q=>q.li===st.rp.focus):null;
  if(fs&&!ended&&t>fs.t+fs.w+12)s+=`<g data-a="back" style="cursor:pointer"><rect x="380" y="290" width="308" height="44" rx="22" fill="#0a0c0f" fill-opacity="0.88" stroke="#ffb43a" stroke-opacity="0.8"/>${T(534,318,'Halt vorbei · zurück zur '+backLabel(),'fill="#ffb43a" font-size="18" text-anchor="middle"')}</g>`;
  if(ended)s+=`<rect x="446" y="240" width="300" height="132" rx="20" fill="#0a0c0f" fill-opacity="0.94" stroke="#fff" stroke-opacity="0.18"/>${T(596,276,'Wiedergabe beendet','fill="#fff" font-size="22" font-weight="500" text-anchor="middle"')}<g data-a="rp:again" style="cursor:pointer"><rect x="462" y="298" width="130" height="52" rx="26" fill="#1a1e24" stroke="#fff" stroke-opacity="0.2"/>${T(527,331,'Nochmal','fill="#fff" font-size="20" text-anchor="middle"')}</g><g data-a="back" style="cursor:pointer"><rect x="602" y="298" width="130" height="52" rx="26" fill="#fff"/>${T(667,331,'Zurück','fill="#0a0c0f" font-size="20" font-weight="500" text-anchor="middle"')}</g>`}
 else{const rest=tp.d-c.s,eta=new Date(Date.now()+(R.dur-t)/(st.mult||1)*1000);
  s+=`<rect x="566" y="430" width="220" height="38" rx="19" fill="url(#glass)" stroke="#fff" stroke-opacity="0.12"/>${T(772,457,`an ${eta.toTimeString().slice(0,5)} · ${f(rest/1000,1)} km`,'fill="#c3cad3" font-size="22" text-anchor="end"')}`;
  if(c.v<1)s+=`<g data-a="go:home" style="cursor:pointer"><rect x="280" y="174" width="120" height="44" rx="22" fill="#fff"/>${T(340,204,'Stand','fill="#0a0c0f" font-size="24" font-weight="500" text-anchor="middle"')}</g>`}
 const N=60,lh=[],gh=[];for(let k=N-1;k>=0;k--){const tt=t-k;if(tt<0){lh.push(0);gh.push(0)}else{const q=rpSample(R,tt);lh.push(q.l);gh.push(q.a)}}
 const eng=R.src!='sim'?NaN:20+66*(1-Math.exp(-t/300));
 s+=leftPanel({lean:c.l,g:c.a,lh,gh,bat:c.b,air:R.air,eng,tank:mode=='live'?String(Math.round(st.fuel/0.046)):f(R.fuel*c.s/Math.max(1,R.d),1),low:mode=='live'&&lowFuel()});
 return s}
function pageReplay(){return driveView(RIDES[st.rp.id],st.rp.t,'replay')}
function pageDrive(){if(st.live)return driveView(st.live.ride,st.live.t,'live');return liveView();
 const tp=TPL[st.routeSel]||TPL[0],R={ti:TPL.indexOf(tp),dur:1,stops:[],passes:[],raw:{V:[0],A:[0],L:[0],RP:[1.1],B:[12.7],S:[0]},src:'sim',air:2,fuel:0,d:tp.d,date:NOW};
 return driveView(R,0,'live')+`<rect x="280" y="236" width="240" height="44" rx="22" fill="#0a0c0f" fill-opacity="0.8"/>`+T(400,264,'Fahrt im Pult starten','fill="#c3cad3" font-size="18" text-anchor="middle"')}

// ---------- Echte Fahrten: GPX vom Handy ----------
function loadSignals(arr){arr.forEach(a=>{const o={id:a[0],lon:a[1]/1e5,lat:a[2]/1e5,name:a[3],j:a[4],ped:!!a[5]};const p=pj([o.lon,o.lat]);o.x=p[0];o.y=p[1];SIGIDX.byId[o.id]=o;SIGIDX.list.push(o);const k=Math.floor(o.x/100)+','+Math.floor(o.y/100);(SIGIDX.grid[k]=SIGIDX.grid[k]||[]).push(o)})}
function nearSignals(x,y,r){const out=[],cx=Math.floor(x/100),cy=Math.floor(y/100);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)(SIGIDX.grid[(cx+i)+','+(cy+j)]||[]).forEach(o=>{const d=Math.hypot(o.x-x,o.y-y);if(d<=r)out.push([d,o])});return out.sort((a,b)=>a[0]-b[0])}
function parseGPX(text){const doc=new DOMParser().parseFromString(text,'application/xml');const pts=[];const els=doc.getElementsByTagName('trkpt');
 for(let i=0;i<els.length;i++){const e=els[i],tm=e.getElementsByTagName('time')[0];const p={lat:+e.getAttribute('lat'),lon:+e.getAttribute('lon'),t:tm?Date.parse(tm.textContent)/1000:NaN};if(isFinite(p.lat)&&isFinite(p.lon)&&isFinite(p.t))pts.push(p)}
 pts.sort((a,b)=>a.t-b.t);return pts}
function rideFromTrack(name,pts,src='gpx'){if(pts.length<20)throw new Error('Zu wenige Punkte mit Zeitstempel');if(!SIGIDX.list.length)throw new Error('Ampeldaten noch nicht geladen');
 const t0=pts[0].t,T1=pts[pts.length-1].t,n=Math.floor(T1-t0)+1;if(n<30)throw new Error('Aufzeichnung kürzer als 30 s');
 const hasV=pts.some(p=>p.v!=null),hasL=pts.some(p=>p.l!=null),Vr=[],Lr=[],Gr=[];
 const lon=[],lat=[];let j=0;for(let k=0;k<n;k++){const tt=t0+k;while(j<pts.length-2&&pts[j+1].t<tt)j++;const a=pts[j],b=pts[Math.min(pts.length-1,j+1)],u=b.t>a.t?Math.max(0,Math.min(1,(tt-a.t)/(b.t-a.t))):0;lon.push(a.lon+(b.lon-a.lon)*u);lat.push(a.lat+(b.lat-a.lat)*u);
  if(hasV){const ip=(x,y)=>(x==null?0:x)+((y==null?0:y)-(x==null?0:x))*u;Vr.push(ip(a.v,b.v));Lr.push(ip(a.l,b.l));Gr.push(ip(a.g,b.g))}}
 const P0=lon.map((x,k)=>pj([x,lat[k]]));
 // GPS-Rauschen glätten (gleitender Mittelwert über 5 s)
 const P=P0.map((p,k)=>{let x=0,y=0,c=0;for(let q=Math.max(0,k-2);q<=Math.min(n-1,k+2);q++){x+=P0[q][0];y+=P0[q][1];c++}return[x/c,y/c]});
 for(let k=0;k<n;k++){lon[k]=O0[0]+P[k][0]/KX;lat[k]=O0[1]-P[k][1]/KY}
 const v=hasV?Vr.map(x=>Math.max(0,x)):P.map((p,k)=>{const a=P[Math.max(0,k-2)],b=P[Math.min(n-1,k+2)];return Math.hypot(b[0]-a[0],b[1]-a[1])/Math.max(1,Math.min(n-1,k+2)-Math.max(0,k-2))});
 const S=[0];for(let q=1;q<n;q++)S.push(S[q-1]+(v[q]<0.6?0:Math.hypot(P[q][0]-P[q-1][0],P[q][1]-P[q-1][1])));const D=S[n-1];
 const head=k=>{const a=P[Math.max(0,k-4)],b=P[Math.min(n-1,k+4)];return Math.atan2(b[1]-a[1],b[0]-a[0])};
 const A=hasV?Gr:v.map((x,k)=>k?(x-v[k-1])/9.81:0),LN0=v.map((x,k)=>{if(x<3||k<3||k>n-4)return 0;let dh=head(k+1)-head(k-1);while(dh>Math.PI)dh-=2*Math.PI;while(dh<-Math.PI)dh+=2*Math.PI;const yaw=dh/2;return Math.max(-45,Math.min(45,-Math.atan(x*yaw/9.81)*180/Math.PI))}).map((x,k,a)=>{let s=0,c=0;for(let q=Math.max(0,k-2);q<=Math.min(a.length-1,k+2);q++){s+=a[q];c++}return s/c});
 const LN=hasL?Lr:LN0;
 // Ampeln entlang der Spur: Halt oder Durchfahrt
 const ll=lon.map((x,k)=>[x,lat[k]]);
 const tp=mkTpl((src=='gpx'?'GPX: ':'')+name,ll,S.slice(),null,null,[],0);
 const lights=[],stops=[],passes=[],seen={};
 // Halts finden
 let k=0;while(k<n){if(v[k]<1.1){let e=k;while(e<n&&v[e]<1.1)e++;if(e-k>=3&&k>0&&e<n){const p=P[k],brg=(Math.atan2(P[k][0]-P[Math.max(0,k-6)][0],-(P[k][1]-P[Math.max(0,k-6)][1]))*180/Math.PI+360)%360;const near=nearSignals(p[0],p[1],35)[0];
    if(near){const o=near[1],dk=dir8(brg),key=o.id+'-'+dk;let li=seen[key];if(li===undefined){li=lights.length;seen[key]=li;lights.push({id:li,pos:S[k],nid:o.id,brg,dk,key,ll:[o.lon,o.lat],name:o.name,ped:o.ped})}
     stops.push({t:k,w:e-k,li,key,arr:t0+k,green:t0+e})}}k=e}else k++}
 // Durchfahrten bei Grün
 for(let q=0;q<n;q+=1){if(v[q]<3)continue;nearSignals(P[q][0],P[q][1],12).forEach(([d,o])=>{const brg=(Math.atan2(P[Math.min(n-1,q+3)][0]-P[Math.max(0,q-3)][0],-(P[Math.min(n-1,q+3)][1]-P[Math.max(0,q-3)][1]))*180/Math.PI+360)%360,dk=dir8(brg),key=o.id+'-'+dk;
   if(stops.some(s=>(s.key==key||(SIGIDX.byId[s.key.split('-')[0]]||{}).j==o.j)&&Math.abs(s.t-q)<60)||passes.some(p=>(p.key==key||p.j==o.j)&&Math.abs(p.t-q)<60))return;let li=seen[key];if(li===undefined){li=lights.length;seen[key]=li;lights.push({id:li,pos:S[q],nid:o.id,brg,dk,key,ll:[o.lon,o.lat],name:o.name,ped:o.ped})}passes.push({li,key,j:o.j,time:t0+q,t:q})})}
 tp.lights=lights;TPL.push(tp);
 const r={ti:TPL.length-1,n:(src=='gpx'?'GPX: ':'')+name,d:Math.round(D),date:new Date(t0*1000),rush:false,src};
 Object.assign(r,finishRide({passes,stops,air:NaN,fuelK:4.6},{V:v.map(x=>x*3.6),A,L:LN,RP:null,B:null,S},D));return r}
function addGPX(name,text,save){return addTrack(name,parseGPX(text),save)}
function addTrack(name,pts,save){const r=rideFromTrack(name,pts);RIDES.push(r);RIDES.sort((a,b)=>b.date-a.date);RIDES.forEach((x,i)=>x.id=i);rebuildLearning();
 if(save){try{const k='vb_gpx',a=JSON.parse(localStorage.getItem(k)||'[]');a.push({name,pts:pts.map(p=>[Math.round(p.lon*1e5),Math.round(p.lat*1e5),p.t])});localStorage.setItem(k,JSON.stringify(a))}catch(_){}}
 return r}

function pageVehicle(){let s=`<rect width="800" height="480" fill="url(#bg)"/>${back('Fahrzeug')}<circle cx="660" cy="27" r="6" fill="${lowFuel()?'#ffb43a':'#3ee08f'}"/>${T(784,36,lowFuel()?'Reserve!':'alles OK',`fill="${lowFuel()?'#ffb43a':'#3ee08f'}" font-size="24" text-anchor="end"`)}`;
 s+=card(16,64,376,206)+T(36,98,'Tank','fill="#fff" font-size="26" font-weight="500"')+T(372,98,'geschätzt','fill="#8a94a1" font-size="24" text-anchor="end"');
 s+=T(36,148,f(st.fuel,1)+' l','fill="#fff" font-size="48" font-weight="500"')+T(36+f(st.fuel,1).length*27+34,148,'±'+f(st.sd,1)+' l','fill="#8a94a1" font-size="24"')+T(372,148,'7 Tankf.','fill="#8a94a1" font-size="20" text-anchor="end"')+fuelBar(36,162,336,22);
 s+=T(36,214,range(),'fill="#c3cad3" font-size="22"')+T(372,214,'Ø 4,6 l/100 km','fill="#8a94a1" font-size="20" text-anchor="end"');
 s+=`<g data-a="full" style="cursor:pointer"><rect x="32" y="226" width="164" height="36" rx="18" fill="#fff"/>${T(114,252,'Voll getankt','fill="#0a0c0f" font-size="24" text-anchor="middle"')}</g><g data-a="reserve" style="cursor:pointer"><rect x="206" y="226" width="166" height="36" rx="18" fill="#1a1e24" stroke="#ffb43a" stroke-opacity="0.7"/>${T(289,252,'Auf Reserve','fill="#ffb43a" font-size="24" text-anchor="middle"')}</g>`;
 s+=card(16,282,376,186)+T(36,316,'Batterie','fill="#fff" font-size="26" font-weight="500"')+T(372,316,'Demo · ESP32','fill="#8a94a1" font-size="20" text-anchor="end"')+T(36,360,'12,7 V','fill="#fff" font-size="40" font-weight="500"')+T(372,360,'lädt mit 14,2 V','fill="#c3cad3" font-size="24" text-anchor="end"');
 [34,36,32,35,30,34,36].forEach((h,i)=>s+=`<rect x="${44+i*48}" y="${438-h}" width="30" height="${h}" rx="6" fill="#3ee08f" opacity="${i==6?1:0.5}"/>`);
 s+=`<line x1="36" y1="438" x2="372" y2="438" stroke="#2a3038" stroke-width="1.5"/>`+T(36,462,'Ruhespannung 7 Tage','fill="#8a94a1" font-size="24"');
 s+=card(404,64,380,106)+T(424,98,'Motor','fill="#fff" font-size="26" font-weight="500"')+T(764,98,'Demo · ESP32','fill="#8a94a1" font-size="20" text-anchor="end"')+`<line x1="432" y1="118" x2="432" y2="140" stroke="#38a3ff" stroke-width="4" stroke-linecap="round"/><circle cx="432" cy="146" r="7" fill="#38a3ff"/>`+T(452,152,st.drive?'86°':'24°','fill="#fff" font-size="36" font-weight="500"')+T(600,134,'max heute','fill="#8a94a1" font-size="24"')+T(764,134,'92°','fill="#fff" font-size="24" text-anchor="end"')+T(600,160,'Stunden','fill="#8a94a1" font-size="24"')+T(764,160,'38 h','fill="#fff" font-size="24" text-anchor="end"');
 s+=card(404,182,380,176)+T(424,216,'Service','fill="#fff" font-size="26" font-weight="500"');
 [['Ölwechsel','1.840 km',215,'#3ee08f'],['Kette schmieren','320 km',300,'#ffb43a'],['HU / TÜV','04/2027',0,'']].forEach((r,i)=>{const y=252+i*44;s+=T(424,y,r[0],'fill="#c3cad3" font-size="24"')+T(764,y,r[1],`fill="${r[3]=='#ffb43a'?'#ffb43a':'#fff'}" font-size="24" text-anchor="end"`);if(r[2])s+=`<rect x="424" y="${y+10}" width="340" height="6" rx="3" fill="#1d2127"/><rect x="424" y="${y+10}" width="${r[2]}" height="6" rx="3" fill="${r[3]}"/>`});
 s+=card(404,370,380,98,'go:sensoren')+T(424,402,'Sensoren','fill="#fff" font-size="26" font-weight="500"')+T(764,402,'Handy '+((SENS.gps=='fix')+(SENS.mot=='an'))+'/2 · ESP32 fehlt','fill="#8a94a1" font-size="19" text-anchor="end"');
 [['GPS',424,SENS.gps=='fix'],['Lage',488,SENS.mot=='an'],['Klima',556,false],['Motor',630,false],['U/min',706,false]].forEach(a=>s+=`<circle cx="${a[1]+6}" cy="444" r="5" fill="${a[2]?'#3ee08f':'#3a414b'}"/>`+T(a[1]+16,451,a[0],`fill="${a[2]?'#c3cad3':'#5a626d'}" font-size="19"`));
 return s}

function pageControl(){let s=`<rect width="800" height="480" fill="url(#bg)"/>${back('Steuerung')}${T(784,36,'Batterie 12,7 V','fill="#8a94a1" font-size="24" text-anchor="end"')}`;
 const g=st.grip;s+=`<rect x="16" y="64" width="376" height="140" rx="20" fill="${g?'url(#amberOn)':'url(#glass)'}" stroke="${g?'#ffb43a':'#fff'}" stroke-opacity="${g?0.8:0.1}"/><path d="M42 132 Q50 116 42 104 Q34 92 42 80 M60 132 Q68 116 60 104 Q52 92 60 80" fill="none" stroke="${g?'#ffb43a':'#5a626d'}" stroke-width="3.5" stroke-linecap="round"/>${T(92,100,'Griffheizung','fill="#fff" font-size="28" font-weight="500"')}${T(92,132,g?(st.drive?'an · Fahrt':'an · noch '+Math.ceil(st.gripT/60)+' min'):'aus',`fill="${g?'#ffb43a':'#8a94a1'}" font-size="24"`)}${sw(300,80,g,'grip')}<rect x="36" y="166" width="336" height="8" rx="4" fill="#1d2127"/>${g&&!st.drive?`<rect x="36" y="166" width="${336*st.gripT/600}" height="8" rx="4" fill="#ffb43a"/>`:''}${T(36,196,'im Stand max. 10 min','fill="#8a94a1" font-size="24"')}`;
 const on=st.ign,op=st.cover;
 s+=`<rect x="404" y="64" width="380" height="140" rx="20" fill="url(#glass)" stroke="${on?'#ffb43a':'#fff'}" stroke-opacity="${on?0.8:0.1}"/>${on?'<ellipse cx="466" cy="134" rx="70" ry="70" fill="url(#glow)"/>':''}<rect x="420" y="74" width="92" height="120" rx="10" fill="url(#haz)"/><rect x="428" y="82" width="76" height="104" rx="7" fill="#15181c"/>${T(494,108,'AN','fill="#8a94a1" font-size="13" text-anchor="middle"')}${T(494,178,'AUS','fill="#8a94a1" font-size="13" text-anchor="middle"')}<circle cx="466" cy="140" r="15" fill="url(#chrome)"/><circle cx="466" cy="140" r="9" fill="#2a2e35"/>`;
 s+=`<g data-a="lever" style="cursor:pointer"><rect x="440" y="96" width="52" height="88" fill="transparent"/><g transform="rotate(${on?180:0} 466 140)"><rect x="462" y="140" width="8" height="30" rx="4" fill="url(#chromeH)"/><circle cx="466" cy="172" r="7" fill="url(#chrome)"/></g></g><rect x="430" y="82" width="72" height="8" rx="4" fill="url(#chrome)"/>`;
 s+=`<g data-a="cover" style="cursor:pointer"><g transform="translate(466 86) scale(1 ${op?-0.3:1}) translate(-466 -86)"><rect x="431" y="86" width="70" height="98" rx="11" fill="url(#red)" fill-opacity="0.93" stroke="#ff8a8f" stroke-opacity="0.6"/><rect x="438" y="94" width="10" height="80" rx="5" fill="#fff" fill-opacity="0.18"/><rect x="446" y="168" width="40" height="9" rx="4" fill="#8e1118"/></g></g>`;
 s+=T(530,102,'Zündung','fill="#fff" font-size="28" font-weight="500"')+T(530,136,on?'AN · '+Math.ceil(st.ignT/60)+' min':op?'Kappe offen':'gesichert',`fill="${on?'#ffb43a':op?'#ff8a8f':'#8a94a1'}" font-size="24"`)+T(530,166,on?'aus, wenn Motor läuft':op?'Hebel antippen':'Kappe antippen','fill="#8a94a1" font-size="20"')+T(530,190,on?'– Schlüssel nutzen':'','fill="#8a94a1" font-size="20"');
 const lOk=st.ign;s+=card(16,216,376,140)+`<circle cx="50" cy="270" r="14" fill="none" stroke="${st.light?'#ffb43a':'#5a626d'}" stroke-width="3.5"/><path d="M70 258 L84 252 M70 270 L86 270 M70 282 L84 288" stroke="${st.light?'#ffb43a':'#5a626d'}" stroke-width="3.5" stroke-linecap="round"/>${T(100,262,'Zusatzlicht',`fill="${lOk?'#fff':'#c3cad3'}" font-size="28" font-weight="500"`)}${T(100,294,lOk?(st.light?'an':'aus'):'nur mit Zündung','fill="#8a94a1" font-size="24"')}${sw(300,240,st.light,'lamp',!lOk)}${T(36,338,lOk?'Zündung ist an':'aus · Zündung ist aus','fill="#8a94a1" font-size="24"')}`;
 s+=card(404,216,380,140)+`<rect x="428" y="252" width="26" height="30" rx="5" fill="none" stroke="#c3cad3" stroke-width="3.5"/><path d="M435 252 V243 M447 252 V243" stroke="#c3cad3" stroke-width="3.5" stroke-linecap="round"/>${T(476,262,'Reserve','fill="#fff" font-size="28" font-weight="500"')}${T(476,294,st.res?'an':'aus','fill="#8a94a1" font-size="24"')}${sw(692,240,st.res,'res')}${T(424,338,'frei belegbar, z. B. USB','fill="#8a94a1" font-size="24"')}`;
 const bx=36+336*(st.bright-20)/80;
 s+=card(16,368,376,100)+T(36,411,'Helligkeit','fill="#fff" font-size="26" font-weight="500"')+T(372,411,st.bright+' %','fill="#c3cad3" font-size="24" text-anchor="end"')+`<g data-a="bright" style="cursor:pointer"><rect x="28" y="424" width="352" height="36" fill="transparent"/><rect x="36" y="438" width="336" height="8" rx="4" fill="#1d2127"/><rect x="36" y="438" width="${bx-36}" height="8" rx="4" fill="#fff"/><circle cx="${bx}" cy="442" r="12" fill="#fff"/></g>`;
 s+=card(404,368,380,100)+T(424,402,'Kalibrieren','fill="#fff" font-size="26" font-weight="500"')+`<g data-a="cal:Neigung" style="cursor:pointer"><rect x="420" y="418" width="170" height="38" rx="19" fill="#1a1e24" stroke="#fff" stroke-opacity="0.15"/>${T(505,444,'Neigung','fill="#c3cad3" font-size="24" text-anchor="middle"')}</g><g data-a="cal:Motor" style="cursor:pointer"><rect x="598" y="418" width="170" height="38" rx="19" fill="#1a1e24" stroke="#fff" stroke-opacity="0.15"/>${T(683,444,'Motor-Erk.','fill="#c3cad3" font-size="24" text-anchor="middle"')}</g>`;
 return s}

// ---------- Navigation mit Verlauf ----------
const PN={sensoren:'Sensoren',home:'Start',fahrten:'Fahrten',ampeln:'Ampel-Lernen',lrides:'Ampel-Fahrten',karte:'Karte',fahrzeug:'Fahrzeug',steuerung:'Steuerung',drive:'Fahransicht',replay:'Wiedergabe'};
function nav(p){if(p==st.page)return;MG.pts.clear();MG.tf=MG.tf0=null;if(st.page=='replay')st.rp.play=false;st.hist.push(st.page);if(st.hist.length>40)st.hist.shift();st.page=p}
function goBack(){MG.pts.clear();MG.tf=MG.tf0=null;if(st.page=='replay')st.rp.play=false;let p=st.hist.pop();while(p==st.page&&st.hist.length)p=st.hist.pop();st.page=p||'home'}
const backLabel=()=>{const p=st.hist[st.hist.length-1]||'home';return p=='lrides'?'Ampel':p=='ampeln'?'Ampeln':PN[p]||'Zurück'};

// ---------- Interaktive Karte (Ziehen, Zoomen, Ampeln antippen) ----------
const ZMIN=0.012,ZMAX=6;
function fitView(pts,pad=1.18){let a=1e12,b=1e12,c=-1e12,d=-1e12;pts.forEach(p=>{a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])});
 const w=Math.max(120,c-a),h=Math.max(80,d-b);return{cx:(a+c)/2,cy:(b+d)/2,ppm:Math.max(ZMIN,Math.min(2.5,Math.min(800/(w*pad),(480-80)/(h*pad))))}}
function openMapRide(R){const tp=TPL[R.ti];st.map={R,...fitView(tp.P),sel:null,light:null};nav('karte')}
function openMapLight(E){const x=E.log[0],R=x?x.ride:null,p=pj(E.ll);st.map={R,cx:p[0],cy:p[1],ppm:1.1,sel:null,light:E};
 if(R){const tp=TPL[R.ti];const k=R.stops.findIndex(q=>tp.lights[q.li]&&tp.lights[q.li].key==E.key);if(k>=0)st.map.sel={type:'s',k};else{const j=R.passes.findIndex(q=>q.key==E.key);if(j>=0)st.map.sel={type:'p',k:j}}}
 nav('karte')}
const mT=p=>[400+(p[0]-st.map.cx)*st.map.ppm,240+(p[1]-st.map.cy)*st.map.ppm];
function mapMarkers(){const M=st.map,R=M.R;if(!R)return '';const tp=TPL[R.ti],z=M.ppm;let s='';
 // Route
 const m=900/z,vb=[M.cx-m,M.cy-m,M.cx+m,M.cy+m],inn=p=>p[0]>vb[0]&&p[0]<vb[2]&&p[1]>vb[1]&&p[1]<vb[3];
 let d='',run=false,lx=1e9,ly=1e9;tp.P.forEach((p,i)=>{const k=inn(p)||(i>0&&inn(tp.P[i-1]))||(i<tp.P.length-1&&inn(tp.P[i+1]));if(!k){run=false;return}const q=mT(p);if(run&&Math.abs(q[0]-lx)<1.2&&Math.abs(q[1]-ly)<1.2&&i<tp.P.length-1)return;d+=(run?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);lx=q[0];ly=q[1];run=true});
 const w=Math.max(3,Math.min(9,z*7));
 s+=`<path d="${d}" fill="none" stroke="#38a3ff" stroke-opacity="0.25" stroke-width="${(w*3).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#38a3ff" stroke-width="${w.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
 // Fahrtrichtungspfeile auf der Route
 if(z>0.05){const stepM=Math.max(150,140/z);for(let q=stepM/2;q<tp.d;q+=stepM){const p=posAt(tp,q);if(!inn(p))continue;const a=headOn(tp,q)*180/Math.PI,o=mT(p);s+=`<path transform="translate(${o[0].toFixed(1)} ${o[1].toFixed(1)}) rotate(${a.toFixed(0)})" d="M-4 -4 L3 0 L-4 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`}}
 const s0=mT(tp.P[0]),e0=mT(tp.P[tp.P.length-1]);
 s+=`<circle cx="${e0[0].toFixed(1)}" cy="${e0[1].toFixed(1)}" r="8" fill="#3ee08f" stroke="#0a0c0f" stroke-width="2"/><circle cx="${s0[0].toFixed(1)}" cy="${s0[1].toFixed(1)}" r="8" fill="#fff" stroke="#0a0c0f" stroke-width="2"/>`;
 // grüne Durchfahrten
 if(z>0.04)R.passes.forEach((q,k)=>{const l=tp.lights[q.li];if(!l||!isFinite(l.ll[0]))return;const p=pj(l.ll);if(!inn(p))return;const o=mT(p),on=M.sel&&M.sel.type=='p'&&M.sel.k==k;s+=`<g data-a="msel:p:${k}" style="cursor:pointer"><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="16" fill="transparent"/><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${on?8:5}" fill="#3ee08f" stroke="#0a0c0f" stroke-width="1.5"/></g>`});
 // rote Halts
 R.stops.forEach((q,k)=>{const l=tp.lights[q.li];if(!l||!isFinite(l.ll[0]))return;const p=pj(l.ll);if(!inn(p))return;const o=mT(p),on=M.sel&&M.sel.type=='s'&&M.sel.k==k;
  s+=`<g data-a="msel:s:${k}" style="cursor:pointer"><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="18" fill="transparent"/><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${on?10:7}" fill="#ff4d5e" stroke="${on?'#fff':'#0a0c0f'}" stroke-width="2"/>`;
  if(z>0.18||on)s+=`<rect x="${(o[0]+10).toFixed(1)}" y="${(o[1]-30).toFixed(1)}" width="${String(q.w).length*11+24}" height="24" rx="8" fill="#0a0c0f" fill-opacity="0.85"/>`+T((o[0]+22).toFixed(1),(o[1]-12).toFixed(1),q.w+' s','fill="#fff" font-size="17"');
  s+=`</g>`});
 return s}
function lightAhead(E){if(!E||!isFinite(E.ll[0]))return '';const o=mT(pj(E.ll));return `<g transform="translate(${o[0].toFixed(1)} ${o[1].toFixed(1)}) rotate(${E.dk*45})"><path d="M0 -46 L11 -28 L4 -28 L4 -16 L-4 -16 L-4 -28 L-11 -28 Z" fill="#ffb43a" stroke="#0a0c0f" stroke-width="1.5"/></g><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="15" fill="none" stroke="#ffb43a" stroke-width="3"/>`}
function selInfo(){const M=st.map,R=M.R;if(!M.sel||!R)return null;const tp=TPL[R.ti];
 if(M.sel.type=='s'){const q=R.stops[M.sel.k];if(!q)return null;const l=tp.lights[q.li];return{l,t:q.t,txt:`rot · ${q.w} s gewartet`,c:'#ff4d5e'}}
 const q=R.passes[M.sel.k];if(!q)return null;return{l:tp.lights[q.li],t:q.t,txt:'grün · durchgefahren',c:'#3ee08f'}}
function pageMap(){const M=st.map;if(!M)return pageHome();const z=M.ppm,m=600/z,vb=[M.cx-m,M.cy-m*0.75,M.cx+m,M.cy+m*0.75];
 let s=`<rect width="800" height="480" fill="#141920"/><g id="mv">`+mapLayer(mT,vb,z)+mapMarkers()+lightAhead(M.light)+`</g>`+(MAPD?'':T(400,250,'Karte lädt …','fill="#8a94a1" font-size="20" text-anchor="middle"'));
 // Kopf
 const bl='Zurück';s+=`<g data-a="back" style="cursor:pointer"><rect x="12" y="12" width="${bl.length*11+54}" height="48" rx="24" fill="#fff"/><path d="M36 24 L25 36 L36 48" fill="none" stroke="#0a0c0f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${T(46,43,bl,'fill="#0a0c0f" font-size="21" font-weight="500"')}</g>`;
 const R=M.R,title=M.light?short(lname(M.light),34)+' · '+DIRS[M.light.dk]:R?short(R.n,26)+' · '+dayLabel(R.date):'Karte';
 s+=`<rect x="${bl.length*11+76}" y="16" width="${Math.min(560,title.length*9.6+28)}" height="40" rx="20" fill="#0a0c0f" fill-opacity="0.82"/>`+T(bl.length*11+90,42,esc(title),'fill="#fff" font-size="18"');
 // Zoom
 const zb=(y,a,ic)=>`<g data-a="${a}" style="cursor:pointer"><rect x="728" y="${y}" width="56" height="56" rx="16" fill="#0a0c0f" fill-opacity="0.85" stroke="#fff" stroke-opacity="0.18"/>${ic}</g>`;
 s+=zb(96,'zin',`<path d="M744 124 H768 M756 112 V136" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`)+zb(160,'zout',`<path d="M744 188 H768" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`)+zb(224,'zfit',`<path d="M742 246 V238 H750 M770 238 H762 M770 238 V246 M770 258 V266 H762 M742 258 V266 H750" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
 s+=`<g transform="translate(756 310)"><circle r="20" fill="#0a0c0f" fill-opacity="0.75"/><path d="M0 -12 L7 7 L0 2 L-7 7 Z" fill="#c3cad3"/>${T(0,-22,'N','fill="#c3cad3" font-size="13" text-anchor="middle"')}</g>`;
 // Info zur gewählten Ampel
 const I=selInfo();
 if(I&&I.l){s+=`<rect x="12" y="380" width="776" height="88" rx="20" fill="#0a0c0f" fill-opacity="0.9" stroke="${I.c}" stroke-opacity="0.6"/>`+T(32,414,esc(short(lname(I.l),40)),'fill="#fff" font-size="21" font-weight="500"')+`<circle cx="38" cy="440" r="6" fill="${I.c}"/>`+T(52,447,`Richtung ${DIRS[I.l.dk]} · ${I.txt}`,'fill="#c3cad3" font-size="18"');
  s+=`<g data-a="mplay" style="cursor:pointer"><rect x="520" y="396" width="128" height="56" rx="28" fill="#fff"/><path d="M542 412 L558 424 L542 436 Z" fill="#0a0c0f"/>${T(604,432,'ab hier','fill="#0a0c0f" font-size="19" font-weight="500" text-anchor="middle"')}</g><g data-a="mlight" style="cursor:pointer"><rect x="656" y="396" width="120" height="56" rx="28" fill="#1a1e24" stroke="#fff" stroke-opacity="0.25"/>${T(716,432,'Ampel ›','fill="#fff" font-size="19" text-anchor="middle"')}</g>`}
 else{s+=`<rect x="12" y="436" width="${scaleW(z)+90}" height="32" rx="16" fill="#0a0c0f" fill-opacity="0.75"/>`+scaleBar(26,456,z);
  s+=`<rect x="${788-330}" y="436" width="330" height="32" rx="16" fill="#0a0c0f" fill-opacity="0.75"/>`+T(774,457,R?'Ampel antippen · ziehen · zoomen':'ziehen · zoomen','fill="#8a94a1" font-size="15" text-anchor="end"')}
 return s}
function scaleW(sc){const steps=[50,100,200,500,1000,2000,5000,10000,20000];let m=steps[0];for(const x of steps)if(x*sc<=110)m=x;return m*sc}
function zoomAt(f,px,py){const M=st.map,np=Math.max(ZMIN,Math.min(ZMAX,M.ppm*f));const wx=M.cx+(px-400)/M.ppm,wy=M.cy+(py-240)/M.ppm;M.ppm=np;M.cx=wx-(px-400)/np;M.cy=wy-(py-240)/np;clampMap()}
function clampMap(){const M=st.map,a=pj([13.05,52.70]),b=pj([13.80,52.33]);M.cx=Math.max(a[0],Math.min(b[0],M.cx));M.cy=Math.max(a[1],Math.min(b[1],M.cy))}

// ---------- Zeichnen nur bei Bedarf ----------
let dirty=true;const need=()=>dirty=true;
function render(){dirty=false;const pg={home:pageHome,drive:pageDrive,fahrten:pageTrips,fahrzeug:pageVehicle,steuerung:pageControl,ampeln:pageLights,lrides:pageLightRides,replay:pageReplay,karte:pageMap,sensoren:pageSensors}[st.page]||pageHome;
scr.__live=false;
 let s=DEFS+pg();
 if(st.bright<100)s+=`<rect width="800" height="480" fill="#000" opacity="${(1-st.bright/100).toFixed(2)}" pointer-events="none"/>`;
 if(st.toastT>0)s+=toastSvg();if(0)s+=`<g opacity="${Math.min(1,st.toastT*2).toFixed(2)}"><rect x="${Math.max(10,400-st.toast.length*6.5-24)}" y="404" width="${Math.min(780,st.toast.length*13+48)}" height="52" rx="26" fill="#fff"/>${T(400,438,esc(st.toast),'fill="#0a0c0f" font-size="22" text-anchor="middle"')}</g>`;
 scr.innerHTML=s;
 scr.style.touchAction=listPage()||st.page=='karte'?'none':'manipulation';
 }

// ---------- Eingabe: Tippen, Listen ziehen, Karte ziehen/zoomen ----------
const vb=e=>{const r=scr.getBoundingClientRect(),s=Math.min(r.width/800,r.height/480),ox=r.left+(r.width-800*s)/2,oy=r.top+(r.height-480*s)/2;return[(e.clientX-ox)/s,(e.clientY-oy)/s]};
const listPage=()=>['fahrten','ampeln','lrides'].includes(st.page)?st.page:null;
let drag=null,dragged=false,vel=0,downAct=null;
const MG={pts:new Map(),base:null,moved:false,lastTap:0,tf:null};
function mgBase(){const a=[...MG.pts.values()];if(!a.length){MG.base=null;return}const c=a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]:a[0];MG.base={c,d:a.length>1?Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]):0,n:a.length}}
function mgCommit(){const t=MG.tf;if(!t)return;const M=st.map;const q=[(400-t.tx)/t.s,(240-t.ty)/t.s];M.cx+= (q[0]-400)/M.ppm;M.cy+=(q[1]-240)/M.ppm;M.ppm=Math.max(ZMIN,Math.min(ZMAX,M.ppm*t.s));clampMap();MG.tf=null;render()}
function mgApply(){const g=scr.querySelector('#mv');if(g&&MG.tf)g.setAttribute('transform',`translate(${MG.tf.tx.toFixed(1)} ${MG.tf.ty.toFixed(1)}) scale(${MG.tf.s.toFixed(4)})`)}
scr.addEventListener('wheel',e=>{if(st.page=='karte'){e.preventDefault();const p=vb(e);zoomAt(Math.exp(-(e.deltaMode==1?e.deltaY*30:e.deltaY)*0.0018),p[0],p[1]);need();return}
 const p=listPage();if(!p||vb(e)[0]>300)return;e.preventDefault();vel=0;st.off[p]=(st.off[p]||0)+(e.deltaMode==1?e.deltaY*30:e.deltaY);need()},{passive:false});
scr.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('[data-a]');
 if(st.page=='karte'){const a=el?el.dataset.a:null,ui=a&&!a.startsWith('msel');if(ui&&!MG.pts.size){downAct=a;return}
  if(MG.tf)mgCommit();MG.tf0=null;MG.pts.set(e.pointerId,vb(e));if(MG.pts.size==1){MG.moved=false;downAct=a}else downAct=null;mgBase();try{scr.setPointerCapture(e.pointerId)}catch(_){}return}
 downAct=el?el.dataset.a:null;dragged=false;vel=0;const p=listPage();if(p&&vb(e)[0]<300&&vb(e)[1]>56){drag={p,y:vb(e)[1],off:st.off[p]||0,ly:vb(e)[1],lt:performance.now(),id:e.pointerId}}});
scr.addEventListener('pointermove',e=>{
 if(st.page=='karte'&&MG.pts.has(e.pointerId)){MG.pts.set(e.pointerId,vb(e));const a=[...MG.pts.values()],B=MG.base;if(!B)return;
  const c=a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]:a[0];let s=1;if(a.length>1&&B.d>10)s=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])/B.d;
  const st0=MG.tf0||{tx:0,ty:0,s:1};if(!MG.moved&&Math.hypot(c[0]-B.c[0],c[1]-B.c[1])<6&&Math.abs(s-1)<0.03)return;MG.moved=true;
  s=Math.max(ZMIN/st.map.ppm/st0.s,Math.min(ZMAX/st.map.ppm/st0.s,s));
  // Bildschirm' = s*(st0*Bildschirm) + (c - s*B.c)
  MG.tf={s:st0.s*s,tx:st0.tx*s+c[0]-s*B.c[0],ty:st0.ty*s+c[1]-s*B.c[1]};mgApply();return}
 if(!drag)return;const y=vb(e)[1],dy=y-drag.y;if(!dragged&&Math.abs(dy)>6){dragged=true;try{scr.setPointerCapture(drag.id)}catch(_){}}
 if(dragged){const now=performance.now(),dt=Math.max(1,now-drag.lt);vel=0.8*vel+0.2*(-(y-drag.ly)/dt*16);drag.ly=y;drag.lt=now;st.off[drag.p]=drag.off-dy;need()}});
function mapUp(e){if(!MG.pts.has(e.pointerId)){if(downAct){const a=downAct;downAct=null;act(a,e)}return}
 MG.pts.delete(e.pointerId);
 if(MG.pts.size){MG.tf0=MG.tf;mgBase();return}  // ein Finger bleibt: weiter verschieben
 MG.tf0=null;
 if(MG.moved){mgCommit();downAct=null;return}
 const a=downAct;downAct=null;const now=performance.now();
 if(a)act(a,e);else{if(now-MG.lastTap<320){const p=vb(e);zoomAt(2,p[0],p[1]);MG.lastTap=0;need()}else{MG.lastTap=now;if(st.map&&st.map.sel){st.map.sel=null;need()}}}}
scr.addEventListener('pointerup',e=>{if(st.page=='karte'){mapUp(e);return}
 if(drag&&!dragged)vel=0;drag=null;let a=downAct;downAct=null;if(!dragged&&!a){const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest('[data-a]');a=c?c.dataset.a:null}if(!dragged&&a)act(a,e);dragged=false});
scr.addEventListener('pointercancel',e=>{drag=null;vel=0;downAct=null;if(MG.pts.has(e.pointerId)){MG.pts.delete(e.pointerId);if(!MG.pts.size){MG.tf0=null;if(MG.moved)mgCommit()}else{MG.tf0=MG.tf;mgBase()}}});

// ---------- Tippen ----------
function act(da,e){st.fr=true;const [a,b,c]=da.split(':');const moving=(st.live&&st.live.play&&st.v>1.4)||SENS.v>2.5;
 const lock=()=>{toast(st.page=='drive'?'Während der Fahrt gesperrt – im Stand oder Pult: Pause':'Nur im Stand');need()};
 if(a=='go'){if(moving&&b!='drive')return lock();if(b=='home'){if(st.page=='replay')st.rp.play=false;st.hist=[];st.page='home'}else{if(b=='lrides')st.off.lrides=0;nav(b)}}
 else if(a=='back'){if(moving&&st.page=='drive')return lock();goBack()}
 else if(a=='ride')st.rideId=+b;
 else if(a=='flt'){st.flt=b;st.off.fahrten=0}
 else if(a=='chip')st.chip=b;
 else if(a=='light')st.lightNo=+b;
 else if(a=='replay'){if(moving)return lock();st.rp={id:+b,t:0,play:true,speed:st.rp.speed||4,focus:null};nav('replay')}
 else if(a=='lride'){if(moving)return lock();const R=RIDES[+b],E=LIGHTS[st.lightNo-1],tp=TPL[R.ti],l=E&&tp.lights.find(x=>x.key==E.key);st.rp={id:+b,t:Math.max(0,+c-15),play:true,speed:1,focus:l?l.id:null};nav('replay')}
 else if(a=='rp'){const R=RIDES[st.rp.id];if(b=='play'){if(st.rp.t>=R.dur-1.01)st.rp.t=0;st.rp.play=!st.rp.play}else if(b=='again'){st.rp.t=st.rp.focus!=null?Math.max(0,((R.stops.find(q=>q.li===st.rp.focus)||{t:15}).t)-15):0;st.rp.play=true}else{const L=[1,4,16,60],i=L.indexOf(st.rp.speed);st.rp.speed=L[(i+1)%L.length]}}
 else if(a=='seek'){const x=vb(e)[0],R=RIDES[st.rp.id];st.rp.t=Math.max(0,Math.min(R.dur-1,(x-456)/316*R.dur))}
 else if(a=='map'){if(moving)return lock();if(b=='ride')openMapRide(RIDES[st.rideId]);else{const E=LIGHTS[st.lightNo-1];if(E)openMapLight(E)}}
 else if(a=='msel'){st.map.sel={type:b,k:+c}}
 else if(a=='zin'){zoomAt(1.8,400,240)}else if(a=='zout'){zoomAt(1/1.8,400,240)}
 else if(a=='zfit'){const M=st.map;if(M.R){Object.assign(M,fitView(TPL[M.R.ti].P))}else if(M.light){const p=pj(M.light.ll);M.cx=p[0];M.cy=p[1];M.ppm=1.1}}
 else if(a=='mplay'){const M=st.map,I=selInfo();if(I){st.rp={id:M.R.id,t:Math.max(0,I.t-15),play:true,speed:1,focus:I.l.id};nav('replay')}}
 else if(a=='mlight'){const I=selInfo();if(I){const E=LIGHTS.find(x=>x.key==I.l.key);if(E){st.lightNo=E.no;st.off.ampeln=Math.max(0,(E.no-2)*100);nav('ampeln')}}}
 else if(a=='full'){st.fuel=15;st.sd=0.1;toast('Voll getankt – Tank auf 15 l')}
 else if(a=='reserve'){st.fuel=2.8;st.sd=0.25;toast('Messpunkt gespeichert, Modell lernt')}
 else if(a=='grip'){st.grip=!st.grip;st.gripT=600}
 else if(a=='lamp'){if(!st.ign){toast('Zusatzlicht nur mit Zündung');need();return}st.light=!st.light}
 else if(a=='res')st.res=!st.res;
 else if(a=='cover'){if(st.cover){st.cover=false;if(st.ign){st.ign=false;st.light=false;toast('Kappe zu – Zündung aus')}}else{st.cover=true;st.coverT=5}}
 else if(a=='lever'){if(!st.cover){toast('Erst die Kappe öffnen');need();return}if(!st.ign&&st.live&&st.rpm>900){toast('Motor läuft – Schlüssel übernimmt');need();return}st.ign=!st.ign;st.ignT=600;st.coverT=st.ign?Infinity:5;if(!st.ign)st.light=false}
 else if(a=='bright'){const x=vb(e)[0];st.bright=Math.round(Math.max(20,Math.min(100,20+(x-36)/336*80)))}
 else if(a=='senson'){startSensors();fullEnter()}
 else if(a=='full2'){if(document.fullscreenElement){SET.noFull=true;saveSet()}else{SET.noFull=false;saveSet()}fullOn()}
 else if(a=='install'){if(INST){INST.prompt();INST.userChoice.then(()=>{INST=null;need()}).catch(()=>{})}else toast('Chrome-Menü ⋮ › „Zum Startbildschirm hinzufügen“')}
 else if(a=='demo'){SET.demo=!SET.demo;saveSet();rebuildLearning();st.lightNo=1;toast(SET.demo?'Demo-Fahrten werden angezeigt':'Nur echte Fahrten')}
 else if(a=='cal2')startCalib();
 else if(a=='flip'){SET.flip=!SET.flip;saveSet()}
 else if(a=='autorec'){SET.auto=!SET.auto;saveSet()}
 else if(a=='recstart'){if(SENS.gps!='fix'){toast('Erst GPS-Position abwarten');need();return}recStart(true)}
 else if(a=='recstop')recStop(false);
 else if(a=='backup')exportBackup();
 else if(a=='restore')$('bk').click();
 else if(a=='gpxin')$('gpx').click();
 else if(a=='test')testStart();
 else if(a=='tspd'){const L=[1,4,16],i=L.indexOf(SENS.testSpeed||4);SENS.testSpeed=L[(i+1)%3];if(SENS.test)SENS.test.speed=SENS.testSpeed}
 else if(a=='gpxexp')exportGPX(RIDES[st.rideId]);
 else if(a=='del'){const R=RIDES[st.rideId];if(st.delArm&&st.delArm.key==R.key&&performance.now()-st.delArm.t<4000){st.delArm=null;deleteRide(R)}else{st.delArm={key:R.key,t:performance.now()};toast('Nochmal tippen zum Löschen')}}
 else if(a=='cal')toast(b=='Neigung'?'Motorrad senkrecht halten … kalibriert':'Motor aus, dann Leerlauf … Schwelle gesetzt');
 need()}

// ---------- Takt ----------
let last=performance.now(),secT=0,SAVE_T=0;
function step(now){let dt=Math.min(0.1,(now-last)/1000);last=now;const rdt=dt;dt*=st.mult;
 if(st.toastT>0){st.toastT-=rdt;need()}
 if(st.cover&&!st.ign){st.coverT-=rdt;if(st.coverT<=0){st.cover=false;need()}}
 if(st.ign){st.ignT-=dt;if(st.ignT<=0){st.ign=false;st.cover=false;st.light=false;toast('Zündung nach 10 min aus')}}
 if(st.grip&&!st.drive){st.gripT-=dt;if(st.gripT<=0){st.grip=false;toast('Griffheizung im Stand aus')}}
 secT+=rdt;if(secT>=1){secT=0;SENS.fixHz=SENS.nFix-(SENS.nFix0||0);SENS.nFix0=SENS.nFix;SENS.motHz=SENS.nMot-(SENS.nMot0||0);SENS.nMot0=SENS.nMot;if(SENS.motHz==0&&SENS.mot=='an'&&!SENS.test&&performance.now()/1000-SENS.lastMot>3)SENS.mot='keine Daten';
  if(SENS.fix&&performance.now()/1000-SENS.fix.pt>6&&SENS.gps=='fix'&&!SENS.test){SENS.gps='sucht';SENS.v=0}
  if(++SAVE_T%30==0)LS.set('vb_fuel',[st.fuel,st.sd]);need()}
 calibTick();if(SENS.test)testTick(rdt);
 const lp=listPage();if(lp&&!drag&&Math.abs(vel)>0.3){st.off[lp]=(st.off[lp]||0)+vel;vel*=0.92;need()}else if(!drag)vel=0;
 if(st.page=='replay'&&st.rp.play){const R=RIDES[st.rp.id];st.rp.t+=rdt*st.rp.speed;if(st.rp.t>=R.dur-1){st.rp.t=R.dur-1;st.rp.play=false}need()}
 if(st.live&&st.live.play){const L=st.live,R=L.ride,s0=rpSample(R,L.t).s;L.t+=dt;
  if(L.t>=R.dur-1){L.t=R.dur-1;finishLive()}
  else{const c=rpSample(R,L.t);st.v=c.v/3.6;st.rpm=c.rpm*1000;st.lean=c.l;st.g=c.a;st.drive=true;st.fuel=Math.max(0,st.fuel-(c.s-s0)/1000*0.046);st.sd+=(c.s-s0)/1000*0.004;
   if(c.v>5&&st.page!='drive'){if(st.page=='replay')st.rp.play=false;nav('drive')}
   if(st.page=='drive'||st.page=='home')need()}}
 liveTick(rdt);const isLive=st.page=='drive'&&!st.live;if(isLive)renderLive(now);
 else if(dirty){const slow=(st.page=='home'||st.page=='sensoren')&&!st.fr&&now-LASTR<70;if(!slow){LASTR=now;st.fr=false;render()}}
 requestAnimationFrame(step)}
function startLive(){const ti=+$('rSel').value,tp=TPL[ti],dt=new Date(),hr=dt.getHours();
 const r={ti,n:tp.n,d:Math.round(tp.d),date:dt,rush:(hr>=7&&hr<9)||(hr>=16&&hr<19),seed:Math.floor(Math.random()*1e9),src:'sim'};Object.assign(r,simRide(r));
 if(st.ign){st.ign=false;st.cover=false;toast('Motor läuft – Zündrelais aus, Schlüssel übernimmt')}
 st.live={ride:r,t:0,play:true};nav('drive');need()}
function finishLive(){const r=st.live.ride;st.live=null;st.drive=false;st.v=0;st.rpm=0;st.lean=0;st.g=0;
 RIDES.push(r);RIDES.sort((a,b)=>b.date-a.date);RIDES.forEach((x,i)=>x.id=i);rebuildLearning();st.rideId=r.id;
 toast(`Fahrt gespeichert · ${r.stops.length} Ampel-Halts gelernt`);st.hist=['home'];st.page='fahrten';st.flt='a';st.off.fahrten=0;need()}


// ===================== HANDY-APP: Sensoren, Aufzeichnung, Speicher =====================
const D2R=Math.PI/180,R2D=180/Math.PI;
const vdot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vlen=a=>Math.hypot(a[0],a[1],a[2]),vnorm=a=>{const l=vlen(a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],vadd=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let CAL=LS.get('vb_cal',null);   // {u,f,l,gs,t,auto}
const SENS={gps:'aus',gpsErr:'',fix:null,v:0,hdg:0,hdgOK:false,hdgRate:0,nFix:0,fixHz:0,
 mot:'aus',gyro:false,nMot:0,motHz:0,lastMot:0,aig:[0,0,9.81],w:[0,0,0],leanRaw:0,lean:0,g:0,gRaw:0,bias:0,src:'–',
 rAcc:0,rN:0,gsScore:0,still:0,stillAcc:[0,0,0],stillN:0,calib:null,batt:NaN,charging:false,wake:false,test:null,lh:[],gh:[],tracks:[]};
function phoneMount(){return CAL||null}
// ---------- Lage-Filter (Gyro + Gierrate, wie am ESP32 geplant) ----------
function onMotion(e,fake){if(SENS.test&&!fake)return;const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;
 const now=performance.now()/1000;let dt=e.interval>0?e.interval/1000:(SENS.lastMot?now-SENS.lastMot:0.016);if(!(dt>0)||dt>0.25)dt=0.016;SENS.lastMot=now;SENS.nMot++;
 if(SENS.mot!='an'){SENS.mot='an';need()}
 const A=[a.x,a.y,a.z],r=e.rotationRate,hasG=!!(r&&(r.alpha!=null||r.beta!=null));SENS.gyro=hasG;
 const gs=(CAL&&CAL.gs)||1,W=hasG?[(r.beta||0)*D2R*gs,(r.gamma||0)*D2R*gs,(r.alpha||0)*D2R*gs]:[0,0,0];
 SENS.aig=A;SENS.w=W;
 // Kalibrierung sammeln / Auto-Grobkalibrierung im Stand
 const moving=SENS.v>0.8;
 if(!moving&&vlen(W)<0.15){SENS.stillAcc=vadd(SENS.stillAcc,A);SENS.stillN++}else{SENS.stillAcc=[0,0,0];SENS.stillN=0}
 if(SENS.calib){SENS.calib.sum=vadd(SENS.calib.sum,A);SENS.calib.n++;SENS.calib.wmax=Math.max(SENS.calib.wmax,vlen(W));return}
 if(!CAL&&SENS.stillN>=120)makeCal(SENS.stillAcc,true);
 const C=CAL;if(!C)return;
 const u=C.u,fw=C.f,l=C.l,v=SENS.v;
 const p=vdot(W,fw),ru=vdot(W,u),rl=vdot(W,l);
 SENS.rAcc+=ru;SENS.rN++;
 let yaw;if(hasG)yaw=Math.sign(ru)*Math.hypot(ru,rl);else yaw=-SENS.hdgRate*D2R;   // Gierrate, links positiv
 SENS.yawRate=yaw;
 const leanG=Math.atan2(-vdot(A,l),vdot(A,u))*R2D,leanY=Math.atan(v*yaw/9.81)*R2D,w=clamp((v-1.5)/4,0,1),ref=w*leanY+(1-w)*leanG;
 if(hasG){let ln=SENS.leanRaw+(-p)*R2D*dt;ln+=(ref-ln)*Math.min(1,(v<1?3:0.9)*dt);SENS.leanRaw=clamp(ln,-65,65);SENS.src='Gyro'}
 else{SENS.leanRaw+=(ref-SENS.leanRaw)*Math.min(1,2.5*dt);SENS.src='GPS-Kurve'}
 SENS.lean=(SET.flip?-1:1)*SENS.leanRaw;
 const ax=vdot(A,fw);if(v<0.3&&!moving)SENS.bias+=(ax-SENS.bias)*Math.min(1,dt/3);
 SENS.gRaw+=((ax-SENS.bias)/9.81-SENS.gRaw)*Math.min(1,dt/0.3);SENS.g=clamp(SENS.gRaw,-1.2,1.2);
 if(st.page=='sensoren'||st.page=='home')need()}
function makeCal(sum,auto){const u=vnorm(sum),z=[0,0,-1];let f=vadd(z,u,-vdot(z,u));
 if(vlen(f)<0.25){toast('Handy steht zu flach – Halterung steiler stellen');return false}
 f=vnorm(f);const l=vnorm(vcross(u,f));CAL={u,f,l,gs:(CAL&&CAL.gs)||1,t:Date.now(),auto:!!auto};SENS.leanRaw=0;SENS.bias=0;if(!SENS.test)LS.set('vb_cal',CAL);return true}
function startCalib(){if(SENS.mot!='an'){toast('Keine Bewegungssensoren – erst Sensoren starten');return}
 if(SENS.v>0.8){toast('Nur im Stand kalibrieren');return}SENS.calib={sum:[0,0,0],n:0,wmax:0,t0:performance.now()};need()}
function calibTick(){const c=SENS.calib;if(!c)return;if(performance.now()-c.t0<2500)return;SENS.calib=null;
 if(c.n<20){toast('Zu wenige Messwerte – nochmal');return}if(c.wmax>0.6){toast('Motorrad hat gewackelt – nochmal ruhig halten');return}
 if(makeCal(c.sum,false))toast('Kalibriert – Motorrad stand gerade');need()}
// ---------- GPS ----------
const H8=['N','NO','O','SO','S','SW','W','NW'];
function onFix(pos,fake){if(SENS.test&&!fake)return;const c=pos.coords,t=pos.timestamp/1000,P=pj([c.longitude,c.latitude]),pf=SENS.fix;
 let v=c.speed;const dtf=pf?t-pf.t:0,dd=pf?Math.hypot(P[0]-pf.x,P[1]-pf.y):0;
 if(v==null||isNaN(v))v=pf&&dtf>0&&dtf<6?dd/dtf:0;
 let h=c.heading,ok=false;if(h!=null&&!isNaN(h)&&v>1.2)ok=true;else if(pf&&dd>4&&v>1.2){h=(Math.atan2(P[0]-pf.x,-(P[1]-pf.y))*R2D+360)%360;ok=true}
 if(ok){let dh=((h-SENS.hdg+540)%360)-180;if(SENS.hdgOK&&dtf>0&&dtf<4)SENS.hdgRate=SENS.hdgRate*0.4+0.6*dh/dtf;SENS.hdg=h;SENS.hdgOK=true}else SENS.hdgRate*=0.5;
 // Gyro-Vorzeichen anhand der GPS-Kurven prüfen (Rechtskurve: Kompass steigt, Gierrate um "oben" negativ)
 if(SENS.gyro&&CAL&&v>4&&Math.abs(SENS.hdgRate)>6&&SENS.rN>5){const r=SENS.rAcc/SENS.rN,exp=-Math.sign(SENS.hdgRate);if(Math.abs(r)>0.05){SENS.gsScore+=Math.sign(r)==exp?1:-1;SENS.gsScore=clamp(SENS.gsScore,-10,10);
  if(SENS.gsScore<=-6){CAL.gs=-(CAL.gs||1);SENS.gsScore=0;SENS.leanRaw=0;LS.set('vb_cal',CAL);toast('Gyro-Richtung automatisch angepasst')}}}
 SENS.rAcc=0;SENS.rN=0;
 if(v>0.5&&pf&&dtf<6){st.fuel=Math.max(0,st.fuel-dd/1000*0.046);st.sd=Math.min(3,st.sd+dd/1000*0.004)}
 SENS.v=v;SENS.fix={t,lat:c.latitude,lon:c.longitude,x:P[0],y:P[1],v,acc:c.accuracy||99,pt:performance.now()/1000};SENS.nFix++;
 if(SENS.gps!='fix'){SENS.gps='fix';SENS.gpsErr=''}
 SENS.lh.push(SENS.lean);SENS.gh.push(SENS.g);if(SENS.lh.length>60){SENS.lh.shift();SENS.gh.shift()}
 recSample();
 if(SET.autoDrive&&v>2.8&&st.page!='drive'&&st.page!='sensoren'){REC.fast2=(REC.fast2||0)+1;if(REC.fast2>=3){if(st.page=='replay')st.rp.play=false;nav('drive')}}else REC.fast2=0;
 need()}
let GEO=null;
function startSensors(){if(SENS.test)return;
 if('geolocation' in navigator&&GEO==null){SENS.gps='sucht';GEO=navigator.geolocation.watchPosition(p=>onFix(p),err=>{SENS.gps=err.code==1?'verweigert':'Fehler';SENS.gpsErr=err.message||'';if(err.code==1){navigator.geolocation.clearWatch(GEO);GEO=null}need()},{enableHighAccuracy:true,maximumAge:0,timeout:15000})}
 if(!SENS.motOn){SENS.motOn=true;window.addEventListener('devicemotion',e=>onMotion(e),{passive:true});
  try{if(typeof DeviceMotionEvent!='undefined'&&typeof DeviceMotionEvent.requestPermission=='function')DeviceMotionEvent.requestPermission().then(s=>{if(s!='granted'&&SENS.mot!='an'){SENS.mot='nicht erlaubt';need()}}).catch(()=>{})}catch(_){}
  setTimeout(()=>{if(SENS.mot=='aus'){SENS.mot='keine Daten';need()}},3000)}
 wakeOn();LS.set('vb_started',true);need()}
// ---------- Bildschirm an, Vollbild, Akku ----------
let WL=null;async function wakeOn(){try{if('wakeLock' in navigator&&!WL&&document.visibilityState=='visible'){WL=await navigator.wakeLock.request('screen');SENS.wake=true;WL.addEventListener('release',()=>{WL=null;SENS.wake=false;need()})}}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&(GEO!=null||SENS.test))wakeOn()});
const isApp=()=>{try{return matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches}catch(_){return false}};
let INST=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST=e;need()});
window.addEventListener('appinstalled',()=>{INST=null;toast('Installiert – ab jetzt über das Vulcan-Icon starten');need()});
document.addEventListener('fullscreenchange',()=>{need()});
async function fullEnter(){if(document.fullscreenElement||isApp())return;try{await document.documentElement.requestFullscreen({navigationUI:'hide'})}catch(_){}try{await screen.orientation.lock('landscape')}catch(_){}}
// erster Tipp holt das Vollbild (Browser erlauben es nur nach einer Berührung)
scr.addEventListener('pointerdown',()=>{if(!SET.noFull)fullEnter()},{capture:true});
async function fullOn(){try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'});else{await document.exitFullscreen();return}}catch(_){}try{await screen.orientation.lock('landscape')}catch(_){}}
try{navigator.getBattery&&navigator.getBattery().then(b=>{const u=()=>{SENS.batt=b.level;SENS.charging=b.charging;need()};u();b.addEventListener('levelchange',u);b.addEventListener('chargingchange',u)})}catch(_){}
// ---------- Speicher (IndexedDB) ----------
const IDB={db:null,mem:{},async open(){if(this.db)return this.db;if(typeof indexedDB=='undefined')return null;return this.db=await new Promise((res,rej)=>{const q=indexedDB.open('vulcan',1);q.onupgradeneeded=()=>q.result.createObjectStore('rides',{keyPath:'key'});q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})},
 async tx(mode,fn){let db=null;try{db=await this.open()}catch(_){}if(!db)return fn(null);return new Promise((res,rej)=>{const t=db.transaction('rides',mode),s=t.objectStore('rides');const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})},
 put(o){return this.tx('readwrite',s=>s?s.put(o):(this.mem[o.key]=o,null))},del(k){return this.tx('readwrite',s=>s?s.delete(k):(delete this.mem[k],null))},
 async all(){const r=await this.tx('readonly',s=>s?s.getAll():null);return r||Object.values(this.mem)}};
const packPts=pts=>pts.map(p=>[Math.round(p.lon*1e6),Math.round(p.lat*1e6),Math.round(p.t*10)/10,p.v==null?null:Math.round(p.v*10),p.l==null?null:Math.round(p.l*10),p.g==null?null:Math.round(p.g*100),p.acc==null?null:Math.round(p.acc)]);
const unpackPts=a=>a.map(q=>({lon:q[0]/1e6,lat:q[1]/1e6,t:q[2],v:q[3]==null?undefined:q[3]/10,l:q[4]==null?undefined:q[4]/10,g:q[5]==null?undefined:q[5]/100,acc:q[6]}));
// ---------- Aufzeichnung ----------
const REC={on:false,pts:[],pre:[],key:null,still:0,fast:0,dist:0,t0:0};
function recSample(){const F=SENS.fix;if(!F)return;const s={lon:F.lon,lat:F.lat,t:F.t,v:SENS.v,l:SENS.lean,g:SENS.g,acc:F.acc};
 if(!REC.on){REC.pre.push(s);if(REC.pre.length>40)REC.pre.shift();if(SET.auto&&SENS.v>2.8&&F.acc<40){REC.fast++;if(REC.fast>=3)recStart(false)}else REC.fast=0;return}
 const p=REC.pts[REC.pts.length-1];if(p){const a=pj([p.lon,p.lat]),b=pj([s.lon,s.lat]);if(s.v>0.8)REC.dist+=Math.hypot(b[0]-a[0],b[1]-a[1])}
 REC.pts.push(s);REC.still=SENS.v<0.7?REC.still+1:0;
 if(REC.still>=300)recStop(true);else if(REC.pts.length%30==0)recPersist(true)}
function recStart(manual){if(REC.on)return;REC.on=true;REC.pts=manual?(REC.pre.slice(-1)):REC.pre.slice(-12);REC.pre=[];REC.key='r'+Date.now();REC.still=0;REC.dist=0;REC.t0=REC.pts.length?REC.pts[0].t:Date.now()/1000;
 toast(manual?'Aufzeichnung gestartet':'Losgefahren – Aufzeichnung läuft');wakeOn();need()}
function recName(t0){const d=new Date(t0*1000);return (SENS.test||REC.test?'Testfahrt ':'Fahrt ')+WD[d.getDay()]+' '+d.toTimeString().slice(0,5)}
function recPersist(open){if(!REC.pts.length)return;return IDB.put({key:REC.key,name:recName(REC.t0),src:'live',test:!!SENS.test||!!REC.test,open:!!open,pts:packPts(REC.pts)}).catch(()=>{})}
async function recStop(auto){if(!REC.on)return;REC.on=false;REC.test=!!SENS.test;let pts=REC.pts;
 if(auto){let k=pts.length;while(k>1&&pts[k-1].v<0.7)k--;pts=pts.slice(0,Math.min(pts.length,k+10))}
 REC.pts=pts;const key=REC.key;
 if(REC.dist<200||pts.length<30){REC.pts=[];await IDB.del(key).catch(()=>{});toast('Fahrt zu kurz – nicht gespeichert');need();return}
 await recPersist(false);const rec={key,name:recName(REC.t0),src:'live',test:REC.test,pts:packPts(pts)};REC.pts=[];
 try{const r=addRec(rec);st.rideId=r.id;toast(`Gespeichert: ${kmS(r.d)} · ${r.stops.length} Ampel-Halt${r.stops.length==1?'':'s'} gelernt`)}catch(x){toast('Speichern fehlgeschlagen: '+(x.message||x))}
 LS.set('vb_fuel',[st.fuel,st.sd]);need()}
function addRec(rec){const r=rideFromTrack(rec.name.replace(/^GPX: /,''),unpackPts(rec.pts),rec.src||'live');r.key=rec.key;r.test=!!rec.test;if(rec.src=='gpx')r.n='GPX: '+rec.name.replace(/^GPX: /,'');
 RIDES.push(r);RIDES.sort((a,b)=>b.date-a.date);RIDES.forEach((x,i)=>x.id=i);rebuildLearning();return r}
async function loadSaved(){let n=0;try{const all=await IDB.all();
  // alte GPX-Importe aus dem Prototyp übernehmen
  const old=LS.get('vb_gpx',null);if(old&&old.length){for(const g of old){const rec={key:'g'+g.name+g.pts[0][2],name:g.name,src:'gpx',pts:g.pts.map(p=>[p[0]*10,p[1]*10,p[2],null,null,null,null])};await IDB.put(rec);all.push(rec)}try{localStorage.removeItem('vb_gpx')}catch(_){}}
  for(const rec of all.sort((a,b)=>(a.pts[0]||[0,0,0])[2]-(b.pts[0]||[0,0,0])[2])){try{if(rec.open){rec.open=false;IDB.put(rec)}const r=rideFromTrack(rec.name,unpackPts(rec.pts),rec.src||'live');r.key=rec.key;r.test=!!rec.test;if(rec.src=='gpx')r.n='GPX: '+rec.name;RIDES.push(r);n++}catch(_){}}
  RIDES.sort((a,b)=>b.date-a.date);RIDES.forEach((x,i)=>x.id=i);rebuildLearning()}catch(_){}
 const fu=LS.get('vb_fuel',null);if(fu){st.fuel=fu[0];st.sd=fu[1]}return n}
async function deleteRide(r){if(!r||r.src=='sim')return;await IDB.del(r.key).catch(()=>{});const i=RIDES.indexOf(r);if(i>=0)RIDES.splice(i,1);RIDES.forEach((x,k)=>x.id=k);rebuildLearning();st.rideId=0;toast('Fahrt gelöscht');need()}
// ---------- Export / Import ----------
function download(name,text,mime){const b=new Blob([text],{type:mime}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},1500)}
async function exportGPX(r){const all=await IDB.all(),rec=all.find(x=>x.key==r.key);if(!rec){toast('Rohdaten nicht gefunden');return}
 const pts=unpackPts(rec.pts);let g=`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Vulcan Cockpit" xmlns="http://www.topografix.com/GPX/1/1" xmlns:vb="https://vulcan.local/gpx">\n<trk><name>${esc(r.n)}</name><trkseg>\n`;
 pts.forEach(p=>{g+=`<trkpt lat="${p.lat.toFixed(6)}" lon="${p.lon.toFixed(6)}"><time>${new Date(p.t*1000).toISOString()}</time>${p.v!=null?`<extensions><vb:speed>${p.v.toFixed(1)}</vb:speed><vb:lean>${(p.l||0).toFixed(1)}</vb:lean><vb:g>${(p.g||0).toFixed(2)}</vb:g></extensions>`:''}</trkpt>\n`});
 g+='</trkseg></trk></gpx>\n';download(r.n.replace(/[^\wäöüÄÖÜß -]/g,'').trim().replace(/\s+/g,'_')+'.gpx',g,'application/gpx+xml')}
async function exportBackup(){const all=(await IDB.all()).filter(x=>!x.open);download('vulcan-fahrten-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({v:1,set:SET,cal:CAL,fuel:[st.fuel,st.sd],rides:all}),'application/json');toast(all.length+' Fahrten gesichert')}
async function importBackup(text){const o=JSON.parse(text);if(!o||!o.rides)throw new Error('keine Vulcan-Sicherung');let n=0;const have=new Set(RIDES.map(r=>r.key));
 for(const rec of o.rides){if(have.has(rec.key))continue;await IDB.put(rec);try{addRec(rec);n++}catch(_){}}return n}
async function importGPXFile(name,text){const pts=parseGPX(text);const rec={key:'g'+Date.now()+Math.floor(Math.random()*1e4),name,src:'gpx',pts:packPts(pts.map(p=>({lon:p.lon,lat:p.lat,t:p.t})))};const r=addRec(rec);await IDB.put(rec);return r}
// ---------- Testfahrt: spielt eine simulierte Fahrt über die echte Sensor-Schnittstelle ab ----------
function testStart(){if(SENS.test){testStop();return}
 const ti=TPL.findIndex(t=>t.n=='Kiez-Runde'),tp=TPL[ti],dt=new Date();const r={ti,n:tp.n,d:Math.round(tp.d),date:dt,rush:false,seed:Math.floor(Math.random()*1e9),src:'sim'};Object.assign(r,simRide(r));
 const th=22*D2R;SENS.calBak=CAL;CAL=null;SENS.stillN=0;SENS.leanRaw=0;SENS.test={R:r,tp,t:-4,speed:SENS.testSpeed||4,lastSec:-1,t0:Date.now()/1000,mount:{U:[Math.cos(th),0,Math.sin(th)],F:[Math.sin(th),0,-Math.cos(th)],L:[0,1,0]},lp:0};
 SENS.mot='an';SENS.gps='fix';SENS.gyro=true;wakeOn();toast('Testfahrt läuft ('+SENS.test.speed+'×) – Kiez-Runde');need()}
function testStop(){if(!SENS.test)return;if(REC.on)recStop(false);SENS.test=null;CAL=SENS.calBak||null;SENS.calBak=null;SENS.leanRaw=0;SENS.v=0;SENS.gps=GEO!=null?'sucht':'aus';SENS.mot='aus';SENS.hdgRate=0;toast('Testfahrt beendet');need()}
function testTick(rdt){const S=SENS.test;if(!S)return;const R=S.R,dts=rdt*S.speed,steps=Math.max(1,Math.round(dts/0.02)),h=dts/steps;
 for(let k=0;k<steps;k++){S.t+=h;if(S.t>=R.dur+8){testStop();return}
  const run=S.t>=0&&S.t<R.dur-1,c=rpSample(R,clamp(S.t,0,R.dur-1)),v=run?c.v/3.6:0,phi=(run?c.l:0)*D2R,phid=(phi-S.lp)/h;S.lp=phi;
  const yaw=v>1?9.81*Math.tan(phi)/v:0,a=(run?c.a:0)*9.81,M=S.mount,n=()=>(Math.random()-0.5)*0.6;
  const sf=vadd(vadd([0,0,0],M.U,9.81/Math.cos(phi)),M.F,a),om=vadd(vadd(vadd([0,0,0],M.U,yaw*Math.cos(phi)),M.L,-yaw*Math.sin(phi)),M.F,-phid);
  onMotion({accelerationIncludingGravity:{x:sf[0]+n(),y:sf[1]+n(),z:sf[2]+n()},rotationRate:{alpha:om[2]*R2D+n(),beta:om[0]*R2D+n(),gamma:om[1]*R2D+n()},interval:h*1000},true);
  if(window.__vbDebug&&k==steps-1)window.__vbDebug.push([S.t,phi*R2D,SENS.lean,v,SENS.v]);
  const sec=Math.floor(S.t);if(sec!=S.lastSec){S.lastSec=sec;const tp=S.tp,p=posAt(tp,c.s),hd=(headOn(tp,c.s)*R2D+90+360)%360,jit=()=>(Math.random()-0.5)*3;
   onFix({coords:{longitude:O0[0]+(p[0]+jit())/KX,latitude:O0[1]-(p[1]+jit())/KY,speed:Math.max(0,v+(Math.random()-0.5)*0.3),heading:v>1?hd:NaN,accuracy:4+Math.random()*3},timestamp:(S.t0+sec)*1000},true)}}}

// ===================== HANDY-APP: Live-Fahransicht, Sensoren-Seite =====================
const LMAP=()=>{if(LMAP.v!==LIGHTS){LMAP.v=LIGHTS;LMAP.m={};LIGHTS.forEach(e=>LMAP.m[e.key]=e)}return LMAP.m};
function signalsNear(x,y,r){const out=[],c=Math.ceil(r/100),cx=Math.floor(x/100),cy=Math.floor(y/100);for(let i=-c;i<=c;i++)for(let j=-c;j<=c;j++)(SIGIDX.grid[(cx+i)+','+(cy+j)]||[]).forEach(o=>{const d=Math.hypot(o.x-x,o.y-y);if(d<=r)out.push([d,o])});return out}
function livePos(){const F=SENS.fix;if(!F)return null;const age=Math.min(1.5,performance.now()/1000-F.pt),h=SENS.hdg*D2R,mv=SENS.hdgOK&&F.v>1?F.v*age:0;return[F.x+Math.sin(h)*mv,F.y-Math.cos(h)*mv]}
function signalAhead(p){if(!p||!SIGIDX.list.length||!SENS.hdgOK)return null;const h=SENS.hdg*D2R,dx=Math.sin(h),dy=-Math.cos(h);let best=null;
 signalsNear(p[0],p[1],450).forEach(([d,o])=>{const rx=o.x-p[0],ry=o.y-p[1],al=rx*dx+ry*dy,la=Math.abs(rx*dy-ry*dx);if(al>-6&&la<Math.max(22,al*0.2)&&(!best||al<best.al))best={o,al,la}});
 if(!best)return null;const key=best.o.id+'-'+dir8(SENS.hdg);best.E=LMAP()[key];best.key=key;return best}
function predict(E,secAhead){if(!E||E.status!='cd'||!E.fit)return null;const C=E.fit.C,red=Math.min(C-8,E.max+2),now=E.real?Date.now()/1000:Date.now()/1000-new Date().getTimezoneOffset()*60;
 const x=(((now+secAhead-E.fit.ph)%C)+C)%C;return x<C-red?{green:true,left:Math.round(C-red-x)}:{green:false,left:Math.round(C-x)}}
function aheadCard(A){if(!A)return '';const E=A.E,v=SENS.v,ta=A.al/Math.max(v,3),P=predict(E,v>1?ta:0),here=A.al<35&&v<1;
 const nm=short(A.o.name.split(' / ').slice(-1)[0]||A.o.name,17);let col='#c3cad3',line='';
 if(P){col=P.green?'#3ee08f':'#ff4d5e';line=here?(P.green?'grün':'grün in '+P.left+' s'):(P.green?'bei Ankunft grün':'rot · grün in '+P.left+' s')}
 else if(E&&E.status=='avg'){line='Ø '+Math.round(E.avg)+' s Wartezeit'}else if(E){line='lernt · '+E.n+'/5 Halts'}else line='neu · wird gelernt';
 let s=`<rect x="556" y="14" width="230" height="100" rx="18" fill="url(#glass)" stroke="${P?col:'#fff'}" stroke-opacity="${P?0.7:0.12}"/>`;
 s+=`<rect x="568" y="26" width="30" height="76" rx="9" fill="#0a0c0f" stroke="#3a414b"/>`+[['#ff4d5e',42,P&&!P.green],['#ffb43a',64,false],['#3ee08f',86,P&&P.green]].map(q=>`<circle cx="583" cy="${q[1]}" r="8" fill="${q[0]}" opacity="${q[2]?1:0.22}"/>`).join('');
 s+=T(774,58,here&&P&&!P.green?P.left+' s':kmS(Math.max(0,Math.round(A.al/10)*10)),`fill="${here&&P&&!P.green?'#ff4d5e':'#fff'}" font-size="36" font-weight="500" text-anchor="end"`)+T(774,82,esc(nm),'fill="#c3cad3" font-size="17" text-anchor="end"')+T(774,104,line,`fill="${col}" font-size="16" text-anchor="end"`);
 return s}
function compassCard(){const h=SENS.hdgOK?SENS.hdg:NaN;return `<rect x="556" y="14" width="230" height="100" rx="18" fill="url(#glass)" stroke="#fff" stroke-opacity="0.12"/><g transform="translate(606 64)"><circle r="30" fill="#0a0c0f" stroke="#3a414b"/>${isFinite(h)?`<g transform="rotate(${-h})"><path d="M0 -24 L6 0 L0 -4 L-6 0 Z" fill="#ff4d5e"/>${T(0,-12,'','')}</g>`:''}${T(0,6,isFinite(h)?H8[Math.round(h/45)%8]:'–','fill="#fff" font-size="16" text-anchor="middle"')}</g>${T(774,58,isFinite(h)?Math.round(h)+'°':'–','fill="#fff" font-size="34" font-weight="500" text-anchor="end"')}${T(774,92,'freie Fahrt','fill="#c3cad3" font-size="18" text-anchor="end"')}`}
function liveView(){const p=livePos(),v=SENS.v,kmh=v*3.6,H=SENS.hdgOK?SENS.hdg:0,rot=-H;
 const ppm=Math.max(0.16,Math.min(0.9,0.9-kmh*0.0075)),ra=rot*D2R,co=Math.cos(ra),si=Math.sin(ra),pos=p||pj([13.4572,52.5122]);
 const toS=q=>{const dx=(q[0]-pos[0])*ppm,dy=(q[1]-pos[1])*ppm;return[534+dx*co-dy*si,392+dx*si+dy*co]};
 const lim=760/ppm,vb=[pos[0]-lim,pos[1]-lim,pos[0]+lim,pos[1]+lim];
 let s=`<rect width="800" height="480" fill="#0a0c0f"/><g clip-path="url(#mapclip)"><rect x="268" y="0" width="532" height="480" fill="#141920"/>`+(p?mapLayer(toS,vb,ppm):'');
 // gefahrene Spur
 const tr=REC.on?REC.pts:REC.pre;if(p&&tr.length>1){let d='';tr.forEach((q,i)=>{const o=toS(pj([q.lon,q.lat]));d+=(i?'L':'M')+o[0].toFixed(1)+' '+o[1].toFixed(1)});d+='L534 392';s+=`<path d="${d}" fill="none" stroke="${REC.on?'#38a3ff':'#5b6577'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>`}
 // Ampeln in der Nähe
 const A=p?signalAhead(p):null;
 if(p&&SIGIDX.list.length)signalsNear(pos[0],pos[1],Math.min(900,lim)).forEach(([d,o])=>{const q=toS([o.x,o.y]);if(q[0]<268||q[0]>800||q[1]<0||q[1]>480)return;const on=A&&A.o===o;s+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${on?8:4}" fill="${on?'#ffb43a':'#8a94a1'}" stroke="#0a0c0f" stroke-width="1.5"/>`});
 s+=`<rect x="268" y="0" width="532" height="480" fill="url(#vign)"/>`;
 s+=p?`<circle cx="534" cy="392" r="26" fill="#38a3ff" fill-opacity="0.18"/>${SENS.hdgOK?'<path d="M534 370 L553 412 L534 401 L515 412 Z" fill="#fff"/>':'<circle cx="534" cy="392" r="9" fill="#fff"/>'}`:'';
 if(!p)s+=`<rect x="370" y="210" width="330" height="88" rx="20" fill="#0a0c0f" fill-opacity="0.9" stroke="#fff" stroke-opacity="0.15"/>`+T(535,246,SENS.gps=='aus'?'Sensoren sind aus':SENS.gps=='verweigert'?'Standort nicht erlaubt':'GPS sucht Satelliten …','fill="#fff" font-size="22" text-anchor="middle"')+T(535,276,SENS.gps=='aus'?'Startseite: „Sensoren starten“':SENS.gps=='verweigert'?'In Chrome: Website-Einstellungen › Standort':'freier Himmel hilft','fill="#8a94a1" font-size="17" text-anchor="middle"');
 s+=`</g>`+gauges(kmh,NaN)+(A?aheadCard(A):compassCard());
 // Status unten rechts
 const F=SENS.fix,recTxt=REC.on?`● ${tS(Math.max(0,(F?F.t:Date.now()/1000)-REC.t0))} · ${f(REC.dist/1000,1)} km`:SENS.test?'Testfahrt · '+SENS.test.speed+'×':F?`bereit · GPS ±${Math.round(F.acc)} m`:'GPS …';
 s+=`<rect x="${786-recTxt.length*11.2-20}" y="430" width="${recTxt.length*11.2+20}" height="38" rx="19" fill="url(#glass)" stroke="${REC.on?'#ff4d5e':'#fff'}" stroke-opacity="${REC.on?0.7:0.12}"/>${T(774,456,recTxt,`fill="${REC.on?'#ff8a8f':'#c3cad3'}" font-size="20" text-anchor="end"`)}`;
 if(v<1){s+=`<g data-a="go:home" style="cursor:pointer"><rect x="280" y="178" width="120" height="48" rx="24" fill="#fff"/>${T(340,210,'Stand','fill="#0a0c0f" font-size="24" font-weight="500" text-anchor="middle"')}</g>`;
  if(REC.on)s+=`<g data-a="recstop" style="cursor:pointer"><rect x="280" y="236" width="170" height="48" rx="24" fill="#1a1e24" stroke="#ff4d5e" stroke-opacity="0.8"/><rect x="298" y="251" width="16" height="16" rx="3" fill="#ff4d5e"/>${T(386,268,'Fahrt beenden','fill="#fff" font-size="19" text-anchor="middle"')}</g>`}
 const lh=SENS.lh.slice(-59).concat([SENS.lean]),gh=SENS.gh.slice(-59).concat([SENS.g]);while(lh.length<60){lh.unshift(0);gh.unshift(0)}
 s+=leftPanel({lean:SENS.lean,g:SENS.g,lh,gh,bat:NaN,air:NaN,eng:NaN,tank:String(Math.round(st.fuel/0.046)),low:lowFuel()});
 return s}
// ---------- Sensoren & Einstellungen ----------
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`;
const btn=(x,y,w,l,a,on,h=44)=>`<g data-a="${a}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${on?'#fff':'#1a1e24'}" stroke="#fff" stroke-opacity="${on?0:0.18}"/>${T(x+w/2,y+h/2+7,l,`fill="${on?'#0a0c0f':'#e8ebef'}" font-size="19" text-anchor="middle"`)}</g>`;
function pageSensors(){const F=SENS.fix;let s=`<rect width="800" height="480" fill="url(#bg)"/>${back('Sensoren')}`;
 const gc=SENS.gps=='fix'?(F&&F.acc<15?'#3ee08f':'#ffb43a'):SENS.gps=='aus'?'#5a626d':'#ff4d5e';
 s+=T(784,36,SENS.test?'Testfahrt aktiv':REC.on?'● Aufzeichnung':'bereit',`fill="${SENS.test?'#38a3ff':REC.on?'#ff8a8f':'#8a94a1'}" font-size="22" text-anchor="end"`);
 // GPS
 s+=card(16,64,376,124)+dot(38,92,gc)+T(54,100,'GPS','fill="#fff" font-size="24" font-weight="500"')+T(372,100,SENS.gps=='fix'?`±${Math.round(F.acc)} m · ${SENS.fixHz.toFixed(1)}/s`:SENS.gps,'fill="#c3cad3" font-size="20" text-anchor="end"');
 s+=T(36,138,'Tempo','fill="#8a94a1" font-size="19"')+T(190,138,F?f(SENS.v*3.6,1)+' km/h':'–','fill="#fff" font-size="19" text-anchor="end"')+T(212,138,'Richtung','fill="#8a94a1" font-size="19"')+T(372,138,SENS.hdgOK?Math.round(SENS.hdg)+'° '+H8[Math.round(SENS.hdg/45)%8]:'–','fill="#fff" font-size="19" text-anchor="end"');
 s+=T(36,170,F?`${f(F.lat,5)} N  ${f(F.lon,5)} O`:SENS.gpsErr?esc(short(SENS.gpsErr,34)):'noch keine Position','fill="#8a94a1" font-size="17"');
 // Bewegung
 const mc=SENS.mot=='an'?(SENS.gyro?'#3ee08f':'#ffb43a'):SENS.mot=='aus'?'#5a626d':'#ff4d5e';
 s+=card(16,200,376,124)+dot(38,228,mc)+T(54,236,'Lage','fill="#fff" font-size="24" font-weight="500"')+T(372,236,SENS.mot=='an'?(SENS.gyro?'Gyro + Beschl.':'nur Beschl.')+' · '+(SENS.test?'Test':Math.round(SENS.motHz)+' Hz'):SENS.mot,'fill="#c3cad3" font-size="20" text-anchor="end"');
 const L=SENS.lean,bw=150;s+=`<rect x="36" y="254" width="${2*bw}" height="14" rx="7" fill="#1d2127"/><line x1="${36+bw}" y1="248" x2="${36+bw}" y2="274" stroke="#5a626d" stroke-width="2"/><rect x="${36+bw+Math.min(0,-L/45*bw)}" y="254" width="${Math.abs(L)/45*bw}" height="14" rx="7" fill="#ffb43a"/>`+T(372,268,Math.round(Math.abs(L))+'° '+(L>0.5?'L':L<-0.5?'R':''),'fill="#ffb43a" font-size="22" text-anchor="end"');
 const G=SENS.g;s+=`<rect x="36" y="286" width="${2*bw}" height="14" rx="7" fill="#1d2127"/><line x1="${36+bw}" y1="280" x2="${36+bw}" y2="306" stroke="#5a626d" stroke-width="2"/><rect x="${36+bw+Math.min(0,G/0.6*bw)}" y="286" width="${Math.min(bw,Math.abs(G)/0.6*bw)}" height="14" rx="7" fill="${G>=0?'#3ee08f':'#ff4d5e'}"/>`+T(372,300,(G>0.005?'+':G<-0.005?'−':'')+f(Math.abs(G),2)+' g',`fill="${G>=0?'#3ee08f':'#ff4d5e'}" font-size="22" text-anchor="end"`);
 s+=T(36,318,'Quelle: '+SENS.src,'fill="#8a94a1" font-size="15"');
 // Handy
 s+=card(16,336,376,132)+T(36,368,'Handy','fill="#fff" font-size="24" font-weight="500"')+T(372,368,isFinite(SENS.batt)?Math.round(SENS.batt*100)+' %'+(SENS.charging?' ⚡':''):'–','fill="#c3cad3" font-size="20" text-anchor="end"');
 s+=T(36,400,'Bildschirm bleibt an','fill="#8a94a1" font-size="19"')+T(372,400,SENS.wake?'ja':'nein',`fill="${SENS.wake?'#3ee08f':'#ffb43a'}" font-size="19" text-anchor="end"`);
 s+=btn(32,416,166,document.fullscreenElement?'Vollbild aus':'Vollbild','full2',false)+btn(206,416,170,SET.demo?'Demo-Fahrten an':'Demo-Fahrten aus','demo',SET.demo);
 // Kalibrieren
 const cal=SENS.calib?'misst … still halten':CAL?(CAL.auto?'grob (automatisch)':'kalibriert '+new Date(CAL.t).toTimeString().slice(0,5)):'nicht kalibriert';
 s+=card(404,64,380,124)+T(424,100,'Kalibrieren','fill="#fff" font-size="24" font-weight="500"')+T(764,100,cal,`fill="${CAL&&!CAL.auto?'#3ee08f':'#ffb43a'}" font-size="19" text-anchor="end"`);
 s+=T(424,130,'Motorrad gerade hinstellen (nicht auf','fill="#8a94a1" font-size="16"')+T(424,150,'dem Ständer), Handy in der Halterung','fill="#8a94a1" font-size="16"');
 s+=btn(420,140+16,190,'Jetzt kalibrieren','cal2',!SENS.calib,30)+btn(618,156,150,SET.flip?'L/R getauscht':'L/R tauschen','flip',SET.flip,30);
 // Aufzeichnung
 s+=card(404,200,380,124)+T(424,236,'Aufzeichnung','fill="#fff" font-size="24" font-weight="500"')+T(764,236,REC.on?'läuft · '+f(REC.dist/1000,1)+' km':'aus','fill="'+(REC.on?'#ff8a8f':'#8a94a1')+'" font-size="20" text-anchor="end"');
 s+=T(424,266,'Auto-Start ab 10 km/h, Stopp nach 5 min Stand','fill="#8a94a1" font-size="16"');
 s+=btn(420,278,170,SET.auto?'Auto: an':'Auto: aus','autorec',SET.auto,36)+btn(598,278,170,REC.on?'Stopp':'Start',REC.on?'recstop':'recstart',false,36);
 // Daten & Test
 s+=card(404,336,380,132)+T(424,368,'Daten & Test','fill="#fff" font-size="24" font-weight="500"')+T(764,368,RIDES.filter(r=>r.src!='sim').length+' echte Fahrten','fill="#8a94a1" font-size="18" text-anchor="end"');
 s+=btn(420,380,112,'Sichern','backup',false,36)+btn(538,380,112,'Laden','restore',false,36)+btn(656,380,112,'GPX laden','gpxin',false,36);
 s+=btn(420,424,226,SENS.test?'Testfahrt stoppen':'Testfahrt abspielen','test',!!SENS.test,36)+btn(656,424,112,(SENS.testSpeed||4)+'×','tspd',false,36);
 if(SENS.calib){const k=Math.min(1,(performance.now()-SENS.calib.t0)/2500);s+=`<rect x="420" y="178" width="348" height="5" rx="2.5" fill="#1d2127"/><rect x="420" y="178" width="${348*k}" height="5" rx="2.5" fill="#3ee08f"/>`}
 return s}
// Sensor-Kachel auf der Startseite
function sensorTile(){const F=SENS.fix;let s=card(404,240,380,164,'go:sensoren')+`<g pointer-events="none">${T(424,274,'Sensoren','fill="#fff" font-size="26" font-weight="500"')}`;
 if(SENS.gps=='aus'&&!SENS.test){s+=T(764,274,'aus','fill="#8a94a1" font-size="22" text-anchor="end"')+`</g><g data-a="senson" style="cursor:pointer"><rect x="424" y="298" width="340" height="88" rx="22" fill="#fff"/>${T(594,336,'Sensoren starten','fill="#0a0c0f" font-size="26" font-weight="500" text-anchor="middle"')}${T(594,366,'GPS · Lage · Bildschirm an','fill="#3a414b" font-size="17" text-anchor="middle"')}</g>`;return s}
 const gc=SENS.gps=='fix'?(F&&F.acc<15?'#3ee08f':'#ffb43a'):'#ff4d5e';
 s+=T(764,274,REC.on?'● Aufzeichnung':SENS.test?'Testfahrt':'bereit',`fill="${REC.on?'#ff8a8f':SENS.test?'#38a3ff':'#3ee08f'}" font-size="21" text-anchor="end"`);
 s+=dot(432,308,gc)+T(450,315,'GPS','fill="#c3cad3" font-size="21"')+T(764,315,SENS.gps=='fix'?'±'+Math.round(F.acc)+' m · '+Math.round(SENS.v*3.6)+' km/h':SENS.gps,'fill="#fff" font-size="21" text-anchor="end"');
 s+=dot(432,346,SENS.mot=='an'?'#3ee08f':'#ff4d5e')+T(450,353,'Lage','fill="#c3cad3" font-size="21"')+T(764,353,SENS.mot=='an'?Math.round(Math.abs(SENS.lean))+'° '+(SENS.lean>0.5?'L':SENS.lean<-0.5?'R':'')+' · '+(SENS.g>=0?'+':'−')+f(Math.abs(SENS.g),2)+' g':SENS.mot,'fill="#fff" font-size="21" text-anchor="end"');
 s+=dot(432,384,CAL&&!CAL.auto?'#3ee08f':'#ffb43a')+T(450,391,CAL&&!CAL.auto?'kalibriert':CAL?'grob kalibriert':'nicht kalibriert','fill="#c3cad3" font-size="21"')+T(764,391,isFinite(SENS.batt)?'Akku '+Math.round(SENS.batt*100)+' %':'','fill="#8a94a1" font-size="19" text-anchor="end"')+`</g>`;
 return s}
// ===================== Flüssige Live-Anzeige =====================
// Karte wird selten neu gezeichnet und pro Bild nur verschoben/gedreht; Tempo, Kurs und Position werden zwischen den GPS-Punkten mit den Bewegungssensoren fortgeschrieben.
const LV={A:null,trackN:-1,trackKey:'',mapOK:false,sigN:0,lastUi:0,vF:0,hF:0,dp:null,hOK:false};
function liveTick(dt){const F=SENS.fix;
 LV.vF+=SENS.g*9.81*dt*(SENS.mot=='an'?1:0);LV.vF+=(SENS.v-LV.vF)*Math.min(1,dt/0.7);if(SENS.v<0.3&&LV.vF<0.8)LV.vF+=(0-LV.vF)*Math.min(1,dt/0.3);LV.vF=Math.max(0,LV.vF);
 if(SENS.hdgOK){if(!LV.hOK){LV.hF=SENS.hdg;LV.hOK=true}
  if(SENS.gyro&&SENS.mot=='an'&&LV.vF>1)LV.hF-=(SENS.yawRate||0)*R2D*dt;   // Gyro dreht die Karte sofort mit
  else if(LV.vF>1)LV.hF+=SENS.hdgRate*dt*0.8;
  let e=((SENS.hdg-LV.hF+540)%360)-180;LV.hF=(LV.hF+e*Math.min(1,dt/0.9)+360)%360}
 if(F){const age=Math.min(2,performance.now()/1000-F.pt),h=(SENS.hdgOK?SENS.hdg:LV.hF)*D2R,mv=SENS.hdgOK&&F.v>0.8?F.v*age:0,pred=[F.x+Math.sin(h)*mv,F.y-Math.cos(h)*mv];
  if(!LV.dp||Math.hypot(pred[0]-LV.dp[0],pred[1]-LV.dp[1])>80)LV.dp=pred.slice();
  else{const hh=LV.hF*D2R;LV.dp[0]+=Math.sin(hh)*LV.vF*dt;LV.dp[1]-=Math.cos(hh)*LV.vF*dt;LV.dp[0]+=(pred[0]-LV.dp[0])*Math.min(1,dt/0.45);LV.dp[1]+=(pred[1]-LV.dp[1])*Math.min(1,dt/0.45)}}}
function liveShell(){scr.innerHTML=DEFS+`<rect width="800" height="480" fill="#0a0c0f"/><g clip-path="url(#mapclip)"><rect x="268" y="0" width="532" height="480" fill="#141920"/><g id="lmT"><g id="lmC"></g><g id="lmK"></g></g><rect x="268" y="0" width="532" height="480" fill="url(#vign)"/></g><g id="lui"></g><rect id="ldim" width="800" height="480" fill="#000" pointer-events="none" opacity="0"/>`;
 scr.__live=true;LV.A=null;LV.trackN=-1;LV.el={T:scr.querySelector('#lmT'),C:scr.querySelector('#lmC'),K:scr.querySelector('#lmK'),U:scr.querySelector('#lui'),D:scr.querySelector('#ldim')}}
function renderLive(now){if(!scr.__live)liveShell();const E=LV.el,p=LV.dp,kmh=LV.vF*3.6,ppm=Math.max(0.16,Math.min(0.9,0.9-kmh*0.0075)),H=LV.hOK?LV.hF:0;
 if(p){const A=LV.A,k=A?ppm/A.ppm:0;
  if(!A||Math.hypot(p[0]-A.x,p[1]-A.y)*ppm>220||k<0.8||k>1.25||(!!MAPD)!==A.map||SIGIDX.list.length!==A.sig){
   const N={x:p[0],y:p[1],ppm,map:!!MAPD,sig:SIGIDX.list.length},T0=q=>[(q[0]-N.x)*N.ppm,(q[1]-N.y)*N.ppm],r=1000/ppm,vb=[N.x-r,N.y-r,N.x+r,N.y+r];
   let s=mapLayer(T0,vb,ppm);if(N.sig)signalsNear(N.x,N.y,Math.min(1600,r)).forEach(([d,o])=>{const q=T0([o.x,o.y]);s+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4" fill="#8a94a1" stroke="#0a0c0f" stroke-width="1.5"/>`});
   E.C.innerHTML=s;LV.A=N;LV.trackN=-1}
  const tr=REC.on?REC.pts:REC.pre,key=(REC.on?'r':'p')+tr.length;
  if(key!==LV.trackKey||LV.trackN<0){LV.trackKey=key;LV.trackN=tr.length;const A2=LV.A;let d='';tr.forEach((q,i)=>{const o=pj([q.lon,q.lat]);d+=(i?'L':'M')+((o[0]-A2.x)*A2.ppm).toFixed(1)+' '+((o[1]-A2.y)*A2.ppm).toFixed(1)});
   E.K.innerHTML=tr.length>1?`<path d="${d}" fill="none" stroke="${REC.on?'#38a3ff':'#5b6577'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>`:''}
  const A3=LV.A,kk=ppm/A3.ppm;E.T.setAttribute('transform',`translate(534 392) rotate(${(-H).toFixed(2)}) translate(${((A3.x-p[0])*ppm).toFixed(2)} ${((A3.y-p[1])*ppm).toFixed(2)}) scale(${kk.toFixed(4)})`)}
 // Anzeigen (Tacho, Schräglage, Karten-Karte) – höchstens 30× pro Sekunde
 if(now-LV.lastUi<30&&!dirty)return;LV.lastUi=now;dirty=false;
 E.U.innerHTML=liveOverlay(p,ppm,H)+(st.toastT>0?toastSvg():'');E.D.setAttribute('opacity',(1-st.bright/100).toFixed(2))}
function liveOverlay(p,ppm,H){const kmh=LV.vF*3.6,v=LV.vF,ra=-H*D2R,co=Math.cos(ra),si=Math.sin(ra);
 const toS=q=>{const dx=(q[0]-p[0])*ppm,dy=(q[1]-p[1])*ppm;return[534+dx*co-dy*si,392+dx*si+dy*co]};
 let s='';const A=p?signalAhead(p):null;
 if(A){const q=toS([A.o.x,A.o.y]);if(q[0]>268)s+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="9" fill="#ffb43a" stroke="#0a0c0f" stroke-width="2"/>`}
 s+=p?`<circle cx="534" cy="392" r="26" fill="#38a3ff" fill-opacity="0.18"/>${LV.hOK?'<path d="M534 370 L553 412 L534 401 L515 412 Z" fill="#fff"/>':'<circle cx="534" cy="392" r="9" fill="#fff"/>'}`:'';
 if(!p)s+=`<rect x="370" y="210" width="330" height="88" rx="20" fill="#0a0c0f" fill-opacity="0.9" stroke="#fff" stroke-opacity="0.15"/>`+T(535,246,SENS.gps=='aus'?'Sensoren sind aus':SENS.gps=='verweigert'?'Standort nicht erlaubt':'GPS sucht Satelliten …','fill="#fff" font-size="22" text-anchor="middle"')+T(535,276,SENS.gps=='aus'?'Startseite: „Sensoren starten“':SENS.gps=='verweigert'?'In Chrome: Website-Einstellungen › Standort':'freier Himmel hilft','fill="#8a94a1" font-size="17" text-anchor="middle"');
 s+=gauges(kmh,NaN)+(A?aheadCard(A):compassCard());
 const F=SENS.fix,recTxt=REC.on?`● ${tS(Math.max(0,(F?F.t:Date.now()/1000)-REC.t0))} · ${f(REC.dist/1000,1)} km`:SENS.test?'Testfahrt · '+SENS.test.speed+'×':F?`bereit · GPS ±${Math.round(F.acc)} m`:'GPS …';
 s+=`<rect x="${786-recTxt.length*11.2-20}" y="430" width="${recTxt.length*11.2+20}" height="38" rx="19" fill="url(#glass)" stroke="${REC.on?'#ff4d5e':'#fff'}" stroke-opacity="${REC.on?0.7:0.12}"/>${T(774,456,recTxt,`fill="${REC.on?'#ff8a8f':'#c3cad3'}" font-size="20" text-anchor="end"`)}`;
 if(v<1){s+=`<g data-a="go:home" style="cursor:pointer"><rect x="280" y="178" width="120" height="48" rx="24" fill="#fff"/>${T(340,210,'Stand','fill="#0a0c0f" font-size="24" font-weight="500" text-anchor="middle"')}</g>`;
  if(REC.on)s+=`<g data-a="recstop" style="cursor:pointer"><rect x="280" y="236" width="170" height="48" rx="24" fill="#1a1e24" stroke="#ff4d5e" stroke-opacity="0.8"/><rect x="298" y="251" width="16" height="16" rx="3" fill="#ff4d5e"/>${T(386,268,'Fahrt beenden','fill="#fff" font-size="19" text-anchor="middle"')}</g>`}
 const lh=SENS.lh.slice(-59).concat([SENS.lean]),gh=SENS.gh.slice(-59).concat([SENS.g]);while(lh.length<60){lh.unshift(0);gh.unshift(0)}
 s+=leftPanel({lean:SENS.lean,g:SENS.g,lh,gh,bat:NaN,air:NaN,eng:NaN,tank:String(Math.round(st.fuel/0.046)),low:lowFuel()});
 return s}


$('gpx').onchange=async ev=>{const files=[...ev.target.files];let ok=0,lastR=null,err='';for(const fl of files){try{lastR=await importGPXFile(fl.name.replace(/\.gpx$/i,''),await fl.text());ok++}catch(x){err=x.message||String(x)}}
 ev.target.value='';if(ok){st.rideId=lastR.id;st.flt='a';st.off.fahrten=0;st.hist=['home'];st.page='fahrten';toast(`${ok} GPX-Fahrt${ok>1?'en':''} importiert`)}else toast('Import fehlgeschlagen: '+err);need()};
$('bk').onchange=async ev=>{const fl=ev.target.files[0];ev.target.value='';if(!fl)return;try{const n=await importBackup(await fl.text());toast(n+' Fahrten geladen')}catch(x){toast('Laden fehlgeschlagen: '+(x.message||x))}need()};
fetch('map.json').then(r=>r.json()).then(m=>{decodeMap(m);need()}).catch(()=>{});
fetch('signals.json').then(r=>r.json()).then(async a=>{loadSignals(a);await loadSaved();need();
 try{if(LS.get('vb_started',false)&&navigator.permissions)navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state=='granted')startSensors()}).catch(()=>{})}catch(_){}}).catch(()=>{});
window.__vb={st,SENS,REC,RIDES,LIGHTS:()=>LIGHTS,act,render,testStart,testStop,onMotion,onFix,startSensors,get CAL(){return CAL},SET};
render();requestAnimationFrame(step);
})().catch(e=>{document.getElementById('scr').innerHTML='<text x="400" y="240" fill="#fff" font-size="20" text-anchor="middle" font-family="sans-serif">Fehler beim Start: '+String(e&&e.message||e).replace(/</g,'')+'</text>';console.error(e)});
