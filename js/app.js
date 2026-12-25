/* FORJA · lógica do app (gerado a partir do artefato do Claude) */
{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(n,d=1)=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:d});
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const pdate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const mmss=s=>Math.floor(s/60)+':'+pad(s%60);
const e1=(kg,r)=>!kg||!r?0:r===1?kg:kg*(1+r/30);

/* ---------- animações (poses-chave, vista lateral ou frontal) ---------- */
const S={h:[100,36],n:[100,56],e:[100,82],w:[101,107],p:[100,108],k:[101,145],a:[100,182]};
const st=o=>Object.assign({},S,o);
const up=o=>{const r={};for(const k in o)r[k]=[o[k][0],o[k][1]-10];r.t=[113,182];return r};
const FRONT={h:[100,36],n:[100,56],s:[112,60],p:[100,108],k:[107,145],a:[109,182],t:[115,182]};
const fr=o=>Object.assign({},FRONT,o);
const bz=o=>Object.assign({h:[154,136],n:[138,142],p:[86,144],k:[56,140],a:[50,182]},o);
const ANIM={
 squat:{A:st({h:[102,36],e:[88,66],w:[96,54]}),B:st({h:[114,72],n:[104,88],e:[90,96],w:[100,86],p:[70,130],k:[106,142]})},
 goblet:{A:st({h:[102,36],e:[106,80],w:[114,62]}),B:st({h:[114,72],n:[104,88],e:[112,110],w:[120,94],p:[70,130],k:[106,142]})},
 deadlift:{A:st({h:[134,104],n:[120,112],e:[120,140],w:[120,167],p:[76,122],k:[104,146]}),B:st({e:[101,82],w:[102,107]})},
 rdl:{A:st({e:[101,82],w:[102,107]}),B:st({h:[136,90],n:[124,96],e:[124,122],w:[124,148],p:[78,108],k:[96,145]})},
 row:{A:st({h:[134,78],n:[122,84],e:[122,110],w:[122,136],p:[78,108],k:[96,142]}),B:st({h:[134,78],n:[122,84],e:[98,96],w:[110,116],p:[78,108],k:[96,142]})},
 bench:{prop:'flat',A:{h:[154,136],n:[138,142],e:[114,152],w:[124,128],p:[86,144],k:[56,140],a:[50,182]},B:{h:[154,136],n:[138,142],e:[138,114],w:[138,88],p:[86,144],k:[56,140],a:[50,182]}},
 ohp:{A:st({e:[116,76],w:[112,52]}),B:st({e:[104,30],w:[104,4]})},
 curl:{A:st({e:[100,82],w:[103,108]}),B:st({e:[103,82],w:[124,64]})},
 tri:{A:st({e:[106,30],w:[88,44]}),B:st({e:[106,30],w:[108,4]})},
 lunge:{A:st({}),B:st({h:[100,70],n:[100,90],e:[100,116],w:[100,141],p:[100,142],k:[134,144],a:[134,182],k2:[86,176],a2:[60,180]})},
 hip:{prop:'hip',A:{h:[48,128],n:[66,138],e:[84,150],w:[100,156],p:[100,166],k:[132,142],a:[136,182]},B:{h:[46,124],n:[66,136],e:[84,124],w:[102,128],p:[102,132],k:[134,134],a:[136,182]}},
 calf:{A:Object.assign(st({}),{t:[113,182]}),B:up(S)},
 shrug:{A:st({}),B:st({h:[100,30],n:[100,49],e:[100,75],w:[101,100]})},
 front:{A:st({}),B:st({e:[124,66],w:[150,62]})},
 upright:{A:st({}),B:st({e:[124,48],w:[110,68]})},
 kick:{A:{h:[134,78],n:[122,84],e:[110,104],w:[112,128],p:[78,108],k:[96,142],a:[100,182]},B:{h:[134,78],n:[122,84],e:[110,104],w:[86,108],p:[78,108],k:[96,142],a:[100,182]}},
 skull:{prop:'flat',A:bz({e:[138,114],w:[158,126]}),B:bz({e:[138,114],w:[138,88]})},
 pullover:{prop:'flat',A:bz({e:[160,124],w:[182,130]}),B:bz({e:[140,116],w:[140,90]})},
 fly:{prop:'flat',A:bz({e:[134,164],w:[136,180]}),B:bz({e:[138,116],w:[138,92]})},
 gm:{A:st({e:[88,66],w:[96,54]}),B:{h:[136,90],n:[124,96],e:[110,104],w:[120,94],p:[78,108],k:[96,145],a:[100,182]}},
 pullup:{prop:'pull',A:{h:[108,30],n:[100,46],e:[100,20],w:[100,-6],p:[100,98],k:[100,134],a:[100,170]},B:{h:[108,-2],n:[100,14],e:[114,4],w:[100,-6],p:[100,64],k:[100,100],a:[100,136]}},
 crunch:{A:{h:[38,166],n:[54,170],e:[62,160],w:[70,154],p:[100,176],k:[124,150],a:[146,180]},B:{h:[64,134],n:[74,148],e:[84,142],w:[90,132],p:[100,176],k:[124,150],a:[146,180]}},
 pushup:{A:{h:[154,116],n:[140,124],e:[140,152],w:[140,182],p:[90,150],k:[65,165],a:[40,180],t:[44,184]},B:{h:[156,160],n:[140,166],e:[120,165],w:[140,182],p:[90,173],k:[65,178],a:[40,181],t:[44,184]}},
 lateral:{mirror:1,A:fr({e:[115,84],w:[117,108]}),B:fr({e:[136,66],w:[160,70]})},
 dbpress:{mirror:1,A:fr({e:[134,76],w:[134,52]}),B:fr({e:[120,36],w:[116,10]})}
};
function norm(P){P.s=P.s||P.n;P.k2=P.k2||P.k;P.a2=P.a2||P.a;P.t=P.t||[P.a[0]+13,P.a[1]];P.t2=P.t2||[P.a2[0]+13,P.a2[1]];return P}
for(const k in ANIM){norm(ANIM[k].A);norm(ANIM[k].B)}
const ease=x=>(1-Math.cos(Math.PI*x))/2;
function lerp(an,u){const P={};for(const k in an.A)P[k]=[an.A[k][0]+(an.B[k][0]-an.A[k][0])*u,an.A[k][1]+(an.B[k][1]-an.A[k][1])*u];return P}
const L=(...q)=>'<polyline points="'+q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'"/>';
const M=p=>[200-p[0],p[1]];const O=p=>[p[0]+5,p[1]-3];
const plate=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="14" class="pl"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" class="hub"/>`;
const dumb=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7.5" class="db"/>`;
function pose(P,an,eq){
 let o='';
 if(an.mirror){
  o+=L(P.p,P.k,P.a,P.t)+L(M(P.p),M(P.k),M(P.a),M(P.t));
  o+=`<g class="tor">${L(P.n,P.p)}</g>`+L(M(P.s),P.s)+L(P.s,P.e,P.w)+L(M(P.s),M(P.e),M(P.w));
  o+=`<circle class="hd" cx="${P.h[0]}" cy="${P.h[1].toFixed(1)}" r="11"/>`;
  if(eq==='db')o+=dumb(P.w)+dumb(M(P.w));else if(eq==='bb')o+=plate(P.w)+plate(M(P.w));
  return o;
 }
 let far=`<g class="far">${L(P.p,P.k2,P.a2,P.t2)}${L(O(P.s),O(P.e),O(P.w))}${eq==='db'?dumb(O(P.w)):''}</g>`;
 o=far+`<g class="tor">${L(P.n,P.p)}</g>`+L(P.p,P.k,P.a,P.t)+`<circle class="hd" cx="${P.h[0].toFixed(1)}" cy="${P.h[1].toFixed(1)}" r="11"/>`+L(P.s,P.e,P.w);
 if(eq==='bb')o+=plate(P.w);else if(eq==='db')o+=dumb(P.w);
 return o;
}
const PROPS={pull:'<rect x="56" y="-10" width="88" height="5" rx="2" class="pr"/>',flat:'<rect x="40" y="150" width="112" height="9" rx="3" class="pr"/><rect x="52" y="159" width="6" height="24" class="pr"/><rect x="134" y="159" width="6" height="24" class="pr"/>',hip:'<rect x="12" y="142" width="62" height="10" rx="3" class="pr"/><rect x="20" y="152" width="6" height="31" class="pr"/><rect x="60" y="152" width="6" height="31" class="pr"/>'};
function figHTML(id){const x=EX[id],an=ANIM[x.a];
 return `<svg class="fg" viewBox="0 -18 200 206" data-a="${x.a}" data-e="${x.eq}" role="img" aria-label="Demonstração animada: ${esc(x.n)}"><line x1="8" y1="184" x2="192" y2="184" class="fl"/>${PROPS[an.prop]||''}<g class="gh">${pose(lerp(an,1),an,x.eq)}</g><g class="cur"></g></svg>`}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const live=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)live.add(e.target);else live.delete(e.target)}});
function paint(s,u){const an=ANIM[s.dataset.a];const g=s.querySelector('.cur');if(g)g.innerHTML=pose(lerp(an,u),an,s.dataset.e)}
function wire(root){root.querySelectorAll('svg.fg:not([data-w])').forEach(s=>{s.dataset.w=1;io.observe(s);paint(s,0)})}
let lastT=0;
function tick(t){if(t-lastT>33){lastT=t;const ph=(t/1000)%3.4;let u;if(ph<1.3)u=ease(ph/1.3);else if(ph<1.7)u=1;else if(ph<3)u=1-ease((ph-1.7)/1.3);else u=0;for(const s of live){if(!s.isConnected){live.delete(s);continue}paint(s,u)}}requestAnimationFrame(tick)}
if(!RM)requestAnimationFrame(tick);

/* ---------- exercícios ---------- */
const EX={};
const X=(id,n,a,eq,g,m,m2,comp,c,x)=>{EX[id]={n,a,eq,g,m,m2,comp,c:c.split('|'),x:x.split('|')}};
/* Peito */
X('supino','Supino reto com barra','bench','bb','Peito','Peitoral maior','Tríceps e deltoide anterior',1,'Escápulas retraídas e encaixadas no banco|Pés firmes no chão e leve arco natural|Barra desce até a linha do peito com cotovelos a ~45°|Empurre a barra para cima e levemente para trás','Quicar a barra no peito|Abrir os cotovelos a 90°');
X('supinoh','Supino reto com halteres','bench','db','Peito','Peitoral maior','Tríceps e deltoide anterior',1,'Desça os halteres até sentir o peito alongar|Punhos alinhados acima dos cotovelos|Suba aproximando levemente os halteres','Bater os halteres no topo|Perder o controle na descida');
X('supinc','Supino inclinado com barra','bench','bb','Peito','Peitoral superior','Deltoide anterior e tríceps',1,'Banco entre 30° e 45°|Barra desce na parte alta do peito|Escápulas presas no banco durante toda a série','Inclinação alta demais, virando desenvolvimento|Tirar o quadril do banco');
X('supinch','Supino inclinado com halteres','bench','db','Peito','Peitoral superior','Deltoide anterior e tríceps',1,'Banco a 30°|Halteres descem ao lado do peito superior|Suba em arco até quase encostar os halteres','Cotovelos totalmente abertos|Amplitude curta');
X('supdec','Supino declinado com barra','bench','bb','Peito','Peitoral inferior','Tríceps',1,'Pernas bem presas no apoio|Barra toca a parte baixa do peito|Controle a descida em 2 s','Descer a barra no pescoço|Usar carga sem um ajudante');
X('supchao','Supino no chão com halteres','bench','db','Peito','Peitoral maior','Tríceps',1,'Deitado no chão, joelhos flexionados|Desça até o tríceps tocar o chão de leve|Pausa breve e suba','Bater os cotovelos com força|Arquear demais a lombar');
X('crucifixo','Crucifixo reto com halteres','fly','db','Peito','Peitoral maior','Deltoide anterior',0,'Cotovelos levemente flexionados e fixos|Abra os braços em arco até alongar o peito|Feche como se abraçasse uma árvore','Transformar em supino dobrando os cotovelos|Descer além do confortável para o ombro');
X('crucinc','Crucifixo inclinado com halteres','fly','db','Peito','Peitoral superior','Deltoide anterior',0,'Banco a 30°|Mesmo arco do crucifixo reto|Contraia o peito no alto sem bater os halteres','Carga pesada que tira a técnica|Ombros saindo do banco');
X('pullover','Pullover com halter','pullover','db','Peito','Peitoral e grande dorsal','Tríceps (cabeça longa) e serrátil',0,'Segure um halter com as duas mãos acima do peito|Leve-o para trás da cabeça com cotovelos semiflexionados|Volte puxando com peito e dorsais','Dobrar e esticar os cotovelos|Arquear a lombar no alongamento');
/* Costas */
X('remada','Remada curvada com barra','row','bb','Costas','Dorsais e romboides','Bíceps, deltoide posterior e eretores',1,'Tronco inclinado ~45° e coluna neutra|Puxe a barra em direção ao umbigo|Aperte as escápulas no topo','Levantar o tronco a cada repetição|Puxar só com os braços');
X('remsup','Remada curvada supinada','row','bb','Costas','Dorsais','Bíceps e romboides',1,'Pegada com palmas para cima|Cotovelos passam rentes ao corpo|Puxe até a barra tocar a parte baixa do abdômen','Balançar o tronco|Encolher os ombros');
X('pendlay','Remada Pendlay','row','bb','Costas','Dorsais, romboides e trapézio médio','Eretores e bíceps',1,'Tronco paralelo ao chão|Cada repetição começa com a barra parada no chão|Puxe explosivo até o peito','Tronco subindo na puxada|Arredondar a coluna');
X('remadah','Remada curvada com halteres','row','db','Costas','Dorsais e romboides','Bíceps e deltoide posterior',1,'Tronco inclinado, halteres sob os ombros|Puxe os dois halteres em direção ao quadril|Pausa de 1 s no topo','Tronco subindo|Puxar com o pescoço tenso');
X('remadaun','Remada unilateral com halter','row','db','Costas','Grande dorsal','Romboides, bíceps e deltoide posterior',1,'Apoie mão e joelho no banco|Puxe o halter em direção ao quadril, não ao peito|Alongue bem as costas na descida','Girar o tronco para ganhar altura|Encolher o ombro');
X('cavalinho','Remada cavalinho com barra','row','bb','Costas','Dorsais e trapézio médio','Romboides e bíceps',1,'Uma ponta da barra presa no canto|Pegada fechada sob a ponta carregada|Puxe até o peito mantendo o tronco firme','Usar impulso das pernas|Arredondar a lombar');
X('cruzinv','Crucifixo inverso curvado','row','db','Costas','Deltoide posterior e romboides','Trapézio médio',0,'Tronco quase paralelo ao chão|Abra os braços para os lados com cotovelos semiflexionados|Aperte as escápulas no topo','Carga pesada que vira remada|Subir o tronco');
X('barrafixa','Barra fixa pronada','pullup','bar','Costas','Grande dorsal','Bíceps, romboides e core',1,'Pegada um pouco mais larga que os ombros|Puxe os cotovelos para baixo até o queixo passar da barra|Desça até estender os braços','Balançar o corpo|Meia repetição');
X('chinup','Barra fixa supinada','pullup','bar','Costas','Grande dorsal e bíceps','Romboides e core',1,'Palmas voltadas para você, largura dos ombros|Peito em direção à barra|Descida controlada','Chutar com as pernas|Não estender os braços embaixo');
X('encolh','Encolhimento com barra','shrug','bb','Costas','Trapézio superior','Antebraços',0,'Barra na frente das coxas, braços estendidos|Suba os ombros em direção às orelhas|Segure 1 s no topo','Girar os ombros|Dobrar os cotovelos');
X('encolhh','Encolhimento com halteres','shrug','db','Costas','Trapézio superior','Antebraços',0,'Halteres ao lado do corpo|Suba os ombros reto para cima|Desça devagar','Movimento curto e rápido|Cabeça projetada para frente');
X('terra','Levantamento terra','deadlift','bb','Costas','Glúteos, posteriores e eretores','Trapézio, dorsais, antebraços e quadríceps',1,'Barra sobre o meio do pé, canelas quase tocando|Peito aberto e dorsais ativas|Empurre o chão: a barra sobe colada ao corpo|No topo, glúteos contraídos sem jogar o tronco para trás','Lombar arredondada na saída|Barra se afastando das pernas');
/* Ombros */
X('desenv','Desenvolvimento militar com barra','ohp','bb','Ombros','Deltoides','Tríceps, trapézio e core',1,'Barra à frente dos ombros, antebraços verticais|Glúteos e abdômen contraídos|Tire o rosto do caminho e leve a barra acima da cabeça','Inclinar o tronco para trás|Usar impulso das pernas sem querer');
X('desenvh','Desenvolvimento com halteres','dbpress','db','Ombros','Deltoides','Tríceps e trapézio',1,'Halteres na altura das orelhas|Cotovelos ligeiramente à frente do corpo|Suba sem bater os halteres','Arquear a lombar|Amplitude curta');
X('arnold','Desenvolvimento Arnold','dbpress','db','Ombros','Deltoides anterior e lateral','Tríceps',1,'Comece com as palmas viradas para você na altura do queixo|Gire os punhos enquanto sobe|No topo, palmas para frente','Girar rápido demais|Arquear a lombar');
X('pushpress','Push press','ohp','bb','Ombros','Deltoides','Quadríceps, tríceps e core',1,'Pequena flexão dos joelhos|Estenda as pernas de forma explosiva e empurre a barra|Trave os braços no topo','Agachar fundo demais|Descer a barra sem controle');
X('lateral','Elevação lateral com halteres','lateral','db','Ombros','Deltoide lateral','Trapézio superior',0,'Cotovelos levemente flexionados|Leve os halteres para os lados até a altura dos ombros|Desça em 2–3 s','Balançar o corpo|Encolher os ombros');
X('frontal','Elevação frontal com halteres','front','db','Ombros','Deltoide anterior','Peitoral superior',0,'Braços quase estendidos|Suba até a altura dos olhos|Alterne ou faça os dois juntos','Jogar o tronco para trás|Subir acima da cabeça');
X('frontalb','Elevação frontal com barra','front','bb','Ombros','Deltoide anterior','Peitoral superior e trapézio',0,'Pegada na largura dos ombros|Suba a barra até a altura dos olhos|Desça controlando','Impulso com o quadril|Cotovelos travados com força');
X('remalta','Remada alta com barra','upright','bb','Ombros','Deltoide lateral e trapézio','Bíceps',0,'Pegada na largura dos ombros|Puxe com os cotovelos à frente até a altura do peito|Barra rente ao corpo','Subir acima da linha dos ombros|Pegada muito fechada');
X('remaltah','Remada alta com halteres','upright','db','Ombros','Deltoide lateral e trapézio','Bíceps',0,'Halteres na frente das coxas|Cotovelos lideram o movimento|Pare na altura do peito','Punhos acima dos cotovelos|Usar impulso');
/* Bíceps */
X('rosca','Rosca direta com barra','curl','bb','Bíceps','Bíceps braquial','Braquial e antebraço',0,'Cotovelos fixos ao lado do tronco|Suba até a contração total|Desça controlando até estender o braço','Balançar o tronco|Levar os cotovelos para frente');
X('rosca21','Rosca 21','curl','bb','Bíceps','Bíceps braquial','Braquial',0,'7 reps da metade de baixo até a metade do caminho|7 reps da metade para cima|7 reps completas, sem descanso','Perder a contagem|Carga alta que impede a terceira etapa');
X('roscainv','Rosca inversa com barra','curl','bb','Antebraço','Braquiorradial e braquial','Bíceps e extensores do punho',0,'Pegada pronada (palmas para baixo)|Punhos retos durante toda a subida|Cotovelos fixos','Dobrar os punhos|Carga pesada demais');
X('roscaalt','Rosca alternada com halteres','curl','db','Bíceps','Bíceps braquial','Braquial',0,'Gire o punho para cima enquanto sobe|Um braço de cada vez|Ombro parado','Girar o tronco|Descer rápido');
X('martelo','Rosca martelo','curl','db','Bíceps','Braquial e braquiorradial','Bíceps',0,'Palmas viradas uma para a outra|Cotovelos parados|Desça devagar','Usar impulso|Amplitude incompleta');
X('roscaconc','Rosca concentrada','curl','db','Bíceps','Bíceps braquial','Braquial',0,'Sentado, cotovelo apoiado na parte interna da coxa|Suba devagar até a contração total|Segure 1 s no topo','Tirar o cotovelo da coxa|Balançar o tronco');
X('roscainc','Rosca inclinada com halteres','curl','db','Bíceps','Bíceps (cabeça longa)','Braquial',0,'Banco a 45°, braços pendurados atrás do tronco|Suba sem levar os cotovelos para frente|Alongamento máximo embaixo','Encurtar a amplitude|Tirar as costas do banco');
X('punho','Rosca de punho com barra','curl','bb','Antebraço','Flexores do punho','Antebraço',0,'Antebraços apoiados nas coxas|Deixe a barra rolar até os dedos|Feche a mão e flexione o punho','Mexer os cotovelos|Carga alta com amplitude curta');
/* Tríceps */
X('supfech','Supino pegada fechada','bench','bb','Tríceps','Tríceps','Peitoral e deltoide anterior',1,'Mãos na largura dos ombros|Cotovelos próximos ao tronco|Estenda totalmente os cotovelos no topo','Pegada fechada demais|Abrir os cotovelos');
X('supaberta','Supino pegada aberta','bench','bb','Peito','Peitoral maior (porção externa)','Deltoide anterior',2,'Mãos cerca de 1,5 vez a largura dos ombros|Escápulas retraídas e peito alto|Barra desce na linha dos mamilos','Pegada exagerada que força o ombro|Quicar a barra no peito');
X('supunih','Supino unilateral com halter','bench','db','Peito','Peitoral maior','Tríceps, deltoide anterior e core',2,'Mão livre apoiada no quadril|Ombros e quadril firmes no banco, sem girar|Faça todas as repetições de um lado e depois troque','Girar o tronco para o lado do halter|Descer rápido demais');
X('testa','Tríceps testa com barra','skull','bb','Tríceps','Tríceps','Antebraço',0,'Deitado, barra acima dos olhos|Cotovelos apontam para o teto e ficam parados|Desça a barra até a testa e estenda','Abrir os cotovelos|Mover os ombros');
X('testah','Tríceps testa com halteres','skull','db','Tríceps','Tríceps','Antebraço',0,'Palmas viradas uma para a outra|Halteres descem ao lado da cabeça|Estenda sem travar com força','Cotovelos se afastando|Pressa na descida');
X('frances','Tríceps francês com halter','tri','db','Tríceps','Tríceps (cabeça longa)','Core',0,'Halter seguro com as duas mãos acima da cabeça|Cotovelos apontam para frente e ficam parados|Desça atrás da cabeça e estenda','Abrir demais os cotovelos|Arquear a lombar');
X('francesb','Tríceps francês com barra','tri','bb','Tríceps','Tríceps (cabeça longa)','Core',0,'Sentado ou em pé, barra acima da cabeça|Desça atrás da cabeça só dobrando os cotovelos|Estenda completamente','Cotovelos abertos|Lombar arqueada');
X('coice','Tríceps coice com halter','kick','db','Tríceps','Tríceps','Deltoide posterior',0,'Tronco inclinado, braço colado ao corpo|Estenda o cotovelo até o braço ficar reto|Segure 1 s','Balançar o braço|Cotovelo caindo');
/* Pernas */
X('agach','Agachamento livre com barra','squat','bb','Pernas','Quadríceps e glúteos','Posteriores, adutores, lombar e core',1,'Barra no trapézio, cotovelos para baixo|Inspire e trave o abdômen antes de descer|Joelhos seguem a ponta dos pés|Coxa paralela ao chão com lombar neutra','Calcanhar saindo do chão|Joelhos caindo para dentro');
X('agachfront','Agachamento frontal','squat','bb','Pernas','Quadríceps','Glúteos e core',1,'Barra apoiada na frente dos ombros, cotovelos altos|Tronco bem vertical|Desça fundo mantendo os cotovelos apontando para frente','Cotovelos caindo|Tronco inclinando');
X('goblet','Agachamento goblet','goblet','db','Pernas','Quadríceps e glúteos','Core e parte alta das costas',1,'Halter na vertical junto ao peito|Cotovelos descem por dentro dos joelhos|Tronco alto o tempo todo','Halter se afastando do corpo|Arredondar a coluna no fundo');
X('sumo','Agachamento sumô com halter','goblet','db','Pernas','Adutores e glúteos','Quadríceps',1,'Pés bem afastados, pontas para fora|Halter pendurado entre as pernas|Joelhos abrem na direção dos pés','Joelhos fechando|Inclinar demais o tronco');
X('afundo','Afundo com halteres','lunge','db','Pernas','Quadríceps e glúteos','Posteriores e estabilizadores do quadril',1,'Passo longo, tronco ereto|Joelho de trás desce quase até o chão|Empurre pelo calcanhar da frente','Passo curto|Tronco tombando');
X('afundob','Afundo com barra','lunge','bb','Pernas','Quadríceps e glúteos','Posteriores e core',1,'Barra no trapézio como no agachamento|Passo firme e controlado|Volte empurrando com a perna da frente','Perder o equilíbrio por pressa|Joelho de trás batendo no chão');
X('passada','Passada andando com halteres','lunge','db','Pernas','Quadríceps e glúteos','Posteriores e panturrilhas',1,'Avance alternando as pernas|Tronco ereto, olhar à frente|Passos de tamanho igual','Passos curtos|Tronco balançando');
X('bulgaro','Agachamento búlgaro','lunge','db','Pernas','Quadríceps e glúteos','Adutores e estabilizadores',1,'Pé de trás apoiado no banco|Desça reto até a coxa da frente ficar paralela|Força no calcanhar da frente','Pé da frente perto demais do banco|Joelho da frente caindo para dentro');
X('stepup','Subida no banco com halteres','lunge','db','Pernas','Quadríceps e glúteos','Panturrilhas',1,'Pé inteiro apoiado no banco|Suba usando só a perna de cima|Desça controlando','Impulsionar com a perna de baixo|Banco alto demais');
/* Posterior / Glúteos */
X('stiff','Stiff com barra','rdl','bb','Posterior','Posteriores de coxa e glúteos','Eretores da coluna e antebraços',1,'Joelhos levemente flexionados e fixos|Leve o quadril para trás|Barra desliza rente às coxas','Dobrar os joelhos como agachamento|Descer além do que a lombar permite');
X('stiffh','Stiff com halteres','rdl','db','Posterior','Posteriores de coxa e glúteos','Eretores da coluna',1,'Halteres na frente das coxas|Quadril vai para trás, joelhos quase estendidos|Suba contraindo glúteos','Ombros caindo para frente|Forçar o pescoço');
X('stiffun','Stiff unilateral com halter','rdl','db','Posterior','Posteriores e glúteo','Estabilizadores do quadril',1,'Apoio em uma perna, a outra vai para trás|Quadril nivelado, sem girar|Desça até sentir o posterior','Abrir o quadril|Perder o equilíbrio por pressa');
X('terrasumo','Levantamento terra sumô','deadlift','bb','Posterior','Glúteos, adutores e quadríceps','Posteriores e eretores',1,'Pés bem afastados, mãos por dentro das pernas|Joelhos empurrados para fora|Tronco mais vertical que no terra comum','Joelhos fechando|Quadril subindo antes da barra');
X('terrah','Levantamento terra com halteres','deadlift','db','Posterior','Glúteos e posteriores','Eretores e quadríceps',1,'Halteres ao lado dos pés|Coluna neutra e peito aberto|Suba empurrando o chão','Lombar arredondada|Halteres longe do corpo');
X('bomdia','Bom dia com barra','gm','bb','Posterior','Posteriores e eretores','Glúteos',1,'Barra no trapézio|Quadril para trás com joelhos semiflexionados|Desça até o tronco quase paralelo e volte','Carga alta|Arredondar a coluna');
X('pelvica','Elevação pélvica com barra','hip','bb','Glúteos','Glúteo máximo','Posteriores e core',1,'Escápulas apoiadas na borda do banco|Canelas verticais no topo|Segure 1 s no topo apertando o glúteo','Hiperestender a lombar|Empurrar pela ponta dos pés');
X('pelvicah','Elevação pélvica com halter','hip','db','Glúteos','Glúteo máximo','Posteriores',1,'Halter apoiado no quadril|Mesma técnica da versão com barra|Ótima para treinar em casa','Subir sem contrair o glúteo|Costelas abertas');
/* Panturrilha */
X('pantu','Panturrilha em pé com halteres','calf','db','Panturrilha','Gastrocnêmio','Sóleo',0,'Faça sobre um degrau para ganhar amplitude|Pausa de 1 s embaixo|Suba ao máximo e segure 1 s','Amplitude curta e rápida|Dobrar os joelhos');
X('pantub','Panturrilha em pé com barra','calf','bb','Panturrilha','Gastrocnêmio','Sóleo',0,'Barra no trapézio|Pontas dos pés em um degrau ou anilha|Suba e desça lentamente','Quicar embaixo|Perder o equilíbrio');
X('pantusent','Panturrilha sentado com halteres','calf','db','Panturrilha','Sóleo','Gastrocnêmio',0,'Sentado, halteres apoiados sobre os joelhos|Pontas dos pés em um degrau|Segure no topo','Amplitude curta|Pressa');
/* Abdômen e outros */
X('abdpeso','Abdominal com halter','crunch','db','Abdômen','Reto abdominal','Oblíquos',0,'Halter seguro no peito|Enrole a coluna tirando as escápulas do chão|Expire ao subir','Puxar o pescoço|Subir com impulso');
X('russo','Rotação russa com halter','crunch','db','Abdômen','Oblíquos','Reto abdominal',0,'Tronco inclinado para trás, coluna longa|Gire o tronco levando o halter de um lado ao outro|Pés no chão ou elevados','Girar só os braços|Arredondar as costas');
X('fazendeiro','Caminhada do fazendeiro','shrug','db','Antebraço','Pegada e trapézio','Core e panturrilhas',0,'Halteres pesados ao lado do corpo|Caminhe com passos curtos e tronco ereto|30 a 40 metros por série','Ombros caindo para frente|Inclinar para um lado');
/* novos exercícios */
X('yates','Remada Yates','row','bb','Costas','Dorsais e trapézio médio','Bíceps e deltoide posterior',1,'Tronco mais alto (~30° à frente), pegada supinada|Puxe a barra até o abdômen, cotovelos colados|Permite mais carga que a remada curvada','Virar um encolhimento com o quadril|Tronco subindo a cada repetição');
X('meadows','Remada Meadows (landmine)','row','bb','Costas','Grande dorsal','Romboides, deltoide posterior e antebraço',1,'Ponta da barra presa no canto, de lado para ela|Segure a ponta da barra com uma mão e puxe o cotovelo alto e para trás|Grande alongamento embaixo','Girar o tronco|Encolher o ombro');
X('kroc','Remada Kroc','row','db','Costas','Grande dorsal e trapézio','Antebraço e bíceps',1,'Halter pesado, apoio firme no banco|Séries longas: 15 a 25 repetições|Leve impulso controlado é aceito nas últimas reps','Perder a coluna neutra|Amplitude curta demais');
X('remapoiada','Remada apoiada no banco inclinado','row','db','Costas','Dorsais e romboides','Deltoide posterior e bíceps',1,'Peito apoiado no banco a 30–45°|Puxe os halteres até as costelas|Sem impulso: isola as costas e poupa a lombar','Tirar o peito do banco|Encolher os ombros');
X('rackpull','Rack pull (terra parcial)','deadlift','bb','Costas','Trapézio, eretores e dorsais','Glúteos e antebraços',1,'Barra apoiada na altura dos joelhos (rack ou blocos)|Puxe estendendo o quadril, ombros para trás no topo|Permite cargas acima do terra comum','Hiperestender a lombar no topo|Arredondar as costas');
X('barralarga','Barra fixa pegada aberta','pullup','bar','Costas','Grande dorsal (largura)','Redondo maior, bíceps e core',1,'Pegada bem mais larga que os ombros|Leve o peito em direção à barra|Pense em puxar os cotovelos para os bolsos','Balançar|Meia repetição');
X('barraneutra','Barra fixa pegada neutra','pullup','bar','Costas','Grande dorsal','Bíceps braquial e braquiorradial',1,'Palmas viradas uma para a outra|Mais confortável para os ombros|Desça até estender os braços','Chutar|Ombros subindo para as orelhas');
X('pulloverb','Pullover com barra','pullover','bb','Costas','Grande dorsal','Peitoral e tríceps (cabeça longa)',0,'Deitado, barra com pegada fechada acima do peito|Leve a barra para trás da cabeça com cotovelos semiflexionados|Volte puxando com as dorsais','Dobrar demais os cotovelos|Arquear a lombar');
X('yraise','Elevação em Y no banco inclinado','front','db','Costas','Trapézio inferior e médio','Deltoide posterior',0,'Peito apoiado no banco a 30–45°|Eleve os halteres em diagonal formando um Y|Carga leve, pausa no topo','Usar carga alta|Encolher os ombros');
X('cruzinc','Crucifixo inverso no banco inclinado','row','db','Ombros','Deltoide posterior','Romboides e trapézio médio',0,'Peito apoiado no banco|Abra os braços para os lados com cotovelos semiflexionados|Pense em afastar os halteres, não em juntar as escápulas','Puxar como uma remada|Balançar');
X('supinopausa','Supino reto com pausa','bench','bb','Peito','Peitoral maior','Tríceps e deltoide anterior',1,'Mesma técnica do supino reto|Pausa de 1–2 s com a barra encostada no peito|Suba explosivo sem perder a posição','Relaxar o corpo na pausa|Quicar a barra');
X('floorb','Supino no chão com barra','bench','bb','Peito','Peitoral e tríceps','Deltoide anterior',1,'Deitado no chão, barra no rack baixo ou com ajuda|Desça até o tríceps tocar o chão|Ótimo para força de travamento','Bater os cotovelos com força|Tirar o quadril do chão');
X('landmine','Desenvolvimento landmine','ohp','bb','Ombros','Deltoide anterior','Peitoral superior, tríceps e core',1,'Ponta da barra presa no canto|Empurre a outra ponta para cima e à frente|Amigável para os ombros','Arquear a lombar|Girar o tronco');
X('desenvz','Desenvolvimento Z (sentado no chão)','dbpress','db','Ombros','Deltoides','Tríceps e core',1,'Sentado no chão, pernas estendidas, sem apoio nas costas|Empurre os halteres acima da cabeça|O core trabalha muito para manter o tronco ereto','Inclinar para trás|Usar carga alta demais');
X('lateralun','Elevação lateral unilateral inclinada','lateral','db','Ombros','Deltoide lateral','Supraespinhal',0,'Segure em um apoio e incline o corpo para o lado oposto|Eleve o halter até a linha do ombro|Maior tensão no começo do movimento','Balançar o corpo|Subir acima do ombro');
X('agachpausa','Agachamento com pausa','squat','bb','Pernas','Quadríceps e glúteos','Core e eretores',1,'Desça normalmente e pare 2 s no fundo|Mantenha a tensão: nada de relaxar na pausa|Suba explosivo','Perder a postura na pausa|Carga alta demais');
X('afundorev','Afundo reverso com halteres','lunge','db','Pernas','Glúteos e quadríceps','Posteriores',1,'Dê o passo para trás, não para frente|Mais estável e amigável para os joelhos|Empurre pelo calcanhar da frente','Passo curto|Tronco tombando');
X('pelvicaun','Elevação pélvica unilateral','hip','db','Glúteos','Glúteo máximo','Posteriores e core',0,'Costas apoiadas no banco, uma perna no chão|Halter sobre o quadril da perna que trabalha|Quadril nivelado no topo','Girar a pelve|Empurrar pela ponta do pé');
X('pantuun','Panturrilha unilateral com halter','calf','db','Panturrilha','Gastrocnêmio','Sóleo',0,'Em um degrau, apoiado com uma mão|Halter na mão do mesmo lado|Amplitude total com pausa no topo','Quicar|Dobrar o joelho');
X('zottman','Rosca Zottman','curl','db','Bíceps','Bíceps e braquiorradial','Antebraço',0,'Suba com as palmas para cima|No topo, gire para palmas para baixo|Desça devagar (3 s) com pegada pronada','Girar rápido|Descer sem controle');
X('spider','Rosca spider','curl','db','Bíceps','Bíceps (cabeça curta)','Braquial',0,'Peito apoiado no banco inclinado, braços pendurados|Suba sem mexer os cotovelos|Contração forte no topo','Tirar o peito do banco|Balançar');
X('jmpress','JM press','skull','bb','Tríceps','Tríceps','Peitoral e deltoide anterior',1,'Mistura de supino fechado com tríceps testa|Desça a barra em direção ao queixo, cotovelos à frente|Empurre de volta estendendo os cotovelos','Abrir os cotovelos|Carga alta sem controle');
X('rollout','Rollout com barra','crunch','bb','Abdômen','Reto abdominal','Core profundo e dorsais',0,'De joelhos, mãos na barra com anilhas redondas|Role a barra à frente mantendo o abdômen firme|Volte puxando com o abdômen','Deixar a lombar afundar|Ir além do que consegue controlar');
X('prancha','Prancha com peso','crunch','db','Abdômen','Core','Ombros e glúteos',0,'Apoio nos antebraços, corpo em linha reta|Peso sobre as costas (com ajuda)|30–60 s por série','Quadril caído ou alto|Prender a respiração');

X('zercher','Agachamento Zercher','squat','bb','Pernas','Quadríceps e glúteos','Core, costas altas e bíceps',1,'Barra apoiada na dobra dos cotovelos, junto ao corpo|Tronco ereto, cotovelos altos|Desça fundo e suba empurrando o chão','Deixar os cotovelos caírem|Arredondar as costas');
X('hackbb','Agachamento hack com barra','squat','bb','Pernas','Quadríceps','Glúteos',1,'Barra atrás das pernas, pegada pronada|Desça agachando com o tronco ereto|Suba empurrando com os quadríceps','Barra batendo nas panturrilhas|Calcanhares saindo do chão');
X('afundolat','Afundo lateral com halter','lunge','db','Pernas','Adutores e glúteos','Quadríceps',1,'Passo largo para o lado, a outra perna fica estendida|Quadril vai para trás, joelho segue a ponta do pé|Volte empurrando com a perna dobrada','Joelho caindo para dentro|Tronco muito inclinado');
X('cossaco','Agachamento cossaco','lunge','db','Pernas','Adutores e quadríceps','Glúteos e mobilidade de quadril',1,'Pés bem afastados, desça para um lado de cada vez|A perna estendida tem a ponta do pé para cima|Halter seguro no peito para equilibrar','Forçar além da mobilidade|Calcanhar da perna dobrada sair do chão');
X('terraarr','Terra com pegada de arranco','deadlift','bb','Costas','Trapézio, dorsais e posteriores','Glúteos e pegada',1,'Pegada bem larga, como no arranco do levantamento olímpico|Quadril mais baixo que no terra comum|Mais amplitude e mais trabalho para as costas altas','Arredondar as costas|Barra se afastando do corpo');
X('powerclean','Power clean','deadlift','bb','Posterior','Glúteos, posteriores e trapézio','Quadríceps, ombros e core',1,'Puxada explosiva do chão estendendo quadril e joelhos|Encolha os ombros e puxe os cotovelos para cima|Receba a barra nos ombros com os joelhos levemente flexionados','Puxar com os braços|Aprender sem orientação: técnica avançada');
X('thruster','Thruster com halteres','squat','db','Pernas','Quadríceps, glúteos e ombros','Tríceps e core',1,'Agachamento frontal com halteres nos ombros|Suba explosivo e já empurre os halteres acima da cabeça|Ótimo para condicionamento','Desenvolvimento sem usar as pernas|Arquear a lombar no topo');
X('renegada','Remada renegada','row','db','Costas','Dorsais','Core, ombros e tríceps',1,'Posição de prancha apoiado nos halteres|Puxe um halter de cada vez sem girar o quadril|Pés afastados dão mais estabilidade','Girar o quadril|Quadril alto demais');
X('supinv','Supino pegada invertida','bench','bb','Peito','Peitoral superior','Tríceps',1,'Pegada supinada, um pouco mais larga que os ombros|Barra desce na parte baixa do peito|Use travas de segurança ou ajudante','Fazer sem ajudante com carga alta|Punhos dobrados para trás');
X('crucdec','Crucifixo declinado','fly','db','Peito','Peitoral inferior','Deltoide anterior',0,'Banco levemente declinado, pés presos|Abra os braços em arco|Feche contraindo a parte de baixo do peito','Descer demais|Dobrar os cotovelos');
X('bradford','Desenvolvimento Bradford','ohp','bb','Ombros','Deltoides','Tríceps',1,'Sentado ou em pé, passe a barra da frente para trás da cabeça|Suba só até a altura da testa em cada passagem|Carga leve e tensão contínua','Carga alta|Travar os cotovelos no topo');
X('latsent','Elevação lateral sentado','lateral','db','Ombros','Deltoide lateral','Supraespinhal',0,'Sentado na ponta do banco, sem impulso das pernas|Leve os halteres até a linha dos ombros|Desça devagar','Balançar o tronco|Subir acima dos ombros');
X('drag','Rosca drag','curl','bb','Bíceps','Bíceps (cabeça longa)','Braquial',0,'Puxe a barra rente ao corpo, levando os cotovelos para trás|A barra "arrasta" pelo abdômen|Contraia forte no topo','Cotovelos indo para frente|Usar impulso');
X('roscainvh','Rosca inversa com halteres','curl','db','Antebraço','Braquiorradial','Bíceps e extensores do punho',0,'Palmas para baixo|Punhos retos|Suba e desça devagar','Dobrar os punhos|Balançar');
X('tate','Tate press','skull','db','Tríceps','Tríceps (cabeças lateral e medial)','Peitoral',0,'Deitado, halteres acima do peito com as pontas se tocando|Dobre os cotovelos levando os halteres ao peito|Estenda abrindo os cotovelos para fora','Carga alta|Perder o controle na descida');
X('testainc','Tríceps testa no banco inclinado','skull','db','Tríceps','Tríceps (cabeça longa)','Antebraço',0,'Banco a 30–45°|Halteres descem atrás da cabeça|Ótimo alongamento da cabeça longa','Abrir os cotovelos|Mover os ombros');
X('flexao','Flexão de braço','pushup','bw','Peito','Peitoral maior','Tríceps, ombros e core',1,'Mãos um pouco mais abertas que os ombros|Corpo em linha reta da cabeça aos pés|Desça até o peito quase tocar o chão','Quadril caído|Cotovelos totalmente abertos');
X('flexaodec','Flexão declinada','pushup','bw','Peito','Peitoral superior','Ombros e tríceps',1,'Pés apoiados em um banco|Mesma técnica da flexão comum|Mais difícil e mais peitoral superior','Quadril caído|Amplitude curta');
X('flexaoinc','Flexão inclinada (mãos no banco)','pushup','bw','Peito','Peitoral inferior','Tríceps e ombros',1,'Mãos na borda do banco, um pouco mais abertas que os ombros|Corpo reto da cabeça aos calcanhares|Desça até o peito quase tocar o banco','Quadril caído|Cotovelos totalmente abertos');
X('mergulho','Mergulho entre bancos','tri','bw','Tríceps','Tríceps','Peitoral e ombros',1,'Mãos no banco atrás do corpo, pernas à frente|Desça até os cotovelos fazerem cerca de 90°|Suba estendendo os braços','Descer demais forçando o ombro|Afastar o corpo do banco');
X('canivete','Abdominal canivete','crunch','bw','Abdômen','Reto abdominal','Flexores do quadril',0,'Deitado, braços acima da cabeça|Suba tronco e pernas ao mesmo tempo, tentando tocar os pés|Desça controlando','Usar impulso|Prender a respiração');
X('elevpernas','Elevação de pernas na barra','pullup','bar','Abdômen','Reto abdominal (parte inferior)','Flexores do quadril e pegada',0,'Pendurado na barra, sem balançar|Eleve as pernas até a altura do quadril ou mais|Desça devagar','Balançar o corpo|Usar só os flexores do quadril');
X('pranchalat','Prancha lateral','crunch','bw','Abdômen','Oblíquos','Glúteo médio e ombros',0,'Apoio no antebraço e na lateral do pé|Corpo em linha reta|30 a 45 s de cada lado','Quadril caindo|Ombro longe do cotovelo');

X('burpee','Burpee','pushup','bw','HIIT','Corpo inteiro','Peito, pernas e core',1,'Agache, apoie as mãos e jogue os pés para trás|Faça uma flexão (opcional) e traga os pés de volta|Salte com os braços para cima','Lombar caindo na prancha|Aterrissar com as pernas travadas');
X('polichinelo','Polichinelo','lateral','bw','HIIT','Panturrilhas e ombros','Condicionamento',0,'Salte abrindo pernas e braços ao mesmo tempo|Aterrisse na ponta dos pés|Ritmo constante','Aterrissar com os calcanhares|Braços dobrados');
X('escalador','Escalador (mountain climber)','pushup','bw','HIIT','Core e quadríceps','Ombros e condicionamento',0,'Posição de prancha, mãos sob os ombros|Leve os joelhos ao peito alternando rápido|Quadril baixo e estável','Quadril alto|Ombros à frente das mãos');
X('agachsalto','Agachamento com salto','squat','bw','HIIT','Quadríceps e glúteos','Panturrilhas e condicionamento',1,'Agache até a coxa ficar quase paralela|Salte com força estendendo quadril e joelhos|Aterrisse macio, já descendo para o próximo','Joelhos para dentro na aterrissagem|Aterrissar com as pernas travadas');
X('swing','Swing com halter','rdl','db','HIIT','Glúteos e posteriores','Core e ombros',1,'Segure um halter com as duas mãos entre as pernas|Jogue o quadril para trás e depois à frente com força|O quadril lança o halter até a altura do peito, não os braços','Agachar em vez de jogar o quadril|Arredondar as costas');
X('skater','Salto lateral (patinador)','lunge','bw','HIIT','Glúteos e quadríceps','Equilíbrio e condicionamento',0,'Salte para o lado caindo em uma perna|A outra perna cruza por trás|Alterne os lados em ritmo','Aterrissar duro|Joelho caindo para dentro');
X('joelhoalto','Corrida estacionária com joelho alto','lunge','bw','HIIT','Flexores do quadril e panturrilhas','Core e condicionamento',0,'Corra no lugar elevando os joelhos até a linha do quadril|Braços acompanham o movimento|Pisada na ponta dos pés','Tronco inclinado para trás|Joelhos baixos');
X('afundosalto','Afundo alternado com salto','lunge','bw','HIIT','Quadríceps e glúteos','Panturrilhas e condicionamento',1,'Desça no afundo e salte trocando as pernas no ar|Aterrisse já no afundo do outro lado|Tronco ereto','Joelho de trás batendo no chão|Aterrissar desequilibrado');
X('pranchatoque','Prancha com toque no ombro','crunch','bw','HIIT','Core','Ombros e oblíquos',0,'Prancha alta com pés afastados|Toque o ombro oposto alternando as mãos|Quadril sem girar','Balançar o quadril|Pés muito juntos');
X('sprint','Tiro na bike ou esteira','calf','bw','HIIT','Pernas e condicionamento','Coração e pulmões',0,'Esforço máximo pelo tempo indicado|Recuperação leve entre os tiros|Aqueça 5 min antes','Começar sem aquecer|Segurar no apoio da esteira');
X('devilpress','Burpee com halteres (devil press)','pushup','db','HIIT','Corpo inteiro','Ombros, glúteos e core',1,'Burpee com as mãos nos halteres|Ao subir, jogue os halteres do chão até acima da cabeça em um movimento|Carga leve','Usar carga pesada|Arredondar as costas na puxada');
X('pularcorda','Pular corda','calf','bw','HIIT','Panturrilhas','Ombros, core e condicionamento',0,'Saltos baixos, só o suficiente para a corda passar|Gire a corda com os punhos, cotovelos junto ao corpo|Aterrisse na ponta dos pés, joelhos levemente dobrados','Saltar alto demais|Girar a corda com os ombros');
X('sprawl','Sprawl (burpee sem flexão)','pushup','bw','HIIT','Corpo inteiro','Core, ombros e quadríceps',0,'Mãos no chão e jogue os pés para trás|Quadril desce até perto do chão, sem encostar o peito|Traga os pés de volta e fique de pé rápido','Lombar afundando|Pés voltando longe das mãos');
X('tuckjump','Salto grupado','squat','bw','HIIT','Quadríceps e glúteos','Panturrilhas, core e potência',1,'Salte o mais alto que puder|Traga os joelhos ao peito no ar|Aterrisse macio, joelhos alinhados com os pés','Aterrissar com pernas travadas|Joelhos para dentro');
X('broadjump','Salto horizontal','squat','bw','HIIT','Glúteos e quadríceps','Posteriores e potência',1,'Balance os braços e jogue o quadril para trás|Salte para a frente o mais longe possível|Aterrisse com os dois pés, absorvendo o impacto, e volte caminhando','Aterrissar inclinado para a frente|Pouso duro com joelhos esticados');
X('estrela','Salto estrela','lateral','bw','HIIT','Pernas e ombros','Condicionamento',0,'Agache um pouco e salte abrindo braços e pernas em X|Feche o corpo antes de aterrissar|Aterrisse macio e repita','Aterrissar com as pernas abertas|Não agachar antes do salto');
X('shuffle','Deslocamento lateral rápido','lunge','bw','HIIT','Glúteo médio e quadríceps','Panturrilhas e agilidade',0,'Base baixa, joelhos dobrados e peito aberto|Desloque-se de lado sem cruzar os pés|Toque o chão a cada troca de direção','Ficar em pé demais|Cruzar as pernas');
X('inchworm','Inchworm (caminhada de mãos)','pushup','bw','HIIT','Core e ombros','Posteriores e peito',0,'Em pé, desça as mãos ao chão com joelhos levemente dobrados|Caminhe com as mãos até a prancha|Volte caminhando com as mãos e fique de pé','Quadril caindo na prancha|Andar rápido demais com as mãos');
X('bearcrawl','Caminhada do urso','pushup','bw','HIIT','Core e ombros','Quadríceps e condicionamento',0,'Quatro apoios com os joelhos 3 cm acima do chão|Ande mão e pé opostos ao mesmo tempo|Costas retas como uma mesa','Quadril alto|Joelhos encostando no chão');
X('pranchajack','Prancha com polichinelo','pushup','bw','HIIT','Core','Ombros, glúteos e condicionamento',0,'Prancha alta, mãos sob os ombros|Salte abrindo e fechando os pés|Quadril parado na linha do corpo','Quadril subindo|Ombros à frente das mãos');
X('bicicleta','Abdominal bicicleta','crunch','bw','HIIT','Oblíquos e reto abdominal','Flexores do quadril',0,'Mãos atrás da cabeça sem puxar o pescoço|Leve o cotovelo em direção ao joelho oposto|Estenda a outra perna perto do chão, alternando','Puxar a cabeça com as mãos|Movimento rápido e sem controle');
X('thrusterb','Thruster com barra','squat','bb','HIIT','Quadríceps e ombros','Glúteos, tríceps e core',1,'Barra apoiada à frente dos ombros, cotovelos altos|Agache e suba com força|Use o impulso para empurrar a barra acima da cabeça em um movimento','Cotovelos caindo no agachamento|Arquear a lombar no alto');
X('snatchh','Arranco com halter unilateral','rdl','db','HIIT','Glúteos e posteriores','Ombros, costas e core',1,'Halter entre os pés, quadril para trás e costas retas|Estenda o quadril com força e puxe o halter rente ao corpo|Gire o cotovelo por baixo e termine com o braço estendido acima da cabeça','Puxar só com o braço|Arredondar as costas na descida');
X('cleanpress','Clean e desenvolvimento com halteres','ohp','db','HIIT','Ombros e glúteos','Pernas, costas e core',1,'Halteres ao lado das pernas|Estenda o quadril e leve os halteres aos ombros num puxão rápido|Empurre acima da cabeça e volte controlando','Rosca em vez de puxão de quadril|Arquear a lombar no alto');
X('manmaker','Man maker com halteres','pushup','db','HIIT','Corpo inteiro','Peito, costas, ombros e pernas',1,'Prancha nos halteres: flexão e uma remada de cada lado|Pule os pés para perto das mãos|Faça um clean e termine com desenvolvimento acima da cabeça','Girar o quadril nas remadas|Usar carga pesada');
X('socopeso','Socos com halteres leves','front','db','HIIT','Ombros','Core e condicionamento',0,'Halteres de 1 a 2 kg, base de luta com joelhos soltos|Soque à frente alternando, girando levemente o tronco|Ritmo rápido sem travar o cotovelo','Travar o cotovelo no fim do soco|Usar carga pesada');
X('stepuprap','Subida rápida no banco','lunge','bw','HIIT','Quadríceps e glúteos','Panturrilhas e condicionamento',0,'Banco firme de 30 a 45 cm|Suba apoiando o pé inteiro e estenda o quadril no alto|Desça e troque a perna em ritmo constante','Impulsionar com a perna de baixo|Banco instável');

X('encolhtras','Encolhimento com barra atrás do corpo','shrug','bb','Costas','Trapézio superior','Romboides e antebraços',0,'Barra atrás das coxas, pegada na largura dos ombros|Suba os ombros para cima e levemente para trás|Segure 1 s no topo','Dobrar os cotovelos|Girar os ombros');

/* novos: livres, mobilidade, máquinas e polias */
X('pontechao','Ponte de glúteo no chão com halter','hip','db','Glúteos','Glúteo máximo','Posteriores',0,'Deitado de costas, joelhos dobrados e pés firmes|Halter apoiado sobre o quadril|Suba o quadril apertando os glúteos e segure 1 s','Arquear a lombar no topo|Empurrar pela ponta dos pés');
X('coice4','Coice de glúteo em quatro apoios','kick','bw','Glúteos','Glúteo máximo','Posteriores e core',0,'Mãos sob os ombros e joelhos sob o quadril|Empurre o calcanhar para o teto com o joelho dobrado|Quadril nivelado, sem girar','Arquear a lombar|Balançar o tronco');
X('frogpump','Frog pump (ponte com pés unidos)','hip','bw','Glúteos','Glúteo máximo','Adutores',0,'Deitado, solas dos pés unidas e joelhos abertos|Suba o quadril rápido e aperte os glúteos|Séries longas, 20 a 30 repetições','Usar a lombar em vez do glúteo|Descer sem controle');
X('nordica','Flexão nórdica','gm','bw','Posterior','Posteriores da coxa','Glúteos e panturrilhas',0,'Ajoelhado, calcanhares presos (parceiro ou apoio)|Desça o corpo inteiro reto, o mais devagar possível|Amorteça com as mãos e volte empurrando','Dobrar o quadril|Despencar sem controle');
X('flexorah','Flexora deitado com halter','kick','db','Posterior','Posteriores da coxa','Panturrilhas',0,'Deitado de bruços no banco, halter preso entre os pés|Dobre os joelhos trazendo o halter perto dos glúteos|Desça devagar','Tirar o quadril do banco|Soltar o halter de uma vez');
X('ponteposter','Ponte com pés no banco (posterior)','hip','bw','Posterior','Posteriores da coxa','Glúteos',0,'Costas no chão e calcanhares sobre o banco, pernas quase estendidas|Suba o quadril empurrando os calcanhares|Desça devagar','Joelhos muito dobrados (vira exercício de glúteo)|Arquear a lombar');
X('deadbug','Dead bug','crunch','bw','Abdômen','Transverso e reto do abdômen','Flexores do quadril',0,'Deitado, braços para o teto e joelhos a 90°|Estenda braço e perna opostos devagar|Lombar colada no chão o tempo todo','Lombar descolando|Movimento rápido');
X('canoa','Canoa (hollow hold)','crunch','bw','Abdômen','Reto do abdômen','Flexores do quadril',0,'Deitado, lombar pressionada no chão|Tire ombros e pernas do chão, braços estendidos atrás da cabeça|Segure a posição respirando','Lombar arqueada|Prender a respiração');
X('abdrev','Abdominal reverso','crunch','bw','Abdômen','Reto do abdômen (porção inferior)','Flexores do quadril',0,'Deitado, mãos ao lado do corpo e joelhos dobrados|Enrole o quadril trazendo os joelhos ao peito|Desça devagar sem encostar os pés','Embalo com as pernas|Puxar com o pescoço');
X('abdtrad','Abdominal tradicional (crunch)','crunch','bw','Abdômen','Reto do abdômen','Oblíquos',0,'Deitado, joelhos dobrados e mãos atrás da cabeça|Suba só até tirar as escápulas do chão|Expire subindo e desça devagar','Puxar a cabeça com as mãos|Subir com embalo');
X('carregaun','Carregamento unilateral (mala)','shrug','db','Abdômen','Oblíquos e quadrado lombar','Antebraço e trapézio',0,'Halter pesado em uma mão só|Caminhe com o tronco reto, sem tombar para o lado|Troque de mão a cada percurso','Inclinar o tronco|Ombro caído');
X('pranchaarr','Prancha com arrasto de halter','pushup','db','Abdômen','Core (anti-rotação)','Ombros e peito',0,'Prancha alta com um halter ao lado do corpo|Puxe o halter para o outro lado com a mão oposta|Quadril parado, sem girar','Girar o quadril|Pés muito juntos');
X('scott','Rosca Scott com barra (banco inclinado)','curl','bb','Bíceps','Bíceps braquial','Braquial',0,'Braços apoiados no encosto de um banco inclinado|Suba sem tirar os cotovelos do apoio|Desça até quase estender, sem travar','Levantar os cotovelos|Soltar a barra na descida');
X('waiter','Rosca Waiter (halter com as duas mãos)','curl','db','Bíceps','Bíceps braquial','Braquial',0,'Segure uma ponta do halter com as duas palmas, como uma bandeja|Cotovelos colados no corpo|Suba até a altura do peito','Balançar o tronco|Cotovelos abrindo');
X('flexdiam','Flexão diamante','pushup','bw','Tríceps','Tríceps','Peitoral e ombros',1,'Mãos juntas formando um diamante sob o peito|Cotovelos junto ao corpo|Corpo reto, desça até o peito tocar as mãos','Cotovelos abertos|Quadril caindo');
X('paralelas','Mergulho nas paralelas','tri','bw','Tríceps','Tríceps e peitoral inferior','Ombros',1,'Braços estendidos sobre as barras, ombros para baixo|Desça até o cotovelo a 90°|Tronco reto foca o tríceps; inclinado, o peito','Descer demais e forçar o ombro|Encolher os ombros');
X('ytw','Y-T-W no banco inclinado','lateral','db','Ombros','Deltoide posterior e trapézio médio','Manguito rotador',0,'Deitado de bruços no banco inclinado, halteres bem leves|Faça um Y, depois um T e depois um W com os braços|Polegares para cima e escápulas apertadas','Carga pesada|Encolher os ombros');
X('cubanpress','Cuban press com halteres','upright','db','Ombros','Manguito rotador e deltoides','Trapézio',0,'Halteres leves, suba como uma remada alta até os cotovelos na altura dos ombros|Gire os antebraços para cima mantendo os cotovelos|Empurre acima da cabeça e volte na ordem inversa','Carga pesada|Cotovelos caindo antes de girar');
X('svend','Svend press (anilha ou halter)','front','db','Peito','Peitoral (porção interna)','Deltoide anterior',0,'Aperte uma anilha (ou halter) entre as palmas na frente do peito|Empurre para frente apertando as mãos o tempo todo|Volte devagar sem soltar a pressão','Carga pesada|Afrouxar as mãos');
X('flexarq','Flexão arqueiro','pushup','bw','Peito','Peitoral maior','Tríceps e ombros',1,'Mãos bem abertas|Desça para um lado, dobrando um braço e esticando o outro|Alterne os lados','Quadril girando|Descer pouco');
X('reminv','Remada invertida (barra no rack)','row','bw','Costas','Dorsais e romboides','Bíceps e deltoide posterior',1,'Barra na altura do quadril, corpo reto embaixo dela|Puxe o peito até a barra apertando as escápulas|Desça controlando','Quadril caindo|Puxar só com os braços');
X('seal','Remada Seal (deitado no banco)','row','db','Costas','Dorsais e romboides','Bíceps e deltoide posterior',1,'Deitado de bruços em um banco alto, halteres pendurados|Puxe até a lateral do tronco sem tirar o peito do banco|Desça até esticar os braços','Tirar o peito do banco|Balançar');
X('rottor','Rotação torácica em quatro apoios','crunch','bw','Mobilidade','Coluna torácica','Ombros',0,'Em quatro apoios, uma mão atrás da cabeça|Gire o cotovelo para o teto olhando para ele|Volte até o cotovelo tocar o braço de apoio','Girar o quadril|Movimento rápido');
X('quad9090','Quadril 90/90','lunge','bw','Mobilidade','Rotadores do quadril','Glúteos',0,'Sentado com as duas pernas dobradas a 90°, uma à frente e outra ao lado|Tronco alto e incline à frente sobre a perna da frente|Troque de lado girando os joelhos','Arredondar as costas|Forçar a dor');
X('gatovaca','Gato-vaca','crunch','bw','Mobilidade','Coluna','Core',0,'Em quatro apoios|Arredonde as costas olhando para o umbigo|Depois afunde a coluna olhando para frente, devagar','Movimento rápido|Prender a respiração');
X('ombrobast','Abertura de ombro com bastão','lateral','bw','Mobilidade','Ombros e peitoral','Manguito rotador',0,'Segure um bastão ou cabo de vassoura com as mãos bem afastadas|Passe por cima da cabeça até atrás do corpo, braços estendidos|Volte devagar; aproxime as mãos aos poucos','Dobrar os cotovelos|Arquear a lombar');
X('agachprof','Agachamento profundo com alcance','squat','bw','Mobilidade','Quadril e tornozelos','Coluna torácica',0,'Desça no agachamento mais fundo possível, calcanhares no chão|Cotovelos empurram os joelhos para fora|Estenda um braço para o teto girando o tronco','Calcanhar saindo do chão|Costas muito arredondadas');
X('worldgreat','Maior alongamento do mundo','lunge','bw','Mobilidade','Quadril, posteriores e coluna torácica','Ombros',0,'Afundo longo com as mãos no chão por dentro do pé da frente|Leve o cotovelo até o tornozelo|Gire o tronco e estenda o braço para o teto','Joelho de trás afundando|Pressa');
X('tornoz','Mobilidade de tornozelo na parede','lunge','bw','Mobilidade','Tornozelos','Panturrilhas',0,'Pé a um palmo da parede, joelho da frente apontando para ela|Leve o joelho até tocar a parede sem tirar o calcanhar|Afaste o pé aos poucos','Calcanhar levantando|Joelho caindo para dentro');
X('legpress','Leg press 45°','squat','mq','Pernas','Quadríceps e glúteos','Posteriores e adutores',1,'Costas e quadril colados no encosto|Pés na largura dos ombros, no meio da plataforma|Desça até 90° sem tirar o quadril e suba sem travar os joelhos','Quadril saindo do encosto|Joelhos caindo para dentro');
X('hackmq','Agachamento hack na máquina','squat','mq','Pernas','Quadríceps','Glúteos',1,'Costas no encosto e ombros sob as almofadas|Pés um pouco à frente|Desça fundo controlando e suba pelo meio do pé','Calcanhar saindo|Joelhos para dentro');
X('smith','Agachamento no Smith','squat','mq','Pernas','Quadríceps e glúteos','Posteriores',1,'Barra guiada no trapézio, pés um pouco à frente|Desça até a coxa paralela|Suba empurrando o chão','Pés embaixo da barra demais|Lombar arredondando');
X('extensora','Cadeira extensora','kick','mq','Pernas','Quadríceps','—',0,'Joelho alinhado ao eixo da máquina|Estenda as pernas e segure 1 s no topo|Desça devagar','Tirar o quadril do banco|Descer de uma vez');
X('flexdeit','Mesa flexora','kick','mq','Posterior','Posteriores da coxa','Panturrilhas',0,'Deitado de bruços, rolo acima dos calcanhares|Dobre os joelhos sem tirar o quadril da mesa|Desça devagar','Quadril subindo|Balançar');
X('flexsent','Cadeira flexora','kick','mq','Posterior','Posteriores da coxa','Panturrilhas',0,'Sentado, joelho alinhado ao eixo e coxa presa pela almofada|Puxe os calcanhares para baixo e para trás|Volte devagar','Tirar o quadril do banco|Descer de uma vez');
X('abdutora','Cadeira abdutora','hip','mq','Glúteos','Glúteo médio','Glúteo mínimo',0,'Sentado com as costas apoiadas|Abra as pernas contra as almofadas e segure 1 s|Volte devagar sem bater os pesos','Usar embalo|Tirar o quadril do banco');
X('adutora','Cadeira adutora','hip','mq','Pernas','Adutores','—',0,'Sentado com as costas apoiadas, pernas abertas|Feche as pernas contra as almofadas|Volte devagar até sentir o alongamento','Abrir demais|Usar embalo');
X('gluteomq','Glúteo na polia (coice)','kick','cb','Glúteos','Glúteo máximo','Posteriores',0,'Tornozeleira presa à polia baixa|Tronco levemente inclinado, apoiado no aparelho|Leve a perna para trás apertando o glúteo','Arquear a lombar|Girar o quadril');
X('pantmq','Panturrilha em pé na máquina','calf','mq','Panturrilha','Gastrocnêmio','Sóleo',0,'Ombros sob as almofadas, ponta dos pés no degrau|Desça o calcanhar até alongar|Suba o máximo e segure 1 s','Dobrar os joelhos|Repetições curtas');
X('pantleg','Panturrilha no leg press','calf','mq','Panturrilha','Gastrocnêmio','Sóleo',0,'Pernas estendidas, só a ponta dos pés na plataforma|Empurre com os dedos e volte alongando|Joelhos estendidos, sem travar','Dobrar os joelhos|Pés escorregando');
X('pantsent','Panturrilha sentado na máquina','calf','mq','Panturrilha','Sóleo','Gastrocnêmio',0,'Sentado, almofada sobre as coxas perto dos joelhos|Desça os calcanhares e suba o máximo|Segure 1 s no topo','Embalo|Repetições curtas');
X('puxada','Puxada frontal na polia','pullup','cb','Costas','Latíssimo do dorso','Bíceps e romboides',1,'Pegada um pouco mais aberta que os ombros|Puxe a barra até a parte de cima do peito, peito para frente|Volte esticando os braços','Puxar atrás da nuca|Inclinar demais o tronco');
X('puxadasup','Puxada supinada na polia','pullup','cb','Costas','Latíssimo do dorso','Bíceps',1,'Pegada supinada na largura dos ombros|Puxe até o peito levando os cotovelos para baixo|Volte devagar','Balançar o tronco|Encurtar a descida');
X('puxadatri','Puxada com triângulo','pullup','cb','Costas','Latíssimo do dorso','Romboides e bíceps',1,'Pegue o triângulo (pegada neutra)|Puxe até o peito com os cotovelos colados|Volte esticando bem','Inclinar para trás demais|Encolher os ombros');
X('remsent','Remada sentada na polia','row','cb','Costas','Dorsais e romboides','Bíceps e deltoide posterior',1,'Pés apoiados, joelhos levemente dobrados|Puxe o triângulo até o abdômen, peito aberto|Volte sem arredondar as costas','Balançar o tronco|Arredondar a lombar');
X('remmaq','Remada na máquina (articulada)','row','mq','Costas','Dorsais e romboides','Bíceps',1,'Peito apoiado na almofada|Puxe as alças levando os cotovelos para trás|Volte devagar alongando','Tirar o peito do apoio|Encolher os ombros');
X('pulldown','Pulldown com braços estendidos','pullover','cb','Costas','Latíssimo do dorso','Tríceps (cabeça longa)',0,'Em pé de frente para a polia alta, barra reta|Braços quase estendidos, leve a barra até as coxas|Volte até a altura da cabeça','Dobrar os cotovelos|Usar o tronco');
X('graviton','Barra fixa assistida (graviton)','pullup','mq','Costas','Latíssimo do dorso','Bíceps',1,'Joelhos na plataforma; mais peso = mais ajuda|Puxe até o queixo passar a barra|Diminua a ajuda com o tempo','Descer de uma vez|Balançar');
X('supmaq','Supino máquina (chest press)','bench','mq','Peito','Peitoral maior','Tríceps e deltoide anterior',1,'Alças na altura do meio do peito|Escápulas encaixadas no encosto|Empurre sem travar os cotovelos e volte devagar','Ombros saindo do encosto|Descer de uma vez');
X('voador','Voador (peck deck)','fly','mq','Peito','Peitoral maior','Deltoide anterior',0,'Cotovelos levemente dobrados e na altura dos ombros|Feche os braços na frente do peito e aperte 1 s|Abra devagar até alongar','Ombros subindo|Abrir demais');
X('crossover','Crossover na polia','fly','cb','Peito','Peitoral maior','Deltoide anterior',0,'Polias altas, um passo à frente e tronco levemente inclinado|Junte as mãos na frente do quadril num arco|Volte devagar com os cotovelos levemente dobrados','Virar um supino|Ombros para frente');
X('crossbaixo','Crossover de baixo para cima','fly','cb','Peito','Peitoral superior','Deltoide anterior',0,'Polias baixas, palmas para cima|Suba as mãos num arco até a altura dos ombros|Desça controlando','Dobrar muito os cotovelos|Usar o tronco');
X('supsmith','Supino inclinado no Smith','bench','mq','Peito','Peitoral superior','Tríceps e deltoide anterior',1,'Banco a 30° sob a barra guiada|Desça até a parte de cima do peito|Empurre sem travar os cotovelos','Banco desalinhado|Quicar a barra');
X('desenvmq','Desenvolvimento na máquina','ohp','mq','Ombros','Deltoide anterior e médio','Tríceps',1,'Costas no encosto, alças na altura dos ombros|Empurre para cima sem travar|Desça até as mãos na altura das orelhas','Arquear a lombar|Descer de uma vez');
X('latpolia','Elevação lateral na polia','lateral','cb','Ombros','Deltoide médio','Trapézio',0,'Polia baixa, cabo passando na frente do corpo|Suba o braço pela lateral até a altura do ombro|Desça devagar','Encolher o ombro|Usar o tronco');
X('facepull','Face pull na polia','row','cb','Ombros','Deltoide posterior','Trapézio médio e manguito',0,'Corda na polia na altura do rosto|Puxe em direção à testa abrindo as mãos|Cotovelos altos, aperte as escápulas','Cotovelos baixos|Puxar para o peito');
X('voadorinv','Crucifixo invertido na máquina','fly','mq','Ombros','Deltoide posterior','Romboides',0,'Sentado de frente para o encosto do peck deck|Braços na altura dos ombros, cotovelos levemente dobrados|Abra até a linha do corpo e volte devagar','Encolher os ombros|Usar embalo');
X('roscapolia','Rosca direta na polia','curl','cb','Bíceps','Bíceps braquial','Braquial',0,'Barra reta na polia baixa|Cotovelos colados ao corpo|Suba até o peito e desça sem soltar a tensão','Balançar|Cotovelos para frente');
X('roscabayes','Rosca Bayesiana na polia','curl','cb','Bíceps','Bíceps braquial (cabeça longa)','Braquial',0,'De costas para a polia baixa, um passo à frente|Braço estendido para trás|Faça a rosca sem levar o cotovelo à frente','Cotovelo avançando|Encurtar a descida');
X('scottmq','Rosca Scott na máquina','curl','mq','Bíceps','Bíceps braquial','Braquial',0,'Braços apoiados na almofada inclinada|Suba sem tirar os cotovelos|Desça até quase estender','Levantar os cotovelos|Descer de uma vez');
X('tripulley','Tríceps pulley (barra)','tri','cb','Tríceps','Tríceps','—',0,'Polia alta, barra reta ou V|Cotovelos colados ao corpo|Estenda até o fim e volte até 90°','Cotovelos abrindo|Inclinar o tronco');
X('tricorda','Tríceps corda na polia','tri','cb','Tríceps','Tríceps (cabeça lateral)','—',0,'Corda na polia alta|Cotovelos fixos ao lado do corpo|No fim, abra as pontas da corda para fora','Cotovelos subindo|Balançar');
X('trifrpolia','Tríceps francês na polia','skull','cb','Tríceps','Tríceps (cabeça longa)','—',0,'De costas para a polia, corda atrás da cabeça|Cotovelos apontando para frente, fixos|Estenda os braços à frente e acima','Cotovelos abrindo|Arquear a lombar');
X('mergmq','Mergulho na máquina','tri','mq','Tríceps','Tríceps','Peitoral inferior',1,'Sentado, alças ao lado do corpo|Empurre para baixo até esticar os braços|Volte até 90° sem encolher os ombros','Ombros subindo|Descer demais');
X('abdpolia','Abdominal ajoelhado na polia','crunch','cb','Abdômen','Reto do abdômen','Oblíquos',0,'Ajoelhado, corda atrás da cabeça|Enrole o tronco levando os cotovelos aos joelhos|Quadril parado, volte devagar','Sentar nos calcanhares|Puxar com os braços');
X('pallof','Pallof press na polia','front','cb','Abdômen','Core (anti-rotação)','Oblíquos',0,'De lado para a polia, alça junto ao peito|Estenda os braços à frente sem deixar o tronco girar|Segure 2 s e volte','Girar o tronco|Pés juntos');
X('lenhador','Lenhador na polia (woodchop)','crunch','cb','Abdômen','Oblíquos','Core e ombros',0,'Polia alta, segure a alça com as duas mãos|Puxe na diagonal até o quadril oposto girando o tronco|Gire também o pé de trás','Usar só os braços|Movimento rápido');
const GROUPS=['Todos',...new Set(Object.values(EX).map(x=>x.g))];
const EQN={bb:'Barra',db:'Halteres',bar:'Barra fixa',bw:'Peso corporal',mq:'Máquina',cb:'Polia'};

/* ---------- programas ---------- */
const TECH={
 cl:{n:'Cluster',d:'Séries curtas e pesadas (cerca de 85% da sua carga máxima), com só 10–15 s de pausa entre elas. Pesado, mas sem chegar à falha.'},
 f:{n:'Falha concêntrica',d:'Em toda série, vá até não conseguir completar mais uma subida com boa técnica.'},
 pico:{n:'Pico de contração',d:'Segure 2 s na posição de contração máxima em cada repetição, apertando o músculo-alvo.'},
 rp:{n:'Rest-pause',d:'Vá à falha, descanse 15 s e faça mais repetições com a mesma carga. Repita mais uma vez.'},
 drop:{n:'Drop set',d:'Na última série, ao falhar, tire 20–30% da carga e continue sem descanso. Faça duas quedas.'},
 exc:{n:'Excêntrica lenta',d:'Suba normalmente e desça bem devagar, contando os segundos indicados em Vel. C/E.'},
 ft:{n:'Falha total',d:'Falha na subida, segure parado o quanto aguentar e termine com descidas lentas até não controlar mais.'},
 ns:{n:'Non stop',d:'Sem pausas no topo nem embaixo: tensão contínua do começo ao fim da série.'},
 ss:{n:'Bi-set',d:'Emende com o exercício seguinte marcado como bi-set, sem descanso entre os dois.'},
 tempo:{n:'Cadência 3-1-1',d:'Três segundos descendo, um de pausa, um subindo.'},
 amrap:{n:'Última até a falha',d:'Na última série, faça o máximo de repetições com técnica limpa.'}
};
const PR={
 fb:{n:'Full Body A/B',lv:'Iniciante',d:'3 dias',eq:'bb',desc:'Corpo inteiro em cada sessão, alternando A e B. Técnicas leves (excêntrica lenta e pico de contração) para aprender a sentir o músculo.',days:[
  {n:'Treino A',ex:[['agach',3,8,10,120,'exc','1/3'],['supino',3,8,10,120,'exc','1/3'],['remada',3,8,10,90,'pico','1/2'],['desenvh',2,10,12,75,'','1/2'],['lateral',2,12,15,60,'pico','1/2'],['rosca',2,10,12,60,'f','1/2'],['abdpeso',2,12,15,45,'pico','1/2']]},
  {n:'Treino B',ex:[['terra',3,5,6,150,'','1/2'],['supinch',3,8,10,90,'exc','1/3'],['remadaun',3,10,12,75,'pico','1/2'],['afundo',3,10,12,75,'','1/2'],['testah',2,12,15,60,'f','1/2'],['pantu',3,12,15,45,'pico','1/2']]}]},
 f55:{n:'Força 5×5',lv:'Iniciante e intermediário',d:'3 dias',eq:'bb',fixed:1,desc:'Poucos exercícios, muito peso, sem técnicas extras. Toda vez que completar 5×5, a carga sobe 2,5 kg.',days:[
  {n:'Treino A',ex:[['agach',5,5,5,180,'','1/2'],['supino',5,5,5,180,'','1/2'],['remada',5,5,5,150,'','1/2']]},
  {n:'Treino B',ex:[['agach',5,5,5,180,'','1/2'],['desenv',5,5,5,180,'','1/2'],['terra',1,5,5,240,'','1/2']]}]},
 abc:{n:'ABC Hipertrofia',lv:'Intermediário',d:'3 ou 6 dias',eq:'bb',desc:'A divisão clássica: A peito e tríceps, B costas e bíceps, C pernas e ombros. Cada treino abre com um cluster pesado no exercício principal e segue com técnicas de intensidade.',days:[
  {n:'A · Peito e tríceps',ex:[['supino',7,3,3,15,'cl','1/1'],['supino',3,6,12,60,'f','1/1'],['supinch',3,6,12,20,'rp','1/1'],['crucinc',3,10,15,45,'pico','1/3'],['pullover',3,10,12,45,'exc','1/4'],['testa',3,8,12,20,'rp','1/1'],['coice',3,12,15,45,'drop','1/3']]},
  {n:'B · Costas e bíceps',ex:[['remada',7,3,3,15,'cl','1/1'],['remadaun',3,6,12,60,'f','1/1'],['cavalinho',3,8,12,45,'pico','1/3'],['cruzinv',4,10,15,45,'pico','1/1'],['encolh',3,10,15,45,'pico','1/2'],['rosca',3,6,12,20,'rp','1/1'],['roscaconc',3,8,12,45,'pico','1/3'],['martelo',3,8,12,45,'f','1/1']]},
  {n:'C · Pernas e ombros',ex:[['agach',7,3,3,20,'cl','1/1'],['agach',3,6,12,90,'f','1/1'],['bulgaro',3,8,12,60,'exc','1/4'],['stiff',3,8,12,60,'exc','1/3'],['desenvh',3,6,12,45,'f','1/1'],['lateral',4,10,15,20,'rp','1/1'],['frontal',3,10,15,45,'pico','1/3'],['pantu',4,12,20,30,'ns','1/1']]}]},
 ul:{n:'Upper / Lower',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Superiores e inferiores duas vezes por semana: um dia pesado (força, sem técnicas nos básicos) e outro de volume com rest-pause, drop set e bi-sets.',days:[
  {n:'Superiores A · força',ex:[['supino',4,5,6,150,'','1/2'],['remada',4,6,8,120,'','1/2'],['supinch',3,8,10,90,'f','1/1'],['desenvh',3,8,10,90,'f','1/1'],['rosca',3,8,10,60,'pico','1/2'],['testa',3,8,10,60,'exc','1/3']]},
  {n:'Inferiores A · força',ex:[['agach',4,5,6,180,'','1/2'],['stiff',3,8,10,120,'exc','1/3'],['bulgaro',3,8,10,90,'f','1/1'],['pantu',4,10,15,45,'pico','1/2'],['abdpeso',3,10,15,45,'pico','1/2']]},
  {n:'Superiores B · volume',ex:[['supinoh',4,8,12,75,'rp','1/1'],['remadaun',4,10,12,75,'f','1/1'],['crucinc',3,12,15,45,'pico','1/3'],['lateral',4,12,20,45,'drop','1/1'],['cruzinv',3,12,15,45,'pico','1/1'],['martelo',3,10,12,45,'ss','1/1'],['frances',3,10,15,60,'ss','1/2']]},
  {n:'Inferiores B · volume',ex:[['terra',3,4,6,180,'','1/2'],['agachfront',3,6,8,150,'','1/2'],['pelvica',4,8,12,75,'pico','1/2'],['passada',3,10,12,60,'f','1/1'],['pantusent',4,12,20,30,'rp','1/1'],['russo',3,12,20,45,'ns','1/1']]}]},
 ppl:{n:'Push / Pull / Legs',lv:'Avançado',d:'6 dias (ciclo de 3, duas vezes)',eq:'bb',desc:'Empurrar, puxar e pernas, com cluster no exercício principal e técnicas de intensidade nos isoladores.',days:[
  {n:'Push · empurrar',ex:[['supino',7,3,3,15,'cl','1/1'],['supinch',3,8,10,60,'f','1/1'],['desenvh',3,8,10,60,'f','1/1'],['crucifixo',3,12,15,45,'pico','1/3'],['lateral',4,12,20,20,'rp','1/1'],['testa',3,8,12,45,'exc','1/3'],['frances',3,10,15,45,'drop','1/1']]},
  {n:'Pull · puxar',ex:[['terra',3,4,6,180,'','1/2'],['remada',7,3,3,15,'cl','1/1'],['remadaun',3,8,12,60,'f','1/1'],['cruzinv',3,12,15,45,'pico','1/1'],['encolhh',3,10,15,45,'pico','1/2'],['rosca',3,8,12,45,'ss','1/1'],['martelo',3,10,15,45,'ss','1/1']]},
  {n:'Legs · pernas',ex:[['agach',7,3,3,20,'cl','1/1'],['agach',3,6,10,120,'f','1/1'],['bulgaro',3,8,12,75,'ft','1/2'],['stiff',3,8,10,90,'exc','1/4'],['pelvica',3,8,12,60,'pico','1/2'],['pantu',4,12,20,30,'ns','1/1'],['abdpeso',3,12,15,45,'drop','1/1']]}]},
 int:{n:'Intensivo 5 dias',lv:'Avançado',d:'5 dias (segunda a sexta)',eq:'bb',desc:'Alta intensidade em todos os exercícios: cluster para abrir, depois falha concêntrica, rest-pause, pico de contração, drop set, excêntrica lenta, falha total e non stop. Descansos curtos.',days:[
  {n:'Segunda · Costas e bíceps',ex:[['remada',7,3,3,10,'cl','1/1'],['remadaun',3,6,12,40,'f','1/1'],['cavalinho',3,6,12,40,'pico','1/3'],['remsup',3,6,12,15,'rp','1/1'],['cruzinv',4,6,12,40,'pico','1/1'],['roscainc',3,6,12,15,'rp','1/1'],['roscaalt',3,6,12,40,'pico','1/1'],['martelo',3,6,12,40,'f','1/1']]},
  {n:'Terça · Peito e tríceps',ex:[['supino',7,3,3,10,'cl','1/1'],['supino',3,6,12,40,'f','1/1'],['supinch',3,6,12,15,'rp','1/1'],['crucinc',3,6,12,40,'pico','1/3'],['lateral',4,6,12,15,'rp','1/1'],['testa',3,6,12,15,'rp','1/1'],['coice',3,6,12,40,'drop','1/3'],['abdpeso',4,6,12,40,'drop','1/3']]},
  {n:'Quarta · Pernas',ex:[['agach',7,3,3,10,'cl','1/1'],['agach',3,6,12,60,'f','1/1'],['bulgaro',3,8,15,15,'rp','1/1'],['agachfront',3,8,15,40,'exc','1/10'],['afundo',3,10,20,40,'ft','1/1'],['stiff',3,8,15,40,'ns','1/1'],['pelvica',3,6,12,40,'pico','1/3'],['pantu',4,10,20,30,'ns','1/1']]},
  {n:'Quinta · Ombros e trapézio',ex:[['desenv',7,3,3,10,'cl','1/1'],['desenvh',3,6,12,40,'f','1/1'],['arnold',3,6,12,15,'rp','1/1'],['lateral',4,6,12,40,'drop','1/3'],['frontal',3,6,12,40,'pico','1/3'],['remalta',3,6,12,40,'ns','1/1'],['encolh',4,6,12,40,'pico','1/1'],['russo',3,12,20,40,'ns','1/1']]},
  {n:'Sexta · Posterior e braços',ex:[['terra',7,3,3,15,'cl','1/1'],['stiffh',3,6,12,40,'exc','1/4'],['pelvicah',3,8,15,40,'pico','1/3'],['rosca21',3,21,21,60,'ns','1/1'],['francesb',3,6,12,15,'rp','1/1'],['martelo',3,6,12,40,'ft','1/1'],['testah',3,6,12,40,'drop','1/1'],['punho',3,12,20,30,'ns','1/1']]}]},
 casa:{n:'Só halteres',lv:'Todos os níveis',d:'3 dias',eq:'db',desc:'Para treinar em casa com um par de halteres ajustáveis. Como a carga é limitada, as técnicas (rest-pause, drop set, non stop) fazem o trabalho pesado.',days:[
  {n:'Treino A',ex:[['goblet',3,10,15,60,'exc','1/3'],['supinoh',3,8,12,20,'rp','1/1'],['remadaun',3,10,12,60,'pico','1/2'],['crucifixo',3,12,15,45,'pico','1/3'],['lateral',3,12,20,45,'drop','1/1'],['martelo',3,10,12,45,'ss','1/1'],['coice',3,12,15,45,'ss','1/2']]},
  {n:'Treino B',ex:[['stiffh',3,10,12,60,'exc','1/4'],['bulgaro',3,10,12,60,'f','1/1'],['arnold',3,8,12,45,'f','1/1'],['remadah',3,10,12,60,'pico','1/2'],['frances',3,10,15,20,'rp','1/1'],['pantusent',3,15,20,30,'ns','1/1'],['russo',3,12,20,45,'ns','1/1']]}]}
};
PR.costas={n:'Costas Monstruosas',lv:'Intermediário e avançado',d:'5 dias',eq:'bb',desc:'Especialização em costas: um dia de espessura (cargas pesadas, remadas e rack pull) e um dia de largura (barras fixas, pullover e remadas unilaterais), mais peito, pernas e braços. Sem barra fixa? Use "Trocar exercício".',days:[
 {n:'Costas · espessura',ex:[['rackpull',6,3,3,20,'cl','1/1'],['remada',4,6,8,90,'f','1/1'],['pendlay',3,5,6,120,'','1/1'],['kroc',2,15,25,90,'f','1/1'],['meadows',3,8,12,60,'pico','1/2'],['encolh',4,8,12,45,'pico','1/1']]},
 {n:'Peito e ombros',ex:[['supino',4,5,8,120,'','1/2'],['supinch',3,8,12,60,'rp','1/1'],['desenvh',3,8,10,75,'f','1/1'],['lateral',4,12,20,20,'rp','1/1'],['crucinc',3,12,15,45,'pico','1/3']]},
 {n:'Pernas',ex:[['agach',4,5,8,150,'','1/2'],['stiff',3,8,10,90,'exc','1/3'],['bulgaro',3,8,12,60,'f','1/1'],['pelvica',3,8,12,60,'pico','1/2'],['pantu',4,10,15,30,'ns','1/1']]},
 {n:'Costas · largura',ex:[['barralarga',4,6,10,90,'exc','1/3'],['pullover',3,10,15,45,'pico','1/3'],['remadaun',4,8,12,60,'f','1/1'],['remapoiada',3,10,12,45,'pico','1/2'],['cruzinc',3,12,20,30,'drop','1/1'],['yraise',3,10,15,45,'pico','1/2']]},
 {n:'Braços e abdômen',ex:[['rosca',4,6,10,60,'rp','1/1'],['testa',4,6,10,60,'rp','1/1'],['martelo',3,10,12,45,'ss','1/1'],['frances',3,10,12,45,'ss','1/2'],['zottman',2,10,12,45,'exc','1/3'],['rollout',3,8,12,45,'exc','1/3']]}]};
PR.vshape={n:'Shape em V',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'O "V": costas largas, ombros laterais cheios e cintura fina. Muito volume para dorsais e deltoide lateral, core forte e cardio para a definição.',days:[
 {n:'Superior V · largura',ex:[['barralarga',4,6,10,90,'exc','1/3'],['pullover',3,10,15,45,'pico','1/3'],['remadaun',3,8,12,60,'f','1/1'],['lateral',5,12,20,30,'rp','1/1'],['lateralun',3,12,15,30,'drop','1/2'],['cruzinc',3,12,15,30,'pico','1/1']]},
 {n:'Inferior e core',ex:[['agach',4,6,8,150,'','1/2'],['stiff',3,8,10,90,'exc','1/3'],['afundorev',3,10,12,60,'f','1/1'],['pantu',4,12,15,30,'ns','1/1'],['rollout',3,8,12,45,'exc','1/3'],['russo',3,12,20,30,'ns','1/1']]},
 {n:'Superior V · força',ex:[['desenv',4,5,6,150,'','1/2'],['remada',4,6,8,120,'','1/2'],['supinch',3,8,10,75,'f','1/1'],['chinup',3,6,10,90,'f','1/2'],['lateral',4,15,20,20,'drop','1/1'],['yraise',3,12,15,30,'pico','1/2']]},
 {n:'Braços e ombros',ex:[['rosca',3,8,12,45,'ss','1/1'],['testa',3,8,12,45,'ss','1/1'],['zottman',3,10,12,45,'pico','1/3'],['jmpress',3,8,10,60,'f','1/1'],['lateral',3,15,20,20,'ns','1/1'],['prancha',3,30,60,45,'','1/1']]}]};

/* especializações */
const SUPA=[['supino',4,6,10,90,'f','1/1'],['remada',4,6,10,90,'f','1/1'],['desenvh',3,8,10,75,'','1/2'],['rosca',3,8,12,45,'ss','1/1'],['testa',3,8,12,45,'ss','1/1']];
const SUPB=[['supinch',4,8,12,75,'f','1/1'],['remadaun',4,8,12,60,'f','1/1'],['lateral',3,12,20,30,'rp','1/1'],['martelo',3,10,12,45,'ss','1/1'],['frances',3,10,15,45,'ss','1/2']];
const INF=[['agach',4,6,10,120,'','1/2'],['stiff',3,8,10,90,'exc','1/3'],['bulgaro',3,8,12,60,'f','1/1'],['pantu',3,12,15,30,'ns','1/1']];
PR.costas.spec='Costas';PR.vshape.spec='Costas e ombros';
PR.peito={spec:'Peito',n:'Peitoral de Aço',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Peito duas vezes por semana: um dia de força (supino com pausa em cluster) e um de volume com rest-pause, drop set e pullover. O resto do corpo fica em manutenção.',days:[
 {n:'Peito · força',ex:[['supinopausa',6,3,3,20,'cl','1/1'],['supino',4,5,8,120,'','1/2'],['supinch',3,8,10,75,'f','1/1'],['crucifixo',3,10,15,45,'pico','1/3'],['supfech',3,6,10,75,'','1/2']]},
 {n:'Costas e bíceps',ex:[['remada',4,6,10,90,'f','1/1'],['remadaun',3,8,12,60,'f','1/1'],['cruzinv',3,12,15,45,'pico','1/1'],['rosca',3,8,12,30,'rp','1/1']]},
 {n:'Peito · volume',ex:[['supinch',4,8,12,20,'rp','1/1'],['supinc',3,8,12,75,'f','1/1'],['crucinc',3,12,15,30,'drop','1/3'],['pullover',3,10,15,45,'exc','1/4'],['supchao',3,10,15,30,'ns','1/1']]},
 {n:'Pernas e ombros',ex:[['agach',4,6,10,120,'','1/2'],['stiff',3,8,10,90,'exc','1/3'],['desenvh',3,8,10,75,'f','1/1'],['lateral',4,12,20,30,'rp','1/1'],['pantu',3,12,15,30,'ns','1/1']]}]};
PR.bracos={spec:'Bíceps e tríceps',n:'Braços Gigantes',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Bíceps e tríceps com dois dias próprios: um pesado (supino fechado, rosca direta, JM press) e um de bombeamento com rosca 21, drop sets e bi-sets.',days:[
 {n:'Braços · peso',ex:[['supfech',4,5,8,120,'','1/2'],['rosca',4,6,8,75,'','1/2'],['jmpress',3,8,10,60,'f','1/1'],['roscainc',3,8,12,45,'pico','1/3'],['testa',3,8,12,20,'rp','1/1'],['martelo',3,10,12,45,'f','1/1']]},
 {n:'Pernas',ex:INF},
 {n:'Braços · bombeamento',ex:[['rosca21',3,21,21,60,'ns','1/1'],['francesb',3,10,12,45,'drop','1/3'],['spider',3,10,15,30,'drop','1/3'],['coice',3,12,15,30,'pico','1/2'],['zottman',3,10,12,45,'exc','1/3'],['roscaconc',3,12,15,30,'ss','1/1'],['testah',3,12,15,30,'ss','1/1']]},
 {n:'Peito, costas e ombros',ex:[['supino',4,6,10,90,'f','1/1'],['remada',4,6,10,90,'f','1/1'],['desenvh',3,8,10,75,'','1/2'],['lateral',3,12,20,30,'rp','1/1'],['punho',3,15,20,30,'ns','1/1']]}]};
PR.ombros={spec:'Ombros',n:'Ombros 3D',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Ombros redondos e cheios nas três porções: força no desenvolvimento e push press, muito volume de elevações laterais e deltoide posterior para equilibrar.',days:[
 {n:'Ombros · força',ex:[['desenv',6,3,3,20,'cl','1/1'],['pushpress',3,4,6,120,'','1/1'],['desenvz',3,8,10,75,'f','1/1'],['lateral',4,12,20,20,'rp','1/1'],['cruzinc',3,12,15,30,'pico','1/1']]},
 {n:'Pernas',ex:INF},
 {n:'Ombros · volume',ex:[['arnold',4,8,12,60,'f','1/2'],['lateralun',4,12,15,20,'drop','1/3'],['remalta',3,10,12,45,'pico','1/2'],['frontal',3,10,15,30,'ns','1/1'],['yraise',3,12,15,30,'pico','1/2'],['encolhh',3,10,15,45,'pico','1/1']]},
 {n:'Peito, costas e braços',ex:[['supinch',4,8,10,75,'f','1/1'],['remadaun',4,8,12,60,'f','1/1'],['rosca',3,8,12,45,'ss','1/1'],['testa',3,8,12,45,'ss','1/1']]}]};
PR.pernas={spec:'Quadríceps',n:'Pernas de Pilar',lv:'Intermediário e avançado',d:'4 dias',eq:'bb',desc:'Coxas grossas e fortes: agachamento duas vezes por semana (cluster, pausa e frontal), passada até a falha total e goblet non stop para terminar.',days:[
 {n:'Pernas · força',ex:[['agach',6,3,3,20,'cl','1/1'],['agachpausa',3,4,6,150,'','1/2'],['bulgaro',3,8,10,75,'f','1/1'],['stiff',3,8,10,90,'exc','1/3'],['pantub',4,8,12,45,'pico','1/2']]},
 {n:'Superiores A',ex:SUPA},
 {n:'Pernas · volume',ex:[['agachfront',4,6,10,120,'exc','1/3'],['passada',3,12,16,60,'ft','1/1'],['stepup',3,10,12,45,'f','1/1'],['goblet',3,15,20,30,'ns','1/1'],['pantusent',4,12,20,20,'rp','1/1']]},
 {n:'Superiores B',ex:SUPB}]};
PR.posterior={spec:'Glúteos e posteriores',n:'Glúteos e Posteriores de Ferro',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Cadeia posterior forte: terra em cluster, elevação pélvica pesada, stiff com descida lenta e um dia inteiro de volume para glúteos.',days:[
 {n:'Posterior · força',ex:[['terra',6,3,3,20,'cl','1/1'],['pelvica',4,6,10,90,'pico','1/2'],['stiff',3,6,10,90,'exc','1/3'],['bomdia',3,8,10,75,'','1/2'],['pantu',3,12,15,30,'ns','1/1']]},
 {n:'Superiores A',ex:SUPA},
 {n:'Glúteos · volume',ex:[['terrasumo',3,6,8,120,'','1/2'],['pelvicaun',3,10,15,45,'pico','1/2'],['stiffun',3,10,12,45,'exc','1/4'],['afundorev',3,10,12,45,'f','1/1'],['sumo',3,12,15,30,'ns','1/1']]},
 {n:'Superiores B',ex:SUPB}]};
PR.panturrilha={spec:'Panturrilhas',n:'Panturrilhas Rebeldes',lv:'Todos os níveis',d:'4 dias',eq:'bb',desc:'Panturrilha é um músculo teimoso: aqui ela é treinada nos 4 dias, com cargas e técnicas diferentes (pico, excêntrica lenta, rest-pause, falha total e non stop), dentro de um treino de corpo inteiro.',days:[
 {n:'Corpo inteiro A',ex:[['agach',4,6,10,120,'','1/2'],['supino',4,6,10,90,'f','1/1'],['remada',3,8,10,90,'','1/2'],['pantub',4,8,12,45,'pico','1/3'],['pantuun',3,12,15,30,'exc','1/4']]},
 {n:'Corpo inteiro B',ex:[['terra',3,4,6,150,'','1/2'],['desenvh',3,8,10,75,'f','1/1'],['remadaun',3,8,12,60,'f','1/1'],['pantusent',4,15,20,20,'rp','1/1']]},
 {n:'Corpo inteiro C',ex:[['bulgaro',3,8,12,60,'f','1/1'],['supinch',3,8,12,75,'f','1/1'],['cavalinho',3,8,12,75,'pico','1/2'],['pantu',5,10,15,30,'ft','1/1']]},
 {n:'Corpo inteiro D',ex:[['stiff',3,8,10,90,'exc','1/3'],['landmine',3,8,10,60,'','1/2'],['rosca',3,8,12,45,'ss','1/1'],['testa',3,8,12,45,'ss','1/1'],['pantuun',3,12,15,20,'ns','1/1'],['pantusent',3,20,25,20,'ns','1/1']]}]};
PR.abdomen={spec:'Abdômen',n:'Abdômen Trincado',lv:'Todos os níveis',d:'4 dias + cardio',eq:'bb',desc:'Corpo inteiro com compostos pesados para manter o músculo e 2 a 3 exercícios de core em todo treino. Para o abdômen aparecer, combine com cardio e déficit calórico moderado (fase Definição do Plano).',days:[
 {n:'Corpo inteiro A',ex:[['agach',4,6,10,120,'','1/2'],['supino',4,6,10,90,'f','1/1'],['remada',3,8,10,90,'','1/2'],['rollout',3,8,12,45,'exc','1/4'],['russo',3,12,20,30,'ns','1/1']]},
 {n:'Corpo inteiro B',ex:[['terra',3,4,6,150,'','1/2'],['desenvh',3,8,10,75,'f','1/1'],['remadaun',3,8,12,60,'f','1/1'],['abdpeso',4,10,15,30,'pico','1/2'],['prancha',3,30,60,30,'','1/1']]},
 {n:'Corpo inteiro C',ex:[['bulgaro',3,8,12,60,'f','1/1'],['supinch',3,8,12,75,'f','1/1'],['cruzinv',3,12,15,45,'pico','1/1'],['rollout',3,8,12,45,'f','1/1'],['abdpeso',3,12,15,30,'drop','1/1']]},
 {n:'Corpo inteiro D',ex:[['stiff',3,8,10,90,'exc','1/3'],['landmine',3,8,10,60,'','1/2'],['fazendeiro',4,30,40,60,'','1/1'],['russo',3,16,24,30,'ns','1/1'],['prancha',3,30,60,30,'','1/1']]}]};
PR.antebraco={spec:'Antebraço e pegada',n:'Pegada de Ferro',lv:'Todos os níveis',d:'3 dias',eq:'bb',desc:'Antebraços grossos e uma pegada que não solta a barra: puxadas pesadas sem straps, rosca inversa, rosca de punho, Zottman e caminhada do fazendeiro.',days:[
 {n:'Treino A',ex:[['terra',4,4,6,150,'','1/2'],['remada',3,6,10,90,'f','1/1'],['roscainv',3,10,12,45,'','1/3'],['punho',3,15,20,30,'ns','1/1'],['fazendeiro',3,30,40,60,'','1/1']]},
 {n:'Treino B',ex:[['agach',4,6,10,120,'','1/2'],['supino',4,6,10,90,'f','1/1'],['kroc',2,15,25,90,'f','1/1'],['martelo',3,10,12,45,'f','1/1'],['zottman',3,8,10,45,'exc','1/4']]},
 {n:'Treino C',ex:[['rackpull',4,4,6,120,'','1/2'],['desenvh',3,8,10,75,'f','1/1'],['encolh',3,10,15,45,'pico','1/1'],['roscainv',3,10,12,20,'rp','1/1'],['fazendeiro',3,30,40,60,'','1/1']]}]};
PR.trapezio={spec:'Trapézio e costas altas',n:'Trapézio de Touro',lv:'Intermediário',d:'4 dias',eq:'bb',desc:'Trapézio e parte alta das costas: rack pull pesado, encolhimentos com pico e drop set, remada alta, elevação em Y e caminhada do fazendeiro.',days:[
 {n:'Trapézio · força',ex:[['rackpull',6,3,3,20,'cl','1/1'],['encolh',4,8,12,45,'pico','1/1'],['pendlay',3,5,8,90,'','1/1'],['remalta',3,10,12,45,'','1/2'],['yraise',3,12,15,30,'pico','1/2']]},
 {n:'Pernas',ex:INF},
 {n:'Trapézio · volume',ex:[['encolhh',4,12,15,20,'drop','1/1'],['meadows',3,8,12,60,'f','1/1'],['remaltah',3,10,15,30,'ns','1/1'],['cruzinc',3,12,15,30,'pico','1/1'],['fazendeiro',3,30,40,60,'','1/1']]},
 {n:'Peito e braços',ex:[['supino',4,6,10,90,'f','1/1'],['supinch',3,8,12,60,'f','1/1'],['rosca',3,8,12,45,'ss','1/1'],['testa',3,8,12,45,'ss','1/1']]}]};
PR.basicos={spec:'Força nos básicos',n:'Força Bruta',lv:'Intermediário e avançado',d:'4 dias',eq:'bb',desc:'Foco total nos três levantamentos do powerlifting (agachamento, supino e terra) e no desenvolvimento, com clusters, variações com pausa e assistência específica. Ideal para a fase Força do Plano.',days:[
 {n:'Agachamento',ex:[['agach',6,3,3,30,'cl','1/1'],['agachpausa',3,3,5,180,'','1/2'],['stiff',3,6,8,120,'','1/2'],['rollout',3,8,12,45,'','1/2']]},
 {n:'Supino',ex:[['supino',6,3,3,30,'cl','1/1'],['supinopausa',3,3,5,180,'','1/2'],['floorb',3,5,8,120,'','1/2'],['remada',4,6,8,90,'','1/2']]},
 {n:'Terra',ex:[['terra',5,3,3,40,'cl','1/1'],['terrasumo',3,3,5,180,'','1/2'],['bomdia',3,6,8,120,'','1/2'],['encolh',3,8,12,60,'','1/1']]},
 {n:'Desenvolvimento',ex:[['desenv',5,3,5,150,'','1/2'],['supfech',3,5,8,120,'','1/2'],['chinup',3,5,8,120,'','1/2'],['prancha',3,30,60,30,'','1/1']]}]};

function recommend(p){if(p.eq==='db')return 'casa';if(+p.days===5&&p.lvl==='ava')return 'int';if(+p.days>=5)return p.lvl==='ini'?'ul':p.lvl==='int'?'abc':'ppl';if(+p.days===4)return 'ul';if(p.goal==='for')return 'f55';return 'fb'}
const cadTxt=c=>{const [a,b]=(c||'1/2').split('/');return a+' por '+b};

/* ---------- estado e armazenamento ---------- */
let ST={food:{},prof:{name:'',goal:'hip',lvl:'ini',days:3,eq:'bb',prog:'fb',bw:[]},ses:[]};
let DR={};
try{const s=JSON.parse(localStorage.getItem('bh_state')||'null');if(s&&s.prof){ST.prof=Object.assign(ST.prof,s.prof);ST.ses=s.ses||[];ST.food=s.food||{}}DR=JSON.parse(localStorage.getItem('bh_drafts')||'{}')||{}}catch(e){}
try{loadCustom()}catch(e){}if(!PR[ST.prof.prog])ST.prof.prog='fb';
let REF=null,COL=null,FCOL=null,fq=Promise.resolve(),qp=Promise.resolve();
const setSync=t=>{$('#sync').textContent=t};
let pt=0;const persist=()=>{try{localStorage.setItem('bh_state',JSON.stringify(ST))}catch(e){}clearTimeout(pt);pt=setTimeout(()=>{FDB.set('state',JSON.parse(JSON.stringify(ST))).catch(()=>{})},600)};
let dt=0;const saveDrafts=()=>{clearTimeout(dt);dt=setTimeout(()=>{try{localStorage.setItem('bh_drafts',JSON.stringify(DR))}catch(e){}},400)};
const dbErr=()=>{};
function saveProf(){ST.prof._mt=Date.now();persist();syLater(5000);if(REF){const body=JSON.parse(JSON.stringify(ST.prof));qp=qp.then(()=>REF.set(body)).catch(dbErr)}}
function saveSes(s){persist();syLater(2500);if(COL)COL.doc(s.id).set(JSON.parse(JSON.stringify(s))).catch(dbErr)}
function delSes(id){ST.prof.delSes=[...(ST.prof.delSes||[]),id].slice(-500);ST.prof._mt=Date.now();persist();syLater(2500);if(COL)COL.doc(id).delete().catch(dbErr)}
(async()=>{
 await 0;IMG={};for(const id of IMAGENS){if(EX[id])IMG[id]={a:'img/ex/'+id+'-a.webp',b:'img/ex/'+id+'-b.webp'}}
 for(const id of IMAGENS_UMA||[]){if(EX[id])IMG[id]={a:'img/ex/'+id+'-a.webp'}}
 BRAND=Object.assign({},MARCA);paintBrand();
 try{const has=localStorage.getItem('bh_state');if(!has){const o=await FDB.get('state');if(o&&o.prof){ST.prof=Object.assign(ST.prof,o.prof);ST.ses=o.ses||[];ST.food=o.food||{};try{loadCustom()}catch(e){}if(!PR[ST.prof.prog])ST.prof.prog='fb';persist()}}}catch(e){}
 await loadPhotos(ST.prof.photos);
 try{if(navigator.storage&&navigator.storage.persist){const p=await navigator.storage.persisted();if(!p)await navigator.storage.persist()}}catch(e){}
 setSync('Salvo neste aparelho');
 if(location.hash==='#inicio'&&ST.prof.onb&&(!OB||OB.step===0))location.hash='#hoje';else route(true);
})();

/* ---------- lógica de treino ---------- */
function adapt(e){let [id,sets,min,max,rest,tech,cad]=e;const p=ST.prof,ps=planState(),ph=ps&&!ps.future?ps.ph.k:null,cp=EX[id].comp;
 if(!PR[p.prog].fixed&&ph==='deload'){sets=Math.max(1,Math.round(sets*.6));tech=tech==='cl'?'':'';if(min===3&&max===3){min=5;max=5}}
 if(!PR[p.prog].fixed&&tech!=='cl'){
  if(ph==='forca'){if(cp){min=Math.max(3,min-3);max=Math.max(5,max-3);rest+=60}}
  else if(ph==='def'){if(cp){min=Math.max(5,min-2);max=Math.max(8,max-2)}else rest=Math.max(20,rest-15)}
  else if(ph){}
  else if(p.goal==='for'&&cp){min=Math.max(3,min-3);max=Math.max(5,max-3);rest+=60}
  else if(p.goal==='res'){min+=4;max+=5;rest=Math.max(45,rest-45)}
  else if(p.goal==='def'&&!cp){rest=Math.max(20,rest-15)}
  if(p.lvl==='ini')sets=Math.min(sets,3);if(p.lvl==='ava'&&!EX[id].comp)sets+=1;}
 {const rx=(ST.prof.restx||{})[id];if(rx)rest=+rx}
 return {id,sets,min,max,rest,tech:TECH[tech]?tech:'',cad:cad||'1/2'}}
const rir=()=>ST.prof.lvl==='ini'?'RIR 2–3':ST.prof.goal==='for'?'RIR 1–2':'RIR 0–2';
function hist(id,cl){return ST.ses.filter(s=>s.ex.some(e=>e.id===id&&(cl===undefined||!!e.cl===cl))).sort((a,b)=>b.ts-a.ts)}
const setsOf=(s,id,cl)=>s.ex.find(e=>e.id===id&&(cl===undefined||!!e.cl===cl)).s;
function suggest(id,a){
 const cl=a.tech==='cl',h=hist(id,cl),inc=incOf(EX[id].eq),rd=x=>Math.round(x/inc)*inc;
 const pss=planState();if(h.length&&pss&&!pss.future&&pss.ph.k==='deload'){const pv=setsOf(h[0],id,cl),tp=Math.max(...pv.map(q=>q[0]));return {kg:rd(tp*.9),prev:pv,msg:`Semana de deload: use cerca de 90% (${fmt(rd(tp*.9))} kg) e pare longe da falha.`}}
 if(!h.length){const sl=startLoad(id,a);if(sl)return {kg:sl,prev:[],cls:'est',msg:`Sugestão inicial: ${fmt(sl)} kg${EX[id].eq==='db'?' em cada halter':''} (estimativa pelo seu peso e nível). Se passar de ${a.max} reps com folga, suba; se não chegar a ${a.min}, desça.`};return {kg:'',prev:[],msg:'Primeira vez: escolha uma carga que deixe 2–3 repetições "na reserva".'}}
 const prev=setsOf(h[0],id,cl),top=Math.max(...prev.map(s=>s[0]));const work=prev.filter(s=>s[0]===top);
 const miss=s=>setsOf(s,id,cl).some(x=>x[1]<a.min);
 if(work.length>=a.sets&&work.every(s=>s[1]>=a.max))return {kg:top+inc,prev,cls:'up',msg:`↑ Suba ${fmt(inc)} kg: você fez ${work.length}×${a.max} com ${fmt(top)} kg. Volte para ${a.min} reps.`};
 const le=h[0].ex.find(e=>e.id===id&&(cl===undefined||!!e.cl===cl))||{},rv=(le.rir||[]).filter(v=>v!=null);
 if(rv.length&&work.length>=a.sets&&work.every(s=>s[1]>=a.min)&&rv.every(v=>v>=3))return {kg:top+inc,prev,cls:'up',msg:`↑ Suba ${fmt(inc)} kg: sobraram 3 ou mais repetições em todas as séries com ${fmt(top)} kg.`};
 if(rv.length&&rv.every(v=>v===0)&&!work.every(s=>s[1]>=a.max))return {kg:top,prev,msg:`= Mantenha ${fmt(top)} kg: você foi até a falha. Busque +1 rep por série até ${a.max}, sem forçar a técnica.`};
 if(!(h.length>1&&miss(h[0])&&miss(h[1]))&&!work.every(s=>s[1]>=a.max)){const si=stallInfo(id,cl);if(si){const back=rd(top*.9),alt=a.max<=8?'10–12':'6–8';return {kg:top,prev,cls:'stall',stall:{n:si.n,back},msg:`⚠ Parado há ${si.n} treinos sem bater o recorde. Saídas: recuar para ${fmt(back)} kg e reconstruir, trocar a faixa para ${alt} reps por 3–4 semanas, ou substituir por uma variação.`}}}
 if(h.length>1&&miss(h[0])&&miss(h[1]))return {kg:rd(top*.9),prev,cls:'down',msg:`↓ Recue 10% (${fmt(rd(top*.9))} kg): duas sessões abaixo de ${a.min} reps. Reconstrua com técnica limpa.`};
 return {kg:top,prev,msg:`= Mantenha ${fmt(top)} kg e busque +1 rep por série até ${a.max}.`};
}
const perSide=kg=>kg>20?` Por lado: ${fmt((kg-20)/2,2)} kg (barra de 20 kg).`:'';
function nextDay(pk){const s=ST.ses.filter(x=>x.prog===pk).sort((a,b)=>b.ts-a.ts)[0];return s?(s.day+1)%PR[pk].days.length:0}
let selDay=null;
function alts(id){const g=EX[id].g,dbo=ST.prof.eq==='db',mq=hasMaq();return Object.keys(EX).filter(k=>k!==id&&EX[k].g===g&&(!dbo||EX[k].eq!=='bb')&&(mq||(EX[k].eq!=='mq'&&EX[k].eq!=='cb')))}
function techBox(ts){return `<details class="tbox" open><summary>Como aplicar as técnicas ${ts.length>1?'deste treino':'deste treino'} (${ts.length})</summary><dl>${ts.map(t=>`<div><dt><span class="tag" style="margin:0">${TECH[t].n}</span></dt><dd>${TECH[t].d}</dd></div>`).join('')}<div><dt><span class="tag" style="margin:0;background:var(--soft);color:var(--ink)">Vel. C/E</span></dt><dd>Segundos subindo / descendo. "1 por 3" = 1 s na subida e 3 s na descida.</dd></div></dl></details>`}
function getDay(pk,di){const D=PR[pk].days[di],k=pk+':'+di,sw=ST.prof.swaps||{},xt=((ST.prof.extra||{})[k]||[]).filter(e=>EX[e[0]]);
 const tc=ST.prof.techs||{};const ex=D.ex.map((e,i)=>{const s=sw[k+':'+i];return s&&EX[s]?[s,...e.slice(1)]:e}).concat(xt).map((e,i)=>{const t=tc[k+':'+i];if(t===undefined)return e;const c=[...e];c[5]=t==='none'?'':t;return c});return {n:D.n,ex,base:D.ex.length}}
const freshSets=e=>{const a=adapt(e),s=suggest(a.id,a);return Array.from({length:a.sets},()=>({kg:s.kg,r:'',d:0}))};
function draft(pk,di){const key=pk+':'+di,ex=getDay(pk,di).ex;if(!DR[key])DR[key]={start:0,x:[]};const d=DR[key];
 while(d.x.length<ex.length)d.x.push(freshSets(ex[d.x.length]));if(d.x.length>ex.length)d.x.length=ex.length;return d}
/* ---------- imagens (ChatGPT) ---------- */
let IMG={},MREF=null,ASSETS=null,mq=Promise.resolve();
const okId=v=>typeof v==='string'&&/^[A-Za-z0-9_\-\/.:]{3,160}$/.test(v);
function media(id){const m=IMG[id];if(m&&okId(m.a))return `<div class="ph${okId(m.b)?' two':''}" role="img" aria-label="${esc(EX[id].n)}"><img src="${U(m.a)}" alt="" loading="lazy">${okId(m.b)?`<img class="b" src="${U(m.b)}" alt="" loading="lazy">`:''}</div>`;return figHTML(id)}
const EQP={bb:'uma barra olímpica com anilhas',db:'halteres',bar:'uma barra fixa',bw:'apenas o peso do corpo',mq:'uma máquina de musculação',cb:'uma polia (cabo)'};
function promptFor(id){const x=EX[id];
 return `Crie uma ilustração quadrada (1:1) de exercício de musculação no estilo de aplicativo de treino: renderização 3D semirrealista de um homem atlético com pele cinza-clara uniforme, cabelo curto escuro, short preto e tênis escuros, sobre fundo totalmente branco, com sombra suave no chão.

Exercício: ${x.n}, usando ${EQP[x.eq]}. Mostre a POSIÇÃO INICIAL do movimento, com técnica correta.

Destaque em vermelho os músculos trabalhados: ${x.m} em vermelho forte e ${x.m2} em vermelho mais claro. O resto do corpo fica em cinza neutro.

Vista em três quartos, corpo inteiro e equipamento visíveis e centralizados, iluminação suave de estúdio. Sem textos, sem logotipos, sem marca d'água.

Depois gere uma segunda imagem idêntica (mesmo personagem, mesma câmera e enquadramento) mostrando a POSIÇÃO FINAL do movimento.`}
async function prep(f){if(!/^image\/(png|jpeg|webp)$/.test(f.type))return f;try{const b=await createImageBitmap(f);const sc=Math.min(1,900/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*sc);c.height=Math.round(b.height*sc);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/webp',.86));return o&&o.type==='image/webp'&&o.size<f.size?o:f}catch(e){return f}}
function saveImgs(){if(!MREF)return Promise.reject(new Error('sem db'));const body=JSON.parse(JSON.stringify(IMG));mq=mq.then(()=>MREF.set(body));return mq}
async function upImg(id,slot,f){if(!ASSETS)throw new Error('no');const b=await prep(f);const r=await ASSETS.upload(b,{type:b.type});const old=IMG[id]&&IMG[id][slot];IMG[id]=Object.assign({},IMG[id],{[slot]:r.id});await saveImgs();if(okId(old))ASSETS.delete(old).catch(()=>{})}
const upErr=e=>{const c=e&&e.code;toast(c==='too_large'?'Imagem grande demais (máx. 20 MB).':c==='unsupported_type'?'Formato não aceito: use PNG, JPG, WEBP ou GIF.':c==='quota_or_state'?'Espaço de imagens do app esgotado.':'Não foi possível enviar a imagem. Tente de novo.')};

/* ---------- views ---------- */

/* ---------- ficha do aluno ---------- */
function imcInfo(w,hcm){if(!w||!hcm)return null;const m=hcm/100,v=w/(m*m);
 const f=v<18.5?['Abaixo do peso','#5aa9ff']:v<25?['Peso normal','#3ecf8e']:v<30?['Sobrepeso','#f5a400']:v<35?['Obesidade grau I','#ff7a45']:v<40?['Obesidade grau II','#ff5a1f']:['Obesidade grau III','#e5484d'];
 return {v,f:f[0],c:f[1],lo:18.5*m*m,hi:24.9*m*m,pos:Math.max(0,Math.min(100,(v-15)/(40-15)*100))}}
function exMins(a){return Math.max(1,Math.round((a.sets*(tSet(a)+a.rest)+tExtra(a))/60))}
function loadTxt(a,sg){if(!sg||sg.kg===''||sg.kg==null)return EX[a.id].eq==='bw'||EX[a.id].eq==='bar'?'peso do corpo':'—';return fmt(sg.kg)+' kg'+(EX[a.id].eq==='db'?' cada':'')}
function fichaCard(){const p=ST.prof,w=lastBw(),im=imcInfo(w,+p.h),n=nutTargets(),td=n.td,ps=planState(),P=PR[p.prog];
 const gl=(p.goals&&p.goals.length?p.goals:[p.goal]).map(k=>(GOALS.find(g=>g[0]===k)||[,k==='res'?'Condicionamento e saúde':k])[1]);
 const lv={zero:'Nunca treinou',ini:'Iniciante',int:'Intermediário',ava:'Avançado'}[p.lvl0||p.lvl]||'—';
 const cell=(l,v,s)=>`<div class="fc"><span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}</div>`;
 let h=`<section class="panel ficha"><p class="kick" style="margin:0">Ficha de ${esc(p.name||'treino')} · ${new Date().toLocaleDateString('pt-BR')}</p>
 <div class="fgrid">${cell('Idade',p.age?p.age+' anos':'—')}${cell('Altura',p.h?fmt(p.h/100,2)+' m':'—')}${cell('Peso',w?fmt(w)+' kg':'—')}${cell('Nível',lv)}</div>`;
 if(im)h+=`<div class="imc"><div class="imch"><span>IMC</span><b style="color:${im.c}">${fmt(im.v,1)}</b><em style="background:${im.c}">${im.f}</em></div>
 <div class="imcbar"><i style="left:${im.pos}%"></i></div><div class="imcl small"><span>18,5</span><span>25</span><span>30</span><span>35</span></div>
 <p class="small">Faixa de peso "normal" para a sua altura: ${fmt(im.lo,1)} a ${fmt(im.hi,1)} kg. O IMC não separa músculo de gordura: para quem treina, acompanhe também a cintura e as fotos na aba Medidas.</p></div>`;
 else h+=`<p class="small">Informe altura e peso no Perfil para calcular o IMC.</p>`;
 if(n.kcal)h+=`<h4>Metas diárias</h4><div class="fgrid">${cell('Calorias',n.kcal+' kcal',n.def?'déficit leve':n.bulk?'superávit leve':'manutenção')}${cell('Proteína',n.p+' g')}${cell('Carboidrato',n.c+' g')}${cell('Gordura',n.g+' g')}${cell('Água',fmt(n.ml/1000,1)+' L','+0,5 L nos dias de treino')}${td?cell('Gasto diário',td.v+' kcal',td.bmr?'em repouso: '+td.bmr+' kcal':''):''}</div>`;
 h+=`<h4>Treino</h4><div class="fgrid">${cell('Objetivos',gl.map(esc).join(' + '),gl.length>1?'o primeiro é o principal':'')}${cell('Programa',esc(P.n))}${cell('Frequência',(p.days||'—')+' dias por semana',p.time?'até '+(p.time>=90?'1h30':p.time>=60?'1 hora':p.time+' min'):'')}${ps?cell('Plano 12 semanas',ps.future?'começa '+ps.start:'semana '+ps.wk+' · '+ps.ph.n):''}</div>`;
 h+=`<h4>Seu programa</h4>${P.days.map((d,di)=>{const D=getDay(p.prog,di);const A=D.ex.map(adapt);const m=A.reduce((t,a)=>t+exMins(a),0);
  return `<details class="fday"${di===0?' open':''}><summary><b>${esc(D.n)}</b> <span class="small">${A.length} exercícios · ~${m} min</span></summary><ol class="flist">${A.map(a=>{const sg=suggest(a.id,a);return `<li><b>${esc(EX[a.id].n)}</b><span>${a.sets} × ${a.min===a.max?a.min:a.min+'–'+a.max} · descanso ${a.rest<60?a.rest+' s':mmss(a.rest)} · ${loadTxt(a,sg)}${a.tech?' · '+TECH[a.tech].n:''}</span></li>`}).join('')}</ol></details>`}).join('')}
 <p class="small">As cargas do primeiro treino são estimativas pelo seu peso e nível. Ajuste no próprio treino: o app aprende com o que você registrar.</p></section>`;
 return h}
function vFicha(){return `<h1 class="sh">Sua ficha</h1><p class="sub">Resumo da avaliação e do programa montado para você.</p>${fichaCard()}<div class="row" style="margin:16px 0 40px"><a class="pri big lnkb" href="#hoje">Ir para o treino de hoje</a><a class="sec lnkb" href="#perfil">Ajustar dados</a></div>`}
function todayList(A,dr){return `<section class="panel tlist"><h2>Treino de hoje, passo a passo</h2><ol>${A.map((a,i)=>{const sg=suggest(a.id,a),done=dr.x[i].every(s=>s.d);
 return `<li class="${done?'ok':''}"><button class="tli" data-goex="${i}"><span class="n">${done?'✓':i+1}</span><span class="tx"><b>${esc(EX[a.id].n)}</b><span>${a.sets} × ${a.min===a.max?a.min:a.min+'–'+a.max} reps · descanso ${a.rest<60?a.rest+' s':mmss(a.rest)} · ~${exMins(a)} min</span><span>Carga: <b>${loadTxt(a,sg)}</b>${a.tech?` · Técnica: <b>${TECH[a.tech].n}</b>`:''}</span></span></button></li>`}).join('')}</ol><p class="small">Toque num exercício para ir até ele, registrar as séries e trocar técnica ou exercício.</p></section>`}
/* carga inicial estimada (proporção do peso corporal, intermediário, masculino) */
const LOADR={agach:.7,agachfront:.55,agachpausa:.6,zercher:.5,hackbb:.5,terra:1,terrasumo:.95,terraarr:.75,rackpull:1.1,powerclean:.5,stiff:.6,bomdia:.35,pelvica:.8,pelvicah:.3,pelvicaun:.15,
 supino:.6,supinc:.5,supdec:.62,floorb:.55,supfech:.5,supaberta:.55,supinopausa:.5,supinv:.5,jmpress:.35,
 desenv:.38,pushpress:.45,bradford:.3,desenvz:.3,landmine:.25,thrusterb:.3,
 remada:.55,pendlay:.5,yates:.55,remsup:.5,cavalinho:.45,meadows:.25,remalta:.3,encolh:.7,encolhtras:.6,pulloverb:.2,
 rosca:.25,rosca21:.2,drag:.22,roscainv:.18,punho:.2,testa:.2,francesb:.18,frontalb:.15,pantub:.6,
 goblet:.25,sumo:.3,swing:.2,pullover:.2,
 supinoh:.22,supinch:.18,supunih:.2,crucifixo:.1,crucinc:.09,crucdec:.1,desenvh:.15,arnold:.13,lateral:.06,latsent:.06,lateralun:.07,frontal:.07,cruzinv:.05,cruzinc:.05,yraise:.03,
 remadah:.25,remadaun:.3,kroc:.4,remapoiada:.2,remaltah:.12,renegada:.12,encolhh:.3,
 roscaalt:.1,martelo:.11,roscaconc:.09,roscainc:.08,zottman:.08,spider:.08,roscainvh:.07,testah:.08,frances:.2,coice:.05,tate:.08,testainc:.08,
 afundo:.13,stepup:.12,passada:.12,afundorev:.13,bulgaro:.12,afundolat:.2,cossaco:.15,thruster:.12,stiffh:.22,stiffun:.25,terrah:.3,pantu:.2,pantusent:.25,pantuun:.25,fazendeiro:.4,abdpeso:.1,russo:.08};
const LOADG={bb:{Peito:.55,Costas:.5,Ombros:.35,Pernas:.6,Posterior:.6,'Glúteos':.7,'Bíceps':.22,'Tríceps':.2,'Antebraço':.15,Panturrilha:.6},db:{Peito:.2,Costas:.22,Ombros:.1,Pernas:.12,Posterior:.2,'Glúteos':.25,'Bíceps':.09,'Tríceps':.08,'Antebraço':.07,Panturrilha:.2,'Abdômen':.08}};
Object.assign(LOADR,{pontechao:0.25,flexorah:0.08,carregaun:0.3,pranchaarr:0.1,scott:0.2,waiter:0.09,ytw:0.02,cubanpress:0.04,svend:0.06,seal:0.2,legpress:1.4,hackmq:0.7,smith:0.5,extensora:0.3,flexdeit:0.25,flexsent:0.25,abdutora:0.4,adutora:0.4,gluteomq:0.1,pantmq:0.7,pantleg:1,pantsent:0.5,puxada:0.5,puxadasup:0.5,puxadatri:0.5,remsent:0.5,remmaq:0.5,pulldown:0.2,graviton:0,supmaq:0.5,voador:0.3,crossover:0.12,crossbaixo:0.08,supsmith:0.45,desenvmq:0.35,latpolia:0.05,facepull:0.2,voadorinv:0.2,roscapolia:0.2,roscabayes:0.07,scottmq:0.2,tripulley:0.25,tricorda:0.2,trifrpolia:0.15,mergmq:0.6,abdpolia:0.4,pallof:0.1,lenhador:0.12});
function startLoad(id,a){const x=EX[id],p=ST.prof,w=lastBw();if(!w||!x||x.g==='HIIT'||x.g==='Mobilidade'||!isLoad(x.eq))return null;
 let r=LOADR[id];if(r==null)r=(LOADG[x.eq]||{})[x.g];if(!r)return null;
 const lv=p.lvl0||p.lvl;r*={zero:.5,ini:.6,int:.85,ava:1}[lv]||.6;if(p.sex==='f')r*=['Pernas','Posterior','Glúteos','Panturrilha'].includes(x.g)?.75:.6;if(+p.age>=50)r*=.85;
 if(a&&a.max>=12)r*=.85;else if(a&&a.max<=6)r*=1.1;
 const inc=incOf(x.eq),min=x.eq==='bb'?(x.comp?20:10):x.eq==='mq'?5:x.eq==='cb'?2.5:2;return Math.max(min,Math.round(w*r/inc)*inc)}


/* ---------- guiado: avulso e cardio ---------- */
function gpSolo(id){const e=[id,3,8,12,EX[id].comp?120:75,'','1/2'],key='avulso:'+id;DR[key]={start:0,x:[freshSets(e)]};saveDrafts();gpOpen({solo:{e,key}})}
let HG=null;
function hgSeq(p){if(String(p).startsWith('hw_')){const h=HW[p.slice(3)],out=[];for(let v=0;v<h.v;v++)h.ex.forEach((id,i)=>{const last=v===h.v-1&&i===h.ex.length-1;out.push({id,s:h.w,h:1,r:v+1,rt:h.v,k:i+1,kt:h.ex.length});if(!last)out.push({s:h.r,nx:h.ex[(i+1)%h.ex.length]})});return out}
 return ctSeq(p).map(x=>Object.assign({},x))}
function hgName(p){return String(p).startsWith('hw_')?HW[p.slice(3)].n:CARD[p].n}
function hgOpen(p){if(CT.run)ctPause();HG={p,seq:hgSeq(p),i:-1,end:0,tot:10,pause:0,left:0,id:0,t0:0};
 let el=document.getElementById('gp');if(!el){el=document.createElement('div');el.id='gp';el.setAttribute('role','dialog');document.body.appendChild(el);el.addEventListener('click',gpClick);el.addEventListener('change',gpChange);el.addEventListener('input',gpInput)}
 el.setAttribute('aria-label','Cardio guiado');el.hidden=false;document.body.classList.add('gpon');ensureAC();try{if(!WL)wlOn(true)}catch(e){}hgStep(-1)}
function hgStep(i){clearInterval(HG.id);HG.i=i;HG.lastB=0;if(i>=HG.seq.length){HG.ph='end';say('Concluído! Mandou bem.');beep1(880);try{navigator.vibrate&&navigator.vibrate([300,100,300])}catch(e){}hgRender();return}
 if(i===0&&!HG.t0)HG.t0=Date.now();const s=i<0?10:HG.seq[i].s;HG.tot=s;HG.end=Date.now()+s*1000;HG.pause=0;HG.ph=i<0?'prep':'run';hgRender();
 {const c=i<0?HG.seq[0]:HG.seq[i];if(i<0)say('Prepare-se.'+(c.id?' Primeiro: '+EX[c.id].n+'.':''));else if(c.h)say(c.id?EX[c.id].n+'!':'Forte!');else if(c.s>=8)say('Descanse.'+(c.nx?' Próximo: '+EX[c.nx].n+'.':''))}HG.id=setInterval(hgTick,250);hgTick()}
function hgTick(){if(!HG||HG.pause)return;const left=Math.max(0,Math.ceil((HG.end-Date.now())/1000));const t=document.getElementById('gpt');if(t)t.textContent=HG.i<0?String(left).padStart(2,'0'):mmss(left);
 const bar=document.getElementById('gpbar');if(bar)bar.style.width=(100-left/HG.tot*100)+'%';
 if(left<=3&&left>0&&HG.lastB!==left&&HG.tot>5){HG.lastB=left;beep1(520)}
 if(left===0){const nx=HG.seq[HG.i+1];beep1(nx&&nx.h?880:600);try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}hgStep(HG.i+1)}}
function hgRender(){const el=document.getElementById('gp');if(!el||!HG)return;const sq=HG.seq,N=sq.length,p=HG.p,isHW=String(p).startsWith('hw_');
 const nh=sq.filter(x=>x.h).length,dh=sq.slice(0,Math.max(0,HG.i+1)).filter(x=>x.h).length;
 const head=`<div class="gph"><button class="gpx" data-h="close" aria-label="Sair">Sair</button><span>${esc(hgName(p))}</span><button class="gpvoz${muOn()?' muon':''}" data-mus aria-label="Música">Música</button>${vozBtn('h')}<div class="gpprog"><i style="width:${Math.max(0,HG.i)/N*100}%"></i></div></div>`;
 if(HG.ph==='end'){const min=hgMin();
  el.innerHTML=head+`<div class="gpbody gpend"><p class="kick">${isHW?'HIIT':'Cardio'}</p><h2>Concluído!</h2><div class="fgrid">${[['Tempo',min+' min'],[isHW?'Estímulos':'Blocos',HG.early?dh:nh],['Calorias','~'+kcalOf(min,isHW?8:(MET[p]||6))+' kcal']].map(([l,v])=>`<div class="fc"><span>${l}</span><b>${v}</b></div>`).join('')}</div><p class="small">Salve para registrar no histórico de cardio.</p></div><div class="gpf"><button class="sec" data-h="close">Sair sem salvar</button><button class="pri" data-h="save">Salvar</button></div>`;return}
 const cur=HG.i<0?null:sq[HG.i];let id=null,lab='',sub='',cls='';
 if(HG.i<0){const f=sq[0];id=f.id||null;lab='Prepare-se!';sub=f.id?'Primeiro: '+EX[f.id].n:esc(f.l||'')}
 else if(cur.h){id=cur.id||null;lab=cur.id?EX[cur.id].n:(cur.l||'Forte!');cls='hgw';sub=cur.id?`Volta ${cur.r} de ${cur.rt} · exercício ${cur.k} de ${cur.kt}`:(cur.n?`Tiro ${cur.n} de ${nh}`:'')}
 else{id=cur.nx||null;lab='Descanse';cls='hgr';sub=cur.nx?'Próximo: '+EX[cur.nx].n:(cur.l||'Leve / pausa')}
 const how=id&&EX[id]?`<p class="small gphow">${esc(EX[id].c[0]||'')}</p>`:(!isHW&&CARD[p]?`<p class="small gphow">${esc(CARD[p].d)}</p>`:'');
 el.innerHTML=head+`<div class="gpbody hg ${cls}"><p class="hgph">${HG.i<0?'Começa em':cls==='hgw'?'TRABALHE':'DESCANSO'}</p><h2>${esc(lab)}</h2><p class="small">${sub}</p>
 ${id&&EX[id]?`<div class="gpm${cls==='hgr'?' dim':''}">${media(id)}</div>`:(!isHW&&CIMG[p]&&EX[CIMG[p]]?`<div class="gpm${cls==='hgr'?' dim':''}">${media(CIMG[p])}</div>`:'')}${how}${HG.i>=0?hgNext():''}</div>
 <div class="gpf2"><div class="gpp ${cls}"><div class="gpbar"><i id="gpbar"></i></div><b id="gpt" class="gpbig">${HG.i<0?'10':mmss(HG.tot)}</b><span>${HG.i<0?'':dh+' de '+nh+(isHW?' estímulos':' blocos')}</span>
 <div class="row"><button class="sec" data-h="pause">${HG.pause?'▶ Continuar':'❚❚ Pausar'}</button>${HG.i>=0?'<button class="sec" data-h="add15">+15 s</button>':''}<button class="sec" data-h="skip">Pular</button></div></div>
 <div class="gpf"><button class="sec" data-h="prev"${HG.i<=0?' disabled':''}>Voltar</button><button class="sec" data-h="endnow">Encerrar</button><button class="pri" data-h="next">${HG.i+1<N?'Avançar':'Finalizar'}</button></div></div>`;hgTick()}
function hgClick(e){const t=e.target.closest('button');if(!t)return;if(t.dataset.show)return;const h=t.dataset.h;if(!h)return;e.stopPropagation();
 if(h==='close'){clearInterval(HG.id);HG=null;const el=document.getElementById('gp');el.hidden=true;el.innerHTML='';document.body.classList.remove('gpon');route(true);return}
 if(h==='save'){const p=HG.p,isHW=String(p).startsWith('hw_'),min=hgMin(),now=Date.now();
  const ses={id:'s'+now,ts:now,date:today(),prog:'cardio',day:-1,dn:(isHW?'HIIT · ':'Cardio · ')+hgName(p),min,ex:[],vol:0,cardio:{p,min}};ST.ses.push(ses);saveSes(ses);
  HG=null;const el=document.getElementById('gp');el.hidden=true;el.innerHTML='';document.body.classList.remove('gpon');toast((isHW?'HIIT':'Cardio')+' salvo: '+min+' min. Mandou bem!');route(true);const nwA=achCheck();if(nwA.length){$('#mbody').innerHTML=achHTML(nwA)+`<div class="row"><button class="pri" data-share="${ses.id}">📤 Compartilhar</button><button class="sec" id="mclose2">Fechar</button></div>`;$('#modal').hidden=false}return}
 if(h==='voz'){ST.prof.voz=ST.prof.voz===false;saveProf();if(ST.prof.voz)say('Voz ligada.');else try{speechSynthesis.cancel()}catch(e){}hgRender();return}
 if(h==='endnow'){clearInterval(HG.id);HG.early=true;HG.ph='end';try{speechSynthesis.cancel()}catch(e){}hgRender();return}
 if(h==='pause'){if(HG.pause){HG.end=Date.now()+HG.left*1000;HG.pause=0;HG.id=setInterval(hgTick,250)}else{HG.left=Math.max(0,(HG.end-Date.now())/1000);HG.pause=1;clearInterval(HG.id)}hgRender();return}
 if(h==='add15'){HG.end+=15000;HG.tot+=15;hgTick();return}
 if(h==='skip'||h==='next'){hgStep(HG.i+1);return}
 if(h==='prev'){if(HG.i>0)hgStep(HG.i-1);return}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-gsolo],[data-gday],[data-ghw]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.gsolo){if(typeof closeM==='function')closeM();gpSolo(t.dataset.gsolo);return}
 if(t.dataset.gday){const [pk,di]=t.dataset.gday.split(':');gpOpen({pk,di:+di});return}
 if(t.dataset.ghw){gpOpen&&hgOpen(t.dataset.ghw)}},true);

/* ---------- guiado: aquecimento, anilhas, RIR, bi-set, voz ---------- */
function say(t,q){if(ST.prof.voz===false||!t)return;const S0=window.speechSynthesis;if(!S0)return;const parts=(String(t).match(/[^.!?]+[.!?]*/g)||[String(t)]).flatMap(x=>x.length>150?(x.match(/[^,;:]+[,;:]?/g)||[x]):[x]).map(x=>x.trim()).filter(Boolean);
 if(q!=='q'){SQ=[];clearTimeout(SQt);try{S0.cancel()}catch(e){}SQ.push(...parts);SQon=true;setTimeout(sayNext,80);return}SQ.push(...parts);if(!SQon)sayNext();return;
 try{const S=window.speechSynthesis;if(!S)return;const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=1.05;
 const v=S.getVoices().find(v=>/^pt[-_]BR/i.test(v.lang))||S.getVoices().find(v=>/^pt/i.test(v.lang));if(v)u.voice=v;S.cancel();MU.ut=u;muDuck(15000);u.onend=u.onerror=()=>{if(MU.ut===u)muDuck(450)};S.speak(u)}catch(e){}}
const vozBtn=d=>`<button class="gpvoz" data-${d}="voz" aria-label="${ST.prof.voz===false?'Ligar voz':'Desligar voz'}">${ST.prof.voz===false?'Sem voz':'Voz'}</button>`;
function gpPairs(A){const p={};for(let k=0;k<A.length;k++){if(A[k].tech==='ss'&&A[k+1]&&A[k+1].tech==='ss'){p[k]=k+1;p[k+1]=k;k++}}return p}
function gpWkg(p,W,eq){if(eq==='bb')return p===0?20:Math.max(20,Math.round(W*p/2.5)*2.5);const ic=incOf(eq);return Math.max(ic,Math.round(W*p/ic)*ic)}
function gpWU(i){const {dr,A}=gpCtx();dr.wu=dr.wu||{};if(dr.wu[i]!==undefined)return dr.wu[i];const a=A[i],x=EX[a.id];
 if(!x.comp||!isLoad(x.eq)||A.slice(0,i).some(b=>EX[b.id].g===x.g&&EX[b.id].comp)){dr.wu[i]=[];return []}
 const W=+gpSetVal(dr.x[i][0],a,x,suggest(a.id,a),0).kg||0;if(!W)return [];
 let L=[];if(x.eq==='mq'||x.eq==='cb'){if(W>=20)L=[{p:.5,r:10},{p:.75,r:4}]}else if(x.eq==='bb'){if(W>=50){L=[{p:0,r:10},{p:.5,r:5},{p:.7,r:3}];if(W>=80)L.push({p:.85,r:1})}else if(W>=30)L=[{p:0,r:10},{p:.6,r:5}]}else if(W>=14)L=[{p:.5,r:8},{p:.75,r:4}];
 dr.wu[i]=L.map(q=>Object.assign(q,{d:0}));saveDrafts();return dr.wu[i]}
function plateTxt(kg,eq){kg=+kg||0;if(eq==='db')return `Cada halter: ${fmt(kg)} kg · total nas mãos: ${fmt(kg*2)} kg`;if(eq!=='bb')return '';
 if(kg<=20)return 'Só a barra (20 kg).';let per=(kg-20)/2,out=[];for(const p of [25,20,15,10,5,2.5,1.25]){while(per>=p-1e-9){out.push(p);per-=p}}
 const t=out.map(p=>fmt(p,2)).join(' + ');return `Barra 20 kg + de cada lado: <b>${t}</b> (${fmt((kg-20)/2,2)} kg por lado)${per>.01?` · faltam ${fmt(per*2)} kg para fechar`:''}`}
function gpCue(){const {A,dr}=gpCtx();const a=A[GP.i];if(!a)return '';if(GP.sub){const S=GP.sub;if(S.t==='rp')return 'Vai! Mesma carga, até a falha.';if(S.t==='drop')return `Vai! ${fmt(S.kg)} quilos até a falha.`;if(S.t==='cl')return `Bloco ${S.n+1}: ${S.size} repetições.`}const sets=dr.x[GP.i],wu=gpWU(GP.i),wj=wu.findIndex(q=>!q.d);
 if(wj>=0&&!sets.some(q=>q.d))return `Aquecimento ${wj+1}: ${wu[wj].r} repetições.`;const j=sets.findIndex(q=>!q.d);return j<0?'':`Vai! ${EX[a.id].n}, série ${j+1} de ${sets.length}.`}
function gpAfter(a,sets,A,dr){const i=GP.i,pr=gpPairs(A),p=pr[i];
 if(p!==undefined){const pLeft=dr.x[p].some(q=>!q.d),meLeft=sets.some(q=>!q.d);
  if(p>i&&pLeft){GP.i=p;GP.ph='set';say('Agora, sem descanso: '+EX[A[p].id].n);gpRender();return}
  if(p<i&&pLeft){GP.next={i:p};gpTimer(a.rest,'rest');return}
  if(meLeft){gpTimer(a.rest,'rest');return}
  const nx=gpNx(dr,Math.max(i,p));if(nx<A.length){GP.next={i:nx};gpTimer(Math.min(a.rest,120),'rest')}else{GP.ph='end';say('Treino concluído! Mandou bem.');gpRender()}return}
 if(sets.every(q=>q.d)){const nx1=gpNx(dr,i);if(nx1<A.length){GP.next={i:nx1};gpTimer(Math.min(a.rest,120),'rest')}else{GP.ph='end';say('Treino concluído! Mandou bem.');gpRender()}}else gpTimer(a.rest,'rest')}

/* ---------- semana, constância, conquistas e cartão ---------- */
function wkMeta(){const P=PR[ST.prof.prog];return Math.max(1,Math.min(7,+ST.prof.days||(P?P.days.length:3)))}
function wkCount(w){return new Set(ST.ses.filter(s=>weekStart(s.date)===w&&(s.ex.length||s.cardio)).map(s=>s.date)).size}
function wkStreak(){const m=wkMeta(),cw=weekStart(today());const ws=[...new Set(ST.ses.map(s=>weekStart(s.date)))].sort();
 const ok=w=>wkCount(w)>=m;const prevW=w=>{const d=pdate(w);d.setDate(d.getDate()-7);return ymd(d)};
 let cur=0,w=prevW(cw);while(ok(w)){cur++;w=prevW(w)}if(ok(cw))cur++;
 let best=0,run=0,last=null;for(const x of ws){if(ok(x)){run=last&&prevW(x)===last?run+1:1;last=x;best=Math.max(best,run)}else{run=0;last=null}}
 return {cur,best:Math.max(best,cur),m,n:wkCount(cw)}}
function wkGroups(){const {cnt}=avSets(7);const gs=GROUPS.slice(1).filter(g=>g!=='HIIT'&&g!=='Antebraço'&&g!=='Mobilidade');return gs.map(g=>({g,v:Math.round(cnt[g]||0)}))}
function weekStrip(){if(!ST.ses.length)return '';const k=wkStreak(),low=wkGroups().filter(x=>x.v<10).sort((a,b)=>a.v-b.v).slice(0,3);
 const dots=Array.from({length:k.m},(_,i)=>`<i class="${i<k.n?'on':''}"></i>`).join('');
 return `<a class="wkstrip" href="#evolucao"><div><p class="kick" style="margin:0">Sua semana</p><p class="wm"><span class="wkdots">${dots}</span> ${k.n}/${k.m} treinos${k.cur?` · 🔥 ${k.cur} ${k.cur>1?'semanas seguidas':'semana'}`:''}</p>${low.length?`<p class="small" style="margin:2px 0 0">Abaixo de 10 séries: ${low.map(x=>`${x.g} (${x.v})`).join(', ')}</p>`:'<p class="small" style="margin:2px 0 0">Todos os grupos na faixa ideal. 💪</p>'}</div><span class="wkgo">›</span></a>`}
function weekPanel(){const k=wkStreak(),G=wkGroups();const cnt=avSets(7).cnt,mv={};MMAP_G.slice(1).forEach(g=>mv[g]=Math.round(cnt[g]||0));const svg=mmapHTML(mv,'w','Mapa muscular da semana')+`<p class="mmleg"><span><i style="background:#3a3d44"></i>sem séries</span><span><i style="background:#a3482a"></i>poucas</span><span><i style="background:#ff5a1f"></i>10 a 20 (ideal)</span><span><i style="background:#e5484d"></i>acima de 20</span></p>`;
 const st=v=>v<10?'lo':v<=20?'ok':'hi';
 return `<section class="panel wkpanel"><h2>Mapa muscular da semana</h2><p class="small">Séries dos últimos 7 dias por músculo (exercícios auxiliares contam meia série). Faixa ideal: 10 a 20 séries.</p>
 <div class="wkgrid"><div class="wkav">${svg}</div><div class="wklist">${G.map(x=>`<div class="wkg ${st(x.v)}"><span>${x.g}</span><b>${x.v}</b><small>${x.v<10?'faltam '+(10-x.v):x.v<=20?'na faixa':'acima'}</small></div>`).join('')}</div></div>
 <div class="tiles" style="margin-top:12px"><div class="tile">Esta semana<b>${k.n}/${k.m}</b><span class="small">treinos</span></div><div class="tile">Sequência atual<b>${k.cur}</b><span class="small">semanas</span></div><div class="tile">Melhor sequência<b>${k.best}</b><span class="small">semanas</span></div></div>
 <p class="small">Uma semana conta quando você treina pelo menos ${k.m} dia${k.m>1?'s':''} (o número de dias do seu plano). A semana atual não quebra a sequência enquanto não termina.</p></section>`}
/* conquistas */
function achCtx(){const B=bests(),bw=lastBw()||0,mus=ST.ses.filter(s=>s.ex.length);const vol=mus.reduce((t,s)=>t+(s.vol||0),0);
 const cmin=ST.ses.reduce((t,s)=>t+(s.cardio?s.cardio.min:0),0),hiit=ST.ses.filter(s=>s.cardio&&String(s.cardio.p).startsWith('hw_')).length;
 const b=id=>B[id]?B[id].v:0,top=id=>{let m=0;for(const s of mus)for(const e of s.ex)if(e.id===id)for(const q of e.s)m=Math.max(m,q[0]);return m};
 return {n:mus.length,vol,cmin,hiit,k:wkStreak(),bw,b,top,prs:Object.keys(B).length,guided:mus.filter(s=>s.min>0).length}}
const ACH=[
 ['t1','🏁','Primeiro treino','Salve seu primeiro treino',c=>c.n>=1,c=>[c.n,1]],
 ['t10','💪','Pegando o ritmo','10 treinos salvos',c=>c.n>=10,c=>[c.n,10]],
 ['t25','🔩','Rotina de ferro','25 treinos salvos',c=>c.n>=25,c=>[c.n,25]],
 ['t50','⚒️','Forjado','50 treinos salvos',c=>c.n>=50,c=>[c.n,50]],
 ['t100','🏆','Centenário','100 treinos salvos',c=>c.n>=100,c=>[c.n,100]],
 ['s2','🔥','Constante','2 semanas seguidas cumprindo o plano',c=>c.k.best>=2,c=>[c.k.best,2]],
 ['s4','🔥','Um mês firme','4 semanas seguidas',c=>c.k.best>=4,c=>[c.k.best,4]],
 ['s12','☄️','Hábito formado','12 semanas seguidas',c=>c.k.best>=12,c=>[c.k.best,12]],
 ['v10','📦','10 toneladas','10 t de volume total levantado',c=>c.vol>=1e4,c=>[Math.round(c.vol/1000),10]],
 ['v100','🏗️','100 toneladas','100 t de volume total',c=>c.vol>=1e5,c=>[Math.round(c.vol/1000),100]],
 ['agbw','🦵','Agachamento = peso','1RM estimado no agachamento ≥ seu peso',c=>c.bw&&c.b('agach')>=c.bw,c=>[Math.round(c.b('agach')),Math.round(c.bw)||0]],
 ['sbbw','🛡️','Supino = peso','1RM estimado no supino ≥ seu peso',c=>c.bw&&c.b('supino')>=c.bw,c=>[Math.round(c.b('supino')),Math.round(c.bw)||0]],
 ['tr15','⛓️','Terra 1,5×','1RM estimado no terra ≥ 1,5× seu peso',c=>c.bw&&c.b('terra')>=1.5*c.bw,c=>[Math.round(c.b('terra')),Math.round(1.5*c.bw)||0]],
 ['sb100','💯','Clube dos 100','Supino com 100 kg na barra',c=>c.top('supino')>=100,c=>[c.top('supino'),100]],
 ['pr10','📈','Colecionador','Recorde em 10 exercícios diferentes',c=>c.prs>=10,c=>[c.prs,10]],
 ['c300','🫀','Pulmão de aço','300 min de cardio',c=>c.cmin>=300,c=>[c.cmin,300]],
 ['h5','⚡','Viciado em HIIT','5 treinos de HIIT guiado',c=>c.hiit>=5,c=>[c.hiit,5]]];
function achList(){const c=achCtx();return ACH.map(([id,ic,n,d,t,p])=>{let ok=false,pr=[0,1];try{ok=!!t(c);pr=p(c)}catch(e){}return {id,ic,n,d,ok,pr}})}
function achCheck(){const L=achList(),got=L.filter(a=>a.ok).map(a=>a.id);if(!Array.isArray(ST.prof.ach)){if(ST.ses.length>1){ST.prof.ach=got;saveProf();return []}ST.prof.ach=[]}
 const nw=L.filter(a=>a.ok&&!ST.prof.ach.includes(a.id));if(nw.length){ST.prof.ach=[...new Set([...ST.prof.ach,...got])];saveProf()}return nw}
function achPanel(){const L=achList(),n=L.filter(a=>a.ok).length;
 return `<section class="panel"><h2>Conquistas <span class="small">${n} de ${L.length}</span></h2><div class="achg">${L.map(a=>`<div class="ach${a.ok?' ok':''}"><span class="aic">${a.ic}</span><b>${a.n}</b><small>${a.d}</small>${a.ok?'':`<div class="apb"><i style="width:${Math.min(100,Math.round((a.pr[0]||0)/(a.pr[1]||1)*100))}%"></i></div><small class="apn">${fmt(a.pr[0]||0)} / ${fmt(a.pr[1]||0)}</small>`}</div>`).join('')}</div></section>`}
function achHTML(nw){return nw.length?`<div class="achnew">${nw.map(a=>`<div><span class="aic">${a.ic}</span><div><small>Conquista desbloqueada!</small><b>${a.n}</b><span class="small">${a.d}</span></div></div>`).join('')}</div>`:''}
/* cartão para compartilhar */
let SHB=null;
function sesPRs(ses){const before={};for(const s of ST.ses)if(s.ts<ses.ts)for(const e of s.ex)for(const [kg,r] of e.s){const v=e1(kg,r);if(!before[e.id]||v>before[e.id])before[e.id]=v}
 return ses.ex.filter(e=>{const b=Math.max(...e.s.map(q=>e1(q[0],q[1])));return before[e.id]&&b>before[e.id]+.01}).map(e=>EX[e.id]?EX[e.id].n:e.id)}
async function shareCard(ses){const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 try{await document.fonts.ready}catch(e){}
 const F=(w,sz,f)=>`${w} ${sz}px ${f||'Sora, Manrope, system-ui, sans-serif'}`,M='Manrope, system-ui, sans-serif';
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0d0f12');g.addColorStop(.6,'#15171b');g.addColorStop(1,'#2a140b');c.fillStyle=g;c.fillRect(0,0,W,H);
 const rg=c.createRadialGradient(W-120,140,10,W-120,140,520);rg.addColorStop(0,'rgba(255,90,31,.35)');rg.addColorStop(1,'rgba(255,90,31,0)');c.fillStyle=rg;c.fillRect(0,0,W,H);
 c.fillStyle='#ff5a1f';c.fillRect(72,72,10,64);c.fillStyle='#fff';c.font=F(800,52);c.textBaseline='middle';c.fillText('FORJA',102,104);
 c.fillStyle='#9aa0a6';c.font=F(600,30,M);c.textAlign='right';c.fillText(pdate(ses.date).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}),W-72,104);c.textAlign='left';
 const fit=(t,max,sz,w,f)=>{c.font=F(w,sz,f);if(c.measureText(t).width<=max)return t;while(t.length>3&&c.measureText(t+'…').width>max)t=t.slice(0,-1);return t+'…'};
 c.fillStyle='#fff';let y=240;c.font=F(800,72);c.fillText(fit(ses.dn||'Treino',W-144,72,800),72,y);y+=56;
 const pn=PR[ses.prog]?PR[ses.prog].n:'';if(pn){c.fillStyle='#ff8a5c';c.fillText(fit(pn,W-144,32,600,M),72,y);c.font=F(600,32,M)}y+=40;
 const nS=ses.ex.reduce((t,e)=>t+e.s.length,0);const stats=ses.ex.length?[[fmt(ses.vol||0,0),'kg de volume'],[String(nS),'séries'],[ses.min?String(ses.min):'—','minutos']]:[[String(ses.cardio?ses.cardio.min:ses.min||0),'minutos'],['🔥','cardio feito'],[String(wkStreak().cur),'semanas seguidas']];
 const bw=(W-144-40)/3;stats.forEach(([v,l],i)=>{const x=72+i*(bw+20);c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.roundRect?c.roundRect(x,y,bw,170,24):c.rect(x,y,bw,170);c.fill();
  c.fillStyle='#fff';c.font=F(800,64);c.fillText(fit(v,bw-40,64,800),x+28,y+72);c.fillStyle='#9aa0a6';c.font=F(600,26,M);c.fillText(l,x+28,y+132)});y+=230;
 const prs=sesPRs(ses);
 if(ses.ex.length){c.fillStyle='#9aa0a6';c.font=F(700,26,M);c.fillText('EXERCÍCIOS',72,y);y+=50;const L=ses.ex.slice(0,prs.length?7:8);
  for(const e of L){const x=EX[e.id];const topKg=Math.max(...e.s.map(q=>q[0])),br=Math.max(...e.s.filter(q=>q[0]===topKg).map(q=>q[1]));const isPR=x&&prs.includes(x.n);
   c.fillStyle=isPR?'#ff5a1f':'#fff';c.font=F(700,36,M);c.fillText(fit((isPR?'★ ':'')+(x?x.n:e.id),620,36,700,M),72,y);
   c.fillStyle='#cfd3d8';c.font=F(600,32,M);c.textAlign='right';c.fillText(`${e.s.length} × ${br}${topKg?' · '+fmt(topKg)+' kg':''}`,W-72,y);c.textAlign='left';
   c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=2;c.beginPath();c.moveTo(72,y+34);c.lineTo(W-72,y+34);c.stroke();y+=74}
  if(ses.ex.length>L.length){c.fillStyle='#9aa0a6';c.font=F(600,28,M);c.fillText(`+ ${ses.ex.length-L.length} exercício(s)`,72,y);y+=50}}
 if(prs.length){c.fillStyle='#ff5a1f';c.beginPath();c.roundRect?c.roundRect(72,y,W-144,84,20):c.rect(72,y,W-144,84);c.fill();c.fillStyle='#fff';c.font=F(800,34);c.fillText(fit('🏆 Recorde: '+prs.join(', '),W-200,34,800),100,y+44)}
 const k=wkStreak();c.fillStyle='#fff';c.font=F(700,34,M);c.fillText(k.cur?`🔥 ${k.cur} ${k.cur>1?'semanas seguidas':'semana'} no plano`:'Mais um treino forjado.',72,H-110);
 c.fillStyle='#9aa0a6';c.font=F(600,28,M);c.fillText('forjatreino.github.io',72,H-62);
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
async function shareOpen(id){const ses=ST.ses.find(s=>s.id===id);if(!ses)return;toast('Gerando imagem…');let b;try{b=await shareCard(ses)}catch(e){toast('Não foi possível gerar a imagem.');return}SHB={b,name:'forja-'+ses.date+'.png',t:ses.dn};
 const u=URL.createObjectURL(b);$('#mbody').innerHTML=`<p class="kick" style="margin-top:4px">Compartilhar treino</p><img class="shimg" src="${u}" alt="Cartão do treino ${esc(ses.dn)}"><div class="row"><button class="pri" data-sharego>Compartilhar / salvar imagem</button><button class="sec" id="mclose2">Fechar</button></div><p class="small">No celular abre o menu de compartilhar (WhatsApp, Instagram…). Se não abrir, a imagem é baixada.</p>`;$('#modal').hidden=false}
async function shareGo(){if(!SHB)return;const f=new File([SHB.b],SHB.name,{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:SHB.t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{if(typeof claude!=='undefined'&&claude.use){const dl=await claude.use('downloads');await dl.save({filename:SHB.name,data:SHB.b});toast('Imagem salva.');return}}catch(e){if(e&&e.code==='declined')return}
 const u=URL.createObjectURL(SHB.b),a=document.createElement('a');a.href=u;a.download=SHB.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Imagem salva.')}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-share],[data-sharego]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.share)shareOpen(t.dataset.share);else shareGo()},true);

/* ---------- estagnação e planilha ---------- */
function stallInfo(id,cl){const h=hist(id,cl).slice().reverse();if(h.length<4)return null;
 const v=h.map(s=>{const e=s.ex.find(x=>x.id===id&&(cl===undefined||!!x.cl===cl));return e?Math.max(...e.s.map(q=>e1(q[0],q[1]))):0});
 let pk=0;v.forEach((x,i)=>{if(x>v[pk]*1.005)pk=i});const n=v.length-1-pk;return n>=3?{n,peak:v[pk],date:h[pk].date}:null}
function stallList(){const B=bests();return Object.keys(B).map(id=>({id,s:stallInfo(id,false)})).filter(x=>x.s&&EX[x.id]).sort((a,b)=>b.s.n-a.s.n)}
function stallPanel(){const L=stallList();if(!L.length)return '';
 return `<section class="panel stallp"><h2>⚠️ Exercícios estagnados</h2><p class="small">Sem bater o recorde de força estimada há 3 treinos ou mais. Escolha uma saída: recuar ~10% e reconstruir, mudar a faixa de repetições por 3–4 semanas, ou trocar por uma variação do mesmo músculo.</p>
 ${L.map(x=>`<div class="stl"><b>${esc(EX[x.id].n)}</b><span>${x.s.n} treinos parado · recorde ${fmt(x.s.peak,1)} kg (1RM est.) em ${pdate(x.s.date).toLocaleDateString('pt-BR')}</span><small>Variações: ${alts(x.id).slice(0,3).map(k=>esc(EX[k].n)).join(', ')||'—'}</small></div>`).join('')}</section>`}
function dlBlob(blob,name){return (async()=>{try{if(typeof claude!=='undefined'&&claude.use){const dl=await claude.use('downloads');await dl.save({filename:name,data:blob});toast('Arquivo salvo: '+name);return}}catch(e){if(e&&e.code==='declined')return}
 const f=new File([blob],name,{type:blob.type});try{if(/Android|iPhone|iPad/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Arquivo salvo: '+name)})()}
function exportCSV(){if(!ST.ses.length){toast('Ainda não há treinos para exportar.');return}
 const n=x=>x==null||x===''?'':String(Math.round(x*100)/100).replace('.',','),q=t=>'"'+String(t==null?'':t).replace(/"/g,'""')+'"';
 const L=[['Data','Treino','Programa','Exercício','Grupo','Série','Carga (kg)','Repetições','Sobrou (RIR)','1RM estimado (kg)','Volume (kg)','Duração do treino (min)','Cardio (min)'].map(q).join(';')];
 for(const s of [...ST.ses].sort((a,b)=>a.ts-b.ts)){const d=pdate(s.date).toLocaleDateString('pt-BR'),pn=PR[s.prog]?PR[s.prog].n:(s.prog==='cardio'?'Cardio':s.prog==='avulso'?'Avulso':'');
  if(s.ex.length)for(const e of s.ex)e.s.forEach((qq,k)=>{const r=e.rir?e.rir[k]:null;L.push([q(d),q(s.dn),q(pn),q(EX[e.id]?EX[e.id].n:e.id),q(EX[e.id]?EX[e.id].g:''),k+1,n(qq[0]),qq[1],r==null?'':(r>=3?'3+':r),n(e1(qq[0],qq[1])),n(qq[0]*qq[1]),s.min||'',''].join(';'))});
  if(s.cardio)L.push([q(d),q(s.dn),q(pn),q(CARD[s.cardio.p]?CARD[s.cardio.p].n:(String(s.cardio.p).startsWith('hw_')&&HW[s.cardio.p.slice(3)]?HW[s.cardio.p.slice(3)].n:'Cardio')),q('Cardio'),'','','','','','','',s.cardio.min].join(';'))}
 dlBlob(new Blob(['\ufeff'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),'forja-historico-'+today()+'.csv')}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-csv],[data-stall]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.csv!==undefined){exportCSV();return}
 const i=+t.dataset.stall,dr=draft(ST.prof.prog,selDay),a=adapt(getDay(ST.prof.prog,selDay).ex[i]),sg=suggest(a.id,a);if(sg.stall){dr.x[i].forEach(q=>{if(!q.d)q.kg=sg.stall.back});saveDrafts();route(true);toast('Carga recuada para '+fmt(sg.stall.back)+' kg.')}},true);

/* ---------- tempo disponível ---------- */
function timePlan(A,min){const sets=A.map(a=>a.sets),skip=A.map(()=>false);if(!min)return {sets,skip,est:0};
 const tot=()=>A.reduce((t,a,i)=>skip[i]?t:t+sets[i]*(tSet(a)+a.rest)+tExtra(a),0)/60+5;
 const iso=A.map((a,i)=>i).filter(i=>!EX[A[i].id].comp).reverse(),cmp=A.map((a,i)=>i).filter(i=>EX[A[i].id].comp).reverse();
 for(const i of iso)while(tot()>min&&sets[i]>2)sets[i]--;
 for(const i of iso)if(tot()>min&&skip.filter(x=>!x).length>2)skip[i]=true;
 for(const i of cmp)while(tot()>min&&sets[i]>2)sets[i]--;
 for(const i of cmp.slice(0,-2))if(tot()>min)skip[i]=true;
 return {sets,skip,est:Math.round(tot())}}
function applyTime(pk,di,min){const D=getDay(pk,di),dr=draft(pk,di),A=D.ex.map(adapt),P=timePlan(A,min);dr.tl=min;dr.skip=P.skip;
 A.forEach((a,i)=>{const x=dr.x[i],t=P.sets[i];while(x.length>t&&!x[x.length-1].d)x.pop();if(x.length<t){const f=freshSets(D.ex[i]);while(x.length<t)x.push(f[x.length]||{kg:x.length?x[x.length-1].kg:'',r:'',d:0})}});
 saveDrafts();return P}
const gpSk=(dr,i)=>!!(dr.skip&&dr.skip[i]);
function gpNx(dr,i,dir){dir=dir||1;let j=i+dir;while(j>=0&&j<dr.x.length&&gpSk(dr,j))j+=dir;return j}
/* ---------- histórico do exercício no guiado ---------- */
window.GPH=window.GPH||false;
function exHist(id,cl){const h=hist(id,cl).slice(0,5);if(!h.length)return '';const rows=h.map(s=>{const q=setsOf(s,id,cl);return {d:s.date,q,top:Math.max(...q.map(x=>x[0])),e:Math.max(...q.map(x=>e1(x[0],x[1])))}});
 const ch=[...rows].reverse(),mx=Math.max(...ch.map(r=>r.e)),mn=Math.min(...ch.map(r=>r.e)),W=260,H=56,pts=ch.map((r,k)=>[ch.length>1?8+k*(W-16)/(ch.length-1):W/2,H-8-(mx>mn?(r.e-mn)/(mx-mn)*(H-16):(H-16)/2)]);
 const svg=`<svg viewBox="0 0 ${W} ${H}" class="ghsp" aria-hidden="true"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#ff5a1f" stroke-width="3" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#ff5a1f"/>`).join('')}</svg>`;
 return `<details class="gphist"${window.GPH?' open':''} ontoggle="window.GPH=this.open"><summary>📈 Últimas ${h.length} ${h.length>1?'vezes':'vez'} neste exercício</summary>${ch.length>1?svg+'<p class="small" style="margin:0 0 6px">Linha = força estimada (1RM) de cada treino.</p>':''}
 <div class="ghl">${rows.map(r=>`<div><span>${pdate(r.d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}</span><b>${r.q.map(x=>x[1]).join(' / ')} reps</b><span>${fmt(r.top)} kg</span><small>1RM ${fmt(r.e,0)}</small></div>`).join('')}</div></details>`}
/* ---------- tutorial ---------- */
const TOUR=[['🎯','Um exercício por tela','A imagem mostra o movimento. Logo abaixo ficam as séries com repetições e carga: ajuste com − e +. “Voltar” e “Próximo” trocam de exercício.'],
 ['🏋️','Aquecimento e anilhas','As linhas “Aq” são o aquecimento: leves e fora do volume. Toque no número da carga para ver quais anilhas colocar em cada lado da barra.'],
 ['⏱️','Série feita, descanso automático','Toque em “Série feita ✓”. O descanso começa sozinho, com bipes e vibração no fim. Diga quantas repetições sobraram: isso ajusta a carga do próximo treino.'],
 ['🔊','Voz e atalhos','A voz avisa o descanso e a próxima série (botão 🔊). Use Substituir, Técnica, Descanso e Nota quando precisar. Sem tempo? Na tela Hoje, escolha 30, 45 ou 60 min. O botão ? reabre este guia.']];
function tourOpen(done){let k=0;const el=document.createElement('div');el.id='tour';el.setAttribute('role','dialog');el.setAttribute('aria-label','Como usar o treino guiado');document.body.appendChild(el);
 const r=()=>{const [ic,t,d]=TOUR[k];el.innerHTML=`<div class="tcard"><div class="tic">${ic}</div><h2>${t}</h2><p>${d}</p><div class="tdots">${TOUR.map((_,j)=>`<i class="${j===k?'on':''}"></i>`).join('')}</div><div class="row"><button class="sec" data-t="skip">${k<TOUR.length-1?'Pular':'Fechar'}</button><button class="pri" data-t="next">${k<TOUR.length-1?'Próximo':'Começar'}</button></div></div>`};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;e.stopPropagation();if(b.dataset.t==='next'&&k<TOUR.length-1){k++;r();return}el.remove();if(!ST.prof.tourG){ST.prof.tourG=1;saveProf()}done&&done()});r()}
/* ---------- sincronização entre aparelhos (Gist secreto) ---------- */
const SYK='forja_sync',SYOK=/github\.io$|^localhost$|^127\./.test(location.hostname);
const syGet=()=>{try{return JSON.parse(localStorage.getItem(SYK)||'null')}catch(e){return null}},sySet=o=>{try{o?localStorage.setItem(SYK,JSON.stringify(o)):localStorage.removeItem(SYK)}catch(e){}};
let syBusy=false,syT=0;
async function gh(path,opt){opt=opt||{};const c=syGet()||{};const r=await fetch('https://api.github.com'+path,{method:opt.method||'GET',body:opt.body,headers:{Authorization:'Bearer '+(opt.tok||c.tok),Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'}});
 if(!r.ok){const e=new Error('gh '+r.status);e.status=r.status;throw e}return r.status===204?null:r.json()}
const syPayload=()=>({v:1,at:Date.now(),prof:ST.prof,ses:ST.ses,food:ST.food});
function syMerge(R){if(!R||!R.prof)return false;const L0=JSON.stringify(syPayload().prof),n0=ST.ses.length,f0=JSON.stringify(ST.food);
 const lp=ST.prof,rp=R.prof,newer=(rp._mt||0)>(lp._mt||0),base=newer?rp:lp,other=newer?lp:rp;const del=new Set([...(lp.delSes||[]),...(rp.delSes||[])]);
 const byD=(a,b)=>{const m={};for(const x of [...(b||[]),...(a||[])])if(x&&x.d)m[x.d]=x;return Object.values(m)};
 const prof=Object.assign({},base);prof.bw=byD(base.bw,other.bw);prof.delSes=[...del].slice(-500);prof.ach=[...new Set([...(base.ach||[]),...(other.ach||[])])];
 prof.notes=Object.assign({},other.notes||{},base.notes||{});prof.restx=Object.assign({},other.restx||{},base.restx||{});prof.tourG=lp.tourG||rp.tourG;prof._mt=Math.max(lp._mt||0,rp._mt||0);
 const sm={};for(const s of [...(R.ses||[]),...ST.ses])if(s&&s.id)sm[s.id]=s;const ses=Object.values(sm).filter(s=>!del.has(s.id)).sort((a,b)=>a.ts-b.ts);
 const food=newer?Object.assign({},ST.food,R.food||{}):Object.assign({},R.food||{},ST.food);
 ST.prof=prof;ST.ses=ses;ST.food=food;return JSON.stringify(prof)!==L0||ses.length!==n0||JSON.stringify(food)!==f0}
const syTxt=()=>{const c=syGet();return c&&c.last?'Última sincronização: '+new Date(c.last).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'Ainda não sincronizado.'};
const syUI=t=>{const e=document.getElementById('syst');if(e)e.textContent=t||syTxt()};
async function syncNow(manual){const c=syGet();if(!c||!SYOK||syBusy)return;if(!navigator.onLine){if(manual)toast('Sem internet: sincronizo quando voltar.');return}syBusy=true;syUI('Sincronizando…');
 try{const g=await gh('/gists/'+c.gid);const f=g.files&&g.files['forja.json'];let R=null;if(f){let txt=f.content;if(f.truncated)txt=await (await fetch(f.raw_url)).text();try{R=JSON.parse(txt)}catch(e){}}
  const ch=R?syMerge(R):false;if(ch){persist();try{loadCustom()}catch(e){}}
  await gh('/gists/'+c.gid,{method:'PATCH',body:JSON.stringify({files:{'forja.json':{content:JSON.stringify(syPayload())}}})});
  const c2=syGet();if(c2){c2.last=Date.now();sySet(c2)}syUI();if(ch){if(!GP&&!HG)route(true);toast('Dados de outro aparelho recebidos.')}else if(manual)toast('Tudo sincronizado.')}
 catch(e){syUI();if(e.status===401)toast('Sincronização: token inválido ou vencido.');else if(e.status===403)toast('Sincronização: o token precisa da permissão Gists.');else if(e.status===404)toast('Sincronização: arquivo não encontrado. Desconecte e conecte de novo.');else if(manual)toast('Não foi possível sincronizar agora.')}
 finally{syBusy=false}}
const syLater=ms=>{if(!syGet()||!SYOK)return;clearTimeout(syT);syT=setTimeout(()=>syncNow(false),ms||4000)};
async function syConnect(tok){tok=(tok||'').trim();if(!tok){toast('Cole o token do GitHub.');return}syUI('Conectando…');
 try{const L=await gh('/gists?per_page=100',{tok});let g=L.find(x=>x.description==='FORJA · sincronização'&&x.files&&x.files['forja.json']);
  if(!g)g=await gh('/gists',{tok,method:'POST',body:JSON.stringify({description:'FORJA · sincronização',public:false,files:{'forja.json':{content:JSON.stringify(syPayload())}}})});
  sySet({tok,gid:g.id,last:0});route(true);await syncNow(true)}
 catch(e){syUI('');toast(e.status===401?'Token inválido.':e.status===403||e.status===404?'O token precisa da permissão Gists (leitura e escrita).':'Não foi possível conectar. Confira a internet.')}}
function syPanel(){if(!SYOK)return `<section class="panel"><h2>Sincronizar entre aparelhos</h2><p class="small">Disponível no app instalado pelo site forjatreino.github.io.</p></section>`;const c=syGet();
 return `<section class="panel" id="sypanel"><h2>Sincronizar entre aparelhos</h2>${c?`<p style="margin:0 0 8px">✅ Conectado · <span id="syst" class="small">${syTxt()}</span></p><div class="row"><button class="pri" data-sy="now">Sincronizar agora</button><button class="sec" data-sy="off">Desconectar este aparelho</button></div><p class="small">Sincroniza sozinho ao abrir o app, ao salvar treinos e ao mudar o perfil. Vão treinos, perfil, plano, peso, medidas, notas e refeições, para um arquivo secreto na sua conta do GitHub. As fotos de medidas não sincronizam: ficam no aparelho e no backup com fotos.</p>`:
 `<p class="small">Use o FORJA no celular e no computador com os mesmos dados. Tudo fica num arquivo <b>secreto</b> (Gist) na sua conta do GitHub: sem servidor e sem custo. Faça isto uma vez em cada aparelho, com o mesmo token.</p>
 <ol class="small"><li>No GitHub: <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token</b>.</li><li>Nome “FORJA”, validade de 1 ano. Em <b>Permissions → Account → Gists</b>, escolha <b>Read and write</b>. Nada mais.</li><li>Clique em Generate, copie o token (começa com <code>github_pat_</code>) e cole aqui.</li></ol>
 <label>Token do GitHub<input id="sytok" type="password" autocomplete="off" placeholder="github_pat_…"></label><div class="row" style="margin-top:8px"><button class="pri" data-sy="on">Conectar e sincronizar</button></div><p class="small" id="syst">O token fica guardado só neste aparelho. Não entra no backup nem na planilha.</p>`}</section>`}
if(SYOK){setTimeout(()=>{if(syGet())syncNow(false)},1800);
 document.addEventListener('visibilitychange',()=>{const c=syGet();if(!c)return;if(document.visibilityState==='hidden'){if(syT){clearTimeout(syT);syT=0;syncNow(false)}}else if(Date.now()-(c.last||0)>60000)syncNow(false)});
 window.addEventListener('online',()=>syLater(1000))}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tl],[data-unskip],[data-sy]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.tl!==undefined){const m=+t.dataset.tl,P=applyTime(ST.prof.prog,selDay,m);route(true);toast(m?`Treino ajustado para caber em ~${m} min (estimativa ${P.est} min).`:'Treino completo de volta.');return}
 if(t.dataset.unskip!==undefined){const dr=draft(ST.prof.prog,selDay);if(dr.skip)dr.skip[+t.dataset.unskip]=false;saveDrafts();route(true);return}
 const a=t.dataset.sy;if(a==='on')syConnect((document.getElementById('sytok')||{}).value);else if(a==='now')syncNow(true);else if(a==='off'){sySet(null);route(true);toast('Este aparelho foi desconectado. Os dados continuam aqui e no GitHub.')}},true);

/* ---------- sugerir o treino de hoje ---------- */
let SG={min:0,en:'n',alt:0};
function sgGroups(days){const t=Date.now()-days*864e5,c={};for(const s of ST.ses)if(s.ts>=t)for(const e of s.ex){const x=EX[e.id];if(x)c[x.g]=(c[x.g]||0)+e.s.length}return c}
function sgCompute(){const pk=ST.prof.prog,P=PR[pk],wk=avSets(7).cnt,rec=sgGroups(2),RC=(()=>{try{return recMap()}catch(e){return {}}})(),y=sgGroups(1),nd=nextDay(pk);
 const res=P.days.map((d,di)=>{const A=getDay(pk,di).ex.map(adapt);let sc=0,tot=0;const gs={};
  A.forEach(a=>{const g=EX[a.id].g;gs[g]=(gs[g]||0)+a.sets;tot+=a.sets});
  for(const g in gs){const need=Math.max(0,Math.min(1,(12-(wk[g]||0))/12))+.15,fat=(RC[g]||0)>24?.15:(RC[g]||0)>8?.5:1;sc+=gs[g]*need*fat}
  sc=sc/Math.max(1,tot)*100+(di===nd?8:0);
  const low=Object.keys(gs).filter(g=>(wk[g]||0)<10).sort((a,b)=>(wk[a]||0)-(wk[b]||0)),tired=Object.keys(gs).filter(g=>(RC[g]||0)>8);
  return {di,n:d.n,sc,low,tired,gs}}).sort((a,b)=>b.sc-a.sc);
 const k=wkStreak(),doneToday=ST.ses.some(s=>s.date===today()&&s.ex.length),yt=Object.values(y).reduce((a,b)=>a+b,0);
 const rest=(SG.en==='c'&&(k.n>=k.m||yt>=12))||(res[0].sc<25&&SG.en!=='f');
 return {res,k,doneToday,rest,yt}}
function sgHTML(){const r=sgCompute(),b=r.res[SG.alt%r.res.length],en={c:'😴 Cansado',n:'🙂 Normal',f:'🔥 Disposto'};
 const ask=`<p class="kick" style="margin-top:4px">Treino de hoje</p><h2 style="margin:4px 0 10px">✨ Sugestão do FORJA</h2>
 <p class="small" style="margin:0 0 4px">Quanto tempo você tem?</p><div class="chips">${[0,30,45,60,75].map(m=>`<button class="chip" data-sgm="${m}" aria-pressed="${SG.min===m}">${m?m+' min':'Sem pressa'}</button>`).join('')}</div>
 <p class="small" style="margin:10px 0 4px">Como está a energia?</p><div class="chips">${Object.entries(en).map(([k,v])=>`<button class="chip" data-sge="${k}" aria-pressed="${SG.en===k}">${v}</button>`).join('')}</div>`;
 let out='';
 if(r.doneToday)out+=`<p class="sgwarn">Você já salvou um treino hoje. Se for treinar de novo, prefira algo curto ou só cardio leve.</p>`;
 if(r.rest&&!SG.alt)out+=`<div class="sgcard rest"><b>Sugestão: descanso ativo</b><p>${r.k.n>=r.k.m?`Você já cumpriu ${r.k.n} de ${r.k.m} treinos desta semana`:'Os músculos do seu plano ainda estão se recuperando'}${SG.en==='c'?' e a energia está baixa':''}. Hoje rende mais 20–30 min de cardio leve ou caminhada e alongamento.</p><div class="row"><a class="pri lnkb" href="#cardio" data-sgclose>Ver cardio leve</a><button class="sec" data-sgalt>Quero musculação mesmo assim</button></div></div>`;
 else{const why=[];if(b.low.length)why.push(`Trabalha ${b.low.slice(0,3).join(', ')}, que ${b.low.length>1?'estão':'está'} abaixo de 10 séries na semana.`);
  if(r.res.length>1&&r.res.some(x=>x.tired.length)&&!b.tired.length)why.push(`Poupa ${[...new Set(r.res.flatMap(x=>x.tired))].slice(0,3).join(', ')}, que ainda ${[...new Set(r.res.flatMap(x=>x.tired))].length>1?'estão':'está'} em recuperação.`);
  if(b.tired.length)why.push(`Atenção: ${b.tired.join(', ')} ainda ${b.tired.length>1?'estão':'está'} em recuperação. Vá com calma nesses exercícios.`);
  if(b.di===nextDay(ST.prof.prog))why.push('É também o próximo dia na ordem do seu plano.');
  const P=timePlan(getDay(ST.prof.prog,b.di).ex.map(adapt),SG.min),est=SG.min?P.est:Math.round(getDay(ST.prof.prog,b.di).ex.map(adapt).reduce((t,a)=>t+a.sets*(tSet(a)+a.rest)+tExtra(a),0)/60);
  why.push(SG.en==='c'?'Dia leve: uma série a menos por exercício e pare com 2–3 repetições sobrando.':SG.en==='f'?'Energia boa: dia de tentar bater recordes nos primeiros exercícios.':'Siga as cargas sugeridas pelo app.');
  out+=`<div class="sgcard"><span class="small">Sugestão${SG.alt?' alternativa':''}</span><b class="sgn">${esc(b.n)}</b><span class="small">cerca de ${est} min${SG.en==='c'?' (menos, no modo leve)':''}</span><ul>${why.map(w=>`<li>${w}</li>`).join('')}</ul>
  <div class="row"><button class="pri" data-sguse="${b.di}" data-sggo="1">▶ Começar guiado</button><button class="sec" data-sguse="${b.di}">Usar este treino</button>${r.res.length>1?'<button class="sec" data-sgalt>Outra opção</button>':''}</div></div>`}
 return ask+out+`<p class="small" style="margin-top:10px">A sugestão olha as séries da semana por músculo, a recuperação de cada músculo, o tempo e a energia de hoje.</p><div class="row"><button class="sec" id="mclose2">Fechar</button></div>`}
function sgOpen(){SG.alt=0;$('#mbody').innerHTML=noIconsStr(sgHTML());$('#modal').hidden=false}
function sgUse(di,go){const pk=ST.prof.prog;selDay=di;applyTime(pk,di,SG.min);if(SG.en==='c'){const dr=draft(pk,di);dr.x.forEach((x,i)=>{if(!gpSk(dr,i)&&x.length>2&&!x[x.length-1].d)x.pop()});saveDrafts()}
 $('#modal').hidden=true;route(true);toast('Treino de hoje: '+PR[pk].days[di].n+(SG.en==='c'?' (modo leve)':''));if(go)setTimeout(()=>gpOpen({pk,di}),150)}
/* ---------- música no app (volume abaixa na voz e nos bipes) ---------- */
const MU={list:[],i:0,el:null,vol:.8,low:.2,cur:.8,dt:0,ft:0,ut:null,mem:{},shuf:false,url:''};
try{const m=JSON.parse(localStorage.getItem('forja_mus')||'null');if(m){MU.list=m.list||[];MU.vol=m.vol??.8;MU.shuf=!!m.shuf;MU.cur=MU.vol;MU.auto=m.auto!==false}else MU.auto=true}catch(e){MU.auto=true}
window.FORJA_MU=MU;const muHasDB=()=>typeof FDB!=='undefined'&&FDB.fotoPut;
const muSave=()=>{try{localStorage.setItem('forja_mus',JSON.stringify({list:muHasDB()?MU.list:[],vol:MU.vol,shuf:MU.shuf,auto:MU.auto}))}catch(e){}};
async function muBlob(id){if(MU.mem[id])return MU.mem[id];if(muHasDB()){try{return await FDB.fotoGet('mus:'+id)}catch(e){}}return null}
async function muAdd(files){let n=0;for(const f of files){if(!/^audio\//.test(f.type)&&!/\.(mp3|m4a|aac|ogg|wav|flac|opus)$/i.test(f.name))continue;const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{if(muHasDB())await FDB.fotoPut('mus:'+id,f);else MU.mem[id]=f;MU.list.push({id,n:f.name.replace(/\.[^.]+$/,'')});n++}catch(e){MU.mem[id]=f;MU.list.push({id,n:f.name.replace(/\.[^.]+$/,'')});n++}}
 muSave();toast(n?`${n} música${n>1?'s':''} adicionada${n>1?'s':''}.`:'Nenhum arquivo de áudio reconhecido.');muPanel()}
function muFade(to){clearInterval(MU.ft);if(!MU.el)return;const from=MU.el.volume,t0=performance.now(),d=220;MU.ft=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/d);try{MU.el.volume=Math.max(0,Math.min(1,from+(to-from)*k))}catch(e){}if(k>=1)clearInterval(MU.ft)},25)}
function muDuck(ms){try{ytDuck(ms)}catch(e){}if(!MU.el||MU.el.paused)return;if(MU.el.volume>MU.vol*MU.low+.01||MU.ft)muFade(MU.vol*MU.low);clearTimeout(MU.dt);MU.dt=setTimeout(()=>{MU.ft=0;muFade(MU.vol)},ms)}
async function muPlay(i){if(!MU.list.length){toast('Adicione músicas primeiro.');return}if(YTP)ytStop();if(i!=null)MU.i=(i+MU.list.length)%MU.list.length;const t=MU.list[MU.i],b=await muBlob(t.id);
 if(!b){toast('Música não encontrada neste aparelho. Adicione de novo.');MU.list.splice(MU.i,1);muSave();muPanel();return}
 if(!MU.el){MU.el=new Audio();MU.el.addEventListener('ended',()=>muNext());MU.el.addEventListener('play',muPaint);MU.el.addEventListener('pause',muPaint)}
 if(MU.url)URL.revokeObjectURL(MU.url);MU.url=URL.createObjectURL(b);MU.el.src=MU.url;MU.el.volume=MU.vol;try{await MU.el.play()}catch(e){}
 try{if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:'FORJA · treino'});[['play',()=>MU.el.play()],['pause',()=>MU.el.pause()],['nexttrack',()=>muNext()],['previoustrack',()=>muPlay(MU.i-1)]].forEach(([a,f])=>navigator.mediaSession.setActionHandler(a,f))}}catch(e){}
 muPaint()}
function muNext(){if(MU.shuf&&MU.list.length>1){let j;do{j=Math.floor(Math.random()*MU.list.length)}while(j===MU.i);muPlay(j)}else muPlay(MU.i+1)}
function muToggle(){if(YTP){try{ytOn()?YTP.pauseVideo():YTP.playVideo()}catch(e){}return}if(!MU.el||!MU.el.src)return muPlay();MU.el.paused?MU.el.play().catch(()=>{}):MU.el.pause()}
const muOn=()=>!!(MU.el&&!MU.el.paused)||(typeof ytOn==='function'&&ytOn());
function muPaint(){document.querySelectorAll('[data-mus]').forEach(b=>{b.classList.toggle('muon',muOn())});const p=document.getElementById('mus');if(p&&!p.hidden)muPanel()}
function muPanel(){let el=document.getElementById('mus');if(!el){el=document.createElement('div');el.id='mus';el.setAttribute('role','dialog');el.setAttribute('aria-label','Música no treino');document.body.appendChild(el);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b){if(e.target===el)el.hidden=true;return}e.stopPropagation();const m=b.dataset.m;
   if(m==='close')el.hidden=true;else if(m==='ytsave'){const v=(document.getElementById('ytlink')||{}).value||'';if(v&&!/^https:\/\/\S+$/.test(v.trim())){toast('Cole um link que comece com https://');return}ST.prof.pl=v.trim();saveProf();toast(ytLink()?'Playlist salva.':v?'Link salvo (não parece do YouTube).':'Link removido.');muPanel()}else if(m==='ytplay'){const v=(document.getElementById('ytlink')||{}).value||'';if(v.trim()&&v.trim()!==ST.prof.pl){ST.prof.pl=v.trim();saveProf()}ytPlay()}else if(m==='ytopen')ytOpen();else if(m==='ytstop'){ytStop();muPanel()}else if(m==='toggle')muToggle();else if(m==='next')muNext();else if(m==='prev')muPlay(MU.i-1);else if(m==='shuf'){MU.shuf=!MU.shuf;muSave();muPanel()}
   else if(m==='auto'){MU.auto=!MU.auto;muSave();muPanel()}else if(m==='clear'){if(b.dataset.arm){if(MU.el)MU.el.pause();MU.list.forEach(t=>{delete MU.mem[t.id];try{FDB.fotoDel('mus:'+t.id)}catch(e){}});MU.list=[];muSave();muPanel()}else{b.dataset.arm=1;b.textContent='Confirmar?'}}
   else if(m.startsWith('p:'))muPlay(+m.slice(2));else if(m.startsWith('x:')){const k=+m.slice(2),t=MU.list[k];if(t){try{FDB.fotoDel('mus:'+t.id)}catch(e){}delete MU.mem[t.id];MU.list.splice(k,1);if(k<MU.i)MU.i--;muSave();muPanel()}}});
  el.addEventListener('input',e=>{if(e.target.id==='muvol'){MU.vol=+e.target.value;if(MU.el)MU.el.volume=MU.vol;muSave()}});
  el.addEventListener('change',e=>{if(e.target.id==='mufile'&&e.target.files.length){muAdd([...e.target.files]);e.target.value=''}})}
 const t=MU.list[MU.i];el.hidden=false;
 el.innerHTML=`<div class="mucard"><div class="muh"><b>🎵 Música no treino</b><button class="gpx" data-m="close" aria-label="Fechar">✕</button></div>
 ${MU.list.length?`<p class="munow">${muOn()?'Tocando':'Pausado'}: <b>${esc(t?t.n:'')}</b></p><div class="row muctl"><button class="sec" data-m="prev" aria-label="Anterior">Anterior</button><button class="pri" data-m="toggle">${muOn()?'❚❚ Pausar':'▶ Tocar'}</button><button class="sec" data-m="next" aria-label="Próxima">Próxima</button><button class="sec" data-m="shuf" aria-pressed="${MU.shuf}">Aleatório</button></div>
 <label class="small">Volume<input id="muvol" type="range" min="0.05" max="1" step="0.05" value="${MU.vol}"></label>
 <ol class="mulist">${MU.list.map((x,k)=>`<li class="${k===MU.i?'on':''}"><button class="mini" data-m="p:${k}">${esc(x.n)}</button><button class="mini" data-m="x:${k}" aria-label="Remover ${esc(x.n)}">✕</button></li>`).join('')}</ol>`:'<p class="small">Escolha músicas salvas no seu celular (MP3, M4A…). Elas tocam dentro do app e o volume abaixa sozinho quando a voz fala ou o bipe toca.</p>'}
 ${ytSection()}<p class="small" style="margin-top:12px"><b>Músicas do celular</b></p><div class="row"><label class="sec up">+ Adicionar músicas<input id="mufile" type="file" accept="audio/*" multiple hidden></label>${MU.list.length?'<button class="mini" data-m="clear">Remover todas</button>':''}</div>

 <p class="small">${muHasDB()?'As músicas ficam guardadas neste aparelho (não vão para o backup nem para a sincronização).':'Nesta versão as músicas valem só enquanto a página estiver aberta.'} Spotify e YouTube tocam em outro app e o FORJA não consegue mexer no volume deles.</p></div>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sgopen],[data-sgm],[data-sge],[data-sgalt],[data-sguse],[data-sgclose],[data-mus]');if(!t)return;
 if(t.dataset.sgclose!==undefined){$('#modal').hidden=true;return}e.preventDefault();e.stopPropagation();
 if(t.dataset.mus!==undefined){muPanel();return}
 if(t.dataset.sgopen!==undefined){sgOpen();return}
 if(t.dataset.sgm!==undefined){SG.min=+t.dataset.sgm;SG.alt=0;$('#mbody').innerHTML=noIconsStr(sgHTML());return}
 if(t.dataset.sge!==undefined){SG.en=t.dataset.sge;SG.alt=0;$('#mbody').innerHTML=noIconsStr(sgHTML());return}
 if(t.dataset.sgalt!==undefined){SG.alt++;$('#mbody').innerHTML=noIconsStr(sgHTML());return}
 if(t.dataset.sguse!==undefined)sgUse(+t.dataset.sguse,!!t.dataset.sggo)},true);

/* ---------- equipamento: máquinas e polias ---------- */
const hasMaq=()=>ST.prof.maq==null?ST.prof.eq!=='db':String(ST.prof.maq)==='1';
const incOf=eq=>eq==='bb'?2.5:eq==='db'?2:eq==='mq'?5:eq==='cb'?2.5:2;
const isLoad=eq=>eq==='bb'||eq==='db'||eq==='mq'||eq==='cb';
/* ---------- tela Hoje enxuta ---------- */
window.FLH=window.FLH||{};
function leanList(A,dr){const pr=gpPairs(A);return `<section class="lnlist" aria-label="Exercícios de hoje">${A.map((a,i)=>{const x=EX[a.id],sets=dr.x[i],done=sets.length&&sets.every(q=>q.d),sk=gpSk(dr,i),sg=suggest(a.id,a),kg=sets[0]&&sets[0].kg!==''?sets[0].kg:sg.kg;
  const nd=sets.filter(q=>q.d).length;return `<button class="lrow${done?' ok':''}${sk?' skipd':''}" data-lex="${i}"><span class="ln">${done?'✓':i+1}</span>${thumbImg(a.id)}<span class="lt"><b>${esc(x.n)}</b><small>${sets.length}×${a.min===a.max?a.min:a.min+'–'+a.max}${pr[i]!==undefined?' · bi-set':a.tech?' · '+TECH[a.tech].n:''}${sk?' · fora de hoje':nd&&!done?` · ${nd}/${sets.length} feitas`:''}</small></span><span class="lk">${isLoad(x.eq)&&kg?fmt(kg)+' kg':''}</span></button>`}).join('')}</section>`}
function leanMore(dr,tops,used,A){return `<details class="lmore" id="lmore"${FLH.more?' open':''} ontoggle="FLH.more=this.open"><summary>⋯ Mais opções</summary>
 <div class="row lmbtn"><button class="sec" id="wl" aria-pressed="${!!WL}">${WL?'Tela acesa ✓':'Manter tela acesa'}</button>${plOk()?`<a class="sec lnkb" href="${esc(ST.prof.pl)}" target="_blank" rel="noopener">♪ Minha playlist</a>`:`<a class="sec lnkb" href="#musica">♪ Música</a>`}<button class="sec" id="reset">Recomeçar o dia</button></div>
 ${tops.slice(1).join('')}${missionsCard()}${weekStrip()}<p class="tiph"><b>Dica do dia:</b> ${tipToday()[1]}</p>${prePanel(dr)}${used.length?techBox(used,A):''}${cardioCard(dr)}${posPanel(dr)}
 <p class="small"><button class="mini" data-lclassic>Voltar para a tela completa</button></p></details>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-lex],[data-ltl],[data-lclassic],[data-llean]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.lex!==undefined){FLH.man=true;const d=document.getElementById('manual');if(d)d.open=true;const el=document.getElementById('ex-'+t.dataset.lex);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1200)}return}
 if(t.dataset.ltl!==undefined){FLH.tl=!FLH.tl;const r=document.getElementById('ltl');if(r)r.hidden=!FLH.tl;t.setAttribute('aria-expanded',FLH.tl);return}
 if(t.dataset.lclassic!==undefined){ST.prof.lean=false;saveProf();route(true);return}
 if(t.dataset.llean!==undefined){ST.prof.lean=true;saveProf();route(true);scrollTo(0,0)}},true);

/* ---------- técnicas no guiado: fluxo e tempo ---------- */
const rpP=()=>+(ST.prof.rpP||5);
function rpTxt(){TECH.rp.d=`Na última série, vá à falha, pause ${rpP()} s e faça mais repetições com a mesma carga. Repita mais uma vez.`}
try{rpTxt()}catch(e){}
const cadOf=a=>{let [c,e]=(a.cad||'1/2').split('/').map(Number);c=c||1;e=e||2;if(a.tech==='exc'&&e<3)e=4;return {c,e}};
function clPlan(a){const size=a.min<=6?2:3;return {size,N:Math.max(2,Math.ceil(a.min/size))}}
function tSet(a){const {c,e}=cadOf(a),r=a.max||10;if(a.tech==='tempo')return Math.max(45,r*5+10);if(a.tech==='pico')return Math.max(45,r*(c+e+2)+10);if(a.tech==='exc')return Math.max(45,r*(c+e)+10);return 45}
function tExtra(a){if(a.tech==='rp')return 2*(rpP()+20);if(a.tech==='drop')return 2*(10+25);if(a.tech==='cl'){const p=clPlan(a);return a.sets*(p.N-1)*15}if(a.tech==='ft')return 30;return 0}
const dropKg=(kg,eq)=>{const ic=isLoad(eq)?incOf(eq):1;return Math.max(ic,Math.round(kg*.75/ic)*ic)};
/* ritmo (metrônomo) da cadência */
let RIT=null;
function metSeq(a){const {c,e}=cadOf(a);if(a.tech==='tempo')return [['Desce',3,330],['Pausa',1,440],['Sobe',1,880]];if(a.tech==='pico')return [['Sobe',c,880],['Segura',2,660],['Desce',e,330]];return [['Sobe',c,880],['Desce',e,330]]}
function metStop(){if(RIT){clearTimeout(RIT.t);RIT=null}const m=document.getElementById('gpmet');if(m)m.textContent='';const b=document.querySelector('[data-g=met]');if(b)b.textContent='🎼 Ritmo da cadência'}
function metStart(a){metStop();const seq=metSeq(a),max=a.max||12;RIT={rep:1,k:0,seq,max};const b=document.querySelector('[data-g=met]');if(b)b.textContent='■ Parar ritmo';
 const step=()=>{if(!RIT)return;const [n,s,f]=RIT.seq[RIT.k];beep1(f);const m=document.getElementById('gpmet');if(m)m.textContent=`Rep ${RIT.rep} · ${n} (${s} s)`;
  RIT.t=setTimeout(()=>{if(!RIT)return;RIT.k++;if(RIT.k>=RIT.seq.length){RIT.k=0;RIT.rep++;if(RIT.rep>RIT.max){metStop();return}}step()},s*1000)};
 say('Ritmo ligado. Siga os bipes: agudo sobe, grave desce.');setTimeout(step,2600)}
function subPanel(a,x,sets){const S=GP.sub;if(!S)return '';
 if(GP.ph==='mini'){const lab=S.t==='rp'?'Pausa do rest-pause · respire fundo':S.t==='drop'?`Tire cerca de 25% · próxima carga: ${fmt(S.kg)} kg`:`Pausa entre blocos · depois: bloco ${S.n+1} de ${S.N}`;
  return `<div class="gpp mini"><div class="gpbar"><i id="gpbar"></i></div><b id="gpt" class="gpbig">${GP.tot}</b><span>${lab}</span>${S.t==='rp'?`<div class="gprow">${[5,10,15,20].map(v=>`<button class="chip" data-g="rpp:${v}" aria-pressed="${rpP()===v}">${v} s</button>`).join('')}</div>`:''}<div class="row"><button class="sec" data-g="skip">Já estou pronto</button></div></div>`}
 if(S.t==='rp')return `<div class="gpp"><b class="gpmid">Rest-pause · mini-série ${S.n+1} de ${S.N}</b><span>Mesma carga (${fmt(+sets[S.k].kg||0)} kg), o máximo de repetições</span><div class="gpsub"><label>Reps<input class="gpin" inputmode="numeric" data-gsub="r" value="${S.r||''}" placeholder="0" onfocus="this.select()"></label></div><button class="pri big" data-g="subdone">Mini-série feita ✓</button></div>`;
 if(S.t==='drop')return `<div class="gpp"><b class="gpmid">Drop set · queda ${S.n+1} de ${S.N}</b><span>Até a falha, sem descanso</span><div class="gpsub"><label>kg<input class="gpin" inputmode="decimal" data-gsub="kg" value="${fmt(S.kg)}" onfocus="this.select()"></label><label>Reps<input class="gpin" inputmode="numeric" data-gsub="r" value="${S.r||''}" placeholder="0" onfocus="this.select()"></label></div><button class="pri big" data-g="subdone">Queda feita ✓</button></div>`;
 return ''}

/* ---------- calorias, dicas e sensação da série ---------- */
const kcalOf=(min,met)=>{const w=lastBw()||70;return Math.round((met||5)*w*(min||0)/60)};
const kcalNote=()=>lastBw()?'estimativa pelo seu peso e pelo tempo de treino':'estimativa com 70 kg: registre seu peso para ficar mais preciso';
const GTIPS=['Respire: solte o ar na força e puxe na volta.','Solte os ombros e o pescoço enquanto descansa.','Controle a descida: ela também constrói músculo.','Mantenha o abdômen firme, como se fosse levar um soco.','Olhe para a frente: pescoço alinhado com a coluna.','Pés firmes no chão, peso distribuído no meio do pé.','Qualidade antes da carga: repetição limpa vale mais.'];
function gpTip(a){const x=EX[a.id],now=Date.now();GP.tipN=(GP.tipN||0)+1;
 if(!GP.water)GP.water=GP.t0||now;if(now-GP.water>=12*60000){GP.water=now;return {ic:'💧',t:'Hora de beber água: alguns goles agora ajudam a manter a força até o fim.',v:'Beba um pouco de água.'}}
 const c=(x.c||[]).filter(Boolean),er=(x.x||[]).filter(Boolean),k=GP.tipN%3;
 if(k===1&&c.length){const t=c[(GP.tipN>>1)%c.length];return {ic:'🧍',t:'Postura: '+t+'.',v:'Postura: '+t+'.'}}
 if(k===2&&er.length){const t=er[(GP.tipN>>1)%er.length];return {ic:'⚠️',t:'Evite: '+t.charAt(0).toLowerCase()+t.slice(1)+'.',v:'Cuidado para não '+t.charAt(0).toLowerCase()+t.slice(1)+'.'}}
 const t=GTIPS[GP.tipN%GTIPS.length];return {ic:'💡',t,v:''}}
function feelAdvice(f,a,q,sets,k){const x=EX[a.id],ld=isLoad(x.eq),kg=+q.kg||0,r=+q.r||0,ic=ld?incOf(x.eq)*(x.comp&&x.eq==='bb'?2:1):0,left=sets.slice(k+1).some(z=>!z.d);
 if(f==='f'){if(ld&&kg)return {t:left?`Fácil: suba para ${fmt(kg+ic)} kg na próxima série.`:`Fácil: no próximo treino comece com ${fmt(kg+ic)} kg.`,kg:left?kg+ic:null,v:`Fácil. ${left?'Suba para '+fmt(kg+ic)+' quilos.':'No próximo treino, mais carga.'}`};return {t:'Fácil: faça mais repetições ou deixe a descida mais lenta na próxima.',v:'Fácil. Faça mais repetições na próxima.'}}
 if(f==='m')return {t:'Médio: carga certa. Mantenha e tente +1 repetição na próxima série.',v:'Carga certa. Mantenha.'};
 const low=r<a.min;if(ld&&kg&&low){const nk=Math.max(ic,Math.round(kg*.9/ic)*ic);return {t:left?`Difícil e abaixo de ${a.min} reps: baixe para ${fmt(nk)} kg e capriche na postura.`:`Difícil: no próximo treino comece com ${fmt(nk)} kg.`,kg:left?nk:null,v:`Difícil. ${left?'Baixe para '+fmt(nk)+' quilos.':''} Capriche na postura.`}}
 const c=(x.c||[])[0];return {t:`Difícil, mas dentro da faixa: mantenha a carga. ${c?'Atenção: '+c.charAt(0).toLowerCase()+c.slice(1)+'.':'Foque na postura.'}`,v:'Mantenha a carga e foque na postura.'}}

/* ---------- sugestão inteligente por sensação ---------- */
function feelSmart(f,a,q,sets,k){const x=EX[a.id],ld=isLoad(x.eq),kg=+q.kg||0,r=+q.r||0,N=sets.length,last=!sets.slice(k+1).some(z=>!z.d),first=k===0;
 const ic=ld?incOf(x.eq)*(x.comp&&(x.eq==='bb'||x.eq==='mq')?2:1):0,goal=ST.prof.goal||'hip',prevF=sets.slice(0,k).map(z=>z.feel).filter(Boolean),pf=prevF[prevF.length-1];
 const top=r>=a.max,low=r<a.min,mins=GP&&GP.t0?Math.round((Date.now()-GP.t0)/60000):0,heavyTech=['rp','drop','f','ft','amrap'].includes(a.tech);
 const up=kg+ic,down=ld?Math.max(ic||1,Math.round(kg*.9/(incOf(x.eq)))*incOf(x.eq)):0,down5=ld?Math.max(incOf(x.eq),Math.round(kg*.95/incOf(x.eq))*incOf(x.eq)):0;
 const T=[],acts=[];let v='';const fk=n=>fmt(n)+' kg',cue=(x.c||[])[k%Math.max(1,(x.c||[]).length)]||'';
 if(f==='f'){
  if(!ld){if(r>=a.max+5){T.push(`Fácil e ${r} reps: já dá para colocar carga (mochila, halter ou colete) ou trocar por uma variação mais difícil.`);v='Fácil. Hora de deixar mais difícil.'}
   else{T.push(`Fácil: na próxima, desça em 3 segundos e pause 1 segundo embaixo. Fica bem mais difícil sem mudar o exercício.`);v='Fácil. Desça mais devagar na próxima.'}
   if(!last)acts.push({l:'Ligar ritmo lento',a:'met'})}
  else if(last){T.push(`Sobrou força na última série: no próximo treino comece com ${fk(up)}.`);if(mins<75)T.push('Se quiser aproveitar o dia, faça 1 série extra agora.');acts.push({l:'+ Série extra',a:'add'});v=`Ótimo. Próximo treino, ${fmt(up)} quilos.`}
  else if(top||pf==='f'){T.push(`${top?`Fácil e chegou a ${r} reps`:'Fácil de novo'}: suba para ${fk(up)} na próxima série.`);T.push(`O ideal na faixa ${a.min}–${a.max} é terminar com 1–2 reps sobrando.`);acts.push({l:`Aplicar ${fk(up)}`,a:'kg',v:up});v=`Fácil. Suba para ${fmt(up)} quilos.`}
  else{T.push(`Fácil com ${r} reps: mantenha ${fk(kg)} e vá até ${a.max} reps na próxima. Se ainda sobrar, aí sobe a carga.`);v=`Fácil. Busque ${a.max} repetições na próxima.`}
  if(!x.comp&&a.rest>75&&!last){T.push('Em exercício isolado, 60 s de descanso já bastam quando a série foi fácil.');acts.push({l:'Descanso de 60 s aqui',a:'rest',v:60})}
  if(goal==='for'&&x.comp&&ld&&!last&&!acts.some(z=>z.a==='kg')){T.push('Para força, prefira subir a carga a fazer reps além da faixa.');acts.push({l:`Aplicar ${fk(up)}`,a:'kg',v:up})}}
 else if(f==='m'){
  if(top){T.push(last?`Médio e bateu ${r} reps: no próximo treino suba para ${fk(up)}.`:`Médio e já no topo (${r} reps): mantenha ${fk(kg)}. Se a próxima também chegar a ${a.max}, suba na seguinte.`);v=last?`Próximo treino, ${fmt(up)} quilos.`:'Carga certa. Mantenha.'}
  else if(low){T.push(`Médio, mas ${r} reps ficou abaixo de ${a.min}: a carga está no limite. Descanse um pouco mais antes da próxima.`);acts.push({l:'+30 s agora',a:'more',v:30});if(ld)acts.push({l:`Baixar para ${fk(down5)}`,a:'kg',v:down5});v='Carga no limite. Descanse mais um pouco.'}
  else{const alvo=Math.min(a.max,r+1);T.push(last?'Médio na última: carga bem escolhida. Repita no próximo treino buscando +1 rep.':`Carga certa. Na próxima série, busque ${alvo} reps com a mesma técnica.`);v=last?'Carga bem escolhida.':`Carga certa. Busque ${alvo} repetições.`}
  if(pf==='f')T.push('Ficou mais pesado que a série anterior: é o cansaço normal acumulando.');
  if(a.tech==='pico')T.push('Mantenha os 2 s apertando no topo, mesmo quando cansar.');else if(a.tech==='exc')T.push('Não acelere a descida no fim: é ali que a técnica rende.');else if(cue&&!last)T.push('Lembrete: '+cue.charAt(0).toLowerCase()+cue.slice(1)+'.')}
 else{
  if(heavyTech&&last){T.push(`Difícil é o esperado em ${TECH[a.tech]?TECH[a.tech].n.toLowerCase():'técnica de falha'}. Bom trabalho.`);v='Difícil é o esperado aqui. Bom trabalho.'}
  else if(low&&ld){T.push(`Difícil e só ${r} reps (meta ${a.min}–${a.max}): baixe para ${fk(down)} e faça repetições limpas.`);acts.push({l:`Aplicar ${fk(down)}`,a:'kg',v:down});if(!last)acts.push({l:'+30 s agora',a:'more',v:30});v=`Baixe para ${fmt(down)} quilos.`}
  else if(low){T.push(`Difícil e ${r} reps: descanse mais e, se precisar, faça uma variação mais fácil ou parcial.`);acts.push({l:'+30 s agora',a:'more',v:30});v='Descanse mais um pouco.'}
  else if(first&&!last&&ld){T.push(`Já difícil na 1ª série: hoje a carga pode estar alta. Tire 5% para fechar as próximas com boa técnica.`);acts.push({l:`Aplicar ${fk(down5)}`,a:'kg',v:down5});v=`Primeira já difícil. Tente ${fmt(down5)} quilos.`}
  else if(pf==='d'&&!last&&ld){T.push(`Duas difíceis seguidas: baixe para ${fk(down5)} e dê +30 s de descanso.`);acts.push({l:`Aplicar ${fk(down5)}`,a:'kg',v:down5});acts.push({l:'+30 s agora',a:'more',v:30});v='Duas difíceis seguidas. Baixe um pouco a carga.'}
  else if(last){T.push('Difícil na última série é sinal de carga bem escolhida. Mantenha no próximo treino.');v='Carga bem escolhida.'}
  else{T.push(`Dentro da faixa: mantenha ${ld?fk(kg):'o exercício'} e descanse +30 s.`);acts.push({l:'+30 s agora',a:'more',v:30});v='Mantenha e descanse mais um pouco.'}
  if(cue)T.push('Postura: '+cue.charAt(0).toLowerCase()+cue.slice(1)+'.');
  if(mins>=25)T.push('💧 Beba água: no fim do treino a hidratação pesa no rendimento.')}
 return {t:T.join(' '),v,acts}}

/* ---------- só texto (sem ícones) ---------- */
const ICRE=/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u20E3\u275A]+\s*/gu;
const noIconsStr=h=>String(h).replace(ICRE,'');
function noIcons(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const v=n.nodeValue;let nv=v.replace(ICRE,'');ICRE.lastIndex=0;const pb=n.parentElement&&n.parentElement.closest('button');if(pb&&!pb.classList.contains('lrow'))nv=nv.replace(/\s*[✓✕]\s*/g,' ').trim()||(pb.classList.contains('gpx')?'Sair':nv);if(nv!==v)n.nodeValue=nv}}
{const R=gpRender;gpRender=function(){R();const el=document.getElementById('gp');if(el&&GP)el.classList.toggle('isrest',GP.ph==='rest'||GP.ph==='mini');noIcons(el)}}
{const R=hgRender;hgRender=function(){R();noIcons(document.getElementById('gp'))}}
{const R=muPanel;muPanel=function(){R();noIcons(document.getElementById('mus'))}}
const hgMin=()=>HG.early&&HG.t0?Math.max(1,Math.round((Date.now()-HG.t0)/60000)):Math.max(1,Math.round(HG.seq.reduce((t,x)=>t+x.s,0)/60));

/* ---------- fadiga por músculo no fim do treino ---------- */
function fatCalc(items){const F={},S={};const tf={rp:1.3,drop:1.3,ft:1.35,f:1.2,amrap:1.15,cl:1.1,exc:1.15,tempo:1.1,pico:1.1};
 for(const it of items){const x=EX[it.id];if(!x||x.g==='Mobilidade'||x.g==='HIIT')continue;const n=it.sets.length;if(!n)continue;
  const ri=it.sets.map(q=>q.rir==null?1.6:+q.rir),inten=ri.reduce((t,r)=>t+(r<=0?1.35:r<1.5?1.15:r<2.5?1:.8),0)/n;
  const base=n*inten*(tf[it.tech]||1)*(x.comp?1.1:1);
  const gs=[[x.g,1],...AUXW.filter(([g,re])=>g!==x.g&&re.test(x.m2||'')).map(([g])=>[g,.45])];
  for(const [g,w] of gs){F[g]=(F[g]||0)+base*w;S[g]=(S[g]||0)+n*w}}
 return Object.keys(F).map(g=>({g,sc:Math.round(F[g]*10)/10,s:Math.round(S[g]*10)/10})).sort((a,b)=>b.sc-a.sc)}
function fatHTML(L){if(!L||!L.length)return '';const mx=Math.max(...L.map(x=>x.sc),1);
 const lv=sc=>sc>=7?['alta','Fadiga alta','descanse cerca de 72 h']:sc>=3.5?['mod','Fadiga moderada','descanse cerca de 48 h']:['lev','Fadiga leve','pronto em cerca de 24 h'];
 const mv={};L.forEach(x=>mv[x.g]=x.sc);return `<div class="fatb"><h3>Músculos que chegaram mais perto da fadiga</h3>${mmapHTML(mv,'f','Mapa de fadiga do treino')}${L.slice(0,7).map(x=>{const [c,t,d]=lv(x.sc);return `<div class="fatr ${c}"><span class="fg">${x.g}</span><span class="fbar"><i style="width:${Math.max(8,x.sc/mx*100)}%"></i></span><span class="fl"><b>${t}</b><small>${fmt(x.s,1)} séries · ${d}</small></span></div>`}).join('')}
 <p class="small">Calculado pelas séries de cada músculo (os auxiliares contam menos), pelo quanto elas foram difíceis (Fácil, Médio, Difícil) e pelas técnicas usadas. Evite treinar pesado de novo os músculos com fadiga alta antes do tempo indicado.</p></div>`}

/* ---------- YouTube: dentro do FORJA ou no app ---------- */
const YTOK=/github\.io$|^localhost$|^127\./.test(location.hostname);
let YTP=null,YTR=null,YTF=0,YTT=0,YTV=0;
function ytParse(u){u=String(u||'').trim();if(!/^https:\/\/(www\.|m\.|music\.)?(youtube\.com|youtu\.be)\//.test(u))return null;try{const x=new URL(u);const list=x.searchParams.get('list');let v=x.searchParams.get('v');if(!v&&x.hostname==='youtu.be')v=x.pathname.slice(1);return (list||v)?{list,v}:null}catch(e){return null}}
const ytLink=()=>ytParse(ST.prof.pl);
const ytOn=()=>{try{return !!(YTP&&YTP.getPlayerState&&YTP.getPlayerState()===1)}catch(e){return false}};
function ytApi(){if(window.YT&&YT.Player)return Promise.resolve();if(YTR)return YTR;YTR=new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{YTR=null;no()};document.head.appendChild(s);setTimeout(()=>no(),15000)});return YTR}
function ytDock(on){let d=document.getElementById('ytdock');if(on&&!d){d=document.createElement('div');d.id='ytdock';d.innerHTML='<div id="ytp"></div><div class="ytbar"><span>YouTube · o volume abaixa sozinho na voz e nos bipes</span><button class="mini" data-yt="stop">Fechar música</button></div>';document.body.appendChild(d);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-yt]');if(b&&b.dataset.yt==='stop'){e.stopPropagation();ytStop()}})}
 document.body.classList.toggle('ytdock',!!on);if(!on&&d)d.remove()}
async function ytPlay(){const L=ytLink();if(!L){toast('Cole primeiro o link de uma playlist do YouTube.');return}
 if(!YTOK){toast('Aqui não dá para tocar o YouTube dentro do app. Use "Abrir no app do YouTube".');return}
 try{if(MU.el&&!MU.el.paused)MU.el.pause()}catch(e){}
 ytDock(true);const box=document.getElementById('mus');if(box)box.hidden=true;
 try{await ytApi()}catch(e){ytDock(false);toast('Não consegui carregar o YouTube. Confira a internet.');return}
 if(YTP){try{YTP.destroy()}catch(e){}YTP=null}
 const pv={playsinline:1,rel:0,modestbranding:1,autoplay:1};if(L.list){pv.listType='playlist';pv.list=L.list}
 YTP=new YT.Player('ytp',{width:'100%',height:'200',videoId:L.v||undefined,playerVars:pv,events:{onReady:e=>{YTV=Math.round(MU.vol*100);try{e.target.setVolume(YTV);e.target.playVideo()}catch(x){}},onStateChange:()=>{muPaint()},onError:()=>toast('O YouTube não deixou tocar este vídeo aqui. Tente abrir no app do YouTube.')}});muPaint()}
function ytStop(){try{if(YTP)YTP.destroy()}catch(e){}YTP=null;ytDock(false);muPaint()}
function ytFade(to){clearInterval(YTF);if(!YTP||!YTP.getVolume)return;let from;try{from=YTP.getVolume()}catch(e){return}const t0=performance.now();YTF=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/220);try{YTP.setVolume(Math.round(from+(to-from)*k))}catch(e){}if(k>=1)clearInterval(YTF)},25)}
function ytDuck(ms){if(!ytOn())return;ytFade(Math.round(MU.vol*100*MU.low));clearTimeout(YTT);YTT=setTimeout(()=>ytFade(Math.round(MU.vol*100)),ms)}
function ytOpen(){const u=ST.prof.pl;if(!plOk()){toast('Cole primeiro o link da playlist.');return}window.open(u,'_blank','noopener')}
function ytSection(){const L=ytLink(),u=ST.prof.pl||'';
 return `<div class="ytsec"><b>Playlist do YouTube</b><label class="small">Link da playlist (YouTube ou YouTube Music)<input id="ytlink" type="url" inputmode="url" placeholder="https://www.youtube.com/playlist?list=..." value="${esc(u)}"></label>
 <div class="row"><button class="sec" data-m="ytsave">Salvar link</button>${L?`${YTOK?`<button class="pri" data-m="ytplay">${YTP?'Recomeçar aqui':'Tocar aqui no FORJA'}</button>`:''}<button class="sec" data-m="ytopen">Abrir no app do YouTube</button>`:''}${YTP?'<button class="mini" data-m="ytstop">Fechar YouTube</button>':''}</div>
 <p class="small">${YTOK?'<b>Aqui no FORJA:</b> o vídeo fica numa faixa no alto da tela e o volume abaixa sozinho quando a voz fala ou o bipe toca. Precisa de internet, mostra os anúncios do YouTube e para se a tela apagar (o treino guiado mantém a tela acesa). ':''}<b>No app do YouTube:</b> toca com a tela apagada (precisa do Premium), mas o FORJA não controla o volume. O Android costuma abaixar sozinho quando a voz fala.</p></div>`}

/* ---------- mapa muscular (imagem com cores-chave) ---------- */
const MMAP_SRC='img/brand/mapa.png';
const MMAP_G=['','Peito','Ombros','Bíceps','Tríceps','Antebraço','Abdômen','Costas','Pernas','Posterior','Glúteos','Panturrilha'];
let MMD=null,MMP=null;
function mmapLoad(){if(MMD)return Promise.resolve(MMD);if(MMP)return MMP;MMP=new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);MMD=x.getImageData(0,0,c.width,c.height);ok(MMD)};im.onerror=()=>{MMP=null;no()};im.src=MMAP_SRC});return MMP}
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
function mmapColor(mode,v){const base=[58,61,68];if(v==null||v<=0)return base;
 if(mode==='c'){if(v<=0)return base;return mix(base,[31,197,110],Math.min(1,.3+v/6))}
 if(mode==='f'){const c=v>=7?[229,72,77]:v>=3.5?[255,159,26]:[31,157,85];return mix(base,c,Math.min(1,.45+v/10))}
 const t=Math.min(1,v/20);return v>20?[229,72,77]:mix(base,[255,90,31],.25+.75*t)}
async function mmapPaint(cv){cv.dataset.ok=1;let D;try{D=await mmapLoad()}catch(e){cv.replaceWith(Object.assign(document.createElement('p'),{className:'small',textContent:'Não foi possível carregar o mapa muscular.'}));return}
 let vals={};try{vals=JSON.parse(decodeURIComponent(cv.dataset.mmap||'{}'))}catch(e){}const mode=cv.dataset.mode||'w';
 const cols=MMAP_G.map(g=>g?mmapColor(mode,vals[g]):null);cv.width=D.width;cv.height=D.height;const x=cv.getContext('2d'),o=x.createImageData(D.width,D.height),s=D.data,d=o.data;
 for(let i=0;i<s.length;i+=4){const a=s[i+3];if(!a)continue;const lb=Math.round(s[i+1]/20);let r,g,b;
  if(lb>0&&lb<12){[r,g,b]=cols[lb]}else{const L=s[i]/255,v=L>.6?40:Math.round(40+(.6-L)/.6*120);r=v;g=v+2;b=v+6}
  d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=a}
 x.putImageData(o,0,0)}
function mmapHTML(vals,mode,alt){return `<figure class="mmapf"><canvas class="mmap" data-mode="${mode}" data-mmap="${encodeURIComponent(JSON.stringify(vals||{}))}" role="img" aria-label="${esc(alt||'Mapa muscular')}"></canvas><figcaption><span>Frente</span><span>Costas</span></figcaption></figure>`}
new MutationObserver(()=>{document.querySelectorAll('canvas.mmap:not([data-ok])').forEach(mmapPaint)}).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- Medidas: novo mapa ---------- */
{const A0=avatarSVG;avatarSVG=function(){try{const ms=measSorted(),idx=ms.length?(avIdx<0||avIdx>=ms.length?ms.length-1:avIdx):-1,cur=idx>=0?avVals(ms[idx]):null,first=ms.length?avVals(ms[0]):null;
 const v={};if(avMode==='treino'){const {cnt}=avSets(7);MMAP_G.slice(1).forEach(g=>v[g]=Math.round(cnt[g]||0))}
 else if(first&&cur)for(const g in AVG){const n=AVG[g];if(typeof first[n]==='number'&&typeof cur[n]==='number'){const p=(cur[n]-first[n])/first[n]*100;v[g]=n==='cintura'?-p:p}}
 return mmapHTML(v,avMode==='treino'?'w':'c',avMode==='treino'?'Séries por músculo nos últimos 7 dias':'Crescimento das medidas desde o início')}catch(e){return A0()}}}

/* ---------- fala em fila (sem cortar frases) ---------- */
let SQ=[],SQon=false,SQt=0;
function sayNext(){const S=window.speechSynthesis;clearTimeout(SQt);const t=SQ.shift();if(!t||!S){SQon=false;try{muDuck(450)}catch(e){}return}SQon=true;
 const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=1;const vs=S.getVoices(),v=vs.find(v=>/^pt[-_]BR/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang));if(v)u.voice=v;
 MU.ut=u;try{muDuck(15000)}catch(e){}let done=false;const nx=()=>{if(done)return;done=true;sayNext()};u.onend=nx;u.onerror=nx;SQt=setTimeout(nx,1800+t.length*95);S.speak(u)}
/* ---------- miniatura do exercício ---------- */
function thumbOf(id){try{const m=media(id).match(/<img src="([^"]+)"/);return m?m[1]:''}catch(e){return ''}}
const thumbImg=id=>{const u=thumbOf(id);return u?`<img class="th" src="${u}" alt="" loading="lazy">`:`<span class="th thn">${esc((EX[id]&&EX[id].n||'?').charAt(0))}</span>`};
/* ---------- lista de exercícios no guiado (estilo GYM) ---------- */
function gpQueue(A,dr){if(GP.src&&GP.src.solo)return '';const nx=gpNx(dr,GP.i);
 return `<section class="gpq"><h3>Lista de exercícios</h3>${A.map((a,i)=>{const x=EX[a.id],st=dr.x[i]||[],done=st.length&&st.every(q=>q.d),sk=gpSk(dr,i),nd=st.filter(q=>q.d).length;
  const bd=i===GP.i?'<em class="bdg run">Em execução</em>':done?'<em class="bdg ok">Feito</em>':i===nx?'<em class="bdg nx">Próximo</em>':sk?'<em class="bdg sk">Fora de hoje</em>':'';
  return `<button class="gqr${i===GP.i?' cur':''}${done?' ok':''}${sk?' skipd':''}" data-g="goex:${i}">${thumbImg(a.id)}<span class="gqt">${bd}<b>${esc(x.n)}</b><small>${st.length} séries · ${a.min===a.max?a.min:a.min+'–'+a.max} reps${nd&&!done?` · ${nd} feitas`:''}</small></span><i class="ck${done?' on':''}"></i></button>`}).join('')}
 <button class="sec gqadd" data-g="addex">+ Adicionar exercício</button></section>`}
function eqOk(k){const e=EX[k].eq;return (ST.prof.eq!=='db'||e!=='bb')&&(hasMaq()||(e!=='mq'&&e!=='cb'))}
function addSug(A){const cnt=avSets(7).cnt,today={};A.forEach(a=>{const g=EX[a.id].g;today[g]=(today[g]||0)+1});const have=new Set(A.map(a=>a.id));
 const gs=GROUPS.slice(1).filter(g=>!['HIIT','Mobilidade'].includes(g)&&(today[g]||0)<2).sort((a,b)=>(cnt[a]||0)-(cnt[b]||0)).slice(0,5);
 return gs.map(g=>{const c=Object.keys(EX).filter(k=>EX[k].g===g&&!have.has(k)&&eqOk(k)).sort((a,b)=>(EX[b].comp-EX[a].comp)||((IMG[b]?1:0)-(IMG[a]?1:0)));return c[0]?{id:c[0],why:`${g}: ${Math.round(cnt[g]||0)} séries na semana`}:null}).filter(Boolean)}
function gpAddSheet(A){if(!GP.addOpen)return '';const sg=addSug(A),gs=GROUPS.slice(1);
 const row=(k,why)=>`<button class="gqr" data-g="addx:${k}" data-n="${esc((EX[k].n+' '+EX[k].g).toLowerCase())}" data-gr="${esc(EX[k].g)}">${thumbImg(k)}<span class="gqt"><b>${esc(EX[k].n)}</b><small>${why||esc(EX[k].g)+' · '+(EQN[EX[k].eq]||'')}</small></span><i class="ck add">+</i></button>`;
 return `<div class="gpadd" role="dialog" aria-label="Adicionar exercício"><div class="gpaddc"><div class="muh"><b>Adicionar exercício</b><button class="gpx" data-g="addclose">Fechar</button></div>
 ${sg.length?`<p class="small">Sugestões para deixar o treino mais completo (músculos com menos séries na semana):</p>${sg.map(x=>row(x.id,x.why)).join('')}`:''}
 <p class="small" style="margin-top:12px">Ou procure:</p><input class="gpaddq" type="search" placeholder="Nome do exercício ou músculo" aria-label="Procurar exercício">
 <div class="gpaddl">${Object.keys(EX).filter(eqOk).sort((a,b)=>EX[a].n.localeCompare(EX[b].n,'pt')).map(k=>row(k)).join('')}</div></div></div>`}
function gpInput(e){const t=e.target;if(t.classList&&t.classList.contains('gpaddq')){const q=t.value.trim().toLowerCase();document.querySelectorAll('.gpaddl .gqr').forEach(b=>{b.hidden=!!q&&!b.dataset.n.includes(q)})}}
/* ---------- HIIT/cardio: imagem e próximos blocos ---------- */
const CIMG={hiit:'sprint',tabata:'sprint',liss:'sprint',corda:'pularcorda',escada:'stepuprap'};
function hgNext(){const sq=HG.seq,L=sq.slice(Math.max(0,HG.i+1),HG.i+5);if(!L.length)return '';
 return `<div class="hgnx"><span class="small">A seguir</span>${L.map(x=>`<div class="hgr ${x.h?'w':'r'}"><span>${x.id?esc(EX[x.id].n):x.h?(x.l||'Forte'):(x.l||'Leve')}</span><b>${mmss(x.s)}</b></div>`).join('')}</div>`}
/* ---------- lembretes de treino ---------- */
const WD=[['SU','Dom'],['MO','Seg'],['TU','Ter'],['WE','Qua'],['TH','Qui'],['FR','Sex'],['SA','Sáb']];
function remGet(){const r=ST.prof.rem||{};const n=Math.max(1,Math.min(7,+ST.prof.days||3));const def={1:[1],2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5,6],7:[0,1,2,3,4,5,6]}[n];return {d:Array.isArray(r.d)?r.d:def,t:r.t||'18:30'}}
function remNext(){const r=remGet(),[h,m]=r.t.split(':').map(Number),now=new Date();for(let k=0;k<8;k++){const d=new Date(now);d.setDate(now.getDate()+k);d.setHours(h,m,0,0);if(r.d.includes(d.getDay())&&d>now)return d}return null}
const pad2=n=>String(n).padStart(2,'0');const icsDate=d=>`${d.getFullYear()}${pad2(d.getMonth()+1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
function remGoogle(){const r=remGet(),st=remNext()||new Date(),en=new Date(+st+3600000),tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Sao_Paulo';
 const by=r.d.map(i=>WD[i][0]).join(',');return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Treino FORJA')+'&details='+encodeURIComponent('Hora de treinar! Abra o FORJA: https://forjatreino.github.io')+'&dates='+icsDate(st)+'/'+icsDate(en)+'&ctz='+encodeURIComponent(tz)+'&recur='+encodeURIComponent('RRULE:FREQ=WEEKLY;BYDAY='+by)}
function remICS(){const r=remGet(),st=remNext()||new Date(),tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Sao_Paulo',now=new Date(),u=now.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FORJA//Treino//PT-BR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:forja-treino-'+(+now)+'@forjatreino.github.io','DTSTAMP:'+u,'DTSTART;TZID='+tz+':'+icsDate(st),'DURATION:PT1H','RRULE:FREQ=WEEKLY;BYDAY='+r.d.map(i=>WD[i][0]).join(','),'SUMMARY:Treino FORJA','DESCRIPTION:Hora de treinar! Abra o FORJA: https://forjatreino.github.io','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Hora de treinar','TRIGGER:-PT10M','END:VALARM','END:VEVENT','END:VCALENDAR'];
 dlBlob(new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'}),'lembrete-treino-forja.ics')}
function remPanel(){const r=remGet(),nx=remNext();return `<section class="panel" id="rempanel"><h2>Lembrete de treino</h2><p class="small">Escolha os dias e a hora. O aviso vem pela agenda do celular, que notifica mesmo com o FORJA fechado.</p>
 <div class="chips" role="group" aria-label="Dias de treino">${WD.map(([c,n],i)=>`<button class="chip" data-remd="${i}" aria-pressed="${r.d.includes(i)}">${n}</button>`).join('')}</div>
 <label class="small" style="display:block;margin:10px 0">Hora<input id="remt" type="time" value="${r.t}" style="margin-left:8px"></label>
 <div class="row"><a class="pri lnkb" href="${esc(remGoogle())}" target="_blank" rel="noopener" data-remg>Adicionar ao Google Agenda</a><button class="sec" data-remics>Outra agenda (arquivo)</button></div>
 <p class="small">${nx?'Próximo treino: '+nx.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+' às '+r.t+'. ':''}No Google Agenda, confira se o evento tem notificação (o padrão costuma ser 10 ou 30 minutos antes). Se mudar os dias, crie o lembrete de novo e apague o antigo na agenda.</p></section>`}
function remNote(){const r=remGet();const now=new Date(),[h,m]=r.t.split(':').map(Number);if(!r.d.includes(now.getDay()))return '';if(ST.ses.some(s=>s.date===today()&&(s.ex.length||s.cardio)))return '';
 const t=new Date(now);t.setHours(h,m,0,0);const late=now>=t;return `<div class="bkw remw"><b>${late?'Hora de treinar!':'Hoje é dia de treino'}</b> ${late?'Seu horário era '+r.t+'.':'Às '+r.t+'.'} Toque em "Começar treino guiado".</div>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-remd],[data-remics]');if(!t)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.remd!==undefined){const r=remGet(),i=+t.dataset.remd,d=r.d.includes(i)?r.d.filter(x=>x!==i):[...r.d,i].sort();if(!d.length){toast('Escolha pelo menos um dia.');return}ST.prof.rem={d,t:r.t};saveProf();route(true);return}
 remICS()},true);
document.addEventListener('change',e=>{if(e.target.id==='remt'&&e.target.value){const r=remGet();ST.prof.rem={d:r.d,t:e.target.value};saveProf();route(true)}},true);

/* ---------- ver um exercício da lista sem sair do descanso ---------- */
function gpPeek(A,dr){if(GP.peek==null)return '';const i=GP.peek,a=A[i];if(!a)return '';const x=EX[a.id],st=dr.x[i]||[],cs=(x.c||[]).slice(0,3),rest=GP.ph==='rest'||GP.ph==='mini';
 return `<div class="gpadd" role="dialog" aria-label="${esc(x.n)}"><div class="gpaddc"><div class="muh"><b>${i===GP.i?'Exercício atual':'Exercício '+(i+1)+' de '+A.length}</b><button class="gpx" data-g="peekclose">Fechar</button></div>
 <div class="gpm">${media(a.id)}</div><h2 style="margin:6px 0 2px">${esc(x.n)}</h2><p class="small">${st.length} séries · ${a.min===a.max?a.min:a.min+'–'+a.max} reps · descanso ${a.rest<60?a.rest+' s':mmss(a.rest)}${a.tech&&TECH[a.tech]?' · '+TECH[a.tech].n:''}</p>
 ${cs.length?`<ul class="pkc">${cs.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
 ${rest?`<p class="pkt">O descanso continua: <b id="gpt2">${mmss(Math.max(0,Math.ceil((GP.end-Date.now())/1000)))}</b></p>`:''}
 <div class="row">${i!==GP.i?`<button class="pri" data-g="peekgo:${i}">Ir para este exercício agora</button>`:''}<button class="sec" data-g="peekclose">${rest?'Continuar o descanso':'Voltar'}</button></div></div></div>`}
setInterval(()=>{const e=document.getElementById('gpt2');if(e&&GP&&GP.end)e.textContent=mmss(Math.max(0,Math.ceil((GP.end-Date.now())/1000)))},250);
/* ---------- todos os exercícios por região ---------- */
const BRG={Costas:['Costas'],Peito:['Peito'],Ombros:['Ombros'],Braços:['Bíceps','Tríceps','Antebraço'],Pernas:['Pernas','Posterior','Glúteos','Panturrilha'],Core:['Abdômen'],Mobilidade:['Mobilidade']};
function bestAll(r){const gs=BRG[r]||[];if(!gs.length)return '';const cur=new Set(BEST.filter(b=>b[0]===r).flatMap(b=>b[3].map(i=>i[0])));
 return gs.map(g=>{const L=Object.keys(EX).filter(k=>EX[k].g===g&&!cur.has(k)).sort((a,b)=>(EX[b].comp-EX[a].comp)||EX[a].n.localeCompare(EX[b].n,'pt'));if(!L.length)return '';
  return `<section class="panel bst"><p class="kick" style="margin:0">${r} · ${g}</p><h2>${cur.size?'Mais exercícios de '+g.toLowerCase():g}</h2><ol class="bl">${L.map(k=>`<li><button class="bth" data-show="${k}" aria-label="Ver ${esc(EX[k].n)}">${media(k)}</button><div><b>${esc(EX[k].n)}</b> <span class="small">${EQN[EX[k].eq]||''}</span>${regTag(k)}<p>${esc(EX[k].m)}${EX[k].m2&&EX[k].m2!=='—'?' · '+esc(EX[k].m2):''}</p></div><button class="sec" data-addtoday="${k}">+ Treino de hoje</button></li>`).join('')}</ol></section>`}).join('')}
/* ---------- acompanhamento do Personal ---------- */
function acomp(){const d=today(),L=[];const m=meta();const ago=n=>shiftD(d,-n);
 const bw=(ST.prof.bw||[]).filter(x=>x&&x.d>=ago(6)).length,ms=(ST.prof.meas||[]).some(x=>x.d>=ago(28)),ph=(ST.prof.photos||[]).some(x=>x.d>=ago(28));
 let food=false;try{const t=dayTot(d);food=!!(t&&(t.k||t.p))}catch(e){}
 let sc=0;try{sc=m?mScore(d):0}catch(e){}
 L.push({t:'Criar o plano do Personal',sub:'meta, rotina e hábitos',ok:!!m,go:'#personal'});
 L.push({t:'Pesar-se 3 vezes na semana',sub:bw+' de 3 pesagens nos últimos 7 dias',ok:bw>=3,go:'#personal'});
 L.push({t:'Registrar as medidas do mês',sub:ms?'em dia':'a cada 2 a 4 semanas, com fita métrica',ok:ms,go:'#medidas'});
 L.push({t:'Tirar as fotos de progresso',sub:ph?'em dia':'frente, lado e costas, a cada 4 semanas',ok:ph,go:'#medidas'});
 L.push({t:'Anotar a alimentação de hoje',sub:food?'feito':'o Personal confere proteína e calorias',ok:food,go:'#alimentacao'});
 if(m)L.push({t:'Cumprir as missões de hoje',sub:sc+' de 100 pontos',ok:sc>=80,go:'#personal'});
 return L}
function acompCard(){const L=acomp(),ok=L.filter(x=>x.ok).length,pend=L.filter(x=>!x.ok),nx=pend[0],pc=Math.round(ok/L.length*100);if(!nx)return `<section class="acc done"><div class="ring sm" style="--p:100"><b>✓</b></div><div><p class="kick" style="margin:0">Acompanhamento do Personal</p><p class="wm">Tudo em dia. Continue assim.</p></div></section>`;
 return `<section class="acc"><div class="ring sm" style="--p:${pc}"><b>${ok}/${L.length}</b></div><div class="acct"><p class="kick" style="margin:0">Acompanhamento do Personal</p><p class="wm"><b>Próxima etapa:</b> ${esc(nx.t)}</p><p class="small">${esc(nx.sub)}${pend.length>1?' · faltam '+pend.length+' etapas':''}</p></div><a class="pri lnkb" href="${nx.go}">Fazer agora</a></section>`}
function acompList(){const L=acomp(),ok=L.filter(x=>x.ok).length;return `<section class="panel accl"><h2>Seu acompanhamento: ${ok} de ${L.length} etapas</h2><p class="small">Quanto mais etapas em dia, mais preciso fica o ajuste semanal do plano.</p>${L.map(x=>`<a class="acr${x.ok?' ok':''}" href="${x.go}"><i class="ck${x.ok?' on':''}"></i><span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small></span><em>${x.ok?'Em dia':'Fazer'}</em></a>`).join('')}</section>`}
function acompBadge(){const a=document.querySelector('#tabs a[href="#personal"]');if(!a)return;let n=0;try{n=acomp().filter(x=>!x.ok).length}catch(e){}let b=a.querySelector('.nbd');if(!n){if(b)b.remove();return}if(!b){b=document.createElement('i');b.className='nbd';a.appendChild(b)}b.textContent=n}

/* ---------- aviso semanal ---------- */
function wkTrain(end){const ds=new Set(Array.from({length:7},(_,i)=>shiftD(end,-i)));const L=ST.ses.filter(s=>ds.has(s.date)&&s.ex&&s.ex.length);
 return {n:L.length,sets:L.reduce((t,s)=>t+s.ex.reduce((u,e)=>u+(e.s||[]).length,0),0),vol:L.reduce((t,s)=>t+(+s.vol||0),0),min:L.reduce((t,s)=>t+(+s.min||0),0),L}}
function wkBest(end){const ini=shiftD(end,-6),prev={},now={};
 ST.ses.forEach(s=>(s.ex||[]).forEach(e=>{if(!EX[e.id])return;const b=Math.max(0,...(e.s||[]).map(x=>e1(+x[0],+x[1])));const o=s.date>=ini&&s.date<=end?now:s.date<ini?prev:null;if(o&&b>(o[e.id]||0))o[e.id]=b}));
 let best=null;Object.keys(now).forEach(k=>{if(prev[k]&&now[k]>prev[k]){const g=(now[k]/prev[k]-1)*100;if(!best||g>best.g)best={id:k,g}}});return best}
function wkDue(){const t=today(),seen=ST.prof.wkSeen;if(seen)return Math.round((pdate(t)-pdate(seen))/864e5)>=7;
 const first=ST.ses.filter(s=>s.ex&&s.ex.length).map(s=>s.date).sort()[0]||((ST.prof.bw||[]).map(x=>x.d).sort()[0]);return !!first&&Math.round((pdate(t)-pdate(first))/864e5)>=6}
function weeklyCard(){if(!wkDue())return '';const d=today(),a=wkTrain(d),b=wkTrain(shiftD(d,-7)),bst=wkBest(d),planned=+ST.prof.days||PR[ST.prof.prog].days.length;
 const dv=b.vol?Math.round((a.vol/b.vol-1)*100):null;let rv=null;try{rv=review()}catch(e){}
 const msgs=[];
 if(a.n>=planned)msgs.push(`Você fez todos os ${planned} treinos planejados. Excelente consistência.`);
 else if(a.n)msgs.push(`${a.n} de ${planned} treinos. Nesta semana, tente encaixar ${planned-a.n===1?'mais um':'mais '+(planned-a.n)}: use a opção Tempo para treinos curtos.`);
 else msgs.push('Nenhum treino nos últimos 7 dias. Recomece com um treino curto hoje: o importante é retomar o hábito.');
 try{regGaps().slice(0,2).forEach(x=>msgs.push(x))}catch(e){}
 if(bst)msgs.push(`Maior evolução: ${EX[bst.id].n}, força estimada ${fmt(bst.g,0)}% acima do seu melhor anterior.`);
 if(rv)rv.msgs.slice(0,2).forEach(x=>msgs.push(`<b>${x[0]}:</b> ${x[1]}`));
 else msgs.push('Crie o plano do Personal para a revisão incluir peso, alimentação e ajustes de calorias.');
 const tile=(l,v,s)=>`<div class="wkt"><span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}</div>`;
 return `<section class="wkc"><p class="kick" style="margin:0">Personal · revisão da semana</p><h2>Como foi sua semana</h2>
 <div class="wkts">${tile('Treinos',a.n+'/'+planned,b.n?'antes: '+b.n:'')}${tile('Séries',a.sets,b.sets?'antes: '+b.sets:'')}${tile('Volume',fmt(a.vol/1000,1)+' t',dv!==null?(dv>0?'+':'')+dv+'%':'')}${rv&&rv.a.wAvg?tile('Peso médio',fmt(rv.a.wAvg,1)+' kg',rv.rate!==undefined?(rv.rate>0?'+':'')+fmt(rv.rate,2)+'%':''):tile('Minutos',a.min,'')}</div>
 ${msgs.map(x=>`<p class="wkm">${x}</p>`).join('')}
 <div class="row">${rv&&rv.act?`<button class="pri" data-rvapply data-wkok>Aplicar ajuste: ${rv.act.t}</button>`:''}<a class="${rv&&rv.act?'sec':'pri'} lnkb" href="#personal" data-wkok>${rv?'Ver revisão completa':'Criar meu plano'}</a><button class="sec" data-wkok>Entendi</button></div></section>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-wkok]');if(!t)return;ST.prof.wkSeen=today();try{saveProf()}catch(x){}const c=document.querySelector('.wkc');if(c&&!t.hasAttribute('data-rvapply')&&t.tagName!=='A')c.remove()},true);

/* ---------- regiões de cada músculo ---------- */
const REGN={
 pe_sup:{g:'Peito',n:'Peito superior',a:'porção clavicular do peitoral',d:'A parte de cima do peito, logo abaixo da clavícula. Fica mais exigida com o banco inclinado (30 a 45 graus) e nos movimentos de baixo para cima.'},
 pe_med:{g:'Peito',n:'Peito médio',a:'porção esternal do peitoral',d:'O centro do peito, a maior parte do músculo. É o foco dos supinos, flexões e crucifixos retos.'},
 pe_inf:{g:'Peito',n:'Peito inferior',a:'porção costal do peitoral',d:'A borda de baixo do peito. Fica mais exigida no declinado, nas paralelas e no crossover de cima para baixo.'},
 om_ant:{g:'Ombros',n:'Ombro anterior',a:'deltoide anterior (frente)',d:'A frente do ombro. Trabalha nos desenvolvimentos e na elevação frontal e já trabalha bastante em todos os supinos.'},
 om_lat:{g:'Ombros',n:'Ombro lateral',a:'deltoide lateral (lado)',d:'O lado do ombro. É o que dá a aparência de ombros largos. Responde melhor às elevações laterais.'},
 om_pos:{g:'Ombros',n:'Ombro posterior',a:'deltoide posterior e manguito rotador',d:'A parte de trás do ombro. Costuma ficar fraca em quem só faz supino e ajuda muito na postura e na saúde do ombro.'},
 co_larg:{g:'Costas',n:'Costas: largura',a:'latíssimo do dorso',d:'O músculo grande que forma o "V" das costas. Trabalha quando você puxa de cima para baixo: barras, puxadas e pullover.'},
 co_esp:{g:'Costas',n:'Costas: espessura',a:'meio das costas (romboides e trapézio médio)',d:'O miolo das costas, entre as escápulas. Trabalha quando você puxa para trás: as remadas.'},
 co_trap:{g:'Costas',n:'Trapézio superior',a:'trapézio (parte de cima)',d:'Entre o pescoço e o ombro. Trabalha nos encolhimentos e ao segurar peso pesado.'},
 co_lomb:{g:'Costas',n:'Lombar',a:'eretores da espinha',d:'Os músculos ao lado da coluna, na parte baixa das costas. Seguram a coluna firme no terra e no bom dia.'},
 bi_geral:{g:'Bíceps',n:'Bíceps (as duas cabeças)',a:'cabeça longa e cabeça curta',d:'A rosca com o braço ao lado do corpo trabalha o bíceps inteiro de forma equilibrada.'},
 bi_long:{g:'Bíceps',n:'Bíceps: cabeça longa',a:'parte de fora do bíceps',d:'Fica mais esticada quando o braço vai para trás do corpo, como na rosca inclinada e na rosca Bayesiana. Dá altura ao bíceps.'},
 bi_curt:{g:'Bíceps',n:'Bíceps: cabeça curta',a:'parte de dentro do bíceps',d:'Fica mais exigida com o braço à frente do corpo, como na rosca Scott, na spider e na concentrada.'},
 bi_braq:{g:'Bíceps',n:'Braquial e braquiorradial',a:'músculos embaixo do bíceps e no antebraço',d:'Trabalham com a pegada neutra (martelo) ou pronada (inversa). Deixam o braço mais grosso visto de frente.'},
 tr_long:{g:'Tríceps',n:'Tríceps: cabeça longa',a:'a maior parte do tríceps, atrás do braço',d:'Fica esticada quando o braço vai acima da cabeça. Por isso os exercícios "franceses" a trabalham mais. Um estudo mostrou que o tríceps cresceu mais com o braço acima da cabeça do que no pulley.'},
 tr_lat:{g:'Tríceps',n:'Tríceps: cabeças lateral e medial',a:'lado de fora e parte de baixo do tríceps',d:'Trabalham mais com o braço junto ao corpo: pulley, corda, coice, mergulho e supino fechado.'},
 an_flex:{g:'Antebraço',n:'Antebraço e pegada',a:'flexores do punho e dos dedos',d:'A parte de dentro do antebraço. Fortalece a pegada, o que ajuda em barras, remadas e terra.'},
 an_ext:{g:'Antebraço',n:'Antebraço: parte de cima',a:'extensores e braquiorradial',d:'A parte de cima do antebraço. Trabalha na rosca inversa e equilibra a força do punho.'},
 pn_quad:{g:'Pernas',n:'Quadríceps',a:'frente da coxa',d:'O maior músculo da frente da coxa. Trabalha em todos os agachamentos, no leg press, nos afundos e na cadeira extensora.'},
 pn_adu:{g:'Pernas',n:'Adutores',a:'parte interna da coxa',d:'O lado de dentro da coxa. Trabalha com as pernas afastadas (sumô, cossaco, afundo lateral) e na cadeira adutora.'},
 po_joel:{g:'Posterior',n:'Posterior: perto do joelho',a:'isquiotibiais dobrando o joelho',d:'A parte de trás da coxa trabalhando para dobrar o joelho: mesa flexora, cadeira flexora e flexão nórdica.'},
 po_quad:{g:'Posterior',n:'Posterior: perto do quadril',a:'isquiotibiais estendendo o quadril',d:'A parte de trás da coxa trabalhando quando você inclina o tronco e volta: stiff, terra e bom dia. Treine as duas funções para um posterior completo.'},
 gl_max:{g:'Glúteos',n:'Glúteo máximo',a:'o glúteo principal',d:'O maior músculo do corpo. Trabalha muito na elevação pélvica, nas pontes e também nos agachamentos profundos, búlgaro e afundos.'},
 gl_med:{g:'Glúteos',n:'Glúteo médio',a:'lateral do quadril',d:'Fica na lateral do quadril. Abre a perna e mantém o joelho alinhado ao andar, correr e agachar.'},
 pa_gas:{g:'Panturrilha',n:'Panturrilha: gastrocnêmio',a:'a "batata" da perna',d:'A parte visível da panturrilha. Só trabalha bem com o joelho esticado (em pé ou no leg press). Num estudo, ela cresceu muito mais em pé do que sentado.'},
 pa_sol:{g:'Panturrilha',n:'Panturrilha: sóleo',a:'músculo embaixo da batata',d:'Fica por baixo do gastrocnêmio e trabalha quando o joelho está dobrado, nas panturrilhas sentado. Ajuda na resistência para caminhar e correr.'},
 ab_reto:{g:'Abdômen',n:'Reto abdominal',a:'o "tanquinho"',d:'O músculo da frente da barriga. Trabalha quando você enrola o tronco, aproximando as costelas do quadril.'},
 ab_inf:{g:'Abdômen',n:'Reto abdominal com elevação das pernas',a:'reto abdominal e flexores do quadril',d:'Elevar as pernas trabalha o mesmo reto abdominal, junto com os músculos que dobram o quadril. A ideia de um "abdômen inferior" separado é exagerada: o músculo é um só, mas aqui quem se move é a pelve.'},
 ab_obl:{g:'Abdômen',n:'Oblíquos',a:'laterais da barriga',d:'Os músculos dos lados da cintura. Trabalham para girar e inclinar o tronco, ou para impedir que ele gire.'},
 ab_est:{g:'Abdômen',n:'Estabilização do tronco',a:'transverso e todo o core',d:'Os músculos profundos que deixam o tronco firme, como um cinto. Trabalham quando você precisa ficar parado e não deixar a coluna arquear ou girar.'}
};
const EXR={supino:['pe_med','om_ant','tr_lat'],supinoh:['pe_med','om_ant'],supinc:['pe_sup','om_ant'],supinch:['pe_sup','om_ant'],supdec:['pe_inf','tr_lat'],supchao:['pe_med','tr_lat'],crucifixo:['pe_med'],crucinc:['pe_sup'],pullover:['pe_inf','co_larg'],supaberta:['pe_med','om_ant'],supunih:['pe_med','ab_est'],supinopausa:['pe_med','om_ant'],floorb:['pe_med','tr_lat'],supinv:['pe_sup','tr_lat'],crucdec:['pe_inf'],flexao:['pe_med','tr_lat','ab_est'],flexaodec:['pe_sup','om_ant'],flexaoinc:['pe_inf'],svend:['pe_med'],flexarq:['pe_med','tr_lat'],supmaq:['pe_med','tr_lat'],voador:['pe_med'],crossover:['pe_inf'],crossbaixo:['pe_sup'],supsmith:['pe_sup','om_ant'],
 remada:['co_esp','co_larg','co_lomb'],remsup:['co_esp','co_larg','bi_geral'],pendlay:['co_esp','co_larg'],remadah:['co_esp','co_larg'],remadaun:['co_larg','co_esp'],cavalinho:['co_esp'],cruzinv:['om_pos','co_esp'],barrafixa:['co_larg','bi_geral'],chinup:['co_larg','bi_geral'],encolh:['co_trap','an_flex'],encolhh:['co_trap'],terra:['co_lomb','po_quad','gl_max'],yates:['co_esp','co_larg'],meadows:['co_larg','co_esp'],kroc:['co_larg','an_flex'],remapoiada:['co_esp'],rackpull:['co_lomb','co_trap'],barralarga:['co_larg'],barraneutra:['co_larg','bi_braq'],pulloverb:['co_larg','pe_inf'],yraise:['co_esp','om_pos'],terraarr:['co_lomb','co_trap','co_esp'],renegada:['co_esp','ab_est'],encolhtras:['co_trap'],reminv:['co_esp','bi_geral'],seal:['co_esp'],puxada:['co_larg'],puxadasup:['co_larg','bi_geral'],puxadatri:['co_larg'],remsent:['co_esp'],remmaq:['co_esp'],pulldown:['co_larg'],graviton:['co_larg','bi_geral'],
 desenv:['om_ant','tr_lat'],desenvh:['om_ant','om_lat'],arnold:['om_ant','om_lat'],pushpress:['om_ant','tr_lat'],lateral:['om_lat'],frontal:['om_ant'],frontalb:['om_ant'],remalta:['om_lat','co_trap'],remaltah:['om_lat','co_trap'],cruzinc:['om_pos','co_esp'],landmine:['om_ant','pe_sup'],desenvz:['om_ant','ab_est'],lateralun:['om_lat'],bradford:['om_ant','om_lat'],latsent:['om_lat'],ytw:['om_pos','co_esp'],cubanpress:['om_pos'],desenvmq:['om_ant'],latpolia:['om_lat'],facepull:['om_pos','co_esp'],voadorinv:['om_pos'],
 rosca:['bi_geral'],rosca21:['bi_geral'],roscaalt:['bi_geral'],martelo:['bi_braq'],roscaconc:['bi_curt'],roscainc:['bi_long'],zottman:['bi_braq','an_ext'],spider:['bi_curt'],drag:['bi_long'],scott:['bi_curt'],waiter:['bi_curt'],roscapolia:['bi_geral'],roscabayes:['bi_long'],scottmq:['bi_curt'],
 roscainv:['an_ext','bi_braq'],punho:['an_flex'],fazendeiro:['an_flex','co_trap','ab_est'],roscainvh:['an_ext','bi_braq'],
 supfech:['tr_lat','pe_med'],testa:['tr_lat','tr_long'],testah:['tr_lat','tr_long'],frances:['tr_long'],francesb:['tr_long'],coice:['tr_lat'],jmpress:['tr_lat'],tate:['tr_lat'],testainc:['tr_long'],mergulho:['tr_lat'],flexdiam:['tr_lat','pe_med'],paralelas:['tr_lat','pe_inf'],tripulley:['tr_lat'],tricorda:['tr_lat'],trifrpolia:['tr_long'],mergmq:['tr_lat'],
 agach:['pn_quad','gl_max'],agachfront:['pn_quad'],goblet:['pn_quad','gl_max'],sumo:['pn_adu','gl_max'],afundo:['pn_quad','gl_max'],afundob:['pn_quad','gl_max'],passada:['pn_quad','gl_max'],bulgaro:['gl_max','pn_quad'],stepup:['pn_quad','gl_max'],agachpausa:['pn_quad','gl_max'],afundorev:['gl_max','pn_quad'],zercher:['pn_quad','ab_est'],hackbb:['pn_quad'],afundolat:['pn_adu','gl_med'],cossaco:['pn_adu','gl_max'],thruster:['pn_quad','om_ant'],legpress:['pn_quad','gl_max'],hackmq:['pn_quad'],smith:['pn_quad','gl_max'],extensora:['pn_quad'],adutora:['pn_adu'],
 stiff:['po_quad','gl_max'],stiffh:['po_quad','gl_max'],stiffun:['po_quad','gl_med'],terrasumo:['po_quad','pn_adu','gl_max'],terrah:['po_quad','gl_max'],bomdia:['po_quad','co_lomb'],powerclean:['po_quad','co_trap'],nordica:['po_joel'],flexorah:['po_joel'],ponteposter:['po_joel','gl_max'],flexdeit:['po_joel'],flexsent:['po_joel'],
 pelvica:['gl_max'],pelvicah:['gl_max'],pelvicaun:['gl_max','gl_med'],pontechao:['gl_max'],coice4:['gl_max'],frogpump:['gl_max'],abdutora:['gl_med'],gluteomq:['gl_max'],
 pantu:['pa_gas'],pantub:['pa_gas'],pantusent:['pa_sol'],pantuun:['pa_gas'],pantmq:['pa_gas'],pantleg:['pa_gas'],pantsent:['pa_sol'],
 abdpeso:['ab_reto'],russo:['ab_obl'],rollout:['ab_est','ab_reto'],prancha:['ab_est'],canivete:['ab_reto','ab_inf'],elevpernas:['ab_inf'],pranchalat:['ab_obl','ab_est'],deadbug:['ab_est'],canoa:['ab_est','ab_reto'],abdrev:['ab_inf'],abdtrad:['ab_reto'],carregaun:['ab_obl','an_flex'],pranchaarr:['ab_est','ab_obl'],abdpolia:['ab_reto'],pallof:['ab_est','ab_obl'],lenhador:['ab_obl']};
const REGW=['pe_sup','pe_med','om_lat','om_pos','co_larg','co_esp','tr_long','bi_long','po_joel','po_quad','gl_max','pa_gas'];
const regOf=id=>(EXR[id]||[]).filter(r=>REGN[r]);
function regTag(id){const r=regOf(id)[0];return r?` <span class="rtag">${REGN[r].n}</span>`:''}
function regSay(id){const r=regOf(id)[0];return r?` Foco: ${REGN[r].n.replace(':',',').toLowerCase()}.`:''}
function regBest(r,not){const ord=[...new Set([...BEST.flatMap(b=>b[3].map(i=>i[0])),...Object.keys(EX)])];return ord.find(k=>k!==not&&EX[k]&&regOf(k)[0]===r&&eqOk(k))}
function regBlock(id){const rs=regOf(id);if(!rs.length)return '';const p=REGN[rs[0]],sec=rs.slice(1).map(r=>REGN[r].n);
 const others=Object.keys(REGN).filter(r=>REGN[r].g===p.g&&r!==rs[0]&&r!=='bi_geral').map(r=>[r,regBest(r,id)]).filter(x=>x[1]).slice(0,3);
 return `<section class="rgb"><h3>Onde ele trabalha mais</h3><div class="rgm"><b>Foco: ${p.n}</b><small>${p.a}</small><p>${p.d}</p></div>${sec.length?`<p class="small"><b>Também trabalha:</b> ${sec.join(', ')}.</p>`:''}
 ${others.length?`<p class="small" style="margin-bottom:4px"><b>Para treinar ${p.g.toLowerCase()} por completo, combine com:</b></p><div class="rgo">${others.map(([r,k])=>`<button class="sec" data-show="${k}">${esc(EX[k].n)}<small>${REGN[r].n}</small></button>`).join('')}</div>`:''}</section>`}
function regWeek(days){const t=Date.now()-(days||7)*864e5,W={};for(const s of ST.ses)if(s.ts>=t)for(const e of s.ex||[]){const rs=regOf(e.id),n=(e.s||[]).length;rs.forEach((r,i)=>W[r]=(W[r]||0)+n*(i?.5:1))}return W}
function regGaps(){const W=regWeek(7),G=sgGroups(7),out=[];for(const r of REGW){const g=REGN[r].g;if((G[g]||0)>=4&&!(W[r]>0)){const k=regBest(r);out.push(`<b>${REGN[r].n}:</b> nenhuma série nesta semana${k?`. Experimente ${esc(EX[k].n)}`:''}.`)}}return out}
function regPanel(br){const gs=BRG[br]||[];if(!ST.ses.some(s=>s.ts>=Date.now()-7*864e5&&s.ex&&s.ex.length))return '';const W=regWeek(7);const rs=Object.keys(REGN).filter(r=>gs.includes(REGN[r].g));if(!rs.length)return '';
 return `<section class="panel rgp"><h2>Suas séries por região nesta semana</h2>${rs.map(r=>{const v=W[r]||0;return `<div class="rgr"><span>${REGN[r].n}</span><span class="fbar"><i style="width:${Math.min(100,v/10*100)}%"></i></span><b>${fmt(v,v%1?1:0)}</b></div>`}).join('')}<p class="small">Conta 1 por série quando a região é o foco do exercício e meia série quando ela só ajuda. O ideal é algo entre 4 e 10 séries por região na semana. Regiões zeradas aparecem também no aviso semanal.</p></section>`}
/* ---------- recuperação por músculo ---------- */
function recMap(){const now=Date.now(),R={},age=+ST.prof.age||0,fx=age>=40?1.15:1,sore=ST.prof.sore||{};
 for(const s of ST.ses){if(!s.ex||!s.ex.length||!s.ts||now-s.ts>4*864e5)continue;let L=s.fat;
  if(!L||!L.length){try{L=fatCalc(s.ex.map(e=>({id:e.id,tech:e.tech||'',sets:(e.s||[]).map((q,j)=>({rir:(e.rir||[])[j]}))})))}catch(e){L=[]}}
  for(const x of L){const need=(x.sc>=7?72:x.sc>=3.5?48:24)*fx,left=need-(now-s.ts)/36e5;R[x.g]=Math.max(R[x.g]||0,left,0)}}
 for(const g in sore){const left=24-(now-sore[g])/36e5;if(left>0)R[g]=Math.max(R[g]||0,left)}
 return R}
const rHrs=h=>Math.max(1,Math.ceil(h))+' h';
function recSt(h){return h>24?['hi','Descanse','faltam '+rHrs(h)]:h>8?['md','Treine leve','faltam '+rHrs(h)]:h>0?['lo','Quase pronto','cerca de '+rHrs(h)]:['ok','Recuperado','pode treinar']}
function recCard(){const R=recMap(),ks=Object.keys(R);if(!ks.length)return '';const busy=ks.filter(g=>R[g]>0).sort((a,b)=>R[b]-R[a]);
 let warn='';try{const pk=ST.prof.prog,di=selDay===null?nextDay(pk):selDay,D=getDay(pk,di),gs=[...new Set(D.ex.map(adapt).map(a=>EX[a.id]&&EX[a.id].g).filter(Boolean))],hit=gs.filter(g=>R[g]>12);
  if(hit.length){const mx=Math.max(...hit.map(g=>R[g]));warn=`<p class="rcw"><b>Atenção:</b> o ${esc(D.n||'treino de hoje')} usa ${hit.join(', ')}, que ainda ${hit.length>1?'precisam':'precisa'} de cerca de ${rHrs(mx)} de descanso. Vá mais leve nesses exercícios ou toque em "Sugerir o treino de hoje".</p>`}}catch(e){}
 return `<section class="rcc"><div class="rch"><p class="kick" style="margin:0">Recuperação dos músculos</p><button class="tlink" data-recopen>Ver detalhes</button></div>
 <div class="rcps">${busy.length?busy.slice(0,6).map(g=>{const [c,t]=recSt(R[g]);return `<span class="rcp ${c}">${g} · ${t.toLowerCase()} (${rHrs(R[g])})</span>`}).join(''):'<span class="rcp ok">Todos os músculos treinados nos últimos dias já se recuperaram</span>'}</div>${warn}</section>`}
function recHTML(){const R=recMap(),ks=Object.keys(R).sort((a,b)=>R[b]-R[a]),sore=ST.prof.sore||{},now=Date.now();
 const mv={};ks.forEach(g=>{if(R[g]>0)mv[g]=Math.min(10,R[g]/72*10+.5)});
 return `<p class="kick" style="margin-top:4px">Recuperação</p><h2 style="margin:4px 0 8px">Quais músculos precisam descansar</h2>
 ${ks.length?mmapHTML(mv,'f','Mapa de recuperação')+ks.map(g=>{const [c,t,d]=recSt(R[g]),srn=sore[g]&&now-sore[g]<24*36e5;return `<div class="rcr ${c}"><span class="fg">${g}</span><span class="fl"><b>${t}</b><small>${d}</small></span>${srn?'<span class="small">dor anotada</span>':`<button class="mini" data-sore="${g}">Ainda dói</button>`}</div>`}).join(''):'<p>Nenhum treino de musculação nos últimos 4 dias. Todos os músculos estão prontos.</p>'}
 <div class="rcx"><h3>Como ler</h3><ul><li><b>Descanse:</b> evite treinar esse músculo pesado hoje.</li><li><b>Treine leve:</b> pode treinar, mas com menos séries e parando longe da falha.</li><li><b>Quase pronto</b> ou <b>Recuperado:</b> pode treinar normalmente.</li></ul>
 <h3>Como o app calcula</h3><p>Para cada treino salvo, o app soma as séries de cada músculo (os músculos que só ajudam contam menos), o quanto elas foram difíceis (Fácil, Médio, Difícil) e as técnicas usadas. Fadiga leve pede cerca de 24 h, moderada 48 h e alta 72 h, contadas a partir da hora em que você salvou o treino.${(+ST.prof.age||0)>=40?' Como você tem 40 anos ou mais, o app soma 15% a esse tempo.':''} Se você tocar em "Ainda dói", o músculo ganha mais 24 h.</p>
 <h3>De onde vêm esses tempos</h3><p>O Colégio Americano de Medicina do Esporte (ACSM) recomenda pelo menos 48 horas entre treinos pesados do mesmo músculo. Estudos mostram que treinar até a falha atrasa a recuperação e que, em exercícios pesados com barra, quem recupera mais devagar pode precisar de 72 horas. A variação entre pessoas é grande: são estimativas, não regras. Se o músculo ainda dói ou a força caiu, descanse mais.</p></div>
 <div class="row"><button class="sec" id="mclose2">Fechar</button></div>`}
function recOpen(){$('#mbody').innerHTML=recHTML();$('#modal').hidden=false}
/* ---------- guia de técnicas ---------- */
const TG={
 cl:{o:'Força',m:2,f:3,t:1,para:'Levantar pesado com mais repetições boas. É uma técnica de força.',como:['Use cerca de 85% da sua carga máxima: um peso que você levantaria umas 4 ou 5 vezes.','Faça 2 ou 3 repetições.','Descanse 10 a 15 segundos com o peso apoiado.','Repita até completar as repetições da série, por exemplo 3 blocos de 2.','Pare sempre com 1 ou 2 repetições sobrando. Nunca vá até a falha.'],ex:'Agachamento com 100 kg: 2 repetições, pausa de 15 s, 2 repetições, pausa de 15 s, 2 repetições. Isso é uma série.',melhor:['agach','supino','terra','desenv','legpress'],musc:'Músculos grandes, em exercícios com várias articulações: pernas, peito, costas e ombros.',evite:'Exercícios isolados e leves, como rosca e elevação lateral: ali a pausa não traz vantagem.',quem:'Intermediário e avançado',rec:'Cansa mais o sistema nervoso do que o músculo. Como não chega à falha, o músculo recupera rápido.'},
 f:{o:'Massa',m:3,f:1,t:2,para:'Garantir que cada série seja realmente difícil, que é o principal sinal para o músculo crescer.',como:['Use o peso da faixa de repetições do treino.','Faça repetições com boa técnica até que a próxima subida não saia.','Pare quando a subida travar. Não use o corpo para roubar.'],ex:'Rosca com 12 kg: você faz 11 e a 12ª não sobe. A série acabou.',melhor:['rosca','lateral','extensora','tricorda','supmaq'],musc:'Funciona em qualquer músculo, mas é mais segura em braços, ombros, panturrilhas e máquinas.',evite:'Agachamento, terra e supino com barra sem alguém para ajudar: ao falhar, a barra pode ficar presa.',quem:'Todos. Iniciantes, comecem parando 1 ou 2 repetições antes',rec:'Aumenta a fadiga. O músculo precisa de mais tempo para recuperar, em torno de um dia a mais.'},
 pico:{o:'Técnica',m:2,f:1,t:1,para:'Aprender a sentir o músculo certo e deixar o ponto mais difícil do movimento ainda mais difícil.',como:['Faça a subida normalmente.','No ponto de contração, segure 2 segundos apertando o músculo-alvo.','Desça controlando.'],ex:'Remada: puxe, segure 2 s com as escápulas juntas e desça.',melhor:['remada','rosca','lateral','pelvica','extensora','pantmq'],musc:'Costas (nas remadas), bíceps, ombro lateral, glúteo (na elevação pélvica), panturrilha e quadríceps na cadeira extensora.',evite:'Agachamento, terra e supino: no topo desses exercícios o músculo descansa, então segurar ali não ajuda.',quem:'Iniciante a avançado',rec:'Fadiga baixa.'},
 rp:{o:'Massa',m:3,f:1,t:3,para:'Fazer mais repetições difíceis com o mesmo peso, em pouco tempo.',como:['Faça a série até a falha, ou 1 repetição antes.','Descanse só 15 segundos, sem sair do lugar.','Faça mais repetições com o mesmo peso, até falhar de novo.','Descanse mais 15 segundos e faça uma última rodada.'],ex:'Supino máquina com 40 kg: 10 repetições, 15 s, mais 4, 15 s, mais 2. São 16 repetições difíceis numa série.',melhor:['supmaq','puxada','legpress','lateral','tricorda','flexdeit'],musc:'Peito, costas, ombros e coxas em máquinas e polias, onde dá para parar e voltar com segurança.',evite:'Agachamento livre, terra e supino com barra sem ajudante.',quem:'Intermediário e avançado',rec:'Fadiga alta. Espere de 48 a 72 h para treinar pesado o mesmo músculo.'},
 drop:{o:'Massa',m:3,f:1,t:3,para:'Cansar o músculo por completo com pesos cada vez menores, economizando tempo.',como:['Faça a última série até a falha.','Sem descansar, tire 20 a 30% do peso.','Continue até falhar de novo.','Tire mais 20 a 30% e repita uma última vez.'],ex:'Elevação lateral: 10 kg até falhar, depois 7 kg até falhar, depois 5 kg até falhar.',melhor:['lateral','rosca','tricorda','extensora','pantmq','crossover'],musc:'Músculos que respondem bem a muitas repetições: ombro lateral, bíceps, tríceps, panturrilha, quadríceps na cadeira extensora e peito no crossover.',evite:'Exercícios pesados com barra, em que trocar as anilhas demora e atrapalha a técnica.',quem:'Intermediário e avançado',rec:'Fadiga alta. Use em 1 ou 2 exercícios por treino.'},
 exc:{o:'Força e massa',m:2,f:2,t:1,para:'Controlar a descida, que é a fase em que o músculo aguenta mais peso e em que se aprende a técnica.',como:['Suba no ritmo normal.','Desça contando de 3 a 4 segundos.','Não deixe o peso "cair" em nenhum ponto.'],ex:'Supino: empurre em 1 s e desça contando 1, 2, 3.',melhor:['supino','agach','puxada','nordica','flexao','stiff'],musc:'Qualquer músculo, e principalmente o posterior de coxa (flexão nórdica, stiff), o peito e as costas.',evite:'Exercícios explosivos, como power clean, push press e saltos.',quem:'Todos. É ótima para iniciantes',rec:'Dá mais dor muscular nos primeiros dias, até o corpo se acostumar.'},
 ft:{o:'Massa',m:3,f:1,t:2,para:'Esgotar o músculo por completo numa única série, no final do exercício.',como:['Vá até a falha na subida.','Segure parado no meio do movimento o quanto aguentar.','Termine com descidas lentas, mesmo sem conseguir mais subir.'],ex:'Cadeira extensora: 12 repetições até falhar, segure a perna esticada pela metade e faça mais 3 descidas lentas.',melhor:['extensora','flexdeit','voador','scottmq','pantmq'],musc:'Use só em máquinas: quadríceps, posterior, peito, bíceps e panturrilha.',evite:'Qualquer exercício com barra ou halter pesado.',quem:'Avançado',rec:'É a técnica mais cansativa. Use em no máximo 1 ou 2 exercícios por treino.'},
 ns:{o:'Massa',m:2,f:1,t:2,para:'Manter o músculo trabalhando durante toda a série, sem descansar no topo nem embaixo.',como:['Não trave os cotovelos ou os joelhos no fim do movimento.','Volte antes de o músculo "descansar".','Mantenha um ritmo constante do começo ao fim.'],ex:'Leg press: desça e suba sem esticar totalmente os joelhos.',melhor:['legpress','extensora','lateral','rosca','tricorda'],musc:'Quadríceps, ombro lateral, bíceps e tríceps: músculos que respondem bem à queimação.',evite:'Exercícios de força com carga máxima.',quem:'Iniciante a avançado',rec:'Fadiga média.'},
 ss:{o:'Economia de tempo',m:2,f:1,t:3,para:'Fazer dois exercícios seguidos, sem descanso entre eles, para encurtar o treino.',como:['Faça a série do primeiro exercício.','Vá direto para o segundo, sem descanso.','Só depois do segundo descanse o tempo normal.'],ex:'Rosca direta e tríceps pulley: um músculo trabalha enquanto o outro descansa.',melhor:['rosca','tripulley','supino','remada'],musc:'Funciona melhor com músculos opostos: bíceps com tríceps, peito com costas, quadríceps com posterior. Assim um descansa enquanto o outro trabalha.',evite:'Dois exercícios pesados do mesmo músculo: o segundo rende muito menos.',quem:'Todos',rec:'Fadiga normal, se forem músculos opostos.'},
 tempo:{o:'Técnica',m:2,f:1,t:1,para:'Treinar com controle total e menos peso. É ótima para aprender e para poupar as articulações.',como:['3 segundos descendo.','1 segundo parado embaixo.','1 segundo subindo.'],ex:'Agachamento goblet: desça contando 3, pare 1, suba.',melhor:['goblet','supinoh','remadah','flexao','agach'],musc:'Qualquer músculo. Ajuda muito a firmar a técnica nas pernas e no peito.',evite:'Exercícios explosivos.',quem:'Iniciante ou quem está voltando de uma pausa',rec:'Fadiga baixa a média.'},
 amrap:{o:'Medir a evolução',m:2,f:2,t:1,para:'Medir sua evolução e terminar o exercício com uma série bem intensa.',como:['Faça as séries normais deixando 1 ou 2 repetições sobrando.','Na última, faça o máximo de repetições que conseguir com técnica limpa.','Se passar do topo da faixa, o app sobe o peso no próximo treino.'],ex:'Remada, 3 séries de 8 a 10: 10, 10 e, na última, 13.',melhor:['remada','supmaq','legpress','barrafixa','flexao'],musc:'Qualquer músculo. Em exercícios livres pesados, pare 1 repetição antes da falha.',evite:'Terra e agachamento pesados sem ajudante.',quem:'Todos',rec:'Fadiga média.'}};
const TMUSC=[['Peito','Rest-pause no supino máquina, drop set no crossover e excêntrica lenta no supino.'],['Costas','Pico de contração nas remadas e rest-pause na puxada.'],['Ombros','Drop set e non stop na elevação lateral. Pico de contração no face pull.'],['Bíceps e tríceps','Drop set, bi-set entre os dois e pico de contração na rosca.'],['Quadríceps','Non stop no leg press e falha total na cadeira extensora.'],['Posterior de coxa','Excêntrica lenta na flexão nórdica e no stiff. Rest-pause na mesa flexora.'],['Glúteos','Pico de contração na elevação pélvica e na ponte.'],['Panturrilha','Pico de contração (2 s no alto) e drop set na máquina.'],['Abdômen','Cadência lenta e pico de contração.']];
const TPICK=[['Quero ganhar massa e tenho pouco tempo',['rp','drop','ss']],['Quero ficar mais forte',['cl','exc']],['Estou começando',['tempo','exc','pico']],['Não sinto o músculo trabalhar',['pico','tempo']],['Quero medir minha evolução',['amrap']]];
const dots=n=>'●'.repeat(n)+'○'.repeat(3-n);
function tecBody(k){const t=TECH[k],g=TG[k];if(!t||!g)return '';
 return `<div class="tbd"><span class="bdg">Massa ${dots(g.m)}</span><span class="bdg">Força ${dots(g.f)}</span><span class="bdg">Economiza tempo ${dots(g.t)}</span></div>
 <p class="tpara"><b>Para que serve:</b> ${g.para}</p><h4>Como fazer</h4><ol>${g.como.map(c=>`<li>${c}</li>`).join('')}</ol><p class="tex"><b>Exemplo:</b> ${g.ex}</p>
 <h4>Em quais músculos funciona melhor</h4><p>${g.musc}</p><div class="rgo">${g.melhor.filter(i=>EX[i]).map(i=>`<button class="sec" data-show="${i}">${esc(EX[i].n)}${regOf(i)[0]?`<small>${REGN[regOf(i)[0]].n}</small>`:''}</button>`).join('')}</div>
 <h4>Evite em</h4><p>${g.evite}</p><p class="small"><b>Para quem:</b> ${g.quem}. <b>Recuperação:</b> ${g.rec}</p>`}
function tecCard(k,open){return `<details class="tgc"${open?' open':''}><summary><b>${TECH[k].n}</b><span class="small">${TG[k].o} · ${TG[k].para}</span></summary>${tecBody(k)}</details>`}
function vTec(){return `<section class="panel tgi"><h2>Antes de escolher uma técnica</h2><ol class="tgl">
 <li><b>O que faz o músculo crescer</b> são séries difíceis, perto da falha, feitas com boa técnica: cerca de 10 a 20 séries por músculo na semana, aumentando peso ou repetições aos poucos. Isso vale mais do que qualquer técnica.</li>
 <li><b>A técnica não escolhe a parte do músculo.</b> Quem escolhe é o exercício e o ângulo: o banco inclinado foca o peito superior, a elevação lateral foca o ombro lateral. A técnica só muda o quanto a série é difícil e quanto tempo ela leva. Para ver a região de cada exercício, abra o exercício e veja "Onde ele trabalha mais".</li>
 <li><b>Drop set e rest-pause</b> dão resultados parecidos com as séries normais, mas gastando bem menos tempo. São ótimos quando o tempo é curto.</li>
 <li><b>Descansar menos entre as séries não faz crescer mais.</b> Nos exercícios grandes, descansos de 2 a 3 minutos rendem mais, porque você consegue levantar mais nas séries seguintes.</li>
 <li><b>Use as técnicas pesadas</b> (rest-pause, drop set, falha total) em 1 ou 2 exercícios por treino, de preferência no fim e em máquinas.</li></ol></section>
 <section class="panel"><h2>Qual técnica escolher?</h2>${TPICK.map(([q,ks])=>`<div class="tpk"><span>${q}</span><span>${ks.map(k=>`<button class="chip" data-tecinfo="${k}">${TECH[k].n}</button>`).join('')}</span></div>`).join('')}</section>
 <section class="panel"><h2>Por músculo: o que funciona melhor</h2>${TMUSC.map(([m,t])=>`<div class="tpk"><b>${m}</b><span>${t}</span></div>`).join('')}</section>
 <h2 class="sh2">Todas as técnicas</h2><p class="small">Toque numa técnica para ver para que serve, como fazer, um exemplo e os exercícios em que ela funciona melhor.</p>${Object.keys(TECH).filter(k=>TG[k]).map(k=>tecCard(k)).join('')}`}
function tecOpen(k){let o=document.getElementById('tecov');if(!o){o=document.createElement('div');o.id='tecov';o.className='tov';document.body.appendChild(o)}
 o.innerHTML=`<div class="tovc" role="dialog" aria-label="${esc(TECH[k].n)}"><div class="muh"><b>Técnica: ${TECH[k].n}</b><button class="gpx" data-tecclose>Fechar</button></div>${tecBody(k)}${GP||HG?'':`<button class="sec" data-tecall style="margin-top:10px">Ver todas as técnicas</button>`}</div>`;o.hidden=false}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tecinfo],[data-tecclose],[data-tecall],[data-recopen],[data-sore]');if(!t)return;e.preventDefault();e.stopPropagation();
 const o=document.getElementById('tecov');
 if(t.dataset.tecinfo){tecOpen(t.dataset.tecinfo);return}
 if(t.hasAttribute('data-tecclose')){if(o)o.hidden=true;return}
 if(t.hasAttribute('data-tecall')){if(o)o.hidden=true;$('#modal').hidden=true;exV='tec';location.hash='#exercicios';route(true);scrollTo(0,0);return}
 if(t.hasAttribute('data-recopen')){recOpen();return}
 if(t.dataset.sore){const S=Object.assign({},ST.prof.sore||{});for(const g in S)if(Date.now()-S[g]>2*864e5)delete S[g];S[t.dataset.sore]=Date.now();ST.prof.sore=S;saveProf();$('#mbody').innerHTML=recHTML();route(true);return}},true);
document.addEventListener('click',e=>{const o=document.getElementById('tecov');if(o&&!o.hidden&&e.target.closest&&e.target.closest('#tecov [data-show]'))o.hidden=true},true);
/* ---------- modo treino guiado ---------- */
let GP=null;
function gpStep(eq){return isLoad(eq)?incOf(eq):1}
function gpOpen(o){if(HG)return;setTimeout(()=>{if(GP&&!GP.t0)GP.t0=Date.now()},0);o=o||{pk:ST.prof.prog,di:selDay};GP={src:o};const {D,dr}=gpCtx();const A=D.ex.map(adapt);
 let i=dr.x.findIndex((s,k)=>!gpSk(dr,k)&&!s.every(q=>q.d));if(i<0)i=A.length;
 Object.assign(GP,{i,ph:i<A.length?'prep':'end',end:0,tot:0,id:0,pause:0,left:0});
 let el=document.getElementById('gp');if(!el){el=document.createElement('div');el.id='gp';el.setAttribute('role','dialog');el.setAttribute('aria-label','Treino guiado');document.body.appendChild(el);
  el.addEventListener('click',gpClick);el.addEventListener('change',gpChange);el.addEventListener('input',gpInput)}
 el.hidden=false;document.body.classList.add('gpon');try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
 try{if(!WL)wlOn(true)}catch(e){}
 const go=()=>{if(!GP)return;if(GP.ph==='prep')gpTimer(10);else gpRender()};if(!ST.prof.tourG){gpRender();tourOpen(go)}else go()}
function gpClose(){metStop();if(GP)GP.sub=null;clearInterval(GP&&GP.id);GP=null;const el=document.getElementById('gp');if(el){el.hidden=true;el.innerHTML=''}document.body.classList.remove('gpon');route(true)}
function gpCtx(){const o=GP.src;if(o.solo){const e=o.solo.e;if(!DR[o.solo.key])DR[o.solo.key]={start:0,x:[freshSets(e)]};const D={n:'Treino avulso · '+EX[e[0]].n,ex:[e],base:1};return {pk:'avulso',di:-1,D,dr:DR[o.solo.key],A:[adapt(e)]}}
 const pk=o.pk,di=o.di,D=getDay(pk,di),dr=draft(pk,di);return {pk,di,D,dr,A:D.ex.map(adapt)}}
function gpTimer(sec,ph){clearInterval(GP.id);if(ph)GP.ph=ph;GP.tot=sec;GP.end=Date.now()+sec*1000;GP.pause=0;gpRender();GP.said10=0;
 if(GP.ph==='prep'){const {A}=gpCtx(),a=A[GP.i];if(a){const pr=gpPairs(A)[GP.i];let tv='';if(pr!==undefined)tv=pr>GP.i?` Bi-set com ${EX[A[pr].id].n}: depois de cada série, vá direto para ele, sem descanso.`:' Segunda parte do bi-set: descanse só depois desta.';else if(a.tech&&TECH[a.tech])tv=` Técnica: ${TECH[a.tech].n}. ${TECH[a.tech].d.replace(/\(.*?\)/g,'').replace(/Vel\. C\/E/g,'a cadência').replace(/(\d+) s\b/g,'$1 segundos').replace(/em a cadência/g,'na cadência')}`;const cx=(EX[a.id].c||[]).slice(0,2).filter(Boolean);say(`Prepare-se: ${EX[a.id].n}.${regSay(a.id)} ${a.sets} séries de ${a.min===a.max?a.min:a.min+' a '+a.max} repetições.`+(cx.length?` Como fazer: ${cx.join('. ')}.`:'')+tv)}}
 else if(GP.ph==='rest'){const {A}=gpCtx();GP.adv=null;const ta=A[GP.next?GP.next.i:GP.i]||A[GP.i];GP.tip=GP.rirFor&&A[GP.rirFor.i]?gpTip(A[GP.rirFor.i]):(ta?gpTip(ta):null);const askF=GP.rirFor?' Como foi a série? Fácil, médio ou difícil?':'';const tv=GP.tip&&GP.tip.v?' '+GP.tip.v:'';gpRender();setTimeout(()=>{if(GP&&GP.ph==='rest')say((askF+tv).trim(),'q')},300);say(`Descanse ${sec>=60?Math.floor(sec/60)+' minuto'+(sec>=120?'s':'')+(sec%60?' e '+sec%60+' segundos':''):sec+' segundos'}.`+(GP.next&&A[GP.next.i]?` Próximo: ${EX[A[GP.next.i].id].n}.`:''))}GP.id=setInterval(gpTick,250);gpTick()}
function gpTick(){if(!GP||GP.pause)return;const left=Math.max(0,Math.ceil((GP.end-Date.now())/1000));const t=document.getElementById('gpt');
 if(t)t.textContent=GP.ph==='prep'?String(left).padStart(2,'0'):mmss(left);const bar=document.getElementById('gpbar');if(bar)bar.style.width=(100-left/GP.tot*100)+'%';
 if(GP.ph==='rest'&&left===10&&GP.tot>25&&!GP.said10){GP.said10=1;say('Dez segundos.','q')}
 if(left<=3&&left>0&&GP.lastB!==left){GP.lastB=left;beep1(520)}
 if(left===0){clearInterval(GP.id);beep1(880);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}GP.lastB=0;
  if(GP.ph==='rest'&&GP.next){GP.i=GP.next.i;GP.next=null}GP.ph='set';gpRender();say(gpCue(),'q')}}
function gpSetVal(s,a,x,sg,j){const pv=sg.prev[j];return {kg:s.kg!==''&&s.kg!=null?s.kg:(pv?pv[0]:(sg.kg!==''?sg.kg:(x.eq==='bw'||x.eq==='bar'?0:''))),r:s.r!==''&&s.r!=null?s.r:(pv?pv[1]:a.min)}}
function gpRender(){const el=document.getElementById('gp');if(!el||!GP)return;const {D,dr,A}=gpCtx();const N=A.length;const ob=el.querySelector('.gpbody'),osc=ob&&GP.lastI===GP.i?ob.scrollTop:0;
 if(GP.i>=N||GP.ph==='end'){clearInterval(GP.id);let ns=0,vol=0;dr.x.forEach(sx=>sx.forEach(q=>{if(q.d){ns++;vol+=(+q.kg||0)*(+q.r||0)}}));const mins=dr.start?Math.max(1,Math.round((Date.now()-dr.start)/60000)):0;
  el.innerHTML=`<div class="gph"><button class="gpx" data-g="close" aria-label="Sair">Sair</button><span>Fim do treino</span></div><div class="gpbody gpend"><p class="kick">${esc(D.n)}</p><h2>Treino concluído!</h2>
  <div class="fgrid">${[['Tempo',mins+' min'],['Séries feitas',ns],['Volume',Math.round(vol).toLocaleString('pt-BR')+' kg'],['Calorias','~'+kcalOf(mins,5)+' kcal']].map(([l,v])=>`<div class="fc"><span>${l}</span><b>${v}</b></div>`).join('')}</div>
  ${fatHTML(fatCalc(A.map((a,i)=>({id:a.id,tech:a.tech,sets:dr.x[i].filter(q=>q.d)}))))}<p class="small">Calorias: ${kcalNote()}. 💧 Beba água e faça uma refeição com proteína nas próximas horas.</p>${GP.backI!=null&&ns?'<p class="small">Você encerrou antes do fim: serão salvas só as séries que você marcou como feitas.</p>':''}<p class="small">${ns?'Salve para registrar no histórico e atualizar as cargas do próximo treino.':'Nenhuma série foi marcada como feita, então não há o que salvar.'}</p></div><div class="gpf"><button class="sec" data-g="back">${GP.backI!=null?'Continuar treinando':'Voltar'}</button>${ns?'<button class="pri" data-g="save">Salvar treino</button>':'<button class="pri" data-g="close">Sair sem salvar</button>'}</div>`;return}
 const a=A[GP.i],x=EX[a.id],sets=dr.x[GP.i],sg=suggest(a.id,a);const j=sets.findIndex(q=>!q.d);const cur=j<0?sets.length-1:j;const done=j<0;
 const rng=a.min===a.max?a.min:a.min+'–'+a.max;const note=(ST.prof.notes||{})[a.id]||'';
 const wu=gpWU(GP.i),wj=wu.findIndex(q=>!q.d),wuP=wj>=0&&!sets.some(q=>q.d),W0=+gpSetVal(sets[0],a,x,sg,0).kg||0;const pairs=gpPairs(A),pp=pairs[GP.i];
 const wuRows=wu.length&&!sets.some(q=>q.d)?wu.map((q,k)=>{const kg=gpWkg(q.p,W0,x.eq);return `<div class="gps wu${q.d?' ok':''}${wuP&&k===wj?' cur':''}"><span class="gpn">${q.d?'✓':'Aq'}</span><div class="gpv"><b>${q.r}</b><small>reps</small></div><div class="gpv"><button class="gpkg" data-g="plate:w${k}">${fmt(kg)}</button><small>kg${x.eq==='db'?' cada':''} · aquecimento</small></div></div>`}).join(''):'';
 let plH='';if(GP.plate){const w=GP.plate[0]==='w',n=+GP.plate.slice(1);const kg=w?gpWkg((wu[n]||{}).p,W0,x.eq):gpSetVal(sets[n]||{},a,x,sg,n).kg;const t=plateTxt(kg,x.eq);if(t)plH=`<p class="gpplate">🏋️ ${t}</p>`}
 const rows=sets.map((q,k)=>{const v=gpSetVal(q,a,x,sg,k);return `<div class="gps${q.d?' ok':''}${k===cur&&!done&&!wuP?' cur':''}"><span class="gpn">${q.d?'✓':k+1}</span>
  <div class="gpv"><button class="sb" data-g="r:${k}:-1" aria-label="Menos repetições">−</button><input class="gpin" type="text" inputmode="numeric" data-gin="r:${k}" value="${v.r}" aria-label="Repetições da série ${k+1}" onfocus="this.select()"><small>reps</small><button class="sb" data-g="r:${k}:1" aria-label="Mais repetições">+</button></div>
  <div class="gpv"><button class="sb" data-g="kg:${k}:-1" aria-label="Menos carga">−</button><input class="gpin" type="text" inputmode="decimal" data-gin="kg:${k}" value="${fmt(+v.kg||0)}" aria-label="Carga da série ${k+1}" onfocus="this.select()"><small>kg${x.eq==='db'?' cada':''}${x.eq==='bb'||x.eq==='db'?`<button class="gpplb" data-g="plate:s${k}" aria-label="Ver anilhas">anilhas</button>`:''}</small><button class="sb" data-g="kg:${k}:1" aria-label="Mais carga">+</button></div>
  ${q.d?`<button class="mini gprir" data-g="rirc:${k}">${q.rir==null?'Sobrou?':'Sobrou '+(q.rir>=3?'3+':q.rir)}</button><button class="mini" data-g="undo:${k}">Desfazer</button>`:''}</div>`}).join('');
 let panel='';
 if(GP.sub&&(GP.ph==='mini'||(GP.ph==='set'&&GP.sub.t!=='cl')))panel=subPanel(a,x,sets);
 else if(GP.ph==='prep')panel=`<div class="gpp"><div class="gpbar"><i id="gpbar"></i></div><b id="gpt" class="gpbig">10</b><span>Prepare-se!</span><div class="row"><button class="sec" data-g="go">Começar já</button></div></div>`;
 else if(GP.ph==='rest'){const nx=GP.next?`Próximo: ${esc(EX[A[GP.next.i].id].n)}`:wuP?'Próximo: aquecimento':(sets.some(q=>q.d)||!wu.length?`Próxima: série ${cur+1} de ${sets.length}`:'Agora: série 1 (carga de trabalho)');
  const rr=GP.rirFor&&dr.x[GP.rirFor.i]&&dr.x[GP.rirFor.i][GP.rirFor.j];const fl=rr?(rr.rir==null?'':rr.rir>=3?'f':rr.rir>=1?'m':'d'):'';const rirH=rr?`<span class="gprq">Como foi a série?</span><div class="gpfeel">${[['f','😀 Fácil'],['m','🙂 Médio'],['d','😣 Difícil']].map(([k,l])=>`<button class="chip" data-g="feel:${GP.rirFor.i}:${GP.rirFor.j}:${k}" aria-pressed="${fl===k}">${l}</button>`).join('')}</div>${GP.adv?`<div class="gpadv">${GP.adv.t}${GP.adv.acts&&GP.adv.acts.length?`<div class="gpacts">${GP.adv.acts.map((z,n)=>`<button class="mini" data-g="adv:${n}"${z.done?' disabled':''}>${z.done?'✓ ':''}${z.l}</button>`).join('')}</div>`:''}</div>`:''}`:'';const tipH=GP.tip?`<div class="gptip"><b>${GP.tip.ic}</b><span>${GP.tip.t}</span></div>`:'';
  panel=`<div class="gpp"><div class="gpbar"><i id="gpbar"></i></div><b id="gpt" class="gpbig">${mmss(GP.tot)}</b><span>Descanso · ${nx}</span>${rirH}${tipH}<div class="row"><button class="sec" data-g="pause">${GP.pause?'▶ Continuar':'❚❚ Pausar'}</button><button class="sec" data-g="add15">+15 s</button><button class="sec" data-g="skip">Pular</button></div></div>`}
 else if(wuP)panel=`<div class="gpp"><b class="gpmid">Aquecimento ${wj+1} de ${wu.length}</b><span>${wu[wj].r} reps com ${fmt(gpWkg(wu[wj].p,W0,x.eq))} kg · leve, não conta no volume</span><button class="pri big" data-g="done">Aquecimento feito ✓</button><button class="mini" data-g="skipwu">Pular aquecimento</button></div>`;
 else panel=done?`<div class="gpp"><b class="gpmid">Exercício concluído ✓</b><span>${GP.i+1<N?'Próximo: '+esc(EX[A[GP.i+1].id].n):'Último exercício do treino'}</span></div>`
  :(()=>{const cp=a.tech==='cl'&&pp===undefined?(GP.sub&&GP.sub.t==='cl'&&GP.sub.k===cur?GP.sub:Object.assign({n:0},clPlan(a))):null,last=cur===sets.length-1;
   const tl=cp?`Bloco ${cp.n+1} de ${cp.N}: ${cp.size} reps · pausa de 15 s entre blocos`:a.tech==='rp'&&last?`Até a falha · depois: 2 mini-séries com ${rpP()} s de pausa`:a.tech==='drop'&&last?'Até a falha · depois: 2 quedas de carga sem descanso':(a.tech==='amrap'||a.tech==='f')&&last?'Máximo de repetições com técnica limpa':a.tech==='ft'&&last?'Falha, segure parado e termine com descidas lentas':`${rng} reps · descanso depois: ${a.rest<60?a.rest+' s':mmss(a.rest)}`;
   const rit=['exc','tempo','pico'].includes(a.tech)||(a.cad&&a.cad!=='1/2');
   return `<div class="gpp"><b class="gpmid">Série ${cur+1} de ${sets.length}</b><span>${tl}</span>${rit?`<button class="mini" data-g="met">${RIT?'■ Parar ritmo':'🎼 Ritmo da cadência'}</button><span id="gpmet" class="gpmet"></span>`:''}<button class="pri big" data-g="done">${cp?'Bloco feito ✓':'Série feita ✓'}</button></div>`})();
 el.innerHTML=`<div class="gph"><button class="gpx" data-g="close" aria-label="Sair do treino guiado">Sair</button><span>Exercício ${GP.i+1}/${N}</span><button class="gpvoz" data-g="tour" aria-label="Como usar o treino guiado">Ajuda</button><button class="gpvoz${muOn()?' muon':''}" data-mus aria-label="Música">Música</button>${vozBtn('g')}<div class="gpprog"><i style="width:${GP.i/N*100}%"></i></div></div>
 <div class="gpbody"><div class="gpt1"><div><h2>${esc(x.n)}</h2><p class="small">${esc(x.m)}${x.m2?', '+esc(x.m2):''}</p></div><button class="gpi" data-show="${a.id}" aria-label="Como fazer">i</button></div>
 <div class="gpm">${media(a.id)}</div>
 <p class="gpmeta">${a.sets} × ${rng} reps · descanso ${a.rest<60?a.rest+' s':mmss(a.rest)} · Vel. C/E ${cadTxt(a.cad)}${a.tech&&pp===undefined?` · <span class="tag">${TECH[a.tech].n}</span>`:''}${pp!==undefined?` · <span class="tag bs">Bi-set ${pp>GP.i?'1/2':'2/2'} com ${esc(EX[A[pp].id].n)}</span>`:''}</p>
 <div class="gplist">${wuRows}${rows}<button class="mini" data-g="addset">+ Adicionar série</button>${plH}<span class="gprq">Toque no número para digitar${x.eq==='bb'||x.eq==='db'?' · "anilhas" mostra o que colocar na barra':''}.</span></div>
 ${a.tech?`<p class="how"><b>${TECH[a.tech].n}:</b> ${TECH[a.tech].d} <button class="tlink" data-tecinfo="${a.tech}">Entender a técnica</button></p>`:''}<p class="sug ${sg.cls||''}">${esc(sg.msg)}</p>${sg.stall&&!sets.some(q=>q.d)?`<button class="sec stallbtn" data-g="stall">Recuar para ${fmt(sg.stall.back)} kg hoje</button>`:''}
 ${exHist(a.id,a.tech==='cl')}<div class="gptools"><select data-grst aria-label="Descanso deste exercício">${[0,30,45,60,75,90,120,150,180,240,300].map(v=>`<option value="${v}"${(+((ST.prof.restx||{})[a.id]||0))===v?' selected':''}>${v?'⏱ Descanso '+mmss(v):'⏱ Descanso: padrão'}</option>`).join('')}</select><select data-gsw aria-label="Substituir exercício"><option value="">⇄ Substituir</option>${alts(a.id).map(k=>`<option value="${k}">${esc(EX[k].n)}</option>`).join('')}</select>
 <select data-gtc aria-label="Técnica"><option value="">Técnica: ${a.tech?TECH[a.tech].n:'nenhuma'}</option><option value="none">Sem técnica</option>${Object.entries(TECH).map(([k,t])=>`<option value="${k}">${t.n}</option>`).join('')}</select>
 <button class="sec" data-g="note">+ Nota</button></div>${note?`<p class="gpnote">📝 ${esc(note)}</p>`:''}${gpQueue(A,dr)}</div>${gpAddSheet(A)}${gpPeek(A,dr)}
 <div class="gpf2">${panel}<div class="gpf"><button class="sec" data-g="prev"${GP.i===0?' disabled':''}>Voltar</button><button class="sec" data-g="endnow">Encerrar</button><button class="pri" data-g="next">${GP.i+1<N?'Próximo':'Finalizar'}</button></div></div>`;
 {const nb=el.querySelector('.gpbody');if(nb&&osc)nb.scrollTop=osc;GP.lastI=GP.i}
 if(GP.ph!=='set')gpTick()}
function gpGo(i){clearInterval(GP.id);GP.next=null;GP.sub=null;GP.peek=null;metStop();GP.i=i;const {dr,A}=gpCtx();if(i>=A.length){GP.ph='end';gpRender();return}
 const fresh=!dr.x[i].some(q=>q.d);if(fresh)gpTimer(10,'prep');else{GP.ph='set';gpRender()}}
function gpClick(e){if(HG){hgClick(e);return}const t=e.target.closest('button');if(!t||!GP)return;if(t.dataset.show)return;const g=t.dataset.g;if(!g)return;e.stopPropagation();
 const {pk,D,dr,A}=gpCtx();const a=A[GP.i],x=a&&EX[a.id],sets=a&&dr.x[GP.i];
 if(g==='close'){gpClose();return}
 if(g.startsWith('goex:')){GP.addOpen=false;GP.peek=+g.slice(5);gpRender();return}
 if(g==='peekclose'){GP.peek=null;gpRender();return}
 if(g.startsWith('peekgo:')){GP.peek=null;gpGo(+g.slice(7));return}
 if(g==='addex'){GP.addOpen=true;gpRender();return}
 if(g==='addclose'){GP.addOpen=false;gpRender();return}
 if(g.startsWith('addx:')){const id=g.slice(5),o=GP.src;if(!EX[id]||o.solo)return;const k=o.pk+':'+o.di,x=EX[id],e=x.comp?[id,3,8,12,120,'','1/2']:[id,3,10,15,60,'','1/2'];ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:[...((ST.prof.extra||{})[k]||[]),e]});saveProf();GP.addOpen=false;draft(o.pk,o.di);toast(x.n+' adicionado ao fim do treino.');gpRender();return}
 if(g==='endnow'){clearInterval(GP.id);metStop();GP.sub=null;GP.backI=GP.i;GP.ph='end';try{speechSynthesis.cancel()}catch(e){}gpRender();return}
 if(g==='tour'){tourOpen();return}
 if(g==='stall'){const sg=suggest(a.id,a);if(sg.stall){sets.forEach(q=>{if(!q.d)q.kg=sg.stall.back});saveDrafts();toast('Carga recuada para '+fmt(sg.stall.back)+' kg.');gpRender()}return}
 if(g==='voz'){ST.prof.voz=ST.prof.voz===false;saveProf();if(ST.prof.voz)say('Voz ligada.');else try{speechSynthesis.cancel()}catch(e){}gpRender();return}
 if(g==='skipwu'){gpWU(GP.i).forEach(q=>q.d=1);saveDrafts();gpRender();say(gpCue());return}
 if(g.startsWith('feel:')){const [,ii,jj2,f]=g.split(':'),ia=+ii,q=dr.x[ia]&&dr.x[ia][+jj2];if(q){q.rir=f==='f'?3:f==='m'?2:0;q.feel=f;saveDrafts();GP.adv=feelSmart(f,A[ia],q,dr.x[ia],+jj2);GP.adv.i=ia;GP.adv.j=+jj2;say(GP.adv.v)}gpRender();return}
 if(g.startsWith('adv:')){const ad=GP.adv,z=ad&&ad.acts[+g.slice(4)];if(!z||z.done)return;
  if(z.a==='kg'){dr.x[ad.i].forEach((q,w)=>{if(w>ad.j&&!q.d)q.kg=z.v});saveDrafts();toast('Carga ajustada para '+fmt(z.v)+' kg.')}
  else if(z.a==='more'){if(GP.ph==='rest'){GP.end+=z.v*1000;GP.tot+=z.v}toast('+'+z.v+' s de descanso.')}
  else if(z.a==='rest'){const id=A[ad.i].id;ST.prof.restx=Object.assign({},ST.prof.restx,{[id]:z.v});saveProf();if(GP.ph==='rest'){const nl=Math.max(0,z.v-Math.round((GP.tot*1000-(GP.end-Date.now()))/1000));GP.end=Date.now()+nl*1000}toast('Descanso de '+EX[id].n+': '+mmss(z.v)+'.')}
  else if(z.a==='add'){const st=dr.x[ad.i],l=st[st.length-1];st.push({kg:l?l.kg:'',r:'',d:0});saveDrafts();toast('Série extra adicionada.')}
  else if(z.a==='met'){toast('Na próxima série, toque em 🎼 Ritmo para guiar a descida lenta.')}
  z.done=1;gpRender();return}
 if(g==='advok'){const ad=GP.adv;if(ad&&ad.kg!=null){dr.x[ad.i].forEach((q,z)=>{if(z>ad.j&&!q.d)q.kg=ad.kg});saveDrafts();toast('Carga ajustada para '+fmt(ad.kg)+' kg.');GP.adv=Object.assign({},ad,{kg:null,t:ad.t+' ✓ Aplicado.'})}gpRender();return}
 if(g.startsWith('rir:')){const [,ii,jj2,vv]=g.split(':');const q=dr.x[+ii]&&dr.x[+ii][+jj2];if(q){q.rir=+vv;saveDrafts()}gpRender();return}
 if(g==='save'){const c=gpCtx(),o=GP.src;const fo=o.solo?{pk:'avulso',di:-1,D:c.D,dr:c.dr,key:o.solo.key}:{pk:o.pk,di:o.di};gpClose();finish(fo);return}
 if(g==='back'){const bi=GP.backI;GP.backI=null;gpGo(bi!=null&&bi<A.length?bi:A.length-1);return}
 if(g==='prev'){const j=gpNx(dr,GP.i,-1);if(j>=0)gpGo(j);return}
 if(g==='next'){gpGo(gpNx(dr,GP.i));return}
 if(g==='go'){clearInterval(GP.id);GP.ph='set';gpRender();return}
 if(g==='pause'){if(GP.pause){GP.end=Date.now()+GP.left*1000;GP.pause=0;GP.id=setInterval(gpTick,250)}else{GP.left=Math.max(0,(GP.end-Date.now())/1000);GP.pause=1;clearInterval(GP.id)}gpRender();return}
 if(g==='add15'){GP.end+=15000;GP.tot+=15;gpTick();return}
 if(g==='skip'){GP.end=Date.now();gpTick();return}
 if(g==='addset'){const l=sets[sets.length-1];sets.push({kg:l?l.kg:'',r:'',d:0});saveDrafts();gpRender();return}
 if(g==='note'){const v=prompt('Nota para '+x.n+' (ex.: altura do banco, pegada):',(ST.prof.notes||{})[a.id]||'');if(v!==null){ST.prof.notes=Object.assign({},ST.prof.notes,{[a.id]:v.trim().slice(0,200)});saveProf();gpRender()}return}
 const [k,js,dd]=g.split(':');const jj=+js;
 if(k==='undo'){sets[jj].d=0;saveDrafts();gpRender();return}
 if(k==='plate'){GP.plate=GP.plate===js?null:js;gpRender();return}
 if(k==='rirc'){const c=sets[jj].rir;sets[jj].rir=c==null?0:c>=3?null:c+1;saveDrafts();gpRender();return}
 if(k==='r'||k==='kg'){const sg=suggest(a.id,a),v=gpSetVal(sets[jj],a,x,sg,jj);if(k==='r')sets[jj].r=Math.max(0,(+v.r||0)+(+dd));else sets[jj].kg=Math.max(0,Math.round(((+v.kg||0)+(+dd)*gpStep(x.eq))*10)/10);
  if(k==='kg')for(let q=jj+1;q<sets.length;q++)if(!sets[q].d)sets[q].kg=sets[jj].kg;saveDrafts();gpRender();return}
 if(g==='done'){const wu=gpWU(GP.i),wj=wu.findIndex(q=>!q.d);if(wj>=0&&!sets.some(q=>q.d)){wu[wj].d=1;if(!dr.start)dr.start=Date.now();saveDrafts();GP.rirFor=null;if(wu.some(q=>!q.d))gpTimer(45,'rest');else gpTimer(60,'rest');return}
  const j=sets.findIndex(q=>!q.d);if(j<0)return;const sg=suggest(a.id,a),v=gpSetVal(sets[j],a,x,sg,j);
  if(v.kg===''){toast('Digite a carga antes de marcar a série.');return}
  if(a.tech==='cl'&&gpPairs(A)[GP.i]===undefined){const S=GP.sub&&GP.sub.t==='cl'&&GP.sub.k===j?GP.sub:(GP.sub=Object.assign({t:'cl',k:j,n:0},clPlan(a)));S.n++;metStop();if(S.n<S.N){gpTimer(15,'mini');say(`Pausa de 15 segundos. Depois, bloco ${S.n+1} de ${S.N}.`);return}GP.sub=null;v.r=Math.max(+v.r||0,S.N*S.size)}
  sets[j].kg=v.kg;sets[j].r=v.r;sets[j].d=1;if(!dr.start)dr.start=Date.now();for(let q=j+1;q<sets.length;q++)if(!sets[q].d&&(sets[q].kg===''||sets[q].kg==null))sets[q].kg=v.kg;saveDrafts();
  metStop();GP.rirFor={i:GP.i,j};
  if((a.tech==='rp'||a.tech==='drop')&&j===sets.length-1&&gpPairs(A)[GP.i]===undefined){if(a.tech==='rp'){GP.sub={t:'rp',k:j,n:0,N:2,r:'',reps:[]};gpTimer(rpP(),'mini');say(`Rest-pause: pausa de ${rpP()} segundos e continue com a mesma carga.`)}else{GP.sub={t:'drop',k:j,n:0,N:2,kg:dropKg(+v.kg,x.eq),r:'',list:[]};gpTimer(10,'mini');say(`Drop set: tire cerca de 25 por cento. Próxima carga: ${fmt(GP.sub.kg)} quilos.`)}return}
  gpAfter(a,sets,A,dr);return}
 if(g==='subdone'){const S=GP.sub;if(!S)return;
  if(S.t==='rp'){S.reps.push(parseInt(S.r,10)||0);sets[S.k].rp=S.reps.slice();saveDrafts();S.n++;S.r='';if(S.n<S.N){gpTimer(rpP(),'mini');say(`Pausa de ${rpP()} segundos. Última mini-série.`)}else{GP.sub=null;gpAfter(a,sets,A,dr)}return}
  if(S.t==='drop'){S.list.push([+S.kg||0,parseInt(S.r,10)||0]);sets[S.k].drops=S.list.slice();saveDrafts();S.n++;S.r='';if(S.n<S.N){S.kg=dropKg(+S.kg||0,x.eq);gpTimer(10,'mini');say(`Tire mais 25 por cento: ${fmt(S.kg)} quilos.`)}else{GP.sub=null;gpAfter(a,sets,A,dr)}return}
  return}
 if(g.startsWith('rpp:')){ST.prof.rpP=+g.slice(4);saveProf();rpTxt();const add=rpP()-GP.tot;GP.tot=rpP();GP.end+=add*1000;gpRender();return}
 if(g==='met'){if(RIT)metStop();else metStart(a);return}}
function gpChange(e){const t=e.target;if(!GP)return;
 if(t.dataset.gsub){if(GP.sub)GP.sub[t.dataset.gsub]=t.value.replace(',','.').trim();return}
 if(t.dataset.gin){const [f,k]=t.dataset.gin.split(':'),{dr}=gpCtx(),sets=dr.x[GP.i],q=sets[+k];if(!q)return;let v=t.value.replace(',','.').trim();
  if(f==='r'){v=parseInt(v,10);if(!(v>=0)){gpRender();return}q.r=v}else{v=parseFloat(v);if(!(v>=0)){gpRender();return}const old=q.kg;q.kg=v;for(let z=+k+1;z<sets.length;z++)if(!sets[z].d&&(sets[z].kg===''||sets[z].kg==null||+sets[z].kg===+old))sets[z].kg=v}
  saveDrafts();gpRender();return}
 if(!t.value)return;
 if(t.dataset.grst!==undefined){const {A}=gpCtx(),id=A[GP.i].id,v=+t.value;ST.prof.restx=Object.assign({},ST.prof.restx);if(v)ST.prof.restx[id]=v;else delete ST.prof.restx[id];saveProf();toast(v?`Descanso de ${EX[id].n}: ${mmss(v)}. Fica salvo para os próximos treinos.`:'Descanso voltou ao padrão do programa.');gpRender();return}const {pk,di,D,dr:dr0}=gpCtx();const i=GP.i,k=pk+':'+di;
 if(GP.src.solo){const so=GP.src.solo;if(t.dataset.gsw!==undefined){so.e=[t.value,...so.e.slice(1)];dr0.x[0]=freshSets(so.e);toast('Exercício substituído.')}else if(t.dataset.gtc!==undefined){so.e=[...so.e];so.e[5]=t.value==='none'?'':t.value;toast('Técnica alterada.')}saveDrafts();gpRender();return}
 if(t.dataset.gsw!==undefined){if(i<D.base){ST.prof.swaps=Object.assign({},ST.prof.swaps,{[k+':'+i]:t.value})}else{const xt=[...(ST.prof.extra||{})[k]];xt[i-D.base]=[t.value,...xt[i-D.base].slice(1)];ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:xt})}
  const dr=draft(pk,di);dr.x[i]=freshSets(getDay(pk,di).ex[i]);saveDrafts();saveProf();toast('Exercício substituído.');gpRender();return}
 if(t.dataset.gtc!==undefined){ST.prof.techs=Object.assign({},ST.prof.techs,{[k+':'+i]:t.value});saveProf();toast('Técnica alterada.');gpRender()}}
function vHoje(){
 const pk=ST.prof.prog,P=PR[pk];if(selDay===null||selDay>=P.days.length)selDay=nextDay(pk);
 const D=getDay(pk,selDay),dr=draft(pk,selDay);
 const A=D.ex.map(adapt);const nsets=A.reduce((t,a,i)=>t+(gpSk(dr,i)?0:dr.x[i].length),0),mins=Math.round(A.reduce((t,a,i)=>t+(gpSk(dr,i)?0:dr.x[i].length*(tSet(a)+a.rest)+tExtra(a)),0)/60)+(dr.tl?5:0),nex=A.filter((a,i)=>!gpSk(dr,i)).length;
 const cur=A.findIndex((a,i)=>!dr.x[i].every(s=>s.d));const ci=cur<0?0:cur;const used=[...new Set(A.map(a=>a.tech).filter(Boolean))];
 const hello=ST.prof.name?`Bom treino, ${esc(ST.prof.name)} · `:'';
 let h=banner('ban_treino')+bkWarn()+whereStrip()+missionsCard()+weekStrip()+`<section class="hero"><div><p class="kick">${hello}${esc(P.n)} · ${esc(P.d)}</p><h1>${esc(D.n)}</h1>
 <p class="lead">${nex} exercícios · ${nsets} séries · cerca de ${mins} min · ${rir()}</p>
 <div class="chips" role="group" aria-label="Escolher o treino do dia">${P.days.map((d,i)=>`<button class="chip" data-day="${i}" aria-pressed="${i===selDay}">${esc(d.n)}</button>`).join('')}</div>
 <button class="sec sgbtn" data-sgopen>✨ Sugerir o treino de hoje</button>
 <div class="tlrow" role="group" aria-label="Tempo disponível hoje"><span>⏱ Tempo hoje:</span>${[0,30,45,60,75].map(m=>`<button class="chip" data-tl="${m}" aria-pressed="${(dr.tl||0)===m}">${m?m+' min':'Completo'}</button>`).join('')}</div>
 <button class="pri" id="gpgo">▶ Começar treino guiado</button><div class="row"><button class="pri" id="finish">Concluir e salvar treino</button><button class="sec" id="reset">Recomeçar</button><button class="sec" id="wl" aria-pressed="${!!WL}">${WL?'Tela acesa ✓':'Manter tela acesa'}</button>${plOk()?`<a class="sec lnkb" href="${esc(ST.prof.pl)}" target="_blank" rel="noopener">♪ Minha playlist</a>`:`<a class="sec lnkb" href="#musica">♪ Música</a>`}<button class="sec" data-mus>🎵 Tocar no app</button><button class="sec" data-llean>Tela enxuta</button></div>
 <p class="tiph"><b>Dica do dia:</b> ${tipToday()[1]}</p></div>
 <div class="hfig">${media(A[ci].id)}<p class="cap"><span>${cur<0?'Tudo feito!':'Agora: '+esc(EX[A[ci].id].n)}</span><small>${IMG[A[ci].id]?'Toque no exercício para ver dicas':'Silhueta clara = posição final'}</small></p></div></section>`;
 const LEAN=ST.prof.lean!==false,tops=[remNote(),bkWarn(),whereStrip()].filter(Boolean);const ACC=(()=>{try{return weeklyCard()+acompCard()+recCard()}catch(e){return ''}})();
 if(LEAN){h=(tops[0]?`<div class="lnote">${tops[0]}</div>`:'')+ACC+`<section class="hero lean"><p class="kick">${hello}${esc(P.n)}</p><h1>${esc(D.n)}</h1><p class="lead">${nex} exercícios · ${nsets} séries · ~${mins} min</p>
 ${P.days.length>1?`<div class="chips" role="group" aria-label="Escolher o treino do dia">${P.days.map((d,i)=>`<button class="chip" data-day="${i}" aria-pressed="${i===selDay}">${esc(d.n)}</button>`).join('')}</div>`:''}
 <button class="pri big" id="gpgo">▶ ${cur>0||dr.x.some(x=>x.some(q=>q.d))?'Continuar':'Começar'} treino guiado</button>
 <div class="icorow"><button data-sgopen><span>✨</span>Sugerir</button><button data-ltl aria-expanded="${!!FLH.tl}"><span>⏱</span>${dr.tl?dr.tl+' min':'Tempo'}</button><button data-mus class="${muOn()?'muon':''}"><span>🎵</span>Música</button><button onclick="const d=document.getElementById('lmore');if(d){d.open=true;FLH.more=true;d.scrollIntoView({behavior:'smooth'})}"><span>⋯</span>Mais</button></div>
 <div class="tlrow lean" id="ltl"${FLH.tl?'':' hidden'} role="group" aria-label="Tempo disponível hoje">${[0,30,45,60,75].map(m=>`<button class="chip" data-tl="${m}" aria-pressed="${(dr.tl||0)===m}">${m?m+' min':'Completo'}</button>`).join('')}</div></section>`
  +leanList(A,dr)+`<details class="manual" id="manual"${FLH.man?' open':''} ontoggle="FLH.man=this.open"><summary>✍ Registrar as séries sem o modo guiado</summary><div class="row" style="margin:4px 0 10px"><button class="pri" id="finish">Concluir e salvar treino</button></div>`}
 else{h+=todayList(A,dr)+prePanel(dr);if(used.length)h+=techBox(used,A)}
 A.forEach((a,i)=>{const x=EX[a.id],sg=suggest(a.id,a),sets=dr.x[i],done=sets.every(s=>s.d);
  const warm=x.comp&&i<2&&sg.kg?`<p class="warm">Aquecimento: ${x.eq==='bb'?'barra vazia × 10, ':''}${fmt(Math.round(sg.kg*.5))} kg × 5, ${fmt(Math.round(sg.kg*.75))} kg × 3. Não conta como série.</p>`:'';
  h+=`<article class="ex${done?' fin':''}${gpSk(dr,i)?' skipd':''}" id="ex-${i}" data-i="${i}"><div class="exh"><button class="thumb" data-show="${a.id}" aria-label="Ver como fazer ${esc(x.n)}">${media(a.id)}</button><div>
  <h3>${esc(x.n)}</h3>${gpSk(dr,i)?`<p class="small skipn">Fora de hoje pelo tempo escolhido. <button class="mini" data-unskip="${i}">Fazer mesmo assim</button></p>`:''}<p class="meta">${dr.x[i].length!==a.sets?`<b>hoje ${dr.x[i].length}</b> de `:''}${a.sets} × ${a.min===a.max?a.min:a.min+'–'+a.max} · descanso ${a.rest<60?a.rest+' s':mmss(a.rest)} · Vel. C/E ${cadTxt(a.cad)}${a.tech?`<span class="tag">${TECH[a.tech].n}</span>`:''}</p>${a.tech?`<p class="how"><b>${TECH[a.tech].n}:</b> ${TECH[a.tech].d} <button class="tlink" data-tecinfo="${a.tech}">Entender a técnica</button></p>`:''}
  <p class="sug ${sg.cls||''}">${esc(sg.msg)}${x.eq==='bb'&&sg.kg?esc(perSide(sg.kg)):''}</p>${sg.stall&&!dr.x[i].some(q=>q.d)?`<button class="sec stallbtn" data-stall="${i}">Recuar para ${fmt(sg.stall.back)} kg hoje</button>`:''}${warm}${coachBox(a,i,sg,dr)}<div class="swap"><select data-tech="${i}" aria-label="Técnica de ${esc(x.n)}"><option value="">Técnica: ${a.tech?TECH[a.tech].n:'nenhuma'}</option><option value="none">Sem técnica</option>${Object.entries(TECH).map(([k,t])=>`<option value="${k}">${t.n}</option>`).join('')}</select><select data-swap="${i}" aria-label="Trocar ${esc(x.n)} por outro exercício"><option value="">Trocar exercício…</option>${alts(a.id).map(k=>`<option value="${k}">${esc(EX[k].n)}</option>`).join('')}</select>${i>=D.base?`<button class="mini" data-rmx="${i-D.base}">Remover do treino</button>`:''}</div></div></div>
  <table class="sets"><thead><tr><th>Série</th><th>Anterior</th><th>kg</th><th>Reps</th><th><span class="vh">Feita</span></th></tr></thead><tbody>
  ${sets.map((s,j)=>{const pv=sg.prev[j];return `<tr class="${s.d?'ok':''}"><td>${j+1}</td><td class="prev">${pv?`<button class="pvb" data-cpv="${i}:${j}" title="Copiar para esta série">${fmt(pv[0])} × ${pv[1]}</button>`:'—'}</td>
  <td><div class="stp"><button class="sb" data-step="${i}:${j}:kg:-1" aria-label="Menos carga">−</button><input inputmode="decimal" aria-label="Carga série ${j+1}" data-i="${i}" data-j="${j}" data-k="kg" value="${esc(s.kg)}" placeholder="kg"><button class="sb" data-step="${i}:${j}:kg:1" aria-label="Mais carga">+</button></div></td>
  <td><div class="stp"><button class="sb" data-step="${i}:${j}:r:-1" aria-label="Menos repetições">−</button><input inputmode="numeric" aria-label="Repetições série ${j+1}" data-i="${i}" data-j="${j}" data-k="r" value="${esc(s.r)}" placeholder="${a.min===a.max?a.min:a.min+'–'+a.max}"><button class="sb" data-step="${i}:${j}:r:1" aria-label="Mais repetições">+</button></div></td>
  <td><button class="chk" data-i="${i}" data-j="${j}" aria-pressed="${!!s.d}" aria-label="Marcar série ${j+1} como feita">✓</button></td></tr>`}).join('')}
  </tbody></table><div class="row" style="margin-top:4px"><button class="mini" data-add="${i}">+ Adicionar série</button><button class="mini" data-fill="${i}">Preencher todas como a 1ª série</button></div></article>`});
 if(LEAN)h+='</details>'+leanMore(dr,tops,used,A);else h+=cardioCard(dr)+posPanel(dr);
 h+=`<div class="addx"><label for="addx"><b>Adicionar exercício a este treino</b></label><select id="addx"><option value="">Escolha…</option>${GROUPS.slice(1).map(g=>`<optgroup label="${g}">${Object.entries(EX).filter(([,x])=>x.g===g).map(([k,x])=>`<option value="${k}">${esc(x.n)}</option>`).join('')}</optgroup>`).join('')}</select></div>`;
 return h;
}
let pF='all';
function vProgramas(){if(ED)return vEditor();
 const rec=recommend(ST.prof);const specs=Object.entries(PR).filter(([,p])=>p.spec);const SPFX={costas:'remada',vshape:'remada',peito:'supino',pernas:'agach',posterior:'stiff',basicos:'agach',bracos:'supfech'};
 return `<h1 class="sh">Programas</h1><p class="sub">Rotinas montadas nos moldes dos apps mais usados: progressão de carga automática, faixas de repetição e técnicas de intensidade no lugar certo. O app adapta repetições, séries e descanso ao seu objetivo e nível (aba Perfil).</p>`+
 `<div class="row" style="margin:0 0 14px"><button class="pri" data-obstart>Montar meu programa ideal</button><button class="sec" data-newprog>+ Criar do zero</button><span class="small">Monte do zero ou use "Copiar e editar" em qualquer programa abaixo.</span></div><div class="chips" style="margin-bottom:14px">${[['all','Todos'],['mine','Meus programas'],['full','Programas completos'],['spec','Especializações por músculo']].map(([k,n])=>`<button class="chip" data-pf2="${k}" aria-pressed="${pF===k}">${n}</button>`).join('')}</div>
 ${pF!=='full'?`<section class="panel"><h2>Especializações por músculo</h2><p class="small">Cada uma treina o músculo-alvo 2 ou mais vezes por semana, com técnicas de intensidade, e mantém o resto do corpo. Use uma especialização por vez, por 8 a 12 semanas.</p><div class="specg">${specs.map(([k,p])=>{const im=bimg('sp_'+k),fx=SPFX[k]&&IMG[SPFX[k]]?U(IMG[SPFX[k]].a):null;return `<button class="spc${k===ST.prof.prog?' on':''}${im?' hasimg':''}" data-goto="${k}">${im?`<img class="spbg" src="${im}" alt="">`:fx?`<img class="spfx" src="${fx}" alt="">`:''}<i>${esc(p.spec)}</i><b>${esc(p.n)}</b><span>${esc(p.d||'')}${p.lv?' · '+esc(p.lv):''}</span></button>`}).join('')}</div></section>`:''}`+
 Object.entries(PR).filter(([,p])=>pF==='all'||(pF==='mine'?p.custom:pF==='spec'?p.spec:!p.spec&&!p.custom)).map(([k,p])=>`<section class="prog${k===ST.prof.prog?' on':''}" id="pg-${k}"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:start"><div>
 <h3>${esc(p.n)}</h3><p style="margin:6px 0">${p.spec?`<span class="badge rec" style="background:var(--red);color:#fff">Especialização · ${esc(p.spec)}</span>`:''}<span class="badge">${esc(p.lv)}</span><span class="badge">${esc(p.d)}</span><span class="badge">${p.eq==='db'?'Só halteres':'Barra e halteres'}</span><span class="badge">${p.days.length} treinos</span>${k===rec?'<span class="badge rec">Recomendado para você</span>':''}</p><p class="small" style="max-width:62ch">${esc(p.desc)}</p></div>
 <div class="row" style="margin-top:0">${k===ST.prof.prog?'<span class="badge rec">Programa atual</span>':`<button class="pri" data-prog="${k}">Usar este programa</button>`}${p.custom?`<button class="sec" data-editprog="${k}">Editar</button>`:`<button class="sec" data-editprog="${k}">Copiar e editar</button>`}</div></div>
 ${techBox([...new Set(p.days.flatMap(d=>d.ex.map(e=>adapt(e).tech)).filter(Boolean))])}${p.days.map((d,di)=>`<div class="ptab"><h4>${esc(d.n)}<button class="mini gpday" data-gday="${k}:${di}">▶ Guiado</button></h4><div class="scroll"><table class="data ptbl"><thead><tr><th>Exercício</th><th class="n">Séries</th><th class="n">Reps</th><th class="n">Desc.</th><th class="n">Vel. C/E</th><th>Técnica</th></tr></thead><tbody>${d.ex.map(e=>{const a=adapt(e);return `<tr><td><button class="lnk" data-show="${a.id}">${esc(EX[a.id].n)}</button></td><td class="n">${a.sets}</td><td class="n">${a.min===a.max?a.min:a.min+' a '+a.max}</td><td class="n">${a.rest} s</td><td class="n">${cadTxt(a.cad)}</td><td>${a.tech?`<span class="tag">${TECH[a.tech].n}</span><div class="tdesc">${TECH[a.tech].d}</div>`:'—'}</td></tr>`}).join('')}</tbody></table></div></div>`).join('')}</section>`).join('');
}
let fG='Todos',fE='all';
function vExercicios(){const top=`<div class="chips" style="margin:-4px 0 18px"><button class="chip" data-exv="best" aria-pressed="${exV==='best'}">Melhores por músculo</button><button class="chip" data-exv="lib" aria-pressed="${exV==='lib'}">Biblioteca completa</button><button class="chip" data-exv="tec" aria-pressed="${exV==='tec'}">Técnicas</button></div>`;
 if(exV==='tec')return `<h1 class="sh">Técnicas de treino</h1><p class="sub">Para que serve cada técnica, como fazer passo a passo e em quais músculos e exercícios ela funciona melhor.</p>`+top+vTec();
 if(exV==='best')return `<h1 class="sh">Exercícios</h1><p class="sub">Os melhores exercícios para cada músculo e região, em ordem de prioridade, com o motivo de cada um. Toque na imagem para ver a execução ou adicione direto ao treino de hoje.</p>`+top+vBest();
 const list=Object.entries(EX).filter(([id,x])=>(fG==='Todos'||x.g===fG)&&(fE==='all'||(fE==='noimg'?!IMG[id]:x.eq===fE)));
 const tot=Object.keys(EX).length,com=Object.keys(EX).filter(k=>IMG[k]&&okId(IMG[k].a)).length;
 return `<h1 class="sh">Exercícios</h1>${top}<p class="sub">${tot} exercícios com barra, halteres, peso do corpo, máquinas e polias. Toque em um deles para ver a execução, as dicas de técnica e os erros comuns.</p>
 
 <div class="chips" style="margin-bottom:10px">${GROUPS.map(g=>`<button class="chip" data-g="${g}" aria-pressed="${g===fG}">${g}</button>`).join('')}</div>
 <div class="chips" style="margin-bottom:18px">${[['all','Tudo'],['bb','Barra'],['db','Halteres'],['bar','Barra fixa'],['bw','Peso corporal'],['mq','Máquina'],['cb','Polia'],['noimg','Sem imagem']].map(([k,n])=>`<button class="chip" data-eqf="${k}" aria-pressed="${k===fE}">${n}</button>`).join('')}</div>
 <div class="grid">${list.map(([id,x])=>`<button class="card" data-show="${id}">${media(id)}<h3>${esc(x.n)}</h3><p class="small">${x.g} · ${EQN[x.eq]} · código <b>${id}</b></p></button>`).join('')}</div>`;
}
function weekStart(s){const d=pdate(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)}
function bests(){const b={};for(const s of ST.ses)for(const e of s.ex)for(const [kg,r] of e.s){const v=e1(kg,r);if(!b[e.id]||v>b[e.id].v)b[e.id]={v,kg,r,date:s.date}}return b}
let chEx=null;
function vEvolucao(){
 const n=ST.ses.length;
 if(!n)return `<h1 class="sh">Evolução</h1><div class="empty">Nenhum treino salvo ainda. Registre as séries na aba Hoje e toque em "Concluir e salvar treino": aqui aparecem volume semanal, recordes e a curva de força de cada exercício.</div>`+bwPanel();
 const wk=weekStart(today());const tw=ST.ses.filter(s=>weekStart(s.date)===wk);
 const weeks=[];{const d=pdate(wk);for(let i=7;i>=0;i--){const x=new Date(d);x.setDate(d.getDate()-7*i);weeks.push(ymd(x))}}
 const vol=weeks.map(w=>ST.ses.filter(s=>weekStart(s.date)===w).reduce((t,s)=>t+s.vol,0));const mx=Math.max(1,...vol);
 const B=bests();const ids=Object.keys(B);if(!chEx||!B[chEx])chEx=ids[0];
 const sorted=[...ST.ses].sort((a,b)=>b.ts-a.ts);
 return `<h1 class="sh">Evolução</h1>
 <div class="tiles"><div class="tile">Treinos salvos<b>${n}</b></div><div class="tile">Nesta semana<b>${tw.length}</b></div><div class="tile">Volume da semana<b>${fmt(tw.reduce((t,s)=>t+s.vol,0)/1000,1)} t</b></div><div class="tile">Cardio na semana<b>${tw.reduce((t,s)=>t+(s.cardio?s.cardio.min:0),0)} min</b></div><div class="tile">Exercícios com recorde<b>${ids.length}</b></div></div>
 <section class="panel"><h2>Força estimada (1RM)</h2><label class="small" for="chsel">Exercício</label><br><select id="chsel" class="sec" style="margin:6px 0 10px">${ids.map(i=>`<option value="${i}"${i===chEx?' selected':''}>${esc(EX[i].n)}</option>`).join('')}</select>
 <div class="fig" style="min-height:260px"><svg id="chart" data-chart="e1rm" role="img" aria-label="Gráfico de 1RM estimado"></svg></div><p class="small">1RM estimado pela fórmula de Epley a partir da melhor série de cada treino.</p></section>
 <section class="panel"><h2>Índice de força</h2><p class="small">Soma do melhor 1RM estimado em agachamento, supino, terra, desenvolvimento e remada, semana a semana. Se a linha sobe, você está ficando mais forte.</p>${fig('forca','Índice de força')}</section>
 <section class="panel"><h2>Desempenho por treino</h2><p class="small">Variação do volume em relação à última vez que você fez o mesmo treino. Azul: melhor; vermelho: pior.</p>${fig('perf','Desempenho por treino')}</section>
 ${weekPanel()}${stallPanel()}${achPanel()}
 <section class="panel"><h2>Séries por grupo muscular nesta semana</h2>${groupSets()}</section>
 <section class="panel"><h2>Constância</h2>${calHeat()}</section>
 <section class="panel"><h2>Cardio por semana</h2>${fig('cardio','Minutos de cardio por semana')}</section>
 <section class="panel"><h2>Esforço percebido</h2><p class="small">Esforço de 0 a 10 que você marca no pós-treino. Esforço sempre alto com desempenho caindo é sinal para fazer um deload.</p>${fig('rpe','Esforço percebido por treino')}</section>
 <section class="panel"><h2>Volume por semana</h2>${weeks.map((w,i)=>`<div class="wk"><span>${w.slice(8)}/${w.slice(5,7)}</span><div class="tr"><i style="width:${(100*vol[i]/mx).toFixed(1)}%"></i></div><span>${fmt(vol[i],0)} kg</span></div>`).join('')}<p class="small">Volume = carga × repetições das séries feitas. Semanas começam na segunda.</p></section>
 <section class="panel"><h2>Recordes</h2><div class="scroll"><table class="data"><thead><tr><th>Exercício</th><th class="n">1RM est.</th><th class="n">Melhor série</th><th class="n">Data</th></tr></thead><tbody>
 ${ids.sort((a,b)=>B[b].v-B[a].v).map(i=>`<tr><td>${esc(EX[i].n)}</td><td class="n">${fmt(B[i].v,1)} kg</td><td class="n">${fmt(B[i].kg)} × ${B[i].r}</td><td class="n">${pdate(B[i].date).toLocaleDateString('pt-BR')}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="panel"><h2>Histórico</h2><div class="row" style="margin:0 0 10px"><button class="sec" data-csv>📊 Exportar planilha (CSV)</button><span class="small">Abre no Excel e no Google Planilhas: cada série numa linha.</span></div><div class="scroll"><table class="data"><thead><tr><th>Data</th><th>Treino</th><th class="n">Séries</th><th class="n">Volume</th><th></th></tr></thead><tbody>
 ${sorted.map(s=>`<tr><td class="n" style="text-align:left">${pdate(s.date).toLocaleDateString('pt-BR')}</td><td>${esc(s.dn)}<br><span class="small">${esc(PR[s.prog]?PR[s.prog].n:'')}${s.min?' · '+s.min+' min':''}${s.cardio?' · cardio '+s.cardio.min+' min':''}</span></td><td class="n">${s.ex.reduce((t,e)=>t+e.s.length,0)}</td><td class="n">${fmt(s.vol,0)} kg</td><td><button class="mini" data-share="${esc(s.id)}">Compartilhar</button> <button class="mini" data-del="${esc(s.id)}">Excluir</button></td></tr>`).join('')}</tbody></table></div></section>`+bwPanel();
}
function bwPanel(){const bw=[...(ST.prof.bw||[])].sort((a,b)=>a.d<b.d?1:-1);
 return `<section class="panel"><h2>Peso corporal</h2>${bw.length>1?fig('peso','Peso corporal'):''}<form id="bwf" class="row" style="margin-top:0"><input id="bwi" inputmode="decimal" placeholder="kg" aria-label="Peso corporal em kg" style="height:46px;width:120px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);padding:0 12px;font-size:16px"><button class="sec">Registrar hoje</button></form>
 ${bw.length?`<table class="data" style="margin-top:10px"><tbody>${bw.slice(0,8).map((b,i)=>{const nx=bw[i+1];const df=nx?b.kg-nx.kg:0;return `<tr><td>${pdate(b.d).toLocaleDateString('pt-BR')}</td><td class="n">${fmt(b.kg)} kg</td><td class="n small">${nx?(df>0?'+':'')+fmt(df)+' kg':''}</td></tr>`}).join('')}</tbody></table>`:'<p class="small" style="margin-top:8px">Registre uma vez por semana, no mesmo horário, para ver a tendência.</p>'}</section>`}
function drawChart(){const s=$('#chart');if(!s)return;const pts=ST.ses.filter(x=>x.ex.some(e=>e.id===chEx)).sort((a,b)=>a.ts-b.ts).map(x=>({d:x.date,v:Math.max(...x.ex.filter(e=>e.id===chEx).flatMap(e=>e.s).map(q=>e1(q[0],q[1])))}));
 const W=s.clientWidth,H=s.clientHeight;if(!W||!pts.length){s.innerHTML='';return}
 const pl=46,pr=16,pt=16,pb=30;const lo=Math.min(...pts.map(p=>p.v))*.92,hi=Math.max(...pts.map(p=>p.v))*1.04||1;
 const X=i=>pts.length===1?pl+(W-pl-pr)/2:pl+i*(W-pl-pr)/(pts.length-1),Y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo||1));
 let g='';for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3;g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${fmt(v,0)}</text>`}
 const step=Math.max(1,Math.ceil(pts.length/(W<520?3:6)));
 pts.forEach((p,i)=>{if(i%step===0||i===pts.length-1)g+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle" font-size="12" fill="var(--mute)">${p.d.slice(8)}/${p.d.slice(5,7)}</text>`});
 g+=`<polyline fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round" points="${pts.map((p,i)=>X(i)+','+Y(p.v)).join(' ')}"/>`;
 g+=pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="4.5" fill="var(--card)" stroke="var(--red)" stroke-width="2.5"><title>${fmt(p.v,1)} kg</title></circle>`).join('');
 const lp=pts[pts.length-1];g+=`<text x="${Math.min(X(pts.length-1),W-pr-4)}" y="${Math.max(12,Y(lp.v)-10)}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${fmt(lp.v,1)} kg</text>`;
 s.innerHTML=g}
const chartRO=new ResizeObserver(()=>drawCharts());
const TEC=[
 ['Sobrecarga progressiva','O corpo só continua se adaptando se o estímulo cresce aos poucos: mais carga, mais repetições ou mais séries. A cada treino o app olha o anterior e sugere o próximo passo.'],
 ['Dupla progressão','Você trabalha dentro de uma faixa, por exemplo 8–10. Quando todas as séries chegam ao topo da faixa, a carga sobe e as repetições voltam para o início. É a regra usada nas sugestões.'],
 ['RIR: repetições na reserva','Quantas repetições ainda caberiam no fim da série. RIR 2 é parar com duas sobrando. Hipertrofia responde bem entre 0 e 3; nos básicos pesados, mantenha 1–3 para preservar a técnica.'],
 ['Aquecimento por aproximação','Antes do primeiro exercício pesado: barra vazia, depois cerca de 50% e 75% da carga de trabalho com poucas repetições. Prepara articulações e sistema nervoso sem cansar.'],
 ['Drop set','Ao terminar a última série, reduza 20–30% da carga e continue até perto da falha, sem descanso. Use em isoladores como elevação lateral, rosca e tríceps.'],
 ['Rest-pause','Faça a série até quase a falha, descanse 15–20 segundos e faça mais algumas repetições com a mesma carga. Repita uma ou duas vezes. Muito estímulo em pouco tempo.'],
 ['Bi-set','Dois exercícios seguidos sem descanso entre eles, de preferência de músculos opostos (bíceps e tríceps). Economiza tempo sem perder desempenho.'],
 ['Cadência 3-1-1','Três segundos na descida, um de pausa, um na subida. Mais tempo sob tensão e mais controle, ótimo para aprender o movimento ou usar cargas leves.'],
 ['Deload','A cada 6 a 8 semanas, ou quando a carga travar duas sessões seguidas, faça uma semana mais leve: metade das séries e cargas menores. O app sugere recuo de 10% quando detecta estagnação.'],
 ['Volume semanal','Uma faixa comum para hipertrofia é de 10 a 20 séries por grupo muscular por semana. Comece pela parte baixa e suba conforme a recuperação permitir.']];
function vPerfil(){const p=ST.prof,rec=recommend(p);const sel=(k,o)=>`<select data-pf="${k}">${o.map(([v,n])=>`<option value="${v}"${String(p[k])===String(v)?' selected':''}>${n}</option>`).join('')}</select>`;
 return `<h1 class="sh">Perfil</h1><div class="row" style="margin:0 0 14px"><a class="pri lnkb" href="#ficha">Ver minha ficha</a><button class="sec" data-obstart>Refazer a avaliação e gerar novo programa</button></div><p class="sub">Suas respostas ajustam faixas de repetição, número de séries e descanso de todos os programas.</p>
 <section class="panel"><div class="form"><label>Nome<input data-pf="name" value="${esc(p.name)}" placeholder="Como quer ser chamado"></label>
 <label>Objetivo${sel('goal',[['hip','Hipertrofia (massa muscular)'],['for','Força'],['def','Definição (perder gordura mantendo força)'],['res','Resistência e condicionamento']])}</label>
 <label>Nível${sel('lvl',[['ini','Iniciante (até 1 ano)'],['int','Intermediário (1–3 anos)'],['ava','Avançado (3+ anos)']])}</label>
 <label>Dias por semana${sel('days',[[2,'2 dias'],[3,'3 dias'],[4,'4 dias'],[5,'5 dias'],[6,'6 dias']])}</label>
 <label>Equipamento${sel('eq',[['bb','Barra e halteres'],['db','Só halteres']])}</label><label>Máquinas e polias${sel('maq',[['1','Tenho na academia'],['0','Não tenho']])}</label>
 <label>Sexo${sel('sex',[['','—'],['m','Masculino'],['f','Feminino']])}</label><label>Idade<input data-pf="age" inputmode="numeric" value="${esc(p.age||'')}"></label><label>Altura (cm)<input data-pf="h" inputmode="numeric" value="${esc(p.h||'')}"></label>
 <label>Link da sua playlist<input data-pf="pl" value="${esc(p.pl||'')}" placeholder="https://open.spotify.com/…" inputmode="url"></label></div>
 <p style="margin:16px 0 0">Programa recomendado: <b>${esc(PR[rec].n)}</b>${rec===p.prog?' (já é o seu)':` <button class="pri" data-prog="${rec}" style="margin-left:8px">Trocar para ele</button>`}</p></section>
 <section class="panel"><h2>Como o app se adapta</h2><ul style="margin:0;padding-left:20px"><li><b>Força:</b> nos exercícios multiarticulares, 3 repetições a menos na faixa e 1 minuto a mais de descanso.</li><li><b>Resistência:</b> faixas mais altas e descanso mais curto.</li><li><b>Iniciante:</b> no máximo 3 séries por exercício. <b>Avançado:</b> uma série extra nos isoladores.</li><li>O programa Força 5×5 mantém sempre o esquema original.</li></ul></section>
 <section class="panel"><h2>Backup dos dados</h2><p class="small">Seus treinos, medidas e fotos ficam só neste aparelho. Se o celular for trocado, formatado ou o navegador for limpo, eles se perdem. Exporte um backup toda semana e guarde no Google Drive.</p>
 <p class="small">${ST.prof.bk?'Último backup: '+new Date(ST.prof.bk).toLocaleDateString('pt-BR'):'Nenhum backup feito ainda.'}</p>
 <div class="row"><button class="pri" id="bexp">Exportar backup</button><button class="sec" data-csv>📊 Exportar planilha (CSV)</button>${navigator.canShare?'<button class="sec" id="bshare">Enviar backup (Drive, WhatsApp…)</button>':''}<label class="sec up">Importar backup<input type="file" id="bimp" accept="application/json,.json" hidden></label></div>
 <p class="small" style="margin-top:10px">Importar soma os treinos e as refeições do arquivo aos deste aparelho. Perfil, metas e plano passam a ser os do arquivo.</p></section>
 ${remPanel()}${syPanel()}
 <section class="panel"><h2>Uso offline</h2><p class="small">O app já abre sem internet. Para ver as imagens de todos os exercícios na academia sem sinal, baixe tudo uma vez no Wi-Fi.</p>
 <div class="row"><button class="sec" id="offall">Baixar imagens para usar offline</button></div><p class="small" id="offmsg"></p><p class="small">Versão ${VERSAO_APP}</p></section>`}

/* ---------- cardio ---------- */
const CARD={
 liss:{n:'Cardio contínuo leve (zona 2)',t:'Contínuo',dur:30,d:'Ritmo constante em que você ainda consegue conversar em frases curtas. Esteira, bike, elíptico ou remo.',q:'Melhora o condicionamento e ajuda a recuperação sem atrapalhar a musculação.'},
 camin:{n:'Caminhada inclinada',t:'Contínuo',dur:25,d:'Esteira com 8–12% de inclinação a 5–6 km/h, sem segurar no apoio.',q:'Gasto calórico bom com baixo impacto nas articulações.'},
 escada:{n:'Escada ou step',t:'Contínuo',dur:20,d:'Ritmo moderado e constante, tronco ereto, pé inteiro no degrau.',q:'Trabalha glúteos e condicionamento ao mesmo tempo.'},
 hiit:{n:'HIIT 30/60',t:'Intervalado',w:30,r:60,k:10,d:'10 tiros de 30 s bem forte com 60 s leve entre eles. Bike ou esteira. Aqueça 5 min antes.',q:'Muito condicionamento em pouco tempo. No máximo 2–3 vezes por semana.'},
 tabata:{n:'Tabata 20/10',t:'Intervalado',w:20,r:10,k:8,d:'8 rodadas de 20 s no máximo com 10 s de pausa (4 min). Bike, corda, burpee ou agachamento com halter leve.',q:'Curto e duríssimo. Faça 1 a 3 blocos com 1 min de pausa entre eles.'},
 corda:{n:'Pular corda 60/60',t:'Intervalado',w:60,r:60,k:10,d:'10 rodadas de 60 s pulando com 60 s de descanso.',q:'Coordenação, panturrilhas e condicionamento com um equipamento barato.'},
 caminhada:{n:'Caminhada',t:'Contínuo',dur:40,d:'Caminhada em ritmo firme, em que a respiração acelera mas ainda dá para conversar. Na rua, na esteira ou no parque.',q:'A atividade mais fácil de fazer todos os dias: soma muito no gasto da semana e quase não atrapalha a musculação.'},
 corrida:{n:'Corrida contínua leve',t:'Contínuo',dur:25,d:'Corrida em ritmo confortável, em que dá para falar frases curtas. Iniciante: alterne 2 min correndo e 1 min caminhando.',q:'Ótima para o coração. Deixe longe dos treinos pesados de pernas e aumente o tempo aos poucos.'},
 circ:{n:'Circuito com halteres',t:'Intervalado',w:45,r:15,k:12,d:'Sequência de 6 exercícios com halteres leves: agachamento, remada, desenvolvimento, afundo, stiff e abdominal. 45 s cada, 15 s para trocar; faça 2 voltas.',q:'Cardio e força juntos, ótimo para treinar em casa.'}
};
function cardioFor(){const g=ST.prof.goal,i=selDay||0,ps=planState();if(ps&&!ps.future&&ps.ph.k==='def')return i%2?'liss':'hiit';return g==='def'?(i%2?'camin':'hiit'):g==='res'?(i%2?'liss':'hiit'):g==='for'?'camin':'liss'}
const cardioAdv=()=>{const ps=planState();if(ps&&!ps.future)return 'Plano, fase '+ps.ph.n+': '+ps.ph.cd;return ({def:'Para definição: 3 a 4 sessões por semana, combinando 2 HIIT com caminhadas ou cardio leve.',hip:'Para hipertrofia: 2 a 3 sessões de 20–30 min de cardio leve por semana, depois da musculação ou em dias separados.',for:'Para força: 2 sessões curtas de cardio leve por semana, longe dos treinos pesados de pernas.',res:'Para resistência: 3 a 4 sessões por semana, alternando HIIT e cardio contínuo.'})[ST.prof.goal]};
const cTotal=p=>{const c=CARD[p];return c.w?Math.round((c.k*c.w+(c.k-1)*c.r)/60):c.dur};
let CT={p:null,seq:[],i:0,left:0,end:0,run:false,done:false,id:0};
const ctSeq=p=>{if(p==='wu')return wuSeq();if(p==='cd')return cdSeq();if(String(p).startsWith('hw_'))return hwSeq(p.slice(3));const c=CARD[p];return c.w?Array.from({length:c.k*2-1},(_,i)=>i%2?{l:'Leve / pausa',s:c.r}:{l:'Forte!',s:c.w,h:1,n:i/2+1}):[{l:'Ritmo constante',s:c.dur*60,h:1}]};
function ensureAC(){try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}
function beep1(f){try{muDuck(800)}catch(e){}try{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f||660;g.gain.value=.15;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.2)}catch(e){}}
function ctStart(p){if(CT.p!==p||CT.done){clearInterval(CT.id);const s=ctSeq(p);CT={p,seq:s,i:0,left:s[0].s,end:0,run:false,done:false,id:0}}CT.run=true;CT.end=Date.now()+CT.left*1000;clearInterval(CT.id);CT.id=setInterval(ctTick,250);ctPaint()}
function ctPause(){if(!CT.run)return;CT.left=Math.max(0,Math.ceil((CT.end-Date.now())/1000));CT.run=false;clearInterval(CT.id);ctPaint()}
function ctReset(){clearInterval(CT.id);CT={p:null,seq:[],i:0,left:0,end:0,run:false,done:false,id:0};ctPaint()}
function ctTick(){const l=Math.ceil((CT.end-Date.now())/1000);CT.left=Math.max(0,l);
 if(l<=0){CT.i++;if(CT.i>=CT.seq.length){CT.run=false;CT.done=true;clearInterval(CT.id);beep();ctDone();return}CT.left=CT.seq[CT.i].s;CT.end=Date.now()+CT.left*1000;beep1(CT.seq[CT.i].h?880:520)}
 else if(l<=3&&CT.seq[CT.i].s>5&&l!==CT._b){CT._b=l;beep1(440)}ctPaint()}
function ctDone(){if(String(CT.p).startsWith('hw_')){const k=CT.p.slice(3),min=Math.max(1,hwMin(k)),now=Date.now();const ses={id:'s'+now,ts:now,date:today(),prog:'cardio',day:-1,dn:'HIIT · '+HW[k].n,min,ex:[],vol:0,cardio:{p:CT.p,min}};ST.ses.push(ses);saveSes(ses);toast('HIIT concluído e salvo: '+min+' min. Mandou bem!');ctPaint();return}
 if(!CARD[CT.p]){const dr=draft(ST.prof.prog,selDay===null?nextDay(ST.prof.prog):selDay);if(CT.p==='wu'){dr.pre=Object.assign({},dr.pre,{mob:1})}else{dr.pos=Object.assign({},dr.pos,{calma:1})}saveDrafts();toast(CT.p==='wu'?'Aquecimento concluído. Bom treino!':'Volta à calma concluída.');route(true);return}
 const min=cTotal(CT.p);if(location.hash.slice(1)==='cardio'){const m=$('#cmin2');if(m)m.value=min;const s=$('#cps');if(s)s.value=CT.p}else{const dr=draft(ST.prof.prog,selDay);dr.cardio={p:CT.p,min};saveDrafts();const m=$('[data-cmin]');if(m)m.value=min}
 toast('Cardio concluído! '+min+' min registrados no campo de minutos.');ctPaint()}
function ctPaint(){document.querySelectorAll('.ctw').forEach(w=>{const p=w.dataset.p,mine=CT.p===p,c=CARD[p];const ph=mine?CT.seq[CT.i]||CT.seq[CT.seq.length-1]:ctSeq(p)[0];
 const left=mine?CT.left:ph.s;w.querySelector('.ctt').textContent=mmss(left);
 w.querySelector('.ctl').textContent=mine&&CT.done?'Concluído!':mine?ph.l:(c?'Pronto para começar':'Primeira etapa: '+ph.l);
 w.querySelector('.ctr').textContent=!c?`Etapa ${mine?Math.min(CT.i+1,CT.seq.length):1} de ${ctSeq(p).length} · cerca de ${seqTotal(ctSeq(p))} min`:c.w?`Rodada ${mine&&ph.n?ph.n:mine?Math.ceil((CT.i+1)/2):1} de ${c.k}`:`${c.dur} min`;
 w.classList.toggle('hard',mine&&CT.run&&!!ph.h&&!!(c&&c.w));w.classList.toggle('guide',mine&&CT.run&&!c);w.classList.toggle('easy',mine&&CT.run&&!ph.h);
 const b=w.querySelector('[data-ct="go"]');b.textContent=mine&&CT.run?'Pausar':mine&&!CT.done&&CT.left?'Continuar':'Iniciar'})}
const ctBox=p=>`<div class="ctw" data-p="${p}"><div><div class="ctl">Pronto para começar</div><div class="ctt">0:00</div><div class="ctr small"></div></div><div class="row" style="margin-top:0"><button class="pri" data-ct="go">Iniciar</button><button class="sec" data-ct="reset">Zerar</button></div></div>`;
function cardioCard(dr){const cp=(dr.cardio&&CARD[dr.cardio.p])?dr.cardio.p:cardioFor(),c=CARD[cp];
 return `<article class="ex cardio"><div class="exh" style="grid-template-columns:1fr"><div><p class="kick" style="margin:0">Cardio de hoje · ${c.t}</p><h3>${c.n}</h3>
 <p class="meta">${c.w?`${c.k} × (${c.w} s forte / ${c.r} s leve)`:`${c.dur} min`} · cerca de ${cTotal(cp)} min</p><p class="how"><b>Como fazer:</b> ${c.d} ${c.q}</p>
 <div class="swap"><select data-cp aria-label="Escolher cardio">${Object.entries(CARD).map(([k,x])=>`<option value="${k}"${k===cp?' selected':''}>${x.n}</option>`).join('')}</select></div></div></div>
 ${ctBox(cp)}<label class="cml">Minutos feitos <input data-cmin inputmode="numeric" value="${esc(dr.cardio&&dr.cardio.min||'')}" placeholder="opcional"></label><p class="small">Deixe em branco se não fizer cardio hoje. ${cardioAdv()}</p></article>`}
let selCardio=null;
function vCardio(){if(!selCardio)selCardio=cardioFor();const c=CARD[selCardio];
 const wk=weekStart(today());const cs=ST.ses.filter(s=>s.cardio&&weekStart(s.date)===wk);const mins=cs.reduce((t,s)=>t+s.cardio.min,0);
 const recent=ST.ses.filter(s=>s.cardio).sort((a,b)=>b.ts-a.ts).slice(0,8);
 return `${banner('ban_cardio')}<h1 class="sh">Cardio</h1><p class="sub">${cardioAdv()} Escolha um protocolo, use o cronômetro com bipes e registre os minutos.</p>
 <section class="panel cbig"><div><p class="kick" style="margin:0">${c.t}</p><h2>${c.n}</h2><p>${c.d}</p><p class="small">${c.q}</p><button class="pri gphwb" data-ghw="${selCardio}">▶ Modo guiado em tela cheia</button></div>${ctBox(selCardio)}</section>
 <section class="panel"><h2>Registrar cardio</h2><form id="cform" class="row" style="margin-top:0"><select id="cps" aria-label="Tipo de cardio" class="sel">${Object.entries(CARD).map(([k,x])=>`<option value="${k}"${k===selCardio?' selected':''}>${x.n}</option>`).join('')}</select><input id="cmin2" class="inp" inputmode="numeric" placeholder="min" aria-label="Minutos"><button class="pri">Salvar cardio</button></form>
 <p style="margin:14px 0 4px"><b>${mins} min</b> nesta semana · referência de saúde: 150 min de atividade moderada por semana</p><div class="mtr"><i style="width:${Math.min(100,mins/1.5).toFixed(1)}%"></i></div>
 ${recent.length?`<table class="data" style="margin-top:12px"><tbody>${recent.map(s=>`<tr><td>${pdate(s.date).toLocaleDateString('pt-BR')}</td><td>${esc(CARD[s.cardio.p]?CARD[s.cardio.p].n:String(s.cardio.p).startsWith('hw_')&&HW[s.cardio.p.slice(3)]?'HIIT · '+HW[s.cardio.p.slice(3)].n:'Cardio')}</td><td class="n">${s.cardio.min} min</td></tr>`).join('')}</tbody></table>`:''}</section>
 ${hwPanel()}
 <h2 style="font-size:30px;margin:28px 0 12px">Protocolos de cardio</h2><div class="tech">${Object.entries(CARD).map(([k,x])=>`<article><p class="kick" style="margin:0">${x.t} · ~${cTotal(k)} min</p><h3>${x.n}</h3><p>${x.d}</p><p class="small" style="margin-top:6px">${x.q}</p><button class="sec" data-csel="${k}" style="margin-top:10px">Usar este</button></article>`).join('')}</div>`}

/* ---------- música ---------- */
const sp=q=>'https://open.spotify.com/search/'+encodeURIComponent(q),yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const MOODS=[
 ['Pesado e força','Rock e metal com guitarra alta para os clusters e as séries mais pesadas.','rock pesado treino academia','#d7263d'],
 ['Hipertrofia','Rap e trap para manter o ritmo entre as séries.','rap treino academia','#1f4fd1'],
 ['Funk na academia','Batida forte e animada, a cara das academias brasileiras.','funk academia treino','#f5c400'],
 ['Cardio contínuo','Eletrônica entre 120 e 130 BPM, ritmo bom para esteira e bike.','eletrônica 128 bpm treino cardio','#1f9d55'],
 ['HIIT e Tabata','Músicas com marcação 20/10 e batidas rápidas para os tiros.','tabata songs 20 10','#7a2fd1'],
 ['Alongamento e volta à calma','Lo-fi e acústico para baixar a frequência cardíaca depois do treino.','lofi relaxar alongamento','#62666d']];
const SONGS=[['Eye of the Tiger','Survivor'],['Till I Collapse','Eminem'],['Lose Yourself','Eminem'],['Remember the Name','Fort Minor'],['Stronger','Kanye West'],['Can\'t Be Touched','Roy Jones Jr.'],['Thunderstruck','AC/DC'],['Enter Sandman','Metallica'],['X Gon\' Give It to Ya','DMX'],['Believer','Imagine Dragons'],['Centuries','Fall Out Boy'],['Titanium','David Guetta e Sia'],['Levels','Avicii'],['Sail','AWOLNATION'],['Vida Loka, Parte II','Racionais MC\'s'],['Diário de um Detento','Racionais MC\'s']];
const plOk=()=>/^https:\/\/\S+$/.test(ST.prof.pl||'');
function vMusica(){return `<h1 class="sh">Música</h1><section class="panel"><h2>🎵 Tocar dentro do app</h2><p class="small">Use músicas do seu celular. O volume abaixa sozinho quando a voz do treino guiado fala ou o bipe toca, e volta logo depois.</p><button class="pri" data-mus>Abrir o player</button></section><p class="sub">Os botões abrem a busca no Spotify ou no YouTube, em outra aba. Deixe a música tocando lá e volte para registrar as séries.</p>
 ${plOk()?`<section class="panel"><h2>Sua playlist</h2><a class="pri lnkb" href="${esc(ST.prof.pl)}" target="_blank" rel="noopener">Abrir minha playlist</a></section>`:`<p class="small" style="margin-bottom:18px">Tem uma playlist favorita? Cole o link dela na aba Perfil e ela aparece aqui e no treino do dia.</p>`}
 <div class="tech">${MOODS.map(m=>`<article class="mood" style="--mc:${m[3]}"><h3>${m[0]}</h3><p>${m[1]}</p><div class="row"><a class="sec lnkb" href="${sp(m[2])}" target="_blank" rel="noopener">Spotify</a><a class="sec lnkb" href="${yt(m[2])}" target="_blank" rel="noopener">YouTube</a></div></article>`).join('')}</div>
 <section class="panel" style="margin-top:20px"><h2>Clássicos de academia</h2><table class="data"><tbody>${SONGS.map(s=>`<tr><td><b>${esc(s[0])}</b><br><span class="small">${esc(s[1])}</span></td><td class="n"><a href="${sp(s[0]+' '+s[1])}" target="_blank" rel="noopener">Spotify</a> · <a href="${yt(s[0]+' '+s[1])}" target="_blank" rel="noopener">YouTube</a></td></tr>`).join('')}</tbody></table></section>
 <section class="panel"><h2>Música e desempenho</h2><ul style="margin:0;padding-left:20px"><li>Músicas mais rápidas (120–140 BPM) ajudam a manter o ritmo no cardio.</li><li>Guarde as músicas que mais te animam para o exercício mais pesado do dia.</li><li>Volume moderado no fone: proteja sua audição.</li><li>Em levantamentos pesados, preste atenção no corpo antes da música.</li></ul></section>`}

/* ---------- dicas ---------- */
const TIPS=[
 ['Treino','Anote todas as séries. O que não é medido não progride: o app só consegue sugerir a próxima carga se você registrar.'],
 ['Treino','Suba a carga só quando a técnica estiver limpa do começo ao fim da faixa de repetições.'],
 ['Treino','Faça primeiro os exercícios compostos, enquanto você está descansado.'],
 ['Treino','Técnicas de intensidade são tempero: se estiver começando, use só na última série.'],
 ['Treino','Antes do primeiro exercício pesado, faça 2 ou 3 séries de aproximação com cargas leves.'],
 ['Alimentação','Para quem treina, uma faixa comum de proteína é 1,6 a 2,2 g por kg de peso por dia, dividida em 3 a 5 refeições.'],
 ['Alimentação','Uma refeição com carboidrato e proteína 1 a 3 horas antes do treino costuma dar mais energia.'],
 ['Alimentação','Beba água ao longo do dia e leve uma garrafa para o treino, principalmente no calor.'],
 ['Alimentação','Creatina é um dos suplementos mais estudados para força. Converse com um nutricionista antes de usar.'],
 ['Recuperação','Durma de 7 a 9 horas. É no descanso que o músculo se reconstrói.'],
 ['Recuperação','Dê cerca de 48 horas antes de treinar pesado o mesmo grupo muscular de novo.'],
 ['Recuperação','A cada 6 a 8 semanas, ou se o cansaço acumular, faça uma semana mais leve (deload).'],
 ['Recuperação','Dor muscular nos dias seguintes é normal. Dor aguda na articulação não é: pare e procure orientação.'],
 ['Segurança','No supino e no agachamento pesados, use as travas de segurança ou peça ajuda a alguém.'],
 ['Segurança','Prenda as anilhas com presilhas, principalmente em exercícios com barra inclinada ou em movimento.'],
 ['Segurança','Com lesão ou alguma condição de saúde, converse com um profissional antes de mudar o treino.'],
 ['Cardio','Cardio leve depois da musculação atrapalha menos a força do que antes dela.'],
 ['Cardio','Faça HIIT no máximo 2 a 3 vezes por semana, longe do treino pesado de pernas.'],
 ['Cardio','Zona 2 é o ritmo em que você ainda conversa em frases curtas. É o cardio que dá para fazer quase todo dia.'],
 ['Mentalidade','Constância vence intensidade: 3 treinos por semana durante um ano valem mais que 6 por semana durante um mês.'],
 ['Mentalidade','Compare-se com você da semana passada. A aba Evolução mostra isso.'],
 ['Mentalidade','Dia ruim? Faça só os dois primeiros exercícios. Treino curto é melhor que nenhum treino.']];
const tipToday=()=>{const d=new Date(),s=new Date(d.getFullYear(),0,0);return TIPS[Math.floor((d-s)/864e5)%TIPS.length]};
const EVID=[
 ['Pré-treino','Aqueça com movimento, não com alongamento parado','Alongamento estático como única forma de aquecimento reduz um pouco a força e a potência logo em seguida, sobretudo em alongamentos longos. Prefira aquecimento geral leve, mobilidade dinâmica e séries de aproximação.','Meta-análise, Scand J Med Sci Sports, 2013','https://pubmed.ncbi.nlm.nih.gov/22316148/'],
 ['Pré-treino','Cafeína: 3 a 6 mg por kg, cerca de 60 min antes','A ISSN considera essa faixa eficaz para força, resistência muscular e potência. Doses muito altas (9 mg/kg) aumentam efeitos colaterais sem ganho extra. Evite à noite: atrapalha o sono.','Posição da ISSN sobre cafeína, 2021','https://jissn.biomedcentral.com/articles/10.1186/s12970-020-00383-4'],
 ['Pré e pós','Proteína antes ou depois funciona','Treino e proteína se somam para estimular a construção muscular, seja a proteína antes ou depois. A recomendação geral é 20 a 40 g de boa qualidade (0,25 a 0,40 g/kg) a cada 3 ou 4 horas ao longo do dia.','Posição da ISSN sobre momento dos nutrientes, 2017','https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0189-4'],
 ['Dia todo','Proteína diária: 1,4 a 2,0 g/kg','Faixa suficiente para a maioria de quem treina ganhar ou manter músculo. Em déficit calórico (fase de definição), valores mais altos, de 2,3 a 3,1 g/kg, ajudam a preservar a massa magra.','Posição da ISSN sobre proteína, 2017','https://pubmed.ncbi.nlm.nih.gov/28642676/'],
 ['Pós-treino','Volta à calma: opcional','Uma volta à calma ativa ajuda coração e respiração a voltarem ao normal mais rápido, mas a maioria dos estudos não mostra menos dor muscular nem menos lesões. Faça se gostar.','Revisão de Van Hooren e Peake, Sports Medicine, 2018','https://link.springer.com/article/10.1007/s40279-018-0916-2'],
 ['Pós-treino','Banho de gelo logo após pode atrapalhar','Meta-análises indicam que a imersão em água fria logo depois da musculação pode reduzir os ganhos de força e de músculo. Se usar, deixe longe do treino de força.','Meta-análise, Eur J Sport Sci, 2024','https://pubmed.ncbi.nlm.nih.gov/35068365/'],
 ['Planejamento','Volume: cerca de 10 a 20 séries por grupo na semana','Mais séries semanais tendem a gerar mais músculo e força até certo ponto. Uma revisão sugere 12 a 20 séries por grupo como faixa ótima para homens treinados. O gráfico da Evolução usa essa referência.','Revisão sistemática, J Hum Kinet, 2022','https://pubmed.ncbi.nlm.nih.gov/35291645/']];
function vDicas(){const cats=[...new Set(TIPS.map(t=>t[0]))];const td=tipToday();
 return `<h1 class="sh">Dicas</h1><section class="panel tipd"><p class="kick" style="margin:0">Dica do dia · ${td[0]}</p><p style="font-size:20px;margin:6px 0 0;font-weight:600">${td[1]}</p></section>
 <h2 style="font-size:34px;margin:24px 0 6px">Pré e pós-treino: o que dizem os estudos</h2><p class="sub">Resumo das posições da International Society of Sports Nutrition (ISSN) e de revisões científicas. Isso já está no checklist da aba Hoje.</p>
 <div class="tech">${EVID.map(e=>`<article><p class="kick" style="margin:0">${e[0]}</p><h3>${e[1]}</h3><p>${e[2]}</p><p class="small" style="margin-top:6px">Fonte: <a href="${e[4]}" target="_blank" rel="noopener">${e[3]}</a></p></article>`).join('')}</div>
 <h2 style="font-size:34px;margin:32px 0 6px">Dicas por tema</h2>
 <div class="tech">${cats.map(c=>`<article><h3>${c}</h3><ul style="margin:6px 0 0;padding-left:20px">${TIPS.filter(t=>t[0]===c).map(t=>`<li style="margin-bottom:6px">${t[1]}</li>`).join('')}</ul></article>`).join('')}</div>
 <h2 style="font-size:34px;margin:32px 0 6px">Técnicas de intensidade</h2><p class="sub">Cada exercício dos programas tem uma técnica e uma velocidade de execução. Na aba Hoje você pode trocar a técnica de qualquer exercício.</p>
 <div class="tech">${Object.values(TECH).map(t=>`<article><h3><span class="tag" style="margin:0;font-size:18px;padding:2px 10px">${t.n}</span></h3><p style="margin-top:8px">${t.d}</p></article>`).join('')}
 <article><h3>Vel. C/E</h3><p>Velocidade concêntrica e excêntrica, em segundos. "1 por 3" é 1 s para subir (vencer a carga) e 3 s para descer (controlar a carga). "1 por 10" é uma excêntrica bem lenta.</p></article></div>
 <h2 style="font-size:30px;margin:28px 0 12px">Princípios de treino</h2><div class="tech">${TEC.filter(t=>!/^(Drop set|Rest-pause|Bi-set|Cadência)/.test(t[0])).map(t=>`<article><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('')}</div>`}

/* ---------- plano 12 semanas (força e definição) ---------- */
const PH=[
 {k:'base',n:'Base',w:[1,4],c:'#1f4fd1',t:'Construir volume e acertar a técnica.',tr:['Faixas de repetição do programa (8–12 na maioria dos exercícios).','Registre tudo: estas semanas definem as cargas de referência.','Técnicas de intensidade só na última série.'],cd:'2 sessões de cardio leve (20–30 min) por semana.',nu:'Calorias de manutenção. Proteína de 1,6 a 2,0 g/kg por dia.',pr:[1.6,2.0]},
 {k:'forca',n:'Força',w:[5,8],c:'#d7263d',t:'Subir as cargas dos exercícios principais.',tr:['Nos compostos, faixas mais baixas (3–6 reps) e descanso maior.','Acessórios continuam na faixa normal.','Meta: bater recordes de 1RM estimado no supino, agachamento, terra, desenvolvimento e remada.'],cd:'2 sessões curtas de cardio leve, longe do treino de pernas.',nu:'Calorias de manutenção ou leve superávit. Proteína de 1,6 a 2,0 g/kg.',pr:[1.6,2.0]},
 {k:'def',n:'Definição',w:[9,11],c:'#f5c400',t:'Perder gordura mantendo a força conquistada.',tr:['Mantenha cargas pesadas nos compostos (5–8 reps): é o sinal para o corpo manter o músculo.','Acessórios com técnicas e descanso mais curto.','Se a força cair muito, reduza o cardio, não o treino.'],cd:'3 a 4 sessões: 2 HIIT + 1 ou 2 contínuas leves.',nu:'Déficit moderado (cerca de 300 a 500 kcal por dia) e proteína mais alta, de 2,0 a 2,6 g/kg.',pr:[2.0,2.6]},
 {k:'deload',n:'Deload',w:[12,12],c:'#1f9d55',t:'Recuperar para começar o próximo ciclo mais forte.',tr:['Cerca de 60% das séries de sempre.','Cargas em torno de 90% e longe da falha, sem técnicas de intensidade.','Ao fim da semana, o plano recomeça com cargas novas.'],cd:'Cardio leve livre.',nu:'Calorias de manutenção.',pr:[1.6,2.0]}];
function planState(){const p=ST.prof.plan;if(!p||!p.start)return null;const d=Math.floor((pdate(today())-pdate(p.start))/864e5);if(d<0)return {week:0,cyc:1,wk:0,ph:PH[0],start:p.start,future:1};const week=Math.floor(d/7)+1,cyc=Math.ceil(week/12),wk=((week-1)%12)+1;return {week,cyc,wk,ph:PH.find(x=>wk>=x.w[0]&&wk<=x.w[1]),start:p.start}}
const lastBw=()=>{const b=[...(ST.prof.bw||[])].sort((a,c)=>a.d<c.d?1:-1)[0];return b?b.kg:null};
const gramas=(a,b)=>{const w=lastBw();return w?`${Math.round(w*a)}–${Math.round(w*b)} g por dia para ${fmt(w)} kg`:'registre seu peso no Perfil ou na Evolução para calcular em gramas'};
function vPlano(){const ps=planState();
 const phCards=PH.map(h=>`<article class="phc" style="--pc:${h.c}"><p class="kick" style="margin:0">Semanas ${h.w[0]===h.w[1]?h.w[0]:h.w[0]+' a '+h.w[1]}</p><h3>${h.n}</h3><p>${h.t}</p><ul>${h.tr.map(x=>`<li>${x}</li>`).join('')}</ul><p class="small"><b>Cardio:</b> ${h.cd}</p><p class="small"><b>Alimentação:</b> ${h.nu}</p></article>`).join('');
 if(!ps)return `<h1 class="sh">Plano Força e Definição</h1><p class="sub">Um ciclo de 12 semanas que funciona com qualquer programa: 4 semanas de base, 4 de força, 3 de definição e 1 de deload. O app ajusta repetições, descanso, técnicas e cardio conforme a fase, e mostra sempre onde você está.</p>
 <section class="panel"><h2>Começar o plano</h2><form id="planf" class="row" style="margin-top:0"><label class="small" for="pstart">Data de início</label><input type="date" id="pstart" class="inp" style="width:auto" value="${weekStart(today())}"><button class="pri">Começar plano de 12 semanas</button></form></section><div class="tech">${phCards}</div>`;
 const P=PR[ST.prof.prog],wkS=weekStart(today()),done=ST.ses.filter(s=>s.prog!=='cardio'&&weekStart(s.date)===wkS).length,meta=P.days.length;
 const seg=Array.from({length:12},(_,i)=>{const h=PH.find(x=>i+1>=x.w[0]&&i+1<=x.w[1]);return `<i style="background:${h.c};opacity:${i+1<ps.wk?1:i+1===ps.wk?1:.25}"${i+1===ps.wk?' class="now"':''}></i>`}).join('');
 return `<h1 class="sh">Plano Força e Definição</h1>
 <section class="panel plh" style="--pc:${ps.ph.c}"><p class="kick" style="margin:0">${ps.future?'Começa em '+pdate(ps.start).toLocaleDateString('pt-BR'):`Ciclo ${ps.cyc} · semana ${ps.wk} de 12`}</p><h2 style="font-size:clamp(34px,5vw,48px)">Fase ${ps.ph.n}</h2><p style="font-size:18px;margin:4px 0 12px">${ps.ph.t}</p>
 <div class="segs" aria-label="Semana ${ps.wk} de 12">${seg}</div><div class="segl">${PH.map(h=>`<span style="flex:${h.w[1]-h.w[0]+1}">${h.n}</span>`).join('')}</div>
 <p style="margin:14px 0 0"><b>Esta semana:</b> ${done} de ${meta} treinos feitos${done>=meta?' — meta cumprida!':''}.</p></section>
 <section class="panel"><h2>O que fazer agora</h2><ul style="margin:0;padding-left:20px">${ps.ph.tr.map(x=>`<li>${x}</li>`).join('')}<li><b>Cardio:</b> ${ps.ph.cd}</li><li><b>Alimentação:</b> ${ps.ph.nu} Proteína: ${gramas(...ps.ph.pr)}.</li></ul></section>
 <div class="tech">${phCards}</div>
 <section class="panel" style="margin-top:18px"><h2>Ajustes</h2><form id="planf" class="row" style="margin-top:0"><label class="small" for="pstart">Data de início</label><input type="date" id="pstart" class="inp" style="width:auto" value="${esc(ps.start)}"><button class="sec">Salvar data</button><button type="button" class="mini" id="planoff">Encerrar plano</button></form></section>`}
function whereStrip(){const ws=ST.ses.filter(s=>s.prog!=='cardio'&&s.ex.length).sort((a,b)=>b.ts-a.ts);const last=ws[0],ps=planState(),P=PR[ST.prof.prog],nx=P.days[nextDay(ST.prof.prog)].n;
 let days=last?Math.round((pdate(today())-pdate(last.date))/864e5):null;
 const msg=!last?'Primeiro treino! Comece leve e anote todas as cargas.':days>=10?`Você parou há ${days} dias. Volte com cerca de 10% menos carga no primeiro treino e suba de novo na sessão seguinte.`:days===0?'Treino de hoje já registrado. Descanse e se alimente bem.':`Último treino: ${esc(last.dn)}, ${days===1?'ontem':'há '+days+' dias'}.`;
 return `<section class="where"${ps?` style="--pc:${ps.ph.c}"`:''}><div><p class="kick" style="margin:0">${ps?`Plano · semana ${ps.wk} de 12 · fase ${ps.ph.n}`:'Onde você parou'}</p><p class="wm">${msg} <b>Próximo: ${esc(nx)}.</b></p></div>${ps?`<a class="sec lnkb" href="#plano">Ver plano</a>`:`<a class="sec lnkb" href="#plano">Plano 12 semanas</a>`}</section>`}

/* ---------- pré e pós-treino ---------- */
const MOB={geral:[['Cardio leve (bike, esteira ou polichinelo)',180],['Círculos de braços',30],['Rotação de quadril',30]],
 Costas:[['Gato-camelo',40],['Rotação torácica de joelhos',40],['Pendurar na barra ou alongar dorsal na porta',30],['Abertura de braços com elástico ou toalha',30]],
 Peito:[['Deslocamento de ombros com bastão ou toalha',40],['Flexão de braço lenta',30],['Rotação externa com halter leve',40]],
 Ombros:[['Deslocamento de ombros com bastão ou toalha',40],['Rotação externa com halter leve',40],['Elevação em Y sem peso',30]],
 Pernas:[['Agachamento com o peso do corpo',40],['Afundo com rotação do tronco',40],['Balanço de perna para frente e para o lado',40]],
 Posterior:[['Bom dia sem peso',30],['Ponte de glúteo',30],['Balanço de perna para frente',40]],
 Glúteos:[['Ponte de glúteo',30],['Abdução em pé (balanço lateral)',30]],
 Bíceps:[['Rotação de punhos',20]],Tríceps:[['Flexão de braço lenta',30]],Antebraço:[['Rotação de punhos',20]],Panturrilha:[['Elevação de panturrilha sem peso',30]],Abdômen:[['Prancha',30]]};
const STR={Costas:['Alongamento de dorsal na porta',30],Peito:['Alongamento de peitoral na parede',30],Ombros:['Alongamento de ombro cruzando o braço',30],Pernas:['Alongamento de quadríceps em pé',30],Posterior:['Alongamento de posterior sentado',30],Glúteos:['Alongamento de glúteo (figura 4)',30],Panturrilha:['Alongamento de panturrilha na parede',30],Bíceps:['Alongamento de bíceps na parede',20],Tríceps:['Alongamento de tríceps atrás da cabeça',20]};
const dayGroups=()=>{const pk=ST.prof.prog;return [...new Set(getDay(pk,selDay===null?nextDay(pk):selDay).ex.map(e=>EX[e[0]].g))]};
function wuSeq(){const seen=new Set(),out=[];for(const it of [...MOB.geral,...dayGroups().flatMap(g=>MOB[g]||[])])if(!seen.has(it[0])){seen.add(it[0]);out.push({l:it[0],s:it[1],h:1})}return out}
function cdSeq(){const out=[{l:'Caminhada ou bike bem leve',s:300,h:1}];for(const g of dayGroups())if(STR[g])out.push({l:STR[g][0],s:STR[g][1],h:1});out.push({l:'Respiração lenta e profunda',s:60,h:1});return out}
const seqTotal=q=>Math.round(q.reduce((t,x)=>t+x.s,0)/60);
const PRE=[['ref','Refeição com carboidrato e proteína 1 a 3 h antes'],['agua','Água: comece o treino hidratado'],['caf','Cafeína (opcional): 3 a 6 mg/kg cerca de 60 min antes'],['mob','Aquecimento geral e mobilidade dinâmica (sem alongamento estático longo)'],['aprox','Séries de aproximação no primeiro exercício pesado']];
const POS=[['prot','Proteína: 20 a 40 g de boa qualidade até cerca de 2 h depois'],['carb','Carboidrato na refeição pós-treino para repor energia'],['agua2','Reidratar: água ao longo das próximas horas'],['calma','Volta à calma de 5 a 10 min (opcional)'],['gelo','Evitar banho de gelo logo após (pode reduzir ganhos de força e músculo)'],['sono','Dormir de 7 a 9 horas esta noite']];
const readyScore=r=>r?Math.round(((r.s-1)+(r.e-1)+(5-r.d))/12*100):null;
function readyMsg(sc){return sc===null?'Responda as três perguntas para ver sua prontidão.':sc>=70?'Dia bom: siga o plano e tente bater recordes.':sc>=45?'Dia normal: siga o plano. Se sentir as cargas pesadas, dispense as técnicas extras.':'Dia de recuperação: reduza uma série por exercício e pare com 2 a 3 repetições na reserva.'}
function prePanel(dr){const r=dr.ready||{},sc=readyScore(dr.ready&&r.s&&r.e&&r.d?r:null),w=lastBw(),wq=wuSeq();
 const row=(k,lab,lo,hi)=>`<div class="rdr"><span>${lab}</span><div class="rdb" role="group" aria-label="${lab}">${[1,2,3,4,5].map(v=>`<button class="rb" data-rd="${k}:${v}" aria-pressed="${r[k]===v}">${v}</button>`).join('')}</div><span class="small">${lo} → ${hi}</span></div>`;
 const chk=(arr,st,grp)=>arr.map(([k,t])=>`<button class="ck" data-ck="${grp}:${k}" aria-pressed="${!!(st&&st[k])}"><span class="bx">✓</span>${t}${k==='caf'&&w?` <span class="small">(${Math.round(w*3)}–${Math.round(w*6)} mg para ${fmt(w)} kg; comece pelo menor, evite à noite)</span>`:''}${k==='prot'&&w?` <span class="small">(${Math.round(w*.25)}–${Math.round(w*.4)} g para ${fmt(w)} kg)</span>`:''}</button>`).join('');
 return `<details class="pp"><summary><b>Pré-treino</b> <span class="small">prontidão, checklist e aquecimento guiado de ~${seqTotal(wq)} min</span></summary>
 <div class="ppg"><div><h4>Como você está hoje?</h4>${row('s','Sono','ruim','ótimo')}${row('e','Energia','baixa','alta')}${row('d','Dor ou cansaço','nenhum','muito')}
 <div class="rds">${sc===null?'':`<b class="rdn">${sc}</b>`}<p>${readyMsg(sc)}</p>${sc!==null&&sc<45&&!dr.light?'<button class="sec" id="light">Aplicar dia de recuperação</button>':''}${dr.light?'<p class="small">Dia de recuperação aplicado: uma série a menos por exercício.</p>':''}</div></div>
 <div><h4>Checklist</h4>${chk(PRE,dr.pre,'pre')}</div></div>
 <h4 style="margin-top:14px">Aquecimento guiado para este treino</h4><ol class="small seql">${wq.map(x=>`<li>${x.l} · ${x.s<60?x.s+' s':Math.round(x.s/60)+' min'}</li>`).join('')}</ol>${ctBox('wu')}</details>`}
function posPanel(dr){const cq=cdSeq();return `<details class="pp"><summary><b>Pós-treino</b> <span class="small">recuperação, alimentação e esforço do treino</span></summary>
 <div class="ppg"><div><h4>Checklist</h4>${POS.map(([k,t])=>`<button class="ck" data-ck="pos:${k}" aria-pressed="${!!(dr.pos&&dr.pos[k])}"><span class="bx">✓</span>${t}${k==='prot'&&lastBw()?` <span class="small">(${Math.round(lastBw()*.25)}–${Math.round(lastBw()*.4)} g para você)</span>`:''}</button>`).join('')}</div>
 <div><h4>Esforço do treino (0 a 10)</h4><div class="rdb wrap" role="group" aria-label="Esforço percebido">${Array.from({length:11},(_,v)=>`<button class="rb" data-rpe="${v}" aria-pressed="${dr.rpe===v}">${v}</button>`).join('')}</div><p class="small">0 = nada, 5 = puxado, 10 = máximo. Fica salvo com o treino e aparece na Evolução.</p>
 <h4 style="margin-top:12px">Volta à calma guiada (~${seqTotal(cq)} min)</h4><p class="small">Opcional: ajuda a baixar os batimentos e relaxar. Alongamento estático depois do treino melhora a flexibilidade com o tempo, mas não acelera a recuperação muscular.</p>${ctBox('cd')}</div></div></details>`}

/* ---------- gráficos ---------- */
function plot(s,pts,o){o=o||{};const W=s.clientWidth,H=s.clientHeight;if(!W)return;if(!pts.length||(o.bars&&pts.every(p=>!p.v))){s.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" font-size="14" fill="var(--mute)">${o.empty||'Sem dados ainda'}</text>`;return}
 const pl=46,pr=14,pt=18,pb=28,vs=pts.map(p=>p.v);let lo=Math.min(...vs),hi=Math.max(...vs);
 if(o.lo!==undefined){lo=o.lo;hi=o.hi}else if(o.bars){lo=Math.min(0,lo);hi=Math.max(0,hi)}else{const pad=(hi-lo)*.15||Math.abs(hi)*.1||1;lo-=pad;hi+=pad*.6}
 const n=pts.length,iw=W-pl-pr,X=i=>o.bars?pl+(i+.5)*iw/n:(n===1?pl+iw/2:pl+i*iw/(n-1)),Y=v=>pt+(H-pt-pb)*(1-(v-lo)/((hi-lo)||1));
 let g='';for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3;g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--mute)">${fmt(v,(hi-lo)<6?1:0)}${o.u||''}</text>`}
 const step=Math.max(1,Math.ceil(n/(W<520?4:8)));pts.forEach((p,i)=>{if(i%step===0||i===n-1)g+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle" font-size="11" fill="var(--mute)">${esc(p.l)}</text>`});
 if(o.bars){const bw=Math.max(4,Math.min(36,iw/n*.62));g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)"/>`;
  g+=pts.map((p,i)=>`<rect x="${X(i)-bw/2}" y="${Math.min(Y(p.v),Y(0))}" width="${bw}" height="${Math.max(1,Math.abs(Y(p.v)-Y(0)))}" rx="3" fill="${o.signed?(p.v>=0?'var(--blue)':'var(--red)'):(o.c||'var(--red)')}"><title>${esc(p.l)}: ${fmt(p.v,1)}${o.u||''}</title></rect>`).join('')}
 else{g+=`<polyline fill="none" stroke="${o.c||'var(--red)'}" stroke-width="3" stroke-linejoin="round" points="${pts.map((p,i)=>X(i)+','+Y(p.v)).join(' ')}"/>`+pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="4" fill="var(--card)" stroke="${o.c||'var(--red)'}" stroke-width="2.5"><title>${esc(p.l)}: ${fmt(p.v,1)}${o.u||''}</title></circle>`).join('')}
 const lp=pts[n-1];g+=`<text x="${Math.min(X(n-1),W-pr-2)}" y="${Math.max(12,Y(lp.v)-9)}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">${fmt(lp.v,1)}${o.u||''}</text>`;s.innerHTML=g}
const BIG=['agach','supino','terra','desenv','remada'];
const dl=d=>d.slice(8)+'/'+d.slice(5,7);
const CHD={
 forca:()=>{const ws=[...new Set(ST.ses.filter(s=>s.ex.length).map(s=>weekStart(s.date)))].sort();const best={};const out=[];for(const w of ws){for(const s of ST.ses)if(weekStart(s.date)===w)for(const e of s.ex)if(BIG.includes(e.id)){const v=Math.max(...e.s.map(q=>e1(q[0],q[1])));if(!best[e.id]||v>best[e.id])best[e.id]=v}const t=Object.values(best).reduce((a,b)=>a+b,0);if(t)out.push({l:dl(w),v:t})}return [out.slice(-16),{u:' kg',empty:'Faça os exercícios principais para ver o índice'}]},
 perf:()=>[ST.ses.filter(s=>s.perf&&typeof s.perf.dv==='number').sort((a,b)=>a.ts-b.ts).slice(-14).map(s=>({l:dl(s.date),v:s.perf.dv})),{bars:1,signed:1,u:'%',empty:'Repita um treino para comparar o desempenho'}],
 rpe:()=>[ST.ses.filter(s=>typeof s.rpe==='number').sort((a,b)=>a.ts-b.ts).slice(-16).map(s=>({l:dl(s.date),v:s.rpe})),{c:'var(--blue)',lo:0,hi:10,empty:'Avalie o esforço no pós-treino para ver o gráfico'}],
 peso:()=>[[...(ST.prof.bw||[])].sort((a,b)=>a.d<b.d?-1:1).slice(-20).map(b=>({l:dl(b.d),v:b.kg})),{c:'var(--blue)',u:' kg',empty:'Registre o peso corporal abaixo'}],
 cardio:()=>{const d=pdate(weekStart(today()));const out=[];for(let i=7;i>=0;i--){const x=new Date(d);x.setDate(d.getDate()-7*i);const w=ymd(x);out.push({l:dl(w),v:ST.ses.filter(s=>s.cardio&&weekStart(s.date)===w).reduce((t,s)=>t+s.cardio.min,0)})}return [out,{bars:1,c:'#1f9d55',u:' min',empty:'Nenhum cardio registrado nas últimas 8 semanas'}]}};
function drawCharts(){document.querySelectorAll('svg[data-chart]').forEach(s=>{const k=s.dataset.chart;if(k==='e1rm'){drawChart();return}const [pts,o]=CHD[k]();plot(s,pts,o)})}
const fig=(k,lab)=>`<div class="fig" style="min-height:240px"><svg data-chart="${k}" role="img" aria-label="${lab}"></svg></div>`;
function calHeat(){const end=pdate(weekStart(today()));const start=new Date(end);start.setDate(end.getDate()-7*15);const map={};for(const s of ST.ses){const k=s.date;map[k]=map[k]||{v:0,c:0};map[k].v+=s.vol;if(s.cardio)map[k].c+=s.cardio.min}
 const mx=Math.max(1,...Object.values(map).map(x=>x.v));let cols='';
 for(let w=0;w<16;w++){let c='';for(let d=0;d<7;d++){const x=new Date(start);x.setDate(start.getDate()+w*7+d);const k=ymd(x),m=map[k],fut=k>today();
  const st=m?(m.v?`background:color-mix(in srgb,var(--red) ${Math.round(35+65*m.v/mx)}%,var(--soft))`:'background:#1f9d55'):'';c+=`<i title="${x.toLocaleDateString('pt-BR')}${m?(m.v?' · '+fmt(m.v,0)+' kg':'')+(m.c?' · cardio '+m.c+' min':''):''}" style="${st}${fut?';opacity:.3':''}"></i>`}
  cols+=`<div>${c}</div>`}
 return `<div class="heat">${cols}</div><p class="small">Cada quadrado é um dia (16 semanas). Vermelho = musculação (mais forte = mais volume); verde = só cardio.</p>`}
function groupSets(){const wk=weekStart(today()),cnt={};for(const s of ST.ses)if(weekStart(s.date)===wk)for(const e of s.ex){const g=EX[e.id]?EX[e.id].g:'';if(g)cnt[g]=(cnt[g]||0)+e.s.length}
 const gs=GROUPS.slice(1);return gs.map(g=>{const v=cnt[g]||0,st=v<10?'abaixo':v<=20?'na faixa':'acima';return `<div class="gs"><span>${g}</span><div class="gt"><b style="left:40%;width:40%"></b><i style="width:${Math.min(100,v/25*100)}%" class="${v<10?'lo':v<=20?'ok':'hi'}"></i></div><span>${v} <small>${st}</small></span></div>`}).join('')+`<p class="small">Faixa destacada: 10 a 20 séries por grupo na semana, a faixa que os estudos de volume mais associam a ganho de músculo. Só contam séries registradas.</p>`}

/* ---------- resumo do treino ---------- */
function summary(ses,prev,prs){const rows=ses.ex.map(e=>{const p=prev&&prev.ex.find(x=>x.id===e.id&&!!x.cl===!!e.cl);const v=e.s.reduce((t,q)=>t+q[0]*q[1],0),b=Math.max(...e.s.map(q=>e1(q[0],q[1])));
  if(!p)return `<tr><td>${esc(EX[e.id].n)}</td><td class="n">${fmt(v,0)} kg</td><td class="n small">primeira vez</td></tr>`;const pv=p.s.reduce((t,q)=>t+q[0]*q[1],0),pb=Math.max(...p.s.map(q=>e1(q[0],q[1])));const d=pb?((b-pb)/pb*100):0;
  return `<tr><td>${esc(EX[e.id].n)}</td><td class="n">${fmt(v,0)} kg</td><td class="n ${d>0.5?'up':d<-0.5?'dn':''}">${d>0.5?'▲':d<-0.5?'▼':'='} ${fmt(Math.abs(d),1)}%</td></tr>`}).join('');
 const dv=ses.perf&&typeof ses.perf.dv==='number'?ses.perf.dv:null;
 const verdict=dv===null?'Primeiro registro deste treino: ele vira a sua referência.':dv>=3?'Desempenho acima do último: você está progredindo.':dv>-3?'Desempenho estável: mantenha e busque +1 repetição na próxima.':'Desempenho abaixo do último. Confira sono, alimentação e prontidão; um dia ruim é normal.';
 const nwA=achCheck();$('#mbody').innerHTML=`${achHTML(nwA)}<p class="kick" style="margin-top:4px">${esc(ses.dn)}</p><h2 style="font-size:40px">Treino concluído!</h2>
 <div class="tiles" style="margin-top:14px"><div class="tile">Volume<b>${fmt(ses.vol,0)}</b><span class="small">kg</span></div><div class="tile">Séries<b>${ses.ex.reduce((t,e)=>t+e.s.length,0)}</b></div><div class="tile">Duração<b>${ses.min||'—'}</b><span class="small">min</span></div><div class="tile">Calorias<b>~${ses.kcal||kcalOf(ses.min,5)}</b><span class="small">kcal</span></div><div class="tile">Desempenho<b class="${dv>0?'up':dv<0?'dn':''}">${dv===null?'—':(dv>0?'+':'')+fmt(dv,1)+'%'}</b><span class="small">volume vs. último</span></div></div>
 <p style="font-weight:600">${verdict}</p>${fatHTML(ses.fat)}${prs.length?`<p class="tag" style="font-size:15px;padding:6px 10px;margin:0 0 10px">Recorde em: ${prs.map(esc).join(', ')}</p>`:''}
 ${ses.ex.length?`<table class="data"><thead><tr><th>Exercício</th><th class="n">Volume</th><th class="n">Força est.</th></tr></thead><tbody>${rows}</tbody></table>`:''}
 <div class="row"><button class="pri" data-share="${esc(ses.id)}">📤 Compartilhar</button><a class="sec lnkb" href="#evolucao" id="toevo">Ver gráficos</a><button class="sec" id="mclose2">Fechar</button></div>`;
 $('#modal').hidden=false}

/* ---------- melhores exercícios por músculo ---------- */
const BEST=[
 ['Costas','Trapézio superior','Pescoço e topo dos ombros',[['encolh','Permite a maior carga de todos os encolhimentos, com movimento simples.'],['encolhh','Halteres ao lado do corpo deixam subir mais alto, sem a barra no caminho.'],['encolhtras','Barra atrás do corpo muda o ângulo e ajuda quem sente pouco o trapézio na frente.'],['rackpull','O trapézio segura cargas muito altas no topo do movimento.'],['fazendeiro','Tensão longa e pesada: trapézio, pegada e core juntos.']],'Segure 1 a 2 s no topo e não gire os ombros. Pense em levar os ombros às orelhas.'],
 ['Costas','Trapézio médio e inferior','Entre as escápulas e abaixo delas',[['yraise','Um dos melhores para o trapézio inferior, que quase nunca é treinado.'],['cruzinc','Peito apoiado no banco isola as costas altas sem roubar com o quadril.'],['pendlay','Remada explosiva com tronco paralelo ao chão: muito trabalho para o meio das costas.'],['remapoiada','Remada sem carga na lombar: dá para focar em juntar as escápulas.'],['cruzinv','Clássico para costas altas e deltoide posterior.']],'Escápulas para trás e para baixo, sem encolher. Cargas moderadas e pausa no fim.'],
 ['Costas','Dorsais (largura)','O "V" das costas',[['barralarga','Referência para largura: o corpo inteiro como carga.'],['barrafixa','Pegada média, a mais versátil para progredir.'],['pullover','Alonga o grande dorsal com carga, coisa que poucas remadas fazem.'],['remadaun','Puxada em direção ao quadril com grande amplitude.'],['meadows','Ângulo único que estica e contrai bem o dorsal.']],'Puxe com os cotovelos, não com as mãos. Alongue bem em cima e embaixo.'],
 ['Costas','Costas (espessura)','Romboides, trapézio médio e dorsais',[['remada','Base da espessura: carga alta e movimento completo.'],['pendlay','Cada repetição parte do chão: potência e espessura.'],['cavalinho','Pegada fechada e estável: dá para usar muito peso com segurança.'],['yates','Tronco mais alto permite sobrecarga maior.'],['kroc','Séries longas e pesadas: costas e pegada.']],'Mantenha a coluna neutra e não deixe o tronco subir a cada repetição.'],
 ['Costas','Lombar e eretores','Base de toda a força',[['terra','O exercício mais completo para a cadeia posterior.'],['rackpull','Sobrecarga no topo do terra, com menos amplitude.'],['bomdia','Fortalece os eretores em posição alongada.'],['stiff','Lombar trabalhando em isometria enquanto o quadril se move.']],'Coluna neutra sempre. Lombar forte é lombar que não se mexe.'],
 ['Peito','Peitoral superior','Parte de cima do peito, perto da clavícula',[['supinch','Banco a 30° e amplitude livre: o preferido para o peito superior.'],['supinc','Versão com barra, mais carga.'],['crucinc','Alongamento com carga na parte alta do peito.'],['landmine','Empurrar em diagonal, amigável para ombros.']],'30° de inclinação basta: mais que isso vira exercício de ombro.'],
 ['Peito','Peitoral médio e inferior','Massa principal do peito',[['supino','O rei dos exercícios de peito: força e massa.'],['supinoh','Mais amplitude e trabalho de cada lado separado.'],['supinopausa','A pausa tira o impulso e cria força na parte mais difícil.'],['supdec','Ênfase na porção inferior do peito.'],['crucifixo','Isola o peitoral com bom alongamento.']],'Escápulas presas no banco e cotovelos a cerca de 45°.'],
 ['Ombros','Deltoide anterior','Frente do ombro',[['desenv','Força total de ombros em pé.'],['desenvh','Mais amplitude e equilíbrio entre os lados.'],['arnold','A rotação aumenta o tempo de trabalho da parte da frente.'],['landmine','Ótimo para quem sente dor no desenvolvimento tradicional.']],'Os supinos já treinam bastante o deltoide anterior: não exagere no volume extra.'],
 ['Ombros','Deltoide lateral','Largura dos ombros',[['lateral','O principal para ombros largos. Aguenta muito volume.'],['lateralun','Inclinado, dá tensão desde o começo do movimento.'],['remalta','Carga maior para o deltoide lateral e o trapézio.'],['remaltah','Versão com halteres, mais livre para os ombros.']],'Afaste os halteres do corpo em vez de subir. Repetições altas (12–20) funcionam muito bem.'],
 ['Ombros','Deltoide posterior','Parte de trás do ombro',[['cruzinc','Peito apoiado: isolamento total do posterior.'],['cruzinv','Clássico, sem banco.'],['yraise','Posterior e trapézio inferior juntos.'],['remapoiada','Com cotovelos abertos, vira um ótimo exercício de posterior.']],'Carga leve, pense em afastar os braços, não em juntar as escápulas.'],
 ['Braços','Bíceps','Frente do braço',[['roscainc','Braço atrás do tronco estica a cabeça longa: estímulo forte de crescimento.'],['rosca','Permite a maior carga para o bíceps.'],['spider','Tensão máxima na contração, ótimo para o pico.'],['roscaconc','Isolamento total, sem como roubar.'],['chinup','Barra supinada: bíceps e costas com carga alta.']],'Cotovelos parados e descida controlada. Combine um exercício com braço atrás do corpo e um com braço à frente.'],
 ['Braços','Braquial e antebraço','Espessura do braço e antebraço',[['martelo','Braquial e braquiorradial: braço mais grosso visto de frente.'],['roscainv','Pegada pronada que acerta o braquiorradial.'],['zottman','Subida supinada e descida pronada: bíceps e antebraço no mesmo exercício.'],['punho','Isola os flexores do antebraço.'],['fazendeiro','Pegada pesada por tempo longo.']],'Antebraço responde bem a repetições altas e treino frequente.'],
 ['Braços','Tríceps (cabeça longa)','Maior parte do tríceps',[['frances','Braço acima da cabeça alonga a cabeça longa: um dos melhores para crescer.'],['francesb','Mais carga que a versão com halter.'],['testa','Clássico com bom alongamento.'],['testah','Mais amigável para os cotovelos.']],'O tríceps é cerca de dois terços do braço: dê atenção a ele.'],
 ['Braços','Tríceps (cabeças lateral e medial)','Ferradura do tríceps',[['supfech','Permite cargas altas no tríceps.'],['jmpress','Híbrido de supino e testa, muito usado por levantadores.'],['coice','Contração máxima com o braço atrás.'],['floorb','Força de travamento dos cotovelos.']],'Combine um exercício pesado com um de contração máxima.'],
 ['Pernas','Quadríceps','Frente da coxa',[['agach','O principal exercício de pernas. Força e massa.'],['agachfront','Tronco vertical joga mais trabalho para o quadríceps.'],['bulgaro','Unilateral com grande amplitude: muito estímulo com menos carga.'],['agachpausa','Força no fundo do agachamento.'],['passada','Volume e condicionamento.']],'Profundidade importa: desça até onde mantiver a técnica.'],
 ['Pernas','Posteriores de coxa','Parte de trás da coxa',[['stiff','Alongamento com carga, ótimo para os posteriores.'],['stiffh','Versão com halteres, mais livre.'],['bomdia','Posteriores e eretores em posição alongada.'],['stiffun','Corrige diferenças entre as pernas.']],'Quadril para trás com joelhos quase estendidos. Descida lenta (3–4 s).'],
 ['Pernas','Glúteos','Glúteo máximo e médio',[['pelvica','O exercício com maior contração do glúteo.'],['bulgaro','Glúteo em alongamento com carga, sobretudo com o tronco inclinado à frente.'],['afundorev','Passo para trás enfatiza o glúteo.'],['terrasumo','Base larga recruta glúteos e adutores.'],['pelvicaun','Corrige diferenças entre os lados.']],'Combine um exercício de contração (elevação pélvica) com um de alongamento (búlgaro, stiff).'],
 ['Pernas','Adutores','Parte interna da coxa',[['sumo','Base larga com halter: adutores e glúteos.'],['terrasumo','Versão pesada com barra.'],['bulgaro','Os adutores estabilizam e trabalham bastante.']],'Adutores fortes protegem o quadril e ajudam no agachamento.'],
 ['Pernas','Panturrilhas','Gastrocnêmio e sóleo',[['pantub','Carga alta com a barra.'],['pantuun','Uma perna por vez com amplitude total.'],['pantusent','Joelho dobrado foca no sóleo, que dá volume por baixo.'],['pantu','Prática, com halteres.']],'Pausa de 1–2 s no alongamento embaixo. Treine com frequência: 3 a 4 vezes por semana.'],
 ['Core','Abdômen','Reto abdominal',[['rollout','Um dos exercícios de abdômen mais difíceis e eficientes.'],['abdpeso','Crunch com carga: dá para progredir como qualquer músculo.'],['prancha','Base de estabilidade do core.']],'Abdômen visível depende mais de pouca gordura do que de muitos abdominais.'],
 ['Core','Oblíquos e core','Laterais da cintura e estabilidade',[['russo','Rotação com carga para os oblíquos.'],['fazendeiro','Carregar peso pesado treina o core inteiro.'],['prancha','Antiextensão: o core aprende a ficar firme.']],'Oblíquos muito treinados com carga alta podem alargar a cintura: para o "V", prefira estabilidade.']];
const BREG=[...new Set([...BEST.map(b=>b[0]),'Mobilidade'])];
let exV='best',bR='Costas';
function vBest(){const list=BEST.filter(b=>b[0]===bR);
 return `<div class="chips" style="margin-bottom:16px">${BREG.map(r=>`<button class="chip" data-br="${r}" aria-pressed="${r===bR}">${r}</button>`).join('')}</div>${(()=>{try{return regPanel(bR)}catch(e){return ''}})()}
 ${list.map(b=>`<section class="panel bst"><p class="kick" style="margin:0">${b[0]} · ${b[2]}</p><h2>${b[1]}</h2><ol class="bl">${b[3].filter(i=>EX[i[0]]).map((i,n)=>`<li><button class="bth" data-show="${i[0]}" aria-label="Ver ${esc(EX[i[0]].n)}">${media(i[0])}</button><div><b>${n+1}. ${esc(EX[i[0]].n)}</b> <span class="small">${EQN[EX[i[0]].eq]}</span>${regTag(i[0])}<p>${i[1]}</p></div><button class="sec" data-addtoday="${i[0]}">+ Treino de hoje</button></li>`).join('')}</ol><p class="how"><b>Dica:</b> ${b[4]}</p></section>`).join('')}${bestAll(bR)}`}

/* ---------- medidas ---------- */
const MEAS=[['pescoco','Pescoço','Logo abaixo do pomo de Adão, fita reta.'],['ombros','Ombros','Na parte mais larga dos ombros, braços relaxados ao lado do corpo.'],['peito','Peito','Na linha dos mamilos, depois de soltar o ar.'],['bracoD','Braço direito','Bíceps contraído, no ponto mais alto.'],['bracoE','Braço esquerdo','Bíceps contraído, no ponto mais alto.'],['antebraco','Antebraço','Parte mais grossa, com a mão aberta.'],['cintura','Cintura','Na altura do umbigo, abdômen relaxado, depois de soltar o ar.'],['quadril','Quadril','Na parte mais larga dos glúteos, pés juntos.'],['coxaD','Coxa direita','Logo abaixo do glúteo, perna relaxada.'],['coxaE','Coxa esquerda','Logo abaixo do glúteo, perna relaxada.'],['pantD','Panturrilha direita','Parte mais grossa, em pé.'],['pantE','Panturrilha esquerda','Parte mais grossa, em pé.']];
const MN=Object.fromEntries(MEAS.map(m=>[m[0],m[1]]));
let mSel='bracoD';
const measSorted=()=>[...(ST.prof.meas||[])].sort((a,b)=>a.d<b.d?-1:1);
function mSeries(k){return measSorted().filter(m=>typeof m.v[k]==='number')}
CHD.med=()=>[mSeries(mSel).map(m=>({l:dl(m.d),v:m.v[mSel]})),{c:'var(--red)',u:' cm',empty:'Registre esta medida duas vezes para ver a curva'}];
function vMedidas(){const ms=measSorted(),last=ms[ms.length-1];
 const card=k=>{const s=mSeries(k);if(!s.length)return `<div class="mc"><span>${MN[k]}</span><b>—</b><small>sem registro</small></div>`;const cur=s[s.length-1].v[k],f=s[0].v[k],p=s.length>1?s[s.length-2].v[k]:null,dt=cur-f,good=k==='cintura'?dt<=0:dt>=0;
  return `<div class="mc"><span>${MN[k]}</span><b>${fmt(cur)} <small>cm</small></b><small class="${s.length>1?(good?'up':'dn'):''}">${s.length>1?`${dt>0?'+':''}${fmt(dt)} cm desde ${pdate(s[0].d).toLocaleDateString('pt-BR')}${p!==null?` · ${cur-p>0?'+':''}${fmt(cur-p)} na última`:''}`:'primeiro registro'}</small></div>`};
 const growth=MEAS.map(([k])=>{const s=mSeries(k);if(s.length<2)return null;const f=s[0].v[k],c=s[s.length-1].v[k];return {k,d:c-f,p:(c-f)/f*100}}).filter(Boolean);
 const gmx=Math.max(1,...growth.map(g=>Math.abs(g.d)));
 const lv=last?last.v:{};const sw=lv.ombros&&lv.cintura?lv.ombros/lv.cintura:null;
 const sym=[['bracoD','bracoE','Braços'],['coxaD','coxaE','Coxas'],['pantD','pantE','Panturrilhas']].filter(([a,b])=>lv[a]&&lv[b]).map(([a,b,n])=>{const d=lv[a]-lv[b];return `<li>${n}: ${Math.abs(d)<0.5?'equilibrados':`${d>0?'direita':'esquerda'} ${fmt(Math.abs(d))} cm maior`}${Math.abs(d)>=1?' — vale incluir exercícios unilaterais começando pelo lado mais fraco':''}</li>`}).join('');
 return `${banner('avatar')}<h1 class="sh">Medidas</h1><p class="sub">Acompanhe o crescimento de cada músculo com a fita métrica. Meça a cada 2 a 4 semanas, de manhã, em jejum, antes de treinar, sempre do mesmo jeito.</p>
 ${avatarPanel()}
 <section class="panel"><h2>Registrar medidas de hoje</h2><form id="medf"><div class="mgrid">${MEAS.map(([k,n,how])=>{const s=mSeries(k);const pv=s.length?s[s.length-1].v[k]:'';return `<label><span>${n} <small>(cm)</small></span><input inputmode="decimal" data-mk="${k}" placeholder="${pv!==''?'último: '+fmt(pv):'cm'}" aria-describedby="h-${k}"><small id="h-${k}" class="small">${how}</small></label>`}).join('')}</div>
 <div class="row"><button class="pri">Salvar medidas</button><span class="small">Preencha só as que quiser. A mesma data substitui o registro.</span></div></form></section>
 ${ms.length?`<div class="mcards">${MEAS.map(([k])=>card(k)).join('')}</div>
 <section class="panel"><h2>Crescimento por músculo</h2>${growth.length?growth.map(g=>{const good=g.k==='cintura'?g.d<=0:g.d>=0;return `<div class="gw"><span>${MN[g.k]}</span><div class="gwt"><i class="${good?'gp':'gn'}" style="width:${(Math.abs(g.d)/gmx*50).toFixed(1)}%;${g.d>=0?'left:50%':'right:50%'}"></i></div><span>${g.d>0?'+':''}${fmt(g.d)} cm <small>(${g.d>0?'+':''}${fmt(g.p)}%)</small></span></div>`}).join('')+'<p class="small">Variação desde a primeira medida. Azul é a direção desejada; na cintura, diminuir é o objetivo.</p>':'<p class="small">Registre as medidas pelo menos duas vezes para ver o crescimento.</p>'}</section>
 <section class="panel"><h2>Evolução de uma medida</h2><select id="msel" class="sel" style="margin-bottom:10px">${MEAS.map(([k,n])=>`<option value="${k}"${k===mSel?' selected':''}>${n}</option>`).join('')}</select>${fig('med','Evolução da medida')}</section>
 <section class="panel"><h2>Proporções</h2>${sw?`<p style="font-size:18px;margin:0">Ombros ÷ cintura: <b style="font-size:30px">${fmt(sw,2)}</b></p><div class="ratio"><i style="left:${Math.min(100,Math.max(0,(sw-1.2)/0.6*100)).toFixed(1)}%"></i><span style="left:${((1.618-1.2)/0.6*100).toFixed(1)}%"></span></div><div class="segl"><span style="flex:1">1,2</span><span style="flex:1;text-align:center">1,618</span><span style="flex:1;text-align:right">1,8</span></div><p class="small">É o índice do shape em V. A marca em 1,618 é uma referência estética popular, não uma regra: ombros crescendo e cintura diminuindo fazem o número subir.</p>`:'<p class="small">Registre ombros e cintura para ver o índice do shape em V.</p>'}
 ${sym?`<h4 style="margin:14px 0 4px">Simetria</h4><ul style="margin:0;padding-left:20px">${sym}</ul>`:''}</section>
 <section class="panel"><h2>Histórico</h2><div class="scroll"><table class="data"><thead><tr><th>Data</th>${MEAS.map(([k,n])=>`<th class="n">${n.replace(' direito',' D').replace(' esquerdo',' E').replace(' direita',' D').replace(' esquerda',' E')}</th>`).join('')}<th></th></tr></thead><tbody>${[...ms].reverse().map(m=>`<tr><td>${pdate(m.d).toLocaleDateString('pt-BR')}</td>${MEAS.map(([k])=>`<td class="n">${typeof m.v[k]==='number'?fmt(m.v[k]):'—'}</td>`).join('')}<td><button class="mini" data-mdel="${esc(m.d)}">Excluir</button></td></tr>`).join('')}</tbody></table></div></section>`:`<div class="empty">Nenhuma medida ainda. Registre a primeira acima: ela vira o ponto de partida para medir o crescimento de cada músculo.</div>`}
 ${photoPanel()}${bwPanel()}`}

/* ---------- avatar FORJA ---------- */
const AVREF={pescoco:38,ombros:115,peito:100,braco:34,antebraco:29,cintura:88,quadril:98,coxa:56,pant:37};
let avMode='treino',avIdx=-1,avGhost=true,avAmp=false;
let cmpM='lado',cmpR=50,cmpO=50;
function avVals(m){const v=m?m.v:{},o={};const g=(k,a,b)=>{const x=[v[a],v[b]].filter(n=>typeof n==='number');return x.length?x.reduce((s,n)=>s+n,0)/x.length:null};
 o.pescoco=v.pescoco;o.ombros=v.ombros;o.peito=v.peito;o.antebraco=v.antebraco;o.cintura=v.cintura;o.quadril=v.quadril;o.braco=g(0,'bracoD','bracoE');o.coxa=g(0,'coxaD','coxaE');o.pant=g(0,'pantD','pantE');return o}
/* fator de cada região: medida ÷ referência média, limitado para manter o desenho humano */
function avK(vals,base,amp){const k={};for(const n in AVREF){let x=vals&&typeof vals[n]==='number'?vals[n]/AVREF[n]:1;
  if(amp&&base&&typeof base[n]==='number'&&vals&&typeof vals[n]==='number'){const b=base[n]/AVREF[n];x=b+(x-b)*3}
  k[n]=Math.max(.78,Math.min(1.3,x))}return k}
function limb(x1,y1,x2,y2,w1,wm,w2){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,mx=(x1+x2)/2,my=(y1+y2)/2,b=wm*2-(w1+w2)/2;
 const f=n=>n.toFixed(1);
 return `M${f(x1+nx*w1)} ${f(y1+ny*w1)}Q${f(mx+nx*b)} ${f(my+ny*b)} ${f(x2+nx*w2)} ${f(y2+ny*w2)}L${f(x2-nx*w2)} ${f(y2-ny*w2)}Q${f(mx-nx*b)} ${f(my-ny*b)} ${f(x1-nx*w1)} ${f(y1-ny*w1)}Z`}
/* séries na semana por grupo: direto conta 1, músculo auxiliar conta 0,5 */
const AUXW=[['Tríceps',/tr[ií]ceps/i],['Bíceps',/b[ií]ceps/i],['Ombros',/deltoide|ombro/i],['Glúteos',/gl[úu]te/i],['Posterior',/posterior|isquio/i],['Abdômen',/core|abd[oô]m|obl[ií]qu/i],['Antebraço',/antebra|pegada/i],['Costas',/dorsa|costas|romboide|trap[ée]zio|lombar/i],['Pernas',/quadr[ií]ceps/i],['Peito',/peitoral/i],['Panturrilha',/panturrilha/i]];
function avSets(days=7){const lim=new Date(pdate(today()));lim.setDate(lim.getDate()-days+1);const L=ymd(lim),cnt={},last={};
 for(const s of ST.ses){for(const e of s.ex||[]){const x=EX[e.id];if(!x)continue;const n=(e.s||[]).length;if(!n)continue;
  const gs=[[x.g,1],...AUXW.filter(([g,r])=>g!==x.g&&r.test(x.m2||'')).map(([g])=>[g,.5])];
  for(const [g,w] of gs){if(s.date>=L)cnt[g]=(cnt[g]||0)+n*w;if(!last[g]||s.date>last[g])last[g]=s.date}}}
 return {cnt,last}}
const AVG={Peito:'peito',Ombros:'ombros',Costas:'ombros',Bíceps:'braco',Tríceps:'braco',Antebraço:'antebraco',Abdômen:'cintura',Pernas:'coxa',Posterior:'coxa',Glúteos:'quadril',Panturrilha:'pant'};
function avColor(t){t=Math.max(0,Math.min(1,t));const a=[42,46,51],b=t<.6?[255,138,80]:[255,96,52],u=t<.6?t/.6:1,m=t<.6?a.map((v,i)=>Math.round(v+(b[i]-v)*u)):[Math.round(255),Math.round(138-(138-96)*((t-.6)/.4)),Math.round(80-(80-52)*((t-.6)/.4))];return `rgb(${m.join(',')})`}
/* ---------- avatar FORJA (anatômico) ---------- */
/* Desenho em coordenadas do lado esquerdo (x<120); o direito é espelhado. Região: T tronco, A braço, L perna, C centro */
const AVB={
 sil:[
  ['A','M64,100 C52,103 45,116 45,134 C44,152 46,172 50,190 C46,206 48,232 54,262 L66,264 C66,238 68,214 70,196 C71,178 71,152 70,134 Z'],
  ['A','M54,261 C49,275 51,292 58,299 C65,302 69,292 68,279 L66,263 Z'],
  ['L','M77,248 C69,280 70,314 77,346 C80,360 83,370 82,382 C77,402 78,424 84,446 C87,466 88,480 90,492 L104,492 C104,470 106,442 108,420 C110,400 108,386 108,376 C112,350 116,300 120,262 Z'],
  ['L','M89,489 C82,499 84,507 96,507 L109,507 C111,500 107,492 104,489 Z'],
  ['T','M120,84 L106,84 C96,90 77,92 64,100 C62,112 66,124 70,134 C72,160 78,190 83,214 C82,228 79,240 77,252 C88,262 104,266 120,266 Z']],
 neck:'M105,56 C106,70 104,80 99,90 L141,90 C136,80 134,70 135,56 Z',
 front:[
  ['Peito','T',150,'M118,101 C104,98 86,100 72,110 C69,124 73,139 84,147 C98,152 110,150 118,143 Z'],
  ['Ombros','A',60,'M66,99 C55,101 47,112 46,128 C47,141 51,151 58,157 C62,141 66,125 72,111 C72,104 70,100 66,99 Z'],
  ['Costas','T',30,'M106,85 C98,90 85,94 72,99 C85,99 98,97 109,95 Z'],
  ['Bíceps','A',90,'M58,151 C53,163 52,177 55,189 C59,196 66,195 68,186 C70,172 68,158 65,148 Z'],
  ['Antebraço','A',85,'M51,197 C47,213 49,233 55,256 C59,259 63,257 65,251 C67,233 68,214 68,198 C62,191 55,191 51,197 Z'],
  ['Abdômen','T',90,'M104,156 C104,152 116,152 117,156 L117,173 C112,176 106,176 104,173 Z'],
  ['Abdômen','T',90,'M104,181 C106,178 115,178 117,180 L117,197 C112,199 106,199 104,197 Z'],
  ['Abdômen','T',90,'M104,204 C106,201 115,201 117,203 L117,220 C112,222 106,222 104,220 Z'],
  ['Abdômen','T',90,'M105,227 C107,224 115,224 117,226 L117,252 C113,256 108,252 105,244 Z'],
  ['Abdômen','T',70,'M85,168 C87,188 89,212 91,236 C95,244 100,248 103,247 L102,200 C98,186 92,176 85,168 Z'],
  ['Abdômen','T',150,'M78,150 C82,152 86,154 88,158 L84,162 Z M80,160 C84,162 88,164 90,168 L86,172 Z'],
  ['Pernas','L',80,'M79,262 C72,290 74,321 82,352 C88,360 94,358 94,348 C92,316 90,290 88,266 Z'],
  ['Pernas','L',90,'M90,265 C92,296 94,326 96,356 C100,362 106,360 106,352 C106,320 104,290 100,267 Z'],
  ['Pernas','L',100,'M104,318 C101,338 103,358 109,370 C116,366 116,350 112,333 Z'],
  ['Pernas','L',110,'M103,268 C109,290 113,310 115,322 C112,300 110,284 112,270 Z'],
  ['Panturrilha','L',90,'M85,392 C82,412 85,432 90,452 C95,440 97,420 96,400 C94,394 90,391 85,392 Z'],
  ['Panturrilha','L',90,'M98,392 C98,416 98,440 99,470 L102,470 C104,440 105,414 105,394 Z']],
 back:[
  ['Costas','C',60,'M120,68 C112,79 98,88 80,98 C96,104 108,122 120,166 C132,122 144,104 160,98 C142,88 128,79 120,68 Z'],
  ['Ombros','A',120,'M66,99 C55,101 47,112 46,128 C47,141 51,151 58,157 C62,141 66,125 72,111 C72,104 70,100 66,99 Z'],
  ['Costas','T',150,'M84,107 C78,117 76,128 78,138 C88,137 98,131 104,122 C98,114 92,109 84,107 Z'],
  ['Costas','T',60,'M76,139 C76,161 80,190 88,214 C96,212 106,200 114,184 C110,166 104,150 96,137 C88,134 82,134 76,139 Z'],
  ['Costas','T',90,'M112,172 C110,192 108,212 108,238 L116,242 C118,218 118,192 118,170 Z'],
  ['Tríceps','A',90,'M50,138 C46,154 48,172 54,190 C60,193 66,189 68,180 C66,162 64,148 60,138 Z'],
  ['Antebraço','A',85,'M51,197 C47,213 49,233 55,256 C59,259 63,257 65,251 C67,233 68,214 68,198 C62,191 55,191 51,197 Z'],
  ['Glúteos','T',20,'M118,238 C104,236 87,240 79,254 C77,274 87,288 103,290 C113,290 118,283 120,275 Z'],
  ['Posterior','L',95,'M81,292 C80,319 84,345 90,369 C96,369 100,361 100,351 C98,327 96,307 96,293 Z'],
  ['Posterior','L',85,'M100,293 C102,317 104,341 106,365 C110,369 114,363 114,355 C114,331 112,307 110,291 Z'],
  ['Panturrilha','L',95,'M84,384 C80,404 82,424 90,441 C96,437 98,421 98,401 C96,391 90,385 84,384 Z'],
  ['Panturrilha','L',85,'M100,384 C100,404 102,426 106,445 C112,439 112,415 110,399 C108,391 104,387 100,384 Z']]};
const lerpTab=(ys,vs,y)=>{if(y<=ys[0])return vs[0];for(let i=1;i<ys.length;i++)if(y<=ys[i]){const t=(y-ys[i-1])/(ys[i]-ys[i-1]);return vs[i-1]+(vs[i]-vs[i-1])*t}return vs[vs.length-1]};
function avWarp(k){
 const tx=(x,y)=>120+(x-120)*lerpTab([84,100,140,214,252,266],[k.pescoco,k.ombros,k.peito,k.cintura,k.quadril,k.quadril],y);
 const shDx=(k.ombros-1)*(58-120);
 const ax=(x,y)=>{const axis=lerpTab([100,196,262],[58,60,62],y),s=lerpTab([100,130,180,206,262],[k.ombros,k.braco,k.braco,k.antebraco,k.antebraco],y);return axis+(x-axis)*s+shDx};
 const lgDx=(k.quadril-1)*(96-120)*.6;
 const lx=(x,y)=>{const axis=lerpTab([262,378,492],[96,96,98],y),s=lerpTab([262,360,392,500],[k.coxa,k.coxa,k.pant,k.pant],y);return axis+(x-axis)*s+lgDx};
 return (reg,d,mirror)=>d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g,(_,a,b)=>{let x=+a;const y=+b;
  x=reg==='T'?tx(x,y):reg==='A'?ax(x,y):reg==='L'?lx(x,y):reg==='C'?tx(x,y):x;
  if(mirror)x=240-x;return x.toFixed(1)+','+y})}
function avGeo(k){return {k,w:avWarp(k)}}
function avSil(S){const out=[];for(const [r,d] of AVB.sil){out.push(S.w(r,d,false),S.w(r,d,true))}out.push(S.w('T',AVB.neck,false));return out}
function avParts(S,list){const out=[];for(const [g,r,ang,d] of list){if(r==='C')out.push([g,S.w(r,d,false),ang]);else out.push([g,S.w(r,d,false),ang],[g,S.w(r,d,true),180-ang])}return out}
const avFront=S=>avParts(S,AVB.front),avBack=S=>avParts(S,AVB.back);
function avatarSVG(){const ms=measSorted();const idx=ms.length?(avIdx<0||avIdx>=ms.length?ms.length-1:avIdx):-1;
 const cur=idx>=0?avVals(ms[idx]):null,first=ms.length?avVals(ms[0]):null;
 const S=avGeo(avK(cur,first,avAmp));
 const {cnt}=avSets(7);
 const grow={};if(first&&cur)for(const g in AVG){const n=AVG[g];if(typeof first[n]==='number'&&typeof cur[n]==='number'){const p=(cur[n]-first[n])/first[n]*100;grow[g]=n==='cintura'?-p:p}}
 const tOf=g=>avMode==='treino'?(cnt[g]||0)/16:(grow[g]==null?0:Math.max(0,grow[g])/6);
 const tip=g=>avMode==='treino'?`${g}: ${fmt(cnt[g]||0)} séries nos últimos 7 dias`:`${g}: ${grow[g]==null?'sem medida':`${grow[g]>=0?'+':''}${fmt(grow[g])}% desde o início`}`;
 const angs=[0,30,60,90,120,150];const pat=a=>'avf'+angs.reduce((b,x)=>Math.abs(((a%180)+180)%180-x)<Math.abs(((a%180)+180)%180-b)?x:b,0);
 const mus=list=>list.map(([g,d,a])=>{const t=tOf(g);return `<g class="avm${t>.75?' hot':''}"><title>${tip(g)}</title><path d="${d}" fill="${avColor(t)}"/><path d="${d}" fill="url(#${pat(a)})" class="avfb"/><path d="${d}" fill="url(#avshine)" class="avsh"/></g>`}).join('');
 const sil=avSil(S).map(d=>`<path d="${d}"/>`).join('');
 let ghost='';if(avGhost&&first&&idx>0){const G=avGeo(avK(first,null,false));ghost=avSil(G).map(d=>`<path d="${d}"/>`).join('')}
 const head=back=>`<g class="avhd2"><ellipse cx="120" cy="36" rx="18.5" ry="23"/><path d="M101.5,38 C99,40 99,46 102,47 M138.5,38 C141,40 141,46 138,47" class="avear"/>${back?'<path d="M101,34 C100,16 110,10 120,10 C131,10 140,16 139,34 C138,44 132,52 120,54 C108,52 102,44 101,34 Z" class="avhair"/>':'<path d="M101,32 C100,15 110,9 120,9 C131,9 140,15 139,32 C134,22 128,19 120,19 C112,19 106,22 101,32 Z" class="avhair"/>'}</g>`;
 const fibers=angs.map(a=>`<pattern id="avf${a}" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><line x1="0" y1="0" x2="0" y2="3.2" stroke="#000" stroke-opacity=".28" stroke-width=".7"/></pattern>`).join('');
 const view=(tx,lab,mlist,back)=>`<g transform="translate(${tx} 0)"><g class="avsil" filter="url(#avrim)">${sil}${head(back)}</g>${ghost?`<g class="avgh" filter="url(#avol)">${ghost}</g>`:''}${mus(mlist)}<text x="120" y="526" class="avlab">${lab}</text></g>`;
 return `<svg viewBox="0 0 500 536" class="avsvg" role="img" aria-label="Avatar com ${avMode==='treino'?'músculos treinados na semana':'crescimento por músculo'}"><defs>${fibers}
 <filter id="avglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="avrim" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.4" result="d"/><feGaussianBlur in="d" stdDeviation="2.2" result="bl"/><feFlood flood-color="#ff7a45" flood-opacity=".55"/><feComposite in2="bl" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="avol" x="-10%" y="-5%" width="120%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="ring"/><feFlood flood-color="#ffd2b8" flood-opacity=".9"/><feComposite in2="ring" operator="in"/></filter>
 <radialGradient id="avshine" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
 <linearGradient id="avskin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2d33"/><stop offset=".6" stop-color="#1b1d21"/><stop offset="1" stop-color="#121316"/></linearGradient></defs>${view(0,'FRENTE',avFront(S),false)}${view(260,'COSTAS',avBack(S),true)}</svg>`}

function avatarPanel(){const ms=measSorted();const {cnt,last}=avSets(7);const hasSes=ST.ses.length>0;
 const idx=ms.length?(avIdx<0||avIdx>=ms.length?ms.length-1:avIdx):-1;
 const gs=GROUPS.slice(1).filter(g=>g!=='HIIT');
 const forgot=hasSes?gs.map(g=>{const d=last[g]?Math.round((pdate(today())-pdate(last[g]))/864e5):null;return [g,d]}).filter(([,d])=>d===null||d>=8).sort((a,b)=>(b[1]??999)-(a[1]??999)):[];
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return `<section class="panel avp"><div class="avhd"><div><span class="kick">Avatar</span><h2>Mapa muscular</h2><p class="small">${avMode==='treino'?'Os músculos acendem conforme as séries dos últimos 7 dias (as do músculo auxiliar contam meia série). Apagado = sem estímulo.':'Cada músculo acende conforme cresceu desde a primeira medida. Na cintura, acende quando diminui.'} Em Crescimento, o mapa mostra quanto cada medida aumentou desde a primeira.</p></div>
 <div class="row" style="margin:0"><button class="chip" data-avm="treino" aria-pressed="${avMode==='treino'}">Treino da semana</button><button class="chip" data-avm="cresc" aria-pressed="${avMode==='cresc'}">Crescimento</button></div></div>
 <div class="avwrap"><div id="avbox">${avatarSVG()}</div>
 <div class="avside">${ms.length>1?`<label class="avsl"><span>Medida de <b id="avdl">${pdate(ms[idx].d).toLocaleDateString('pt-BR')}</b></span><input type="range" id="avd" min="0" max="${ms.length-1}" value="${idx}" aria-label="Escolher a data da medida"><span class="small">${pdate(ms[0].d).toLocaleDateString('pt-BR')} → ${pdate(ms[ms.length-1].d).toLocaleDateString('pt-BR')}</span></label>
 <label class="avck"><input type="checkbox" id="avg"${avGhost?' checked':''}> Contorno do início</label>
 <label class="avck"><input type="checkbox" id="ava"${avAmp?' checked':''}> Realçar diferenças 3×</label>`:''}
 <div class="avleg"><i style="background:${avColor(0)}"></i>${avMode==='treino'?'0 séries':'sem ganho'}<i style="background:${avMode==='treino'?'#c0512b':'#2f8f5c'}"></i>${avMode==='treino'?'~10':'+3%'}<i style="background:${avMode==='treino'?'#ff5a1f':'#1fc56e'}"></i>${avMode==='treino'?'20 séries':'+6% ou mais'}</div>
 ${avMode==='treino'&&top.length?`<p class="small" style="margin:10px 0 0">Mais trabalhados: ${top.map(([g,v])=>`<b>${g}</b> (${fmt(v)})`).join(', ')}.</p>`:''}
 ${forgot.length?`<div class="avwarn"><b>Músculos esquecidos</b>${forgot.slice(0,5).map(([g,d])=>`<span>${g} · ${d===null?'nunca treinado':d+' dias'}</span>`).join('')}</div>`:''}
 </div></div></section>`}
function poseGuide(){return `<details class="pguide"><summary>Como tirar fotos comparáveis</summary><div class="pgw"><svg viewBox="0 0 240 520" class="pgsvg" aria-hidden="true"><rect x="10" y="4" width="220" height="512" rx="18" class="pgfr"/>${avSil(avGeo(avK(null))).map(d=>`<path d="${d}"/>`).join('')}<ellipse cx="120" cy="36" rx="18.5" ry="23"/><line x1="10" y1="205" x2="230" y2="205" class="pgln"/></svg>
 <ol><li><b>Mesma distância:</b> câmera a uns 2 m, apoiada numa prateleira ou tripé, sempre no mesmo lugar.</li><li><b>Mesma altura:</b> lente na altura do umbigo (a linha laranja do desenho), celular reto, sem inclinar.</li><li><b>Mesmo enquadramento:</b> corpo inteiro, da cabeça aos pés, centralizado, com um pouco de espaço em volta.</li><li><b>Mesma luz e hora:</b> de manhã, em jejum, antes de treinar. Luz de frente, nunca de cima.</li><li><b>Mesma pose:</b> relaxado, braços levemente afastados. Use o temporizador de 10 s.</li></ol></div></details>`}
/* ---------- coach por exercício ---------- */
function coachBox(a,i,sg,dr){const x=EX[a.id],cl=a.tech==='cl',h=hist(a.id,cl),L=[];const n=h.length;
 const foco=x.c[n%x.c.length],evite=x.x[n%x.x.length];
 if(!n){L.push(['Primeira vez',`Faça 1 ou 2 séries leves para achar a carga. Escolha um peso em que sobrem 2 ou 3 repetições na faixa ${a.min===a.max?a.min:a.min+'–'+a.max}.`])}
 else{const last=setsOf(h[0],a.id,cl),days=Math.round((pdate(today())-pdate(h[0].date))/864e5);
  L.push(['Último treino',`${days===0?'hoje':days===1?'ontem':'há '+days+' dias'}: ${last.map(q=>fmt(q[0])+'×'+q[1]).join(', ')}.`]);
  const kgSame=last.every(q=>q[0]===last[0][0]),drop=last[0][1]-last[last.length-1][1];
  if(last.length>1&&kgSame&&drop>=3)L.push(['Atenção',`Suas repetições caíram ${drop} da 1ª para a última série. Descanse uns 30 s a mais ou mantenha a carga até equilibrar as séries.`]);
  if(n>1){const b0=Math.max(...last.map(q=>e1(q[0],q[1]))),b1=Math.max(...setsOf(h[1],a.id,cl).map(q=>e1(q[0],q[1]))),d=(b0-b1)/b1*100;L.push(['Tendência',`${d>0.5?'▲ subindo':d<-0.5?'▼ caindo':'= estável'} (${d>0?'+':''}${fmt(d,1)}% de força estimada entre os dois últimos treinos).`])}
  if(n>2){const bb=s=>Math.max(...setsOf(s,a.id,cl).map(q=>e1(q[0],q[1])));if(bb(h[0])<=bb(h[2])*1.005){const al=alts(a.id).slice(0,2).map(k=>EX[k].n).join(' ou ');L.push(['Estagnado',`Sem progresso há 3 treinos. Opções: trocar a técnica (ex.: ${a.tech==='rp'?'drop set':'rest-pause'}), fazer uma variação${al?' como '+al:''} por 3–4 semanas, ou uma semana de deload.`])}}
  const kg=+sg.kg;if(kg){const prevR=last.map(q=>q[1]);const meta=sg.cls==='up'?`${a.sets}×${a.min} com ${fmt(kg)} kg (carga nova)`:sg.cls==='down'?`${a.sets}×${a.min} com ${fmt(kg)} kg, técnica perfeita`:Array.from({length:a.sets},(_,j)=>Math.min(a.max,(prevR[j]||prevR[prevR.length-1]||a.min)+1)).map((r,j)=>`S${j+1}: ${r}`).join(' · ')+` com ${fmt(kg)} kg`;L.push(['Meta de hoje',meta])
   const best=bests()[a.id];if(best&&kg>0){const r=Math.floor(30*(best.v/kg-1))+1;if(r>=1&&r<=20)L.push(['Recorde',`Para superar seu 1RM estimado (${fmt(best.v,1)} kg), faça ${r} ${r>1?'repetições':'repetição'} ou mais com ${fmt(kg)} kg.`])}}
  if(typeof h[0].rpe==='number'&&h[0].rpe>=9)L.push(['Esforço',`No último treino deste exercício você marcou esforço ${h[0].rpe}. Comece conservador nas primeiras séries.`])}
 const rs=dr.ready&&dr.ready.s&&dr.ready.e&&dr.ready.d?readyScore(dr.ready):null;if(rs!==null&&rs<45)L.push(['Prontidão baixa',`Hoje sua prontidão está em ${rs}. Mantenha a carga e pare com 2–3 repetições na reserva.`]);
 L.push(['Foco técnico',foco+'.'],['Evite',evite+'.']);
 return `<div class="coach" aria-live="polite"><p class="ct">Coach · ${esc(x.n)}</p><ul>${L.map(l=>`<li><b>${l[0]}:</b> ${l[1]}</li>`).join('')}</ul></div><button class="mini cbt" data-coach="${i}">Dica do coach</button>`}
function setAct(card,announce){document.querySelectorAll('.ex.act').forEach(c=>{if(c!==card)c.classList.remove('act')});if(card&&!card.classList.contains('act')){card.classList.add('act');if(announce)toast('Coach: '+card.querySelector('h3').textContent+' — veja as dicas no card.')}}
function initAct(){const cards=[...document.querySelectorAll('#view .ex[data-i]')];const c=cards.find(x=>!x.classList.contains('fin'));if(c)setAct(c)}

/* ---------- alimentação ---------- */
const FOODS=[['Arroz branco cozido','4 col. sopa (100 g)',128,2.5,28,0.2],['Arroz integral cozido','100 g',124,2.6,25.8,1],['Feijão carioca cozido','1 concha (100 g)',76,4.8,13.6,0.5],['Macarrão cozido','100 g',158,5.8,31,0.9],['Peito de frango grelhado','100 g',159,32,0,2.5],['Patinho bovino grelhado','100 g',219,35.9,0,7.3],['Tilápia grelhada','100 g',128,26,0,2.7],['Atum em lata (em água)','1 lata drenada (120 g)',139,31,0,1.2],['Ovo cozido','1 unidade (50 g)',73,6.7,0.3,4.8],['Clara de ovo','1 clara (33 g)',17,3.6,0.2,0.1],['Pão francês','1 unidade (50 g)',150,4,29.3,1.6],['Pão integral','2 fatias (50 g)',127,4.7,24.9,1.9],['Tapioca (goma)','30 g',102,0,25.3,0],['Cuscuz de milho cozido','100 g',113,2.2,25.3,0.7],['Batata-doce cozida','100 g',77,0.6,18.4,0.1],['Mandioca cozida','100 g',125,0.6,30.1,0.3],['Batata inglesa cozida','100 g',52,1.2,11.9,0],['Aveia em flocos','3 col. sopa (30 g)',118,4.2,20,2.5],['Banana prata','1 unidade (70 g)',69,0.9,18.2,0.1],['Maçã','1 unidade (130 g)',73,0.4,19.5,0.2],['Mamão papaia','meia unidade (150 g)',60,0.8,15.6,0.2],['Leite integral','1 copo (200 ml)',123,6.4,9.4,6.6],['Leite desnatado','1 copo (200 ml)',70,6.8,9.8,0.2],['Iogurte natural integral','1 pote (170 g)',87,7,3.2,5.1],['Queijo minas frescal','1 fatia (30 g)',79,5.2,1,6.1],['Requeijão','1 col. sopa (30 g)',77,2.9,0.8,7],['Whey protein','1 dose (30 g)',120,24,3,1.5],['Whey protein isolado','1 dose (30 g)',112,26,1,0.5],['Pasta de amendoim','1 col. sopa (15 g)',88,3.8,3,7.5],['Amendoim torrado','30 g',175,7.7,4.8,14.9],['Azeite de oliva','1 col. sopa (10 ml)',80,0,0,9],['Brócolis cozido','100 g',25,2.1,4.4,0.5],['Salada de folhas','1 prato (100 g)',15,1.3,2.5,0.2],['Tomate','1 unidade (100 g)',15,1.1,3.1,0.2],['Café sem açúcar','1 xícara',3,0.3,0,0],['Açúcar','1 col. chá (5 g)',19,0,5,0],['Suco de laranja natural','1 copo (200 ml)',90,1.4,20.6,0.2]];
const MEALS=[['cafe','Café da manhã'],['lanche1','Lanche da manhã'],['almoco','Almoço'],['pre','Pré-treino'],['pos','Pós-treino'],['lanche2','Lanche da tarde'],['jantar','Jantar'],['ceia','Ceia']];
let fDay=null;const fd=()=>fDay||today();
const foodList=()=>[...(ST.prof.foods||[]),...FOODS];
function tdee(){const p=ST.prof,w=lastBw(),h=+p.h,a=+p.age;if(!w)return null;const act=+p.days>=6?1.725:+p.days>=4?1.55:1.375;
 if(h>120&&a>10&&(p.sex==='m'||p.sex==='f')){const bmr=10*w+6.25*h-5*a+(p.sex==='m'?5:-161);return {v:Math.round(bmr*act),bmr:Math.round(bmr),act,m:'mifflin'}}return {v:Math.round(w*31),m:'kg'}}
function nutTargets(){const w=lastBw(),ps=planState(),def=(ps&&!ps.future&&ps.ph.k==='def')||ST.prof.goal==='def';const bulk=!def&&ST.prof.goal==='hip'&&!(ps&&!ps.future&&ps.ph.k==='deload');
 const pr=def?2.2:ps&&!ps.future?(ps.ph.pr[0]+ps.ph.pr[1])/2:ST.prof.goal==='res'?1.6:1.8;const td=tdee();
 const kcal=+ST.prof.kcal||(td?Math.max(td.bmr||Math.round(w*22),Math.round((td.v*(def?0.82:bulk?1.08:1))/10)*10+(+ST.prof.kadj||0)):null);const p=+ST.prof.ptn||(w?Math.round(w*pr):null);const g=w?Math.round(w*.8):null;
 const c=kcal&&p&&g?Math.max(0,Math.round((kcal-p*4-g*9)/4)):null;const ml=w?Math.round(w*35/50)*50:2000;return {kcal,p,c,g,w,def,bulk,td,fib:kcal?Math.round(kcal/1000*14):null,ml,mlT:ml+500,agua:Math.round(ml/250)}}
const dayTot=d=>(ST.food[d]&&ST.food[d].items||[]).reduce((t,i)=>({kcal:t.kcal+i.kcal,p:t.p+i.p,c:t.c+i.c,g:t.g+i.g}),{kcal:0,p:0,c:0,g:0});
function saveFood(d){persist();syLater(8000);if(FCOL){const body=JSON.parse(JSON.stringify(ST.food[d]||{items:[]}));fq=fq.then(()=>FCOL.doc(d).set(body)).catch(dbErr)}}
CHD.kcal=()=>{const out=[];const t=pdate(today());for(let i=13;i>=0;i--){const x=new Date(t);x.setDate(t.getDate()-i);const k=ymd(x);out.push({l:dl(k),v:Math.round(dayTot(k).kcal)})}return [out,{bars:1,c:'#f5a400',u:'',empty:'Registre refeições para ver as calorias dos últimos 14 dias'}]};
CHD.ptn=()=>{const out=[];const t=pdate(today());for(let i=13;i>=0;i--){const x=new Date(t);x.setDate(t.getDate()-i);const k=ymd(x);out.push({l:dl(k),v:Math.round(dayTot(k).p)})}return [out,{bars:1,c:'var(--blue)',u:' g',empty:'Registre refeições para ver a proteína dos últimos 14 dias'}]};
function nutCard(T){if(!T.w)return '';const crt=(ST.prof.supl||[]).some(s=>/creatina/i.test(s.n));
 return `<section class="panel nutc"><h2>Suas necessidades diárias</h2><div class="nutg">
 <div><b>${T.kcal?fmt(T.kcal,0):'—'}</b><span>kcal por dia</span><small>${T.td&&T.td.m==='mifflin'?`gasto estimado ${fmt(T.td.v,0)} kcal${T.def?' − 18% (definição)':T.bulk?' + 8% (ganho de massa)':''}`:'estimativa simples pelo peso'}</small></div>
 <div><b>${fmt(T.p,0)} g</b><span>proteína</span><small>${fmt(T.p/T.w,1)} g por kg</small></div>
 <div><b>${T.c!==null?fmt(T.c,0)+' g':'—'}</b><span>carboidrato</span><small>o restante das calorias</small></div>
 <div><b>${fmt(T.g,0)} g</b><span>gordura</span><small>0,8 g por kg</small></div>
 <div><b>${T.fib} g</b><span>fibras</span><small>14 g a cada 1.000 kcal</small></div>
 <div><b>${fmt(T.ml/1000,1)} L</b><span>água (descanso)</span><small>${fmt(T.mlT/1000,1)} L em dia de treino</small></div>
 <div><b>5 porções</b><span>frutas e vegetais</span><small>cerca de 400 g por dia</small></div>
 ${crt?'<div><b>3–5 g</b><span>creatina</span><small>todos os dias</small></div>':''}</div>
 <p class="small">${T.td&&T.td.m==='mifflin'?'Gasto calculado pela equação de Mifflin-St Jeor (peso, altura, idade e sexo) vezes o seu nível de atividade.':'Para um cálculo melhor, informe altura, idade e sexo no Perfil.'} São estimativas para começar: ajuste pela balança e pelo espelho a cada 2 a 3 semanas. Com alguma condição de saúde, siga a orientação de um nutricionista.</p></section>`}
function vAlim(){const d=fd(),T=nutTargets(),tot=dayTot(d),day=ST.food[d]||{items:[]},isT=ST.ses.some(s=>s.date===d&&s.ex.length);
 const bar=(n,v,t,u,cl)=>`<div class="nb"><div class="nbh"><b>${n}</b><span>${fmt(v,0)}${t?` / ${fmt(t,0)}`:''} ${u}</span></div><div class="nbt"><i style="width:${t?Math.min(100,v/t*100).toFixed(1):0}%;background:${cl}"></i></div>${t?`<small>${v>t*1.05?'acima da meta':v>=t*.9?'na meta':'faltam '+fmt(t-v,0)+' '+u}</small>`:''}</div>`;
 const ag=day.agua||0;
 return `${banner('ban_alim')}<h1 class="sh">Alimentação</h1><p class="sub">Registre o que come para acompanhar calorias, proteína e água. As metas se ajustam ao seu peso, ao objetivo e à fase do Plano.</p>
 <div class="dnav"><button class="sec" data-fday="-1" aria-label="Dia anterior">‹</button><b>${d===today()?'Hoje':pdate(d).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}</b><button class="sec" data-fday="1" aria-label="Próximo dia"${d>=today()?' disabled':''}>›</button>${d!==today()?'<button class="mini" data-fday="0">Voltar para hoje</button>':''}${isT?'<span class="badge rec">Dia de treino</span>':''}</div>
 ${kcalCounter(d,T,tot)}
 <section class="panel"><div class="nbs">${bar('Calorias',tot.kcal,T.kcal,'kcal','#f5a400')}${bar('Proteína',tot.p,T.p,'g','var(--blue)')}${bar('Carboidrato',tot.c,T.c,'g','#1f9d55')}${bar('Gordura',tot.g,T.g,'g','var(--red)')}</div>
 <div class="agua"><b>Água</b><div class="cups">${Array.from({length:Math.max(isT?Math.round(T.mlT/250):T.agua,ag)},(_,k)=>`<button class="cup${k<ag?' on':''}" data-agua="${k+1}" aria-label="${k+1} copo${k?'s':''}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2C9 7 5 10.5 5 14.5a7 7 0 0 0 14 0C19 10.5 15 7 12 2Z" fill="currentColor"/></svg></button>`).join('')}</div><span class="small">${ag} de ${isT?Math.round(T.mlT/250):T.agua} copos de 250 ml${T.w?(isT?' (dia de treino: +500 ml)':' (cerca de 35 ml por kg)'):''}</span></div>
 ${T.w?'':'<p class="how">Registre seu peso (Evolução ou Medidas) para o app calcular as metas.</p>'}
 ${isT?`<p class="how"><b>Dia de treino:</b> distribua a proteína em 3 a 5 refeições de 20 a 40 g${T.w?` (cerca de ${Math.round(T.w*.3)} g para você)`:''} e coloque carboidrato nas refeições antes e depois do treino.</p>`:''}</section>
 ${nutCard(T)}${suplPanel(d)}
 <section class="panel"><h2>Adicionar alimento</h2><form id="ff" class="fform"><label>Refeição<select id="fm" class="sel">${MEALS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
 <label class="grow">Alimento<input id="fn" list="flist" placeholder="Digite para buscar: arroz, frango, ovo…" autocomplete="off"><datalist id="flist">${foodList().map(f=>`<option value="${esc(f[0])}">${esc(f[1])} · ${f[2]} kcal</option>`).join('')}</datalist></label>
 <label>Porções<input id="fq" inputmode="decimal" value="1" class="inp"></label><button class="pri">Adicionar</button></form>
 <details style="margin-top:10px"><summary class="small">Alimento que não está na lista (use os dados do rótulo)</summary><form id="fc" class="fform" style="margin-top:8px"><label class="grow">Nome<input id="cn" placeholder="Ex.: barra de proteína"></label><label>Porção<input id="cp2" placeholder="1 unidade" class="inp" style="width:120px;text-align:left"></label><label>kcal<input id="ck" inputmode="decimal" class="inp"></label><label>Proteína (g)<input id="cpp" inputmode="decimal" class="inp"></label><label>Carbo (g)<input id="ccc" inputmode="decimal" class="inp"></label><label>Gordura (g)<input id="cgg" inputmode="decimal" class="inp"></label><label class="ckl"><input type="checkbox" id="csave" checked> Salvar na minha lista</label><button class="pri">Adicionar</button></form></details>
 <p class="small" style="margin-top:8px">Valores aproximados, baseados em tabelas de composição de alimentos. Para produtos industrializados, use o rótulo.</p></section>
 <section class="panel"><h2>Refeições do dia</h2>${day.items&&day.items.length?MEALS.filter(([k])=>day.items.some(i=>i.m===k)).map(([k,n])=>{const its=day.items.map((it,j)=>[it,j]).filter(([it])=>it.m===k);const st=its.reduce((t,[it])=>({kcal:t.kcal+it.kcal,p:t.p+it.p}),{kcal:0,p:0});return `<div class="meal"><h4>${n} <span class="small">${fmt(st.kcal,0)} kcal · ${fmt(st.p,0)} g proteína</span></h4>${its.map(([it,j])=>`<div class="fi"><span>${esc(it.n)} <small>${it.q!==1?fmt(it.q,2)+'× ':''}${esc(it.u||'')}</small></span><span class="n">${fmt(it.kcal,0)} kcal · P ${fmt(it.p,0)} · C ${fmt(it.c,0)} · G ${fmt(it.g,0)}</span><button class="mini" data-fdel="${j}" aria-label="Remover ${esc(it.n)}">✕</button></div>`).join('')}</div>`}).join(''):`<div class="empty">Nada registrado neste dia.${ST.food[ymd(new Date(pdate(d).getTime()-864e5))]?' <button class="sec" id="fcopy" style="margin-left:8px">Copiar refeições do dia anterior</button>':''}</div>`}</section>
 <section class="panel"><h2>Suas metas</h2><div class="form"><label>Calorias por dia<input data-pf="kcal" inputmode="numeric" value="${esc(ST.prof.kcal||'')}" placeholder="${T.kcal?'sugestão: '+T.kcal:'kcal'}"></label><label>Proteína por dia (g)<input data-pf="ptn" inputmode="numeric" value="${esc(ST.prof.ptn||'')}" placeholder="${T.p?'sugestão: '+T.p:'g'}"></label></div>
 <p class="small">A sugestão vem do quadro "Suas necessidades diárias". Ajuste pela balança: se o peso não mudar em 2 a 3 semanas, essa é a sua manutenção. Proteína conforme a fase do Plano ou o objetivo. Deixe em branco para usar a sugestão. Com alguma condição de saúde, siga a orientação de um nutricionista.</p></section>
 <section class="panel"><h2>Últimos 14 dias</h2><h4 style="margin:0">Calorias</h4>${fig('kcal','Calorias por dia')}<h4 style="margin:10px 0 0">Proteína</h4>${fig('ptn','Proteína por dia')}</section>`}

/* ---------- tela acesa ---------- */
let WL=null,wlWant=false;
async function wlOn(silent){wlWant=true;try{if(!('wakeLock' in navigator))throw 0;WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null;paintWL()})}catch(e){WL=null;wlWant=false;if(!silent)toast('Este navegador não deixou manter a tela acesa. Aumente o tempo de bloqueio da tela nas configurações do celular.')}paintWL()}
function wlOff(){wlWant=false;try{WL&&WL.release()}catch(e){}WL=null;paintWL()}
document.addEventListener('visibilitychange',()=>{if(wlWant&&document.visibilityState==='visible'&&!WL)wlOn(true)});
function paintWL(){const b=$('#wl');if(b){b.textContent=WL?'Tela acesa ✓':'Manter tela acesa';b.setAttribute('aria-pressed',!!WL)}}

/* ---------- fotos de progresso ---------- */
const POSES=[['frente','Frente'],['lado','Lado'],['costas','Costas']];
let cmpA=null,cmpB=null,cmpP='frente';
function photoPanel(){const ph=(ST.prof.photos||[]).filter(x=>okId(x.a)&&U(x.a));const dates=[...new Set(ph.map(x=>x.d))].sort().reverse();
 const img=(d,p)=>{const f=ph.find(x=>x.d===d&&x.p===p);return f?`<img src="${U(f.a)}" alt="${p} em ${pdate(d).toLocaleDateString('pt-BR')}" loading="lazy">`:'<span class="small">sem foto</span>'};
 if(dates.length&&!cmpA){cmpA=dates[dates.length-1];cmpB=dates[0]}
 const dsel=(id,v)=>`<select id="${id}" class="sel">${dates.map(d=>`<option value="${d}"${d===v?' selected':''}>${pdate(d).toLocaleDateString('pt-BR')}</option>`).join('')}</select>`;
 return `<section class="panel"><h2>Fotos de progresso</h2><p class="small">Mesmo lugar, mesma luz e mesma roupa, a cada 4 semanas. A foto mostra mudanças que a fita e a balança não mostram. As fotos ficam guardadas no app; se um dia você compartilhar o app com alguém, lembre que elas estão lá.</p>${poseGuide()}
 ${ASSETS?`<div class="row">${POSES.map(([k,n])=>`<label class="sec up">Foto de hoje · ${n}<input type="file" accept="image/png,image/jpeg,image/webp" data-ph="${k}" hidden></label>`).join('')}</div>`:'<p class="how">O envio de fotos aparece quando você abre o app pela sua conta, como dono.</p>'}
 ${dates.length?`<h4 style="margin:16px 0 6px">Comparar</h4><div class="row" style="margin-top:0">${dsel('cA',cmpA)}<span>com</span>${dsel('cB',cmpB)}<select id="cP" class="sel">${POSES.map(([k,n])=>`<option value="${k}"${k===cmpP?' selected':''}>${n}</option>`).join('')}</select></div>
 <div class="row" style="margin:8px 0 10px">${[['lado','Lado a lado'],['cortina','Cortina'],['fantasma','Sobreposição']].map(([k,n])=>`<button class="chip" data-cmpm="${k}" aria-pressed="${cmpM===k}">${n}</button>`).join('')}</div>
 ${cmpM==='lado'?`<div class="cmp"><figure>${img(cmpA,cmpP)}<figcaption>${pdate(cmpA).toLocaleDateString('pt-BR')}</figcaption></figure><figure>${img(cmpB,cmpP)}<figcaption>${pdate(cmpB).toLocaleDateString('pt-BR')}</figcaption></figure></div>`
 :`<div class="cmpx ${cmpM}" id="cmpx" style="--r:${cmpM==='cortina'?cmpR:cmpO}%;--o:${cmpO/100}"><div class="cl0">${img(cmpA,cmpP)}</div><div class="cl1">${img(cmpB,cmpP)}</div>${cmpM==='cortina'?'<span class="cbar"></span>':''}<span class="ctag a">${pdate(cmpA).toLocaleDateString('pt-BR')}</span><span class="ctag b">${pdate(cmpB).toLocaleDateString('pt-BR')}</span></div>
 <label class="avsl" style="margin-top:8px"><span class="small">${cmpM==='cortina'?'Arraste para revelar a foto mais recente':'Transparência da foto mais recente sobre a antiga'}</span><input type="range" id="${cmpM==='cortina'?'cmpR':'cmpO'}" min="0" max="100" value="${cmpM==='cortina'?cmpR:cmpO}" aria-label="Ajustar comparação"></label>`}
 <h4 style="margin:16px 0 6px">Todas as fotos</h4>${dates.map(d=>`<div class="phrow"><b>${pdate(d).toLocaleDateString('pt-BR')}</b><div>${POSES.map(([k,n])=>{const f=ph.find(x=>x.d===d&&x.p===k);return f?`<figure><img src="${U(f.a)}" alt="${n}" loading="lazy"><figcaption>${n} <button class="mini" data-phdel="${d}|${k}" aria-label="Excluir foto ${n}">Excluir</button></figcaption></figure>`:''}).join('')}</div></div>`).join('')}`:''}</section>`}

/* ---------- programas personalizados ---------- */
let ED=null;
function loadCustom(){for(const k of Object.keys(PR))if(k.startsWith('c_'))delete PR[k];const c=ST.prof.custom||{};for(const id in c){const p=c[id];if(!p||!Array.isArray(p.days)||!p.days.length)continue;PR['c_'+id]={n:String(p.n||'Meu programa').slice(0,60),lv:'Personalizado',d:p.days.length+' dias',eq:'bb',desc:String(p.desc||'Programa criado por você.').slice(0,300),custom:id,days:p.days.map(d=>({n:String(d.n||'Treino').slice(0,40),ex:(d.ex||[]).filter(e=>EX[e[0]])})).filter(d=>d.ex.length)};if(!PR['c_'+id].days.length)delete PR['c_'+id]}}
const norm7=e=>[e[0],+e[1]||3,+e[2]||8,+e[3]||12,+e[4]||60,e[5]||'',e[6]||'1/2'];
function startEdit(k){if(k===null){ED={id:null,n:'Meu programa',desc:'',days:[{n:'Treino A',ex:[norm7(['supino',3,8,12,90])]}]}}else{const p=PR[k];ED={id:p.custom||null,n:p.custom?p.n:p.n+' (minha versão)',desc:p.desc,days:p.days.map(d=>({n:d.n,ex:d.ex.map(norm7)}))}}route();window.scrollTo(0,0)}
const exOpts=GROUPS.slice(1).map(g=>`<optgroup label="${g}">`+Object.entries(EX).filter(([,x])=>x.g===g).map(([k,x])=>`<option value="${k}">${esc(x.n)}</option>`).join('')+'</optgroup>').join('');
const CADS=['1/1','1/2','1/3','1/4','2/2','3/1','1/10'];
function vEditor(){const sel=(v,opts)=>opts.replace(`value="${v}"`,`value="${v}" selected`);
 const tOpts=`<option value="">Sem técnica</option>`+Object.entries(TECH).map(([k,t])=>`<option value="${k}">${t.n}</option>`).join(''),cOpts=CADS.map(c=>`<option value="${c}">${cadTxt(c)}</option>`).join('');
 return `<h1 class="sh">${ED.id?'Editar programa':'Criar programa'}</h1><p class="sub">Monte seu programa do jeito que quiser: dias, exercícios, séries, repetições, descanso, técnica e velocidade. Ele funciona como os outros, com coach, progressão de carga e gráficos.</p>
 <section class="panel"><div class="form"><label>Nome do programa<input data-ed="n" value="${esc(ED.n)}" maxlength="60"></label><label>Descrição (opcional)<input data-ed="desc" value="${esc(ED.desc)}" maxlength="300"></label></div></section>
 ${ED.days.map((d,di)=>`<section class="panel edd"><div class="row" style="margin-top:0"><label class="grow" style="display:grid;gap:4px;font-weight:600;flex:1 1 220px">Nome do treino ${di+1}<input data-ed="d.${di}" value="${esc(d.n)}" maxlength="40" class="inp" style="width:100%;text-align:left"></label><button class="mini" data-eda="delday:${di}">Remover treino</button></div>
 <div class="scroll"><table class="data edt"><thead><tr><th>Exercício</th><th class="n">Séries</th><th class="n">Reps mín.</th><th class="n">Reps máx.</th><th class="n">Desc. (s)</th><th>Técnica</th><th>Vel. C/E</th><th></th></tr></thead><tbody>
 ${d.ex.map((e,ei)=>`<tr><td><select data-ed="x.${di}.${ei}.0">${sel(e[0],exOpts)}</select></td>${[1,2,3,4].map(c=>`<td><input data-ed="x.${di}.${ei}.${c}" inputmode="numeric" value="${esc(e[c])}" class="num"></td>`).join('')}<td><select data-ed="x.${di}.${ei}.5">${sel(e[5],tOpts)}</select></td><td><select data-ed="x.${di}.${ei}.6">${sel(e[6],cOpts)}</select></td><td class="nw"><button class="mini" data-eda="up:${di}:${ei}" aria-label="Subir">↑</button><button class="mini" data-eda="down:${di}:${ei}" aria-label="Descer">↓</button><button class="mini" data-eda="delex:${di}:${ei}" aria-label="Remover">✕</button></td></tr>`).join('')}</tbody></table></div>
 <button class="sec" data-eda="addex:${di}" style="margin-top:8px">+ Exercício</button></section>`).join('')}
 <div class="row"><button class="sec" data-eda="addday">+ Treino (dia)</button></div>
 <div class="row" style="margin-bottom:60px"><button class="pri" data-eda="save">Salvar e usar este programa</button><button class="sec" data-eda="cancel">Cancelar</button>${ED.id?'<button class="mini" data-eda="del">Excluir programa</button>':''}</div>`}
function edSet(path,v){const p=path.split('.');if(p[0]==='n'||p[0]==='desc'){ED[p[0]]=v;return}if(p[0]==='d'){ED.days[+p[1]].n=v;return}if(p[0]==='x'){const c=+p[3];ED.days[+p[1]].ex[+p[2]][c]=c>=1&&c<=4?(parseInt(v,10)||''):v}}
function edAct(a,btn){const [k,x,y]=a.split(':').map((v,i)=>i?+v:v);
 if(k==='addday'){ED.days.push({n:'Treino '+String.fromCharCode(65+ED.days.length),ex:[norm7(['agach',3,8,12,90])]});route(true);return}
 if(k==='delday'){if(ED.days.length>1){ED.days.splice(x,1);route(true)}else toast('O programa precisa de pelo menos um treino.');return}
 if(k==='addex'){const l=ED.days[x].ex[ED.days[x].ex.length-1];ED.days[x].ex.push(norm7([l?l[0]:'supino',3,8,12,60]));route(true);return}
 if(k==='delex'){ED.days[x].ex.splice(y,1);route(true);return}
 if(k==='up'&&y>0){const a2=ED.days[x].ex;[a2[y-1],a2[y]]=[a2[y],a2[y-1]];route(true);return}
 if(k==='down'){const a2=ED.days[x].ex;if(y<a2.length-1){[a2[y+1],a2[y]]=[a2[y],a2[y+1]];route(true)}return}
 if(k==='cancel'){ED=null;route();return}
 if(k==='del'){if(!btn.dataset.arm){btn.dataset.arm=1;btn.textContent='Confirmar exclusão?';return}const c=Object.assign({},ST.prof.custom);delete c[ED.id];ST.prof.custom=c;if(ST.prof.prog==='c_'+ED.id)ST.prof.prog='fb';loadCustom();saveProf();ED=null;route();toast('Programa excluído.');return}
 if(k==='save'){const days=ED.days.map(d=>({n:(d.n||'Treino').trim(),ex:d.ex.filter(e=>EX[e[0]]).map(e=>{const c=norm7(e);if(c[3]<c[2])c[3]=c[2];return c})})).filter(d=>d.ex.length);
  if(!ED.n.trim()||!days.length){toast('Dê um nome e coloque pelo menos um exercício.');return}
  const id=ED.id||Date.now().toString(36);ST.prof.custom=Object.assign({},ST.prof.custom,{[id]:{n:ED.n.trim(),desc:ED.desc.trim(),days}});loadCustom();ST.prof.prog='c_'+id;selDay=null;saveProf();ED=null;location.hash='#hoje';toast('Programa salvo e ativado.');return}}

/* ---------- suplementos ---------- */
const SUPPRE={creat:{n:'Creatina monoidratada',dose:'3 a 5 g',f:''},whey:{n:'Whey isolado',dose:'1 dose',f:'Whey protein isolado'}};
function suplPanel(d){const L=ST.prof.supl||[],day=ST.food[d]||{},tk=day.sup||{};
 const streak=n=>{let c=0;const x=pdate(today());for(;;){const k=ymd(x);if(ST.food[k]&&ST.food[k].sup&&ST.food[k].sup[n]){c++;x.setDate(x.getDate()-1)}else break}return c};
 return `<section class="panel"><h2>Suplementos</h2>${L.length?L.map((s,i)=>`<div class="sup"><button class="ck" data-sup="${i}" aria-pressed="${!!tk[s.n]}"><span class="bx">✓</span><span><b>${esc(s.n)}</b> · ${esc(s.dose)}${s.f?` <span class="small">(entra na proteína do dia)</span>`:''}</span></button><span class="small nw">${streak(s.n)>1?streak(s.n)+' dias seguidos':streak(s.n)===1?'hoje ✓':''}</span><button class="mini" data-supdel="${i}" aria-label="Remover ${esc(s.n)}">Remover</button></div>`).join(''):'<p class="small">Nenhum suplemento cadastrado.</p>'}
 <div class="row">${!L.some(s=>s.n===SUPPRE.creat.n)?'<button class="sec" data-suppre="creat">+ Creatina</button>':''}${!L.some(s=>s.n===SUPPRE.whey.n)?'<button class="sec" data-suppre="whey">+ Whey isolado</button>':''}</div>
 <details style="margin-top:8px"><summary class="small">Outro suplemento</summary><form id="supf" class="fform" style="margin-top:8px"><label class="grow">Nome<input id="sn" maxlength="40"></label><label>Dose<input id="sd" maxlength="30" class="inp" style="width:120px;text-align:left"></label><label class="grow">Conta como alimento?<select id="sf" class="sel"><option value="">Não</option>${foodList().map(f=>`<option value="${esc(f[0])}">${esc(f[0])}</option>`).join('')}</select></label><button class="pri">Adicionar</button></form></details>
 ${L.some(s=>/creatina/i.test(s.n))?'<p class="how"><b>Creatina:</b> tome todos os dias, inclusive nos dias sem treino; o efeito vem da saturação do músculo, não do horário. A manutenção comum é de 3 a 5 g por dia.</p>':''}
 ${L.some(s=>s.f)?'<p class="small">Ao marcar um suplemento ligado a um alimento (como o whey), ele entra automaticamente nas refeições do dia: no pós-treino em dia de treino, ou no lanche da tarde nos outros dias. Os valores do whey variam por marca: para ficar exato, cadastre o seu pelo rótulo em "Alimento que não está na lista" e ligue a ele.</p>':''}</section>`}

/* ---------- avaliação inicial e gerador de programa ---------- */
const GOALS=[['hip','Ganhar massa muscular','Hipertrofia: crescer músculos com volume e progressão de carga.'],['for','Ficar mais forte','Força nos exercícios básicos, com cargas altas e poucas repetições.'],['def','Definição','Perder gordura mantendo o músculo e a força.'],['v','Shape em V','Costas largas, ombros cheios e cintura fina.'],['res','Condicionamento e saúde','Resistência, disposição e corpo em forma.']];
const FOCI=[['','Nenhum, corpo equilibrado'],['costas','Costas'],['peito','Peito'],['bracos','Braços'],['ombros','Ombros'],['pernas','Pernas (quadríceps)'],['posterior','Glúteos e posteriores'],['abdomen','Abdômen'],['panturrilha','Panturrilhas'],['trapezio','Trapézio'],['antebraco','Antebraço e pegada'],['basicos','Força nos básicos']];
const FOCUSG={costas:'Costas',peito:'Peito',bracos:'Bíceps',ombros:'Ombros',pernas:'Pernas',posterior:'Glúteos',abdomen:'Abdômen',panturrilha:'Panturrilha',trapezio:'Costas',antebraco:'Antebraço'};
const FOCUSB={costas:'Dorsais (largura)',peito:'Peitoral superior',bracos:'Bíceps',ombros:'Deltoide lateral',pernas:'Quadríceps',posterior:'Glúteos',abdomen:'Abdômen',panturrilha:'Panturrilhas',trapezio:'Trapézio superior',antebraco:'Braquial e antebraço'};
const LIMS=[['ombro','Ombro'],['lombar','Lombar'],['joelho','Joelho']];
const LSWAP={ombro:{desenv:'landmine',pushpress:'landmine',supino:'supinoh',supinopausa:'supinoh',testa:'testah',remalta:'lateral',remaltah:'lateral',barralarga:'barraneutra',francesb:'frances',jmpress:'testah'},
 lombar:{terra:'pelvica',terrasumo:'pelvica',rackpull:'remapoiada',bomdia:'pelvicaun',remada:'remapoiada',pendlay:'remapoiada',cavalinho:'remapoiada',yates:'remapoiada',kroc:'remapoiada',stiff:'pelvicah',agach:'goblet',agachpausa:'goblet'},
 joelho:{bulgaro:'afundorev',passada:'afundorev',afundo:'afundorev',afundob:'afundorev',agachpausa:'goblet',stepup:'pelvica',agachfront:'goblet'}};
let OB=null;
function obInit(){const p=ST.prof;OB={step:0,name:p.name||'',age:p.age||'',h:p.h||'',sex:p.sex||'',bw:lastBw()||'',goal:(p.goals&&p.goals[0])||(p.goal&&p.goal!=='res'?p.goal:'hip'),goals:p.goals&&p.goals.length?[...p.goals]:[p.goal&&p.goal!=='res'?p.goal:'hip'],focus:p.focus||'',lvl:p.lvl0||'ini',days:+p.days||3,time:p.time||60,eq:p.eq||'bb',pull:p.pull===undefined?1:p.pull,lim:p.lim||[],plan:1}}
function swapEq(id,o){const x=EX[id];if(!x)return null;if((o.eq==='db'&&x.eq==='bb')||(!o.pull&&x.eq==='bar')){const c=Object.keys(EX).find(k=>k!==id&&EX[k].g===x.g&&EX[k].comp===x.comp&&(o.eq!=='db'||EX[k].eq==='db')&&(o.pull||EX[k].eq!=='bar'))||Object.keys(EX).find(k=>EX[k].g===x.g&&(o.eq!=='db'||EX[k].eq==='db')&&(o.pull||EX[k].eq!=='bar'));return c||null}return id}
function genProgram(o){const lv=o.lvl==='zero'?'ini':o.lvl;let base,why=[];
 const days=+o.days;
 if(o.eq==='db'){base='casa';why.push('Você treina só com halteres, então a base é o programa Só halteres.')}
 else if(o.focus==='basicos'||(o.goal==='for'&&days>=4&&lv!=='ini')){base='basicos';why.push('Foco em força nos básicos: divisão por levantamento (agachamento, supino, terra e desenvolvimento).')}
 else if(o.goal==='for'&&days<=3){base='f55';why.push('Para força com até 3 dias, o clássico 5×5: poucos exercícios e muito peso.')}
 else if(o.focus&&lv!=='ini'&&days>=4&&PR[o.focus]){base=o.focus;why.push(`Você escolheu dar prioridade para ${FOCI.find(f=>f[0]===o.focus)[1].toLowerCase()} e treina ${days} dias: a base é a especialização ${PR[o.focus].n}.`)}
 else if(o.goal==='v'&&days>=4){base='vshape';why.push('Shape em V com 4 dias ou mais: base no programa Shape em V.')}
 else if(days<=2){base='fb';why.push('Com 2 dias por semana, corpo inteiro em cada treino é o que dá mais frequência para cada músculo.')}
 else if(days===3){base=lv==='ini'?'fb':'abc';why.push(lv==='ini'?'Iniciante com 3 dias: corpo inteiro alternando A e B, para aprender os movimentos.':'3 dias com experiência: divisão ABC, cada grupo com bastante volume.')}
 else if(days===4){base='ul';why.push('4 dias: superiores e inferiores duas vezes por semana, um dia de força e um de volume.')}
 else if(days===5){base=lv==='ava'?'int':lv==='int'?'abc':'ul';why.push(lv==='ava'?'5 dias e nível avançado: programa Intensivo 5 dias.':lv==='int'?'5 dias: ABC em rotação contínua (A, B, C, A, B…), cada grupo quase 2 vezes por semana.':'5 dias para iniciante: Upper/Lower em rotação, sem exagerar no volume.')}
 else{base=lv==='ini'?'ul':'ppl';why.push(lv==='ini'?'6 dias para iniciante: Upper/Lower em rotação, com recuperação garantida.':'6 dias: Push/Pull/Legs duas vezes por semana.')}
 const gl=(o.goals||[]).slice(1).map(k=>(GOALS.find(x=>x[0]===k)||[])[1]).filter(Boolean);if(gl.length)why.push('Objetivos de apoio: '+gl.join(', ').toLowerCase()+'.'+((o.goals||[]).includes('def')?' A meta de calorias fica em déficit leve, para perder gordura sem perder força.':''));
 const P=PR[base];const maxEx={30:4,45:5,60:6,90:8}[o.time]||6;
 const fgB=o.focus&&o.focus!=='basicos'&&base!==o.focus?BEST.find(b=>b[1]===FOCUSB[o.focus]):null;
 if(fgB)why.push(`Para dar prioridade a ${FOCI.find(f=>f[0]===o.focus)[1].toLowerCase()}, entram exercícios extras desse grupo em dias alternados, logo no começo do treino, quando você está descansado.`);
 const days2=P.days.map((d,di)=>{let ex=d.ex.map(e=>[...norm7(e)]);
  if(fgB&&di%2===0){const ids=fgB[3].map(x=>x[0]).filter(id=>EX[id]&&!ex.some(e=>e[0]===id));const pick=ids.map(id=>swapEq(id,o)).filter(Boolean).slice(0,1);ex.splice(1,0,...pick.map(id=>[id,3,8,12,60,'pico','1/2']))}
  ex=ex.map(e=>{let id=e[0];for(const l of o.lim){if(LSWAP[l]&&LSWAP[l][id])id=LSWAP[l][id]}id=swapEq(id,o);if(!id)return null;const c=[...e];c[0]=id;return c}).filter(Boolean);
  if(o.lvl==='zero'||lv==='ini'){ex=ex.map(e=>{const c=[...e];if(c[5]==='cl'){c[1]=3;c[2]=8;c[3]=10;c[4]=120}if(!['pico','exc','tempo',''].includes(c[5]))c[5]='';c[1]=Math.min(c[1],3);return c})}
  if(+o.age>=50)ex=ex.map(e=>{const c=[...e];if(c[5]==='cl'){c[1]=4;c[2]=5;c[3]=8;c[4]=150;c[5]=''}if(c[5]==='ft')c[5]='f';return c});
  const seen=new Set();ex=ex.filter((e,k)=>{const key=e[0]+(e[5]==='cl'?'cl':'');if(seen.has(key))return false;seen.add(key);return true});
  return {n:d.n,ex:ex.slice(0,maxEx)}});
 if(o.time<=45)why.push(`Treinos de até ${o.time} minutos: cada dia ficou com no máximo ${maxEx} exercícios, mantendo os principais.`);
 if(o.lim.length)why.push('Por causa das suas queixas ('+o.lim.map(l=>LIMS.find(x=>x[0]===l)[1].toLowerCase()).join(', ')+'), alguns exercícios foram trocados por versões mais amigáveis. Com dor ou lesão, procure um fisioterapeuta antes de começar.');
 if(o.lvl==='zero'||lv==='ini')why.push('Como você está começando, as técnicas pesadas (cluster, rest-pause, drop set, falha) ficaram de fora. Elas voltam quando você ganhar experiência.');
 if(+o.age>=50)why.push('Acima dos 50, o programa evita cluster e falha total, priorizando técnica e recuperação.');
 if(!o.pull&&o.eq!=='db')why.push('Sem barra fixa: as puxadas foram trocadas por remadas e pullover.');
 if(days<P.days.length)why.push(`O programa tem ${P.days.length} treinos e você treina ${days} dias: siga em rotação (A, B, C…), sempre fazendo o próximo da lista.`);
 return {base,days:days2,why}}
function vInicio(){if(!OB)obInit();const o=OB,st=o.step,N=6;
 const chip=(k,v,l,d)=>`<button class="obc${String(o[k])===String(v)?' on':''}" data-ob="${k}:${v}"><b>${l}</b>${d?`<span>${d}</span>`:''}</button>`;
 const head=st>0&&st<7?`<div class="obh"><div class="obhr"><p class="kick" style="margin:0">Etapa ${st} de ${N}</p><button class="mini" data-obskip>Pular</button></div><div class="obp"><i style="width:${st/N*100}%"></i></div></div>`:'';
 const nav=(next)=>`<div class="row obnav">${st>0?'<button class="sec" data-obnav="-1">Voltar</button>':''}<button class="pri big" data-obnav="1">${next||'Continuar'}</button></div>`;
 let b='';
 if(st===0){const nEx=Object.keys(EX).length,nPr=Object.keys(PR).filter(k=>!k.startsWith('c_')).length;
  b=`<div class="hero0"><div class="h0c"><p class="h0k">FORJA · Bem-vindo</p><h1>O treino certo para o <em>seu</em> corpo, em 2 minutos.</h1>
  <p class="h0l">Conte seu objetivo, sua rotina e seu equipamento. A FORJA monta o programa, calcula suas metas de alimentação e água e, a cada treino, diz a carga certa para continuar evoluindo.</p>
  <div class="row"><button class="pri big" data-obnav="1">Montar meu treino</button>${ST.prof.onb?'<a class="sec lnkb" href="#hoje">Ir para o treino de hoje</a>':''}</div>
  <div class="h0s"><div><b>${nEx}</b><span>exercícios</span></div><div><b>${nPr}</b><span>programas</span></div><div><b>12</b><span>semanas de plano</span></div><div><b>${FOODS.length}</b><span>alimentos com macros</span></div></div></div>
  ${bimg('capa')?`<div class="h0img"><img src="${bimg('capa')}" alt=""></div>`:`<div class="h0f">${['agach','supino','terra'].map(k=>`<div class="h0fig">${media(k)}</div>`).join('')}</div>`}</div>
  <div class="h0g">${[['Programa sob medida','Divisão, exercícios e técnicas escolhidos pelo seu objetivo, dias e experiência.'],['Coach a cada exercício','Meta de carga e repetições com base no seu último treino.'],['Alimentação e água','Calorias, proteína, fibras e água calculadas pelos seus dados.'],['Evolução visível','Gráficos de força, medidas, fotos e desempenho.']].map(f=>`<article><h3>${f[0]}</h3><p>${f[1]}</p></article>`).join('')}</div>`}
 if(st===1)b=`<h1 class="obt">Primeiro, sobre você</h1><p class="lead">Esses dados calculam suas metas de calorias, proteína e água.</p>
 <div class="obform"><label class="obf wide"><span>Como quer ser chamado?</span><input data-obi="name" value="${esc(o.name)}" maxlength="30" placeholder="Seu nome"></label>
 <div class="obf wide"><span>Sexo</span><div class="obg xs">${chip('sex','m','Masculino')}${chip('sex','f','Feminino')}</div></div>
 <label class="obf"><span>Idade</span><div class="unit"><input data-obi="age" inputmode="numeric" value="${esc(o.age)}" placeholder="0"><i>anos</i></div></label>
 <label class="obf"><span>Altura</span><div class="unit"><input data-obi="h" inputmode="numeric" value="${esc(o.h)}" placeholder="0"><i>cm</i></div></label>
 <label class="obf"><span>Peso</span><div class="unit"><input data-obi="bw" inputmode="decimal" value="${esc(o.bw)}" placeholder="0"><i>kg</i></div></label></div>${nav()}`;
 if(st===2)b=`<h1 class="obt">Quais são os seus objetivos?</h1><p class="lead">Marque um ou mais. O primeiro que você marcar é o principal e define o tipo de programa; os outros entram como apoio.</p><div class="obg">${GOALS.map(g=>{const ix=(o.goals||[]).indexOf(g[0]);return `<button class="obc${ix>=0?' on':''}" data-obg="${g[0]}"><b>${g[1]}${ix===0&&o.goals.length>1?' <em class="obpri">principal</em>':''}</b><span>${g[2]}</span></button>`}).join('')}</div>${nav()}`;
 if(st===3)b=`<h1 class="obt">Algum músculo para dar prioridade?</h1><p class="lead">Ele recebe mais treino. Sem preferência, o corpo todo fica equilibrado.</p><div class="obg sm">${FOCI.map(f=>chip('focus',f[0],f[1])).join('')}</div>${nav()}`;
 if(st===4)b=`<h1 class="obt">Quantos dias e quanto tempo?</h1><h4>Dias por semana</h4><div class="obg xs">${[2,3,4,5,6].map(d=>chip('days',d,d+' dias')).join('')}</div><h4>Tempo por treino</h4><div class="obg xs">${[[30,'30 min'],[45,'45 min'],[60,'1 hora'],[90,'1h30 ou mais']].map(t=>chip('time',t[0],t[1])).join('')}</div>${nav()}`;
 if(st===5)b=`<h1 class="obt">Experiência e equipamento</h1><h4>Há quanto tempo você treina?</h4><div class="obg sm">${[['zero','Nunca treinei'],['ini','Menos de 1 ano'],['int','1 a 3 anos'],['ava','Mais de 3 anos']].map(l=>chip('lvl',l[0],l[1])).join('')}</div><h4>O que você tem disponível?</h4><div class="obg sm">${chip('eq','bb','Academia ou barra, anilhas, halteres e banco')}${chip('eq','db','Só halteres')}</div><h4>Tem barra fixa?</h4><div class="obg xs">${chip('pull',1,'Sim')}${chip('pull',0,'Não')}</div>${nav()}`;
 if(st===6)b=`<h1 class="obt">Alguma dor ou limitação?</h1><p class="lead">Marque se sentir desconforto frequente. A FORJA troca exercícios por versões mais amigáveis. Isso não substitui a avaliação de um profissional.</p><div class="obg xs">${LIMS.map(([k,n])=>`<button class="obc${o.lim.includes(k)?' on':''}" data-oblim="${k}"><b>${n}</b></button>`).join('')}</div>
 <label class="ckl" style="margin-top:16px"><input type="checkbox" id="obplan" ${o.plan?'checked':''}> Começar também o Plano Força e Definição de 12 semanas</label>
 <p class="small" style="margin-top:12px">Seus dados ficam guardados só na sua conta, para montar e ajustar o seu treino.</p>${nav('Gerar meu programa')}`;
 if(st===7){const g=genProgram(o);const P=PR[g.base];const T=obTargets(o);
  b=`<div class="res0"><p class="h0k">Pronto${o.name?', '+esc(o.name):''}!</p><h1 class="obt" style="color:#fff">Seu programa FORJA</h1><p class="h0l">Base <b>${esc(P.n)}</b>, ajustada para você · ${g.days.length} treinos · de ${Math.min(...g.days.map(d=>d.ex.length))} a ${Math.max(...g.days.map(d=>d.ex.length))} exercícios por treino</p></div>
  ${T?`<section class="panel nutc"><h2>Suas metas diárias</h2><div class="nutg"><div><b>${fmt(T.kcal,0)}</b><span>kcal</span><small>${T.why}</small></div><div><b>${T.p} g</b><span>proteína</span><small>${fmt(T.p/T.w,1)} g/kg</small></div><div><b>${T.c} g</b><span>carboidrato</span></div><div><b>${T.g} g</b><span>gordura</span></div><div><b>${T.fib} g</b><span>fibras</span></div><div><b>${fmt(T.ml/1000,1)} L</b><span>água</span><small>${fmt((T.ml+500)/1000,1)} L em dia de treino</small></div></div><p class="small">Estimativas iniciais pela equação de Mifflin-St Jeor e pelas faixas de proteína da ISSN. Ajuste pela balança.</p></section>`:''}
  <section class="panel"><h2>Por que este programa</h2><ul style="margin:0;padding-left:20px">${g.why.map(w=>`<li style="margin-bottom:6px">${w}</li>`).join('')}</ul></section>
  ${g.days.map(d=>`<div class="ptab"><h4>${esc(d.n)}</h4><div class="scroll"><table class="data ptbl"><thead><tr><th>Exercício</th><th class="n">Séries</th><th class="n">Reps</th><th class="n">Desc.</th><th>Técnica</th></tr></thead><tbody>${d.ex.map(e=>`<tr><td>${esc(EX[e[0]].n)}</td><td class="n">${e[1]}</td><td class="n">${e[2]===e[3]?e[2]:e[2]+' a '+e[3]}</td><td class="n">${e[4]} s</td><td>${e[5]&&TECH[e[5]]?`<span class="tag">${TECH[e[5]].n}</span>`:'—'}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}
  <div class="row obnav" style="margin-bottom:60px"><button class="pri big" data-obsave>Começar a treinar</button><button class="sec" data-obnav="-1">Voltar e ajustar</button></div>`}
 return `<section class="ob${st===0?' ob0':''}">${head}${b}</section>`}
function obTargets(o){const w=parseFloat(String(o.bw).replace(',','.')),h=+o.h,a=+o.age;if(!(w>20))return null;const act=+o.days>=6?1.725:+o.days>=4?1.55:1.375;
 let td,why;if(h>120&&a>10&&(o.sex==='m'||o.sex==='f')){td=(10*w+6.25*h-5*a+(o.sex==='m'?5:-161))*act;why='pelo seu gasto estimado'}else{td=w*31;why='estimativa pelo peso'}
 const def=o.goal==='def',bulk=o.goal==='hip'||o.goal==='v';const kcal=Math.round(td*(def?0.82:bulk?1.08:1)/10)*10;const p=Math.round(w*(def?2.2:o.goal==='res'?1.6:1.8)),g=Math.round(w*.8),c=Math.max(0,Math.round((kcal-p*4-g*9)/4));
 return {kcal,p,g,c,w,fib:Math.round(kcal/1000*14),ml:Math.round(w*35/50)*50,why:why+(def?', −18% para definir':bulk?', +8% para ganhar massa':'')}}

function obSave(){const o=OB;o.goals=o.goals&&o.goals.length?o.goals:[o.goal||'hip'];o.goal=o.goals[0];const g=genProgram(o);const goal=o.goals.includes('def')?'def':(o.goal==='v'?'hip':o.goal);const id='ideal';
 ST.prof=Object.assign({},ST.prof,{name:o.name.trim(),age:+o.age||'',h:+o.h||'',sex:o.sex||'',goal,lvl:o.lvl==='zero'?'ini':o.lvl,lvl0:o.lvl,days:+o.days,time:+o.time,eq:o.eq,pull:+o.pull,lim:o.lim,focus:o.focus,goals:[...o.goals],onb:1});
 ST.prof.custom=Object.assign({},ST.prof.custom,{[id]:{n:'Programa ideal'+(o.name?' de '+o.name.trim():''),desc:g.why.join(' '),days:g.days}});
 loadCustom();ST.prof.prog='c_'+id;selDay=null;
 const w=parseFloat(String(o.bw).replace(',','.'));if(w>20&&w<400){const d=today();ST.prof.bw=(ST.prof.bw||[]).filter(b=>b.d!==d).concat({d,kg:w})}
 if(o.plan)ST.prof.plan={start:weekStart(today())};
 if(!ST.prof.meta)ST.prof.meta={tipo:goal==='def'?'emag':goal==='hip'?'massa':'recomp',w0:w>20?w:'',alvo:'',cint:'',passos:8000,sono:7.5,dormir:'23:00',habs:['prato','plan','semref','tela','devagar'],start:today()};
 DR={};saveDrafts();saveProf();OB=null;location.hash='#ficha';toast('Programa FORJA criado! Confira sua ficha.')}

/* ---------- PERSONAL: meta corporal, missões, hábitos e revisão semanal ---------- */
const HABS=[['prato','Proteína e vegetais em cada refeição principal'],['plan','Planejei as refeições do dia'],['devagar','Comi devagar, sem tela'],['semref','Sem refrigerante ou bebida açucarada'],['semalc','Sem álcool'],['doce','Doce no máximo uma vez'],['tela','Sem telas 30 min antes de dormir'],['sol','Luz do dia logo de manhã']];
const MTIPOS=[['emag','Emagrecer e definir o abdômen','Perder gordura mantendo músculo e força.'],['recomp','Recomposição','Perder um pouco de gordura e ganhar músculo ao mesmo tempo, peso quase estável.'],['massa','Ganhar massa','Ganho de peso lento, com o mínimo de gordura.']];
const RATE={emag:[-1,-0.5],recomp:[-0.25,0.1],massa:[0.15,0.4]};
const DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const meta=()=>ST.prof.meta||null;
const hab=d=>(ST.food[d]&&ST.food[d].hab)||{};
function setHab(d,patch){const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);day.hab=Object.assign({},day.hab,patch);saveFood(d)}
const bwOn=d=>{const b=(ST.prof.bw||[]).find(x=>x.d===d);return b?b.kg:null};
const shiftD=(d,n)=>{const x=pdate(d);x.setDate(x.getDate()+n);return ymd(x)};
const trainedOn=d=>ST.ses.some(s=>s.date===d&&s.ex.length);
const sesWeek=d=>ST.ses.filter(s=>s.ex.length&&weekStart(s.date)===weekStart(d)).length;
function missions(d){const m=meta(),T=nutTargets(),h=hab(d),tot=dayTot(d),day=ST.food[d]||{},isT=trainedOn(d),P=PR[ST.prof.prog],L=[];
 const planned=+ST.prof.days||P.days.length,wk=sesWeek(d);
 const wp=weekPlan()[(pdate(d).getDay()+6)%7],cdo=ST.ses.some(x=>x.date===d&&x.cardio);
 if(isT||(wp.c==='tr'&&wk<planned))L.push({k:'treino',t:isT?'Treino feito':'Treino: '+P.days[nextDay(ST.prof.prog)].n,ok:isT,auto:1,go:'#hoje'});
 else if(wp.c==='card')L.push({k:'cardio',t:'Cardio: '+wp.t,ok:cdo||!!(h.m&&h.m.cardio),auto:cdo?1:0,go:'#cardio'});
 else if(wk<planned&&!isT&&wp.c==='off'){}
 if(T.p)L.push({k:'prot',t:`Proteína: ${fmt(Math.round(tot.p),0)} de ${T.p} g`,ok:tot.p>=T.p*.9,auto:1,go:'#alimentacao'});
 const cups=isT?Math.round(T.mlT/250):T.agua;L.push({k:'agua',t:`Água: ${day.agua||0} de ${cups} copos`,ok:(day.agua||0)>=cups,auto:1,go:'#alimentacao'});
 if(T.kcal&&(day.items||[]).length)L.push({k:'kcal',t:`Calorias perto da meta: ${fmt(Math.round(tot.kcal),0)} de ${fmt(T.kcal,0)}`,ok:tot.kcal>=T.kcal*.85&&tot.kcal<=T.kcal*1.08,auto:1,go:'#alimentacao'});
 else if(T.kcal)L.push({k:'kcal',t:'Registrar as refeições do dia',ok:false,auto:1,go:'#alimentacao'});
 const pg=(m&&m.passos)||8000;L.push({k:'passos',t:`Passos: ${h.passos?fmt(h.passos,0):0} de ${fmt(pg,0)}`,ok:(h.passos||0)>=pg,auto:1});
 L.push({k:'sono',t:`Sono da noite passada: ${h.sono?fmt(h.sono,1)+' h':'não registrado'} (meta ${fmt((m&&m.sono)||7.5,1)} h)`,ok:(h.sono||0)>=((m&&m.sono)||7.5)-0.25,auto:1});
 if(m&&m.tipo==='emag'&&!isT)L.push({k:'core',t:'Core: 3 séries de prancha ou rollout (10 min)',ok:!!(h.m&&h.m.core)});
 if(m&&m.pesar!==0)L.push({k:'peso',t:'Pesar em jejum, depois do banheiro',ok:bwOn(d)!==null,auto:1});
 for(const k of ((m&&m.habs)||[])){const x=HABS.find(y=>y[0]===k);if(x)L.push({k:'h_'+k,t:x[1],ok:!!(h.h&&h.h[k]),hab:k})}
 return L}
const mScore=d=>{const L=missions(d);return L.length?Math.round(L.filter(x=>x.ok).length/L.length*100):0};
function streak(){let c=0,d=today();if(mScore(d)<70)d=shiftD(d,-1);while(mScore(d)>=70&&c<365){c++;d=shiftD(d,-1)}return c}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
function weekStats(end){const ds=Array.from({length:7},(_,i)=>shiftD(end,-i));const T=nutTargets();
 const w=ds.map(bwOn).filter(x=>x!==null),sl=ds.map(d=>hab(d).sono).filter(Boolean),st=ds.map(d=>hab(d).passos).filter(Boolean);
 return {ds,w,wAvg:avg(w),sono:avg(sl),passos:avg(st),treinos:ds.filter(trainedOn).length,protDays:T.p?ds.filter(d=>dayTot(d).p>=T.p*.9).length:0,logDays:ds.filter(d=>(ST.food[d]&&ST.food[d].items||[]).length).length,aguaDays:ds.filter(d=>(ST.food[d]&&ST.food[d].agua||0)>=T.agua).length,score:Math.round(avg(ds.map(mScore))||0)}}
function review(){const m=meta();if(!m)return null;const a=weekStats(today()),b=weekStats(shiftD(today(),-7));const out={a,b,msgs:[],act:null};
 const planned=+ST.prof.days||PR[ST.prof.prog].days.length;const rg=RATE[m.tipo];
 if(a.w.length<3||b.w.length<3){out.msgs.push(['Pesagens','Para o personal avaliar seu ritmo, pese-se pelo menos 3 vezes por semana, em jejum. A média da semana elimina as variações de água e intestino.'])}
 else{const rate=(a.wAvg-b.wAvg)/b.wAvg*100;out.rate=rate;const adh=a.logDays>=5&&a.protDays>=4&&a.treinos>=Math.min(planned,3);
  if(rate<rg[0]){out.msgs.push(['Ritmo rápido demais',`Você está mudando ${fmt(rate,2)}% por semana. Acima de 1% por semana, a perda de músculo tende a aumentar. Vamos acrescentar 150 kcal por dia.`]);out.act={kadj:150,t:'+150 kcal por dia'}}
  else if(rate>rg[1]){if(m.tipo!=='massa'){if(adh){const pAvg=a.passos||0,pg=m.passos||8000;if(pAvg<pg)out.msgs.push(['Ritmo lento',`Média de ${fmt(rate,2)}% por semana e você cumpriu o plano. Antes de cortar comida, vamos bater a meta de passos (média ${fmt(pAvg,0)} de ${fmt(pg,0)}).`]);else{out.msgs.push(['Ritmo lento',`Média de ${fmt(rate,2)}% por semana com o plano bem cumprido: hora de um ajuste pequeno. Vamos tirar 150 kcal por dia ou subir 2.000 passos.`]);out.act={kadj:-150,passos:2000,t:'−150 kcal por dia ou +2.000 passos'}}}
    else out.msgs.push(['Ritmo lento',`Média de ${fmt(rate,2)}% por semana. Antes de mudar as calorias, foque em cumprir o plano: registrar as refeições (${a.logDays}/7 dias), bater a proteína (${a.protDays}/7) e os treinos (${a.treinos}/${planned}).`])}
   else{out.msgs.push(['Ritmo rápido demais',`Ganho de ${fmt(rate,2)}% por semana: rápido demais para ganhar só músculo. Vamos tirar 150 kcal por dia.`]);out.act={kadj:-150,t:'−150 kcal por dia'}}}
  else if(m.tipo==='massa'&&rate<rg[0]){out.msgs.push(['Sem ganho',`Peso quase parado (${fmt(rate,2)}% por semana). Vamos acrescentar 150 kcal por dia.`]);out.act={kadj:150,t:'+150 kcal por dia'}}
  else out.msgs.push(['No ritmo certo',`Média de ${fmt(rate,2)}% por semana, dentro da faixa ideal. Mantenha tudo como está.`])}
 if(a.sono!==null&&a.sono<7)out.msgs.push(['Sono',`Média de ${fmt(a.sono,1)} h por noite. Em dieta, dormir pouco faz uma parte maior do peso perdido vir do músculo, e não da gordura. Prioridade da semana: ir para a cama 30 min mais cedo.`]);
 if(a.treinos<Math.min(planned,3))out.msgs.push(['Treinos',`${a.treinos} de ${planned} treinos na semana. A musculação é o que garante que o peso perdido seja gordura. Marque os dias na agenda.`]);
 if(a.protDays<4&&nutTargets().p)out.msgs.push(['Proteína',`Meta batida em ${a.protDays} de 7 dias. Inclua uma fonte de proteína em todas as refeições.`]);
 const fi=CHD.forca()[0];if(m.tipo==='emag'&&fi.length>=3){const l=fi[fi.length-1].v,p=fi[fi.length-3].v;if(l<p*0.95)out.msgs.push(['Força caindo','Seu índice de força caiu mais de 5%. Na definição, isso indica déficit grande ou pouco sono: o ideal é manter as cargas.'])}
 return out}
function weekPlan(){const P=PR[ST.prof.prog],n=Math.min(6,Math.max(2,+ST.prof.days||P.days.length)),m=meta();
 const pat={2:[1,0,0,1,0,0,0],3:[1,0,1,0,1,0,0],4:[1,1,0,1,1,0,0],5:[1,1,1,1,1,0,0],6:[1,1,1,1,1,1,0]}[n];let k=nextDay(ST.prof.prog);const emag=m&&m.tipo==='emag';
 const todayIdx=(new Date().getDay()+6)%7;
 return DIAS.map((dn,i)=>{let a;if(pat[i]){a={t:P.days[k%P.days.length].n,c:'tr'};k++}else if(i===6)a={t:emag?'Caminhada leve 30–45 min ou descanso':'Descanso',c:'off'};else a={t:emag?(i%2?'HIIT 20 min + core':'Caminhada inclinada 30 min'):'Cardio leve 20–30 min ou descanso',c:'card'};return Object.assign(a,{dn,now:i===todayIdx})})}
CHD.pw=()=>{const bw=[...(ST.prof.bw||[])].sort((a,b)=>a.d<b.d?-1:1).slice(-42);const pts=bw.map((b,i)=>{const win=bw.filter(x=>x.d<=b.d&&x.d>shiftD(b.d,-7));return {l:dl(b.d),v:Math.round(avg(win.map(x=>x.kg))*10)/10}});return [pts,{c:'var(--blue)',u:' kg',empty:'Pese-se algumas vezes para ver a tendência'}]};
CHD.score=()=>{const out=[];for(let i=13;i>=0;i--){const d=shiftD(today(),-i);out.push({l:dl(d),v:mScore(d)})}return [out,{bars:1,c:'#1f9d55',u:'%',lo:0,hi:100}]};
let pDay=null;
function vPersonal(){const m=meta();
 if(!m||pEdit){const mm=m||{tipo:ST.prof.goal==='hip'?'massa':'emag',alvo:'',cint:'',passos:8000,sono:7.5,dormir:'23:00',habs:['prato','plan','semref','tela','devagar']};PM=PM||JSON.parse(JSON.stringify(mm));
  return `<h1 class="sh">Seu Personal</h1><p class="sub">Defina o corpo que você quer. O Personal monta o plano completo (treino, cardio, passos, alimentação, água, sono e hábitos), acompanha seu dia e, toda semana, ajusta o plano conforme seus resultados.</p>
  <section class="panel"><h2>1. Qual é a meta?</h2><div class="obg">${MTIPOS.map(t=>`<button class="obc${PM.tipo===t[0]?' on':''}" data-pm="tipo:${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('')}</div>
  <div class="form" style="margin-top:14px"><label>Peso atual (kg)<input data-pmi="w0" inputmode="decimal" value="${esc(PM.w0||lastBw()||'')}"></label><label>Peso desejado (kg)<input data-pmi="alvo" inputmode="decimal" value="${esc(PM.alvo)}" placeholder="opcional"></label><label>Cintura desejada (cm)<input data-pmi="cint" inputmode="decimal" value="${esc(PM.cint)}" placeholder="opcional"></label></div></section>
  <section class="panel"><h2>2. Rotina</h2><div class="form"><label>Meta de passos por dia<input data-pmi="passos" inputmode="numeric" value="${esc(PM.passos)}"></label><label>Meta de sono (horas)<input data-pmi="sono" inputmode="decimal" value="${esc(PM.sono)}"></label><label>Horário de dormir<input data-pmi="dormir" type="time" value="${esc(PM.dormir)}"></label></div></section>
  <section class="panel"><h2>3. Hábitos para acompanhar</h2><p class="small">Escolha de 3 a 5. Pequenos comportamentos repetidos todo dia fazem mais diferença do que dietas radicais.</p><div class="obg sm">${HABS.map(([k,n])=>`<button class="obc${PM.habs.includes(k)?' on':''}" data-pmh="${k}"><b>${n}</b></button>`).join('')}</div></section>
  <div class="row obnav"><button class="pri big" data-pmsave>${m?'Salvar alterações':'Criar meu plano completo'}</button>${m?'<button class="sec" data-pmcancel>Cancelar</button>':''}</div>`}
 const d=pDay||today(),T=nutTargets(),L=missions(d),sc=mScore(d),h=hab(d),rv=review(),w=lastBw(),tipo=MTIPOS.find(t=>t[0]===m.tipo);
 const done=L.filter(x=>x.ok).length;
 const prog=m.alvo&&m.w0&&w?Math.max(0,Math.min(100,(m.w0-w)/(m.w0-m.alvo)*100)):null;
 const wks=m.alvo&&w?Math.abs(w-m.alvo)/(w*0.0075):null;const eta=wks?shiftD(today(),Math.round(wks*7)):null;
 const msg=coachMsg();
 return `${banner('ban_personal')}<h1 class="sh">Seu Personal</h1>${(()=>{try{return acompList()}catch(e){return ''}})()}
 <section class="pgoal"><div><p class="kick" style="margin:0;color:#ff8a98">Meta: ${tipo[1]}</p><h2>${w?fmt(w)+' kg':'Registre seu peso'}${m.alvo?` <small>→ ${fmt(m.alvo)} kg</small>`:''}</h2>
 ${prog!==null?`<div class="gbar"><i style="width:${prog.toFixed(1)}%"></i></div><p class="small" style="color:#c9cbd0">${fmt(prog,0)}% do caminho · ${eta?'no ritmo de 0,75% por semana, previsão: '+pdate(eta).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}):''}</p>`:''}
 <p class="pmsg">${msg}</p></div>
 <div class="ring" style="--p:${sc}"><b>${sc}</b><span>pontos hoje</span><small>${done} de ${L.length} missões · ${streak()} dia${streak()===1?'':'s'} seguido${streak()===1?'':'s'}</small></div></section>
 ${chatPanel()}
 <div class="dnav"><button class="sec" data-pday="-1" aria-label="Dia anterior">‹</button><b>${d===today()?'Hoje':pdate(d).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}</b><button class="sec" data-pday="1"${d>=today()?' disabled':''} aria-label="Próximo dia">›</button></div>
 <div class="pgrid"><section class="panel"><h2>Missões do dia</h2>${L.map(x=>`<div class="ms${x.ok?' ok':''}">${x.auto?`<span class="bx2">${x.ok?'✓':''}</span>`:`<button class="bx2 btn" data-msk="${x.hab?'h:'+x.hab:'m:'+x.k}" aria-pressed="${x.ok}" aria-label="Marcar">${x.ok?'✓':''}</button>`}<span>${x.t}</span>${x.go&&!x.ok?`<a class="mini" href="${x.go}">Ir</a>`:''}</div>`).join('')}<p class="small" style="margin-top:8px">As missões com quadrado cinza se completam sozinhas com os dados do treino, da alimentação e do check-in.</p></section>
 <section class="panel"><h2>Check-in</h2><form id="ckf" class="ckg">
 <label>Sono (horas)<input id="ck_sono" inputmode="decimal" value="${esc(h.sono||'')}" placeholder="7,5"></label>
 <label>Passos<input id="ck_passos" inputmode="numeric" value="${esc(h.passos||'')}" placeholder="8000"></label>
 <label>Peso em jejum (kg)<input id="ck_peso" inputmode="decimal" value="${esc(bwOn(d)||'')}" placeholder="kg"></label>
 <label>Bebida alcoólica (doses)<input id="ck_alc" inputmode="numeric" value="${esc(h.alc===undefined?'':h.alc)}" placeholder="0"></label>
 <div class="ckw"><span>Qualidade do sono</span><div class="rdb">${[1,2,3,4,5].map(v=>`<button type="button" class="rb" data-hk="sq:${v}" aria-pressed="${h.sq===v}">${v}</button>`).join('')}</div></div>
 <div class="ckw"><span>Estresse</span><div class="rdb">${[1,2,3,4,5].map(v=>`<button type="button" class="rb" data-hk="est:${v}" aria-pressed="${h.est===v}">${v}</button>`).join('')}</div></div>
 <div class="row" style="grid-column:1/-1;margin-top:4px"><button class="pri">Salvar check-in</button><span class="small">O app não lê os passos do celular sozinho: copie do app de saúde do seu celular.</span></div></form></section></div>
 <section class="panel"><h2>Revisão semanal do Personal</h2>${rv?`<div class="tiles" style="margin-bottom:12px"><div class="tile">Peso médio<b>${rv.a.wAvg?fmt(rv.a.wAvg,1):'—'}</b><span class="small">${rv.rate!==undefined?(rv.rate>0?'+':'')+fmt(rv.rate,2)+'% vs. semana anterior':'kg nos últimos 7 dias'}</span></div><div class="tile">Treinos<b>${rv.a.treinos}</b><span class="small">últimos 7 dias</span></div><div class="tile">Sono médio<b>${rv.a.sono?fmt(rv.a.sono,1)+' h':'—'}</b></div><div class="tile">Passos médios<b>${rv.a.passos?fmt(rv.a.passos,0):'—'}</b></div><div class="tile">Proteína<b>${rv.a.protDays}/7</b><span class="small">dias na meta</span></div><div class="tile">Pontos<b>${rv.a.score}</b><span class="small">média da semana</span></div></div>
 ${rv.msgs.map(x=>`<p class="rvm"><b>${x[0]}:</b> ${x[1]}</p>`).join('')}${rv.act?`<div class="row"><button class="pri" data-rvapply>Aplicar ajuste: ${rv.act.t}</button></div>`:''}
 ${ST.prof.kadj?`<p class="small">Ajustes já aplicados: ${ST.prof.kadj>0?'+':''}${ST.prof.kadj} kcal por dia${m.passos?` · meta de passos ${fmt(m.passos,0)}`:''}. <button class="mini" data-rvreset>Zerar ajustes</button></p>`:''}`:''}
 <p class="small">Ritmo-alvo: ${m.tipo==='emag'?'perder 0,5% a 1% do peso por semana':m.tipo==='massa'?'ganhar 0,15% a 0,4% por semana':'peso quase estável'}. O Personal nunca deixa as calorias abaixo do seu metabolismo basal estimado.</p></section>
 <section class="panel"><h2>Seu plano completo</h2><div class="wkp">${weekPlan().map(x=>`<div class="wd ${x.c}${x.now?' now':''}"><b>${x.dn}</b><span>${esc(x.t)}</span></div>`).join('')}</div>
 <div class="nutg" style="margin-top:14px"><div><b>${esc(PR[ST.prof.prog].n)}</b><span>programa de treino</span><small><a href="#programas">trocar</a></small></div><div><b>${T.kcal?fmt(T.kcal,0):'—'}</b><span>kcal por dia</span><small>${T.p?T.p+' g de proteína':''}</small></div><div><b>${fmt(T.ml/1000,1)} L</b><span>água</span><small>${fmt(T.mlT/1000,1)} L em dia de treino</small></div><div><b>${fmt(m.passos||8000,0)}</b><span>passos por dia</span></div><div><b>${fmt(m.sono||7.5,1)} h</b><span>de sono</span><small>na cama às ${esc(m.dormir||'23:00')}</small></div><div><b>${(m.habs||[]).length}</b><span>hábitos</span><small>${(m.habs||[]).map(k=>HABS.find(x=>x[0]===k)[1].split(' ').slice(0,3).join(' ')).join(' · ')}</small></div></div>
 ${m.tipo==='emag'?'<p class="how"><b>Sobre o abdômen definido:</b> treinar abdômen deixa o músculo mais forte e marcado, mas não escolhe de onde sai a gordura. Ele aparece quando a gordura do corpo todo cai: por isso o plano junta déficit moderado, musculação pesada, passos e sono. Acompanhe a cintura na aba Medidas a cada 2 semanas.</p>':''}
 <div class="row"><button class="sec" data-pmedit>Editar meta e hábitos</button><a class="sec lnkb" href="#medidas">Registrar cintura</a></div></section>
 <section class="panel"><h2>Tendência do peso</h2><p class="small">Média móvel de 7 dias: ignora o sobe e desce diário de água e intestino.</p>${fig('pw','Tendência do peso')}</section>
 <section class="panel"><h2>Pontos dos últimos 14 dias</h2>${fig('score','Pontuação diária')}</section>`}
function coachMsg(){const y=shiftD(today(),-1),hy=hab(y),hT=hab(today()),m=meta(),T=nutTargets(),n=ST.prof.name?ST.prof.name+', ':'';
 if(hT.sono&&hT.sono<6.5)return `${n}você dormiu ${fmt(hT.sono,1)} h. Hoje, treine normalmente mas sem buscar recordes, e tente estar na cama às ${esc(m.dormir||'23:00')}: noites curtas aumentam a fome e atrapalham a perda de gordura.`;
 if(T.p&&dayTot(y).p&&dayTot(y).p<T.p*.8)return `${n}ontem a proteína ficou em ${fmt(dayTot(y).p,0)} g de ${T.p} g. Hoje, comece o dia com uma fonte de proteína: ovos, iogurte ou whey.`;
 const s=streak();if(s>=3)return `${n}${s} dias seguidos acima de 70 pontos. É essa constância que transforma o corpo. Continue!`;
 if(mScore(y)>=80)return `${n}ontem foi um dia excelente (${mScore(y)} pontos). Repita a dose hoje.`;
 if(!trainedOn(today())&&sesWeek(today())<(+ST.prof.days||3))return `${n}seu próximo treino é ${PR[ST.prof.prog].days[nextDay(ST.prof.prog)].n}. Separe a hora na agenda.`;
 return `${n}foque nas missões de hoje. Dia perfeito não existe: 70 pontos já é um dia que conta.`}
function missionsCard(){if(!meta())return `<section class="where" style="--pc:#1f9d55"><div><p class="kick" style="margin:0">Personal</p><p class="wm">Defina o corpo que quer e o Personal monta o plano completo: treino, alimentação, água, sono e hábitos.</p></div><a class="pri lnkb" href="#personal">Criar meu plano</a></section>`;
 const d=today(),L=missions(d),sc=mScore(d),pend=L.filter(x=>!x.ok).slice(0,3);
 return `<section class="where mcard" style="--pc:#1f9d55"><div class="ring sm" style="--p:${sc}"><b>${sc}</b></div><div><p class="kick" style="margin:0">Personal · missões de hoje</p><p class="wm">${pend.length?pend.map(x=>esc(x.t.split(':')[0])).join(' · '):'Todas as missões cumpridas!'}</p></div><a class="sec lnkb" href="#personal">Abrir</a></section>`}
let pEdit=false,PM=null;

/* ---------- HIIT guiado ---------- */
const HW={
 hw1:{n:'HIIT iniciante sem equipamento',lv:'Iniciante',w:20,r:40,v:2,ex:['polichinelo','agachsalto','escalador','joelhoalto','pranchatoque'],d:'2 voltas de 5 exercícios: 20 s de trabalho e 40 s de descanso. Ótimo para começar.'},
 hw2:{n:'Tabata queima total',lv:'Intermediário',w:20,r:10,v:1,ex:['burpee','agachsalto','burpee','agachsalto','escalador','joelhoalto','escalador','joelhoalto'],d:'O Tabata clássico: 8 rodadas de 20 s no máximo com 10 s de pausa. Só 4 minutos, e duríssimos.'},
 hw3:{n:'HIIT com halteres',lv:'Intermediário',w:40,r:20,v:3,ex:['thruster','swing','renegada','afundosalto'],d:'3 voltas de 4 exercícios: 40 s de trabalho e 20 s de descanso. Use halteres leves.'},
 hw4:{n:'Abdômen e cardio',lv:'Todos',w:30,r:15,v:2,ex:['escalador','pranchatoque','canivete','russo','joelhoalto','pranchalat'],d:'2 voltas de 6 exercícios focados no core: 30 s de trabalho e 15 s de descanso. Combine com o treino de musculação.'},
 hw5:{n:'Corrida intervalada',lv:'Iniciante e intermediário',w:60,r:120,v:6,ex:['sprint'],lab:['Corra forte','Caminhe'],d:'6 tiros de 1 min de corrida forte com 2 min de caminhada. Aqueça 5 min caminhando antes.'},
 hw6:{n:'Sprints na bike ou esteira',lv:'Intermediário e avançado',w:20,r:70,v:10,ex:['sprint'],lab:['Tiro máximo','Pedale ou caminhe leve'],d:'10 tiros de 20 s no máximo com 70 s leve. Muito eficiente para condicionamento.'},
 hw7:{n:'Circuito metabólico',lv:'Avançado',w:45,r:15,v:3,ex:['devilpress','agachsalto','swing','burpee','escalador'],d:'3 voltas de 5 exercícios: 45 s de trabalho e 15 s de descanso. Exige técnica: diminua o ritmo se a execução cair.'},
 hw8:{n:'Baixo impacto (sem saltos)',lv:'Iniciante e articulações sensíveis',w:40,r:20,v:3,ex:['inchworm','socopeso','bearcrawl','stepuprap','pranchatoque','shuffle'],d:'3 voltas de 6 exercícios sem saltos: 40 s de trabalho e 20 s de descanso. Poupa joelhos e tornozelos (e os vizinhos de baixo) e ainda leva a frequência cardíaca lá em cima.'},
 hw9:{n:'Pliometria e potência',lv:'Avançado',w:20,r:40,v:3,ex:['tuckjump','broadjump','skater','estrela','afundosalto'],d:'3 voltas de 5 saltos: 20 s explosivos e 40 s de descanso. Qualidade acima de quantidade: se a aterrissagem piorar, pare. Faça longe de dias pesados de pernas.'},
 hw10:{n:'Halteres corpo inteiro',lv:'Intermediário e avançado',w:40,r:20,v:3,ex:['manmaker','snatchh','cleanpress','thruster','renegada'],d:'3 voltas de 5 movimentos completos com halteres leves: 40 s de trabalho e 20 s de descanso. No arranco, alterne o braço a cada repetição.'},
 hw11:{n:'Corda e abdômen',lv:'Todos',w:45,r:15,v:3,ex:['pularcorda','bicicleta','pularcorda','pranchajack'],d:'3 voltas alternando corda e core: 45 s de trabalho e 15 s de descanso. Sem corda, simule o movimento saltando no lugar.'},
 hw12:{n:'Finalizador de 5 minutos',lv:'Todos',w:30,r:10,v:1,ex:['sprawl','escalador','socopeso','agachsalto','bicicleta','polichinelo','burpee'],d:'7 exercícios de 30 s com 10 s de troca, sem voltas. Encaixe no fim da musculação nos dias de superiores.'},
 hw13:{n:'Barra metabólica',lv:'Avançado',w:30,r:30,v:4,ex:['thrusterb','pendlay','agachsalto','sprawl'],d:'4 voltas de 4 exercícios: 30 s de trabalho e 30 s de descanso. No thruster, use cerca de 30 a 40% da carga do seu agachamento.'}};
const hwSeq=k=>{const h=HW[k],out=[];for(let v=0;v<h.v;v++)h.ex.forEach((id,i)=>{const last=v===h.v-1&&i===h.ex.length-1;out.push({l:h.lab?h.lab[0]:EX[id].n,s:h.w,h:1});if(!last){const nx=h.ex[(i+1)%h.ex.length];out.push({l:h.lab?h.lab[1]:'Descanso · próximo: '+EX[nx].n,s:h.r})}});return out};
const hwMin=k=>Math.round(hwSeq(k).reduce((t,x)=>t+x.s,0)/60);
let selHW='hw1';
function hwPanel(){const h=HW[selHW];
 return `<h2 style="font-size:30px;margin:28px 0 6px">Treinos de HIIT guiados</h2><p class="sub">Escolha um treino: o cronômetro diz qual exercício fazer, quando descansar e qual vem depois. Ao terminar, o cardio fica salvo sozinho.</p>
 <div class="chips" style="margin-bottom:12px">${Object.entries(HW).map(([k,x])=>`<button class="chip" data-hw="${k}" aria-pressed="${k===selHW}">${x.n}</button>`).join('')}</div>
 <section class="panel cbig"><div><p class="kick" style="margin:0">${h.lv} · ${hwMin(selHW)} min · ${h.w} s / ${h.r} s</p><h2>${h.n}</h2><p>${h.d}</p><button class="pri gphwb" data-ghw="hw_${selHW}">▶ Modo guiado em tela cheia</button>
 <div class="hwx">${[...new Set(h.ex)].map(id=>`<button class="hwi" data-show="${id}">${media(id)}<span>${esc(EX[id].n)}</span></button>`).join('')}</div></div>${ctBox('hw_'+selHW)}</section>
 <p class="small">HIIT é intenso: faça no máximo 2 a 3 vezes por semana, em dias sem treino pesado de pernas, e pare se sentir dor no peito, tontura ou falta de ar fora do normal.</p>`}

/* ---------- calorias gastas e saldo ---------- */
const MET={liss:5,camin:6,escada:8,hiit:8.8,tabata:8.8,corda:10,circ:8,caminhada:4.3,corrida:7,hw:8};
function burnOn(d){const w=lastBw();if(!w)return {t:0,L:[]};const L=[];for(const s of ST.ses.filter(x=>x.date===d)){if(s.ex.length){const min=s.min||Math.round(s.ex.reduce((t,e)=>t+e.s.length,0)*2.5);L.push({n:'Musculação · '+s.dn,min,k:Math.round(5*w*min/60)})}
  if(s.cardio){const p=s.cardio.p,met=MET[p]||(String(p).startsWith('hw_')?MET.hw:6);L.push({n:(CARD[p]?CARD[p].n:HW[String(p).slice(3)]?HW[String(p).slice(3)].n:'Cardio'),min:s.cardio.min,k:Math.round(met*w*s.cardio.min/60)})}}
 const h=hab(d);if(h.passos>0)L.push({n:`Passos (${fmt(h.passos,0)})`,min:0,k:Math.round(h.passos*0.0005*w)});
 return {t:L.reduce((a,b)=>a+b.k,0),L}}
function kcalCounter(d,T,tot){if(!T.kcal)return '';const b=burnOn(d),rest=T.kcal-tot.kcal,p=Math.min(100,tot.kcal/T.kcal*100);
 return `<section class="panel kc"><div class="kcr" style="--p:${p.toFixed(1)}"><b>${fmt(Math.abs(Math.round(rest)),0)}</b><span>${rest>=0?'kcal restantes':'kcal acima da meta'}</span></div>
 <div class="kcs"><div><span>Meta do dia</span><b>${fmt(T.kcal,0)}</b></div><div><span>Consumidas</span><b>${fmt(Math.round(tot.kcal),0)}</b></div><div><span>Gasto em exercícios</span><b>${fmt(b.t,0)}</b><small>estimado</small></div></div>
 <form id="qkf" class="fform qk"><label>Registro rápido (kcal)<input id="qk_k" inputmode="numeric" class="inp" placeholder="kcal"></label><label>Proteína (g)<input id="qk_p" inputmode="numeric" class="inp" placeholder="opcional"></label><label class="grow">Descrição<input id="qk_n" maxlength="40" placeholder="Ex.: almoço no restaurante"></label><button class="sec">Adicionar</button></form>
 ${b.L.length?`<details style="margin-top:8px"><summary class="small">Como o gasto foi estimado</summary><ul class="small" style="margin:6px 0 0;padding-left:18px">${b.L.map(x=>`<li>${esc(x.n)}${x.min?' · '+x.min+' min':''}: ~${x.k} kcal</li>`).join('')}</ul></details>`:''}
 <p class="small" style="margin-top:6px">A meta já considera seus treinos (pelo nível de atividade). O gasto dos exercícios aparece como referência, calculado por equivalentes metabólicos (METs): não é para "comer de volta". Relógios e apps costumam superestimar esse gasto.</p></section>`}

/* ---------- Personal IA (chat) ---------- */
let SMP=null,CHAT=[],chatBusy=false,chatCtl=null,chatOff=true;
try{CHAT=JSON.parse(localStorage.getItem('bh_chat')||'[]')||[]}catch(e){CHAT=[]}
const saveChat=()=>{try{localStorage.setItem('bh_chat',JSON.stringify(CHAT.slice(-30)))}catch(e){}};
function ctxText(){const p=ST.prof,m=meta(),T=nutTargets(),d=today(),tot=dayTot(d),rv=m?review():null,P=PR[p.prog];
 const ses=[...ST.ses].sort((a,b)=>b.ts-a.ts).slice(0,6).map(s=>`- ${s.date}: ${s.dn}${s.ex.length?` · ${s.ex.reduce((t,e)=>t+e.s.length,0)} séries · volume ${s.vol} kg${s.perf?` · desempenho ${s.perf.dv>0?'+':''}${s.perf.dv}%`:''}`:''}${s.cardio?` · cardio ${s.cardio.min} min`:''}${typeof s.rpe==='number'?` · esforço ${s.rpe}/10`:''}`).join('\n')||'- nenhum treino registrado';
 const ps=planState(),B=bests(),top=Object.entries(B).sort((a,b)=>b[1].v-a[1].v).slice(0,6).map(([k,v])=>`${EX[k].n} ${fmt(v.v,1)} kg`).join('; ');
 const L=missions(d).map(x=>`${x.ok?'[feito]':'[pendente]'} ${x.t}`).join('\n');
 return `DADOS DO ALUNO (do app FORJA, hoje ${d}):
Nome: ${p.name||'não informado'} · idade ${p.age||'?'} · sexo ${p.sex==='m'?'masculino':p.sex==='f'?'feminino':'?'} · altura ${p.h||'?'} cm · peso atual ${lastBw()||'?'} kg
Objetivo: ${p.goal}${m?` · meta corporal: ${MTIPOS.find(t=>t[0]===m.tipo)[1]}${m.alvo?`, peso desejado ${m.alvo} kg`:''}${m.cint?`, cintura desejada ${m.cint} cm`:''}`:''}
Nível: ${p.lvl} · dias por semana: ${p.days} · equipamento: ${p.eq==='db'?'só halteres':'barra e halteres'}${p.lim&&p.lim.length?' · queixas: '+p.lim.join(', '):''}
Programa: ${P.n} (treinos: ${P.days.map(x=>x.n).join(' | ')}) · próximo treino: ${P.days[nextDay(p.prog)].n}
${ps&&!ps.future?`Plano 12 semanas: semana ${ps.wk}, fase ${ps.ph.n}`:'Sem plano de 12 semanas ativo'}
Metas diárias: ${T.kcal||'?'} kcal, proteína ${T.p||'?'} g, carbo ${T.c||'?'} g, gordura ${T.g||'?'} g, água ${fmt(T.ml/1000,1)} L
Hoje: consumiu ${Math.round(tot.kcal)} kcal e ${Math.round(tot.p)} g de proteína; gasto estimado em exercícios ${burnOn(d).t} kcal
Missões de hoje (${mScore(d)} pontos):
${L}
Últimos 7 dias: treinos ${rv?rv.a.treinos:'?'}, sono médio ${rv&&rv.a.sono?fmt(rv.a.sono,1)+' h':'?'}, passos médios ${rv&&rv.a.passos?Math.round(rv.a.passos):'?'}, peso médio ${rv&&rv.a.wAvg?fmt(rv.a.wAvg,1)+' kg':'?'}${rv&&rv.rate!==undefined?`, variação ${fmt(rv.rate,2)}%/semana`:''}
Revisão semanal do app: ${rv?rv.msgs.map(x=>x[0]+': '+x[1]).join(' | '):'sem meta definida'}
Treinos recentes:
${ses}
Melhores marcas (1RM estimado): ${top||'sem registros'}
Suplementos: ${(p.supl||[]).map(s=>s.n+' '+s.dose).join(', ')||'nenhum cadastrado'}`}
const RULES=`Você é o Personal FORJA, um personal trainer virtual dentro do app de treino FORJA. Responda em português do Brasil, como um personal experiente: direto, caloroso e prático, em no máximo ~180 palavras, com listas curtas quando ajudar. Use os DADOS DO ALUNO abaixo para personalizar (são do próprio app e podem estar incompletos; nunca invente dados).
Regras:
- Não faça diagnóstico nem indique medicamentos. Com dor forte, lesão, dor no peito, tontura, falta de ar ou condição de saúde, oriente procurar médico ou fisioterapeuta.
- Nada de dietas extremas, jejuns longos, calorias abaixo do metabolismo basal ou perda acima de 1% do peso por semana. Se houver sinais de relação difícil com comida ou com o corpo, acolha e sugira apoio profissional.
- Suplementos: só os bem estudados (creatina, whey, cafeína) em doses usuais; sugira nutricionista para dieta detalhada.
- Para treinos, prefira exercícios da biblioteca do app (nomes como aparecem nos dados) com séries, repetições e descanso.
- Se faltar um dado, diga qual registrar no app (peso, sono, refeições…).
- Lembre, quando fizer sentido, que você é uma IA e não substitui um profissional de educação física com CREF.`;
const QP=['Como foi minha semana?','Monte um HIIT de 15 minutos para hoje','Estou sem tempo hoje: o que fazer?','O que comer depois do treino?','Por que meu peso não está caindo?','Estou com pouca energia, treino ou descanso?'];
function chatPanel(){if(chatOff)return '';
 return `<section class="panel chat"><div class="chh"><div><h2>Converse com seu Personal</h2><p class="small">Ele responde como uma IA, usando seus dados do app. As respostas usam a sua conta do Claude.</p></div>${CHAT.length?'<button class="mini" data-chclear>Limpar conversa</button>':''}</div>
 <div class="chl" id="chl">${CHAT.length?CHAT.map(t=>`<div class="bub ${t.role==='user'?'me':'ai'}">${esc(t.content).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}</div>`).join(''):'<p class="small">Pergunte qualquer coisa sobre seu treino, alimentação, sono ou evolução. Exemplos:</p>'}<div class="bub ai" id="chlive" hidden></div></div>
 <div class="chips" style="margin:8px 0">${QP.map(q=>`<button class="chip" data-qp="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <form id="chf" class="chf"><input id="chi" maxlength="600" placeholder="Escreva para o seu Personal…" autocomplete="off"><button class="pri" id="chsend">Enviar</button><button type="button" class="sec" id="chstop" hidden>Parar</button></form></section>`}
async function chatSend(q){q=String(q||'').trim();if(!q||chatBusy)return;if(!window.claude||!window.claude.use){toast('O chat funciona dentro do Claude.');return}
 if(!SMP){try{SMP=await claude.use('sample')}catch(e){SMP=null}}if(!SMP){chatOff=true;toast('O chat com IA não está disponível aqui.');route(true);return}
 CHAT.push({role:'user',content:q});saveChat();chatBusy=true;route(true);
 const live=$('#chlive');if(live){live.hidden=false;live.textContent='Pensando…'}$('#chsend')&&($('#chsend').disabled=true);const st=$('#chstop');if(st)st.hidden=false;
 const el=$('#chl');if(el)el.scrollTop=el.scrollHeight;
 chatCtl=new AbortController();const turns=[{role:'user',content:RULES+'\n\n'+ctxText()+'\n\nA conversa com o aluno vem a seguir.'},...CHAT.slice(-12)];
 try{const r=await SMP(turns,{cache:false,signal:chatCtl.signal,onText:({text})=>{const lv=$('#chlive');if(lv){lv.innerHTML=esc(text).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');const c=$('#chl');if(c)c.scrollTop=c.scrollHeight}}});
  CHAT.push({role:'assistant',content:r.text+(r.truncated?'\n\n(resposta cortada)':'')})}
 catch(e){const c=e&&e.code;if(e&&e.text)CHAT.push({role:'assistant',content:e.text+'\n\n(interrompida)'});
  if(c==='not_granted'||c==='sampling_disabled'||c==='not_declared'||c==='capability_disabled'||c==='capability_removed'){chatOff=true;toast('O chat com IA não foi liberado nesta conta.')}
  else if(c==='rate_limited')toast(e.reason==='usage_limit'?'Seu limite de uso do Claude foi atingido. Tente mais tarde.':'Muitas mensagens seguidas. Aguarde um pouco.');
  else if(c==='refused'){CHAT.push({role:'assistant',content:'Não posso ajudar com isso. Que tal perguntar de outro jeito?'})}
  else if(c!=='cancelled')toast('Não consegui responder agora. Tente de novo.')}
 chatBusy=false;chatCtl=null;saveChat();route(true);const c2=$('#chl');if(c2)c2.scrollTop=c2.scrollHeight}

/* ---------- identidade visual (imagens do ChatGPT) ---------- */
let BRAND={},BREF=null;
const BRANDK=[['logo','Logo (símbolo)','logo.png','lg'],['capa','Capa da tela inicial','capa.png',''],['ban_treino','Banner do treino de hoje','banner-treino.png',''],['ban_personal','Banner do Personal','banner-personal.png',''],['ban_cardio','Banner do Cardio','banner-cardio.png',''],['ban_alim','Banner da Alimentação','banner-alimentacao.png',''],['avatar','Avatar (ilustração da aba Medidas)','avatar.png',''],['sp_costas','Especialização · Costas Monstruosas','esp-costas.png',''],['sp_vshape','Especialização · Shape em V','esp-vshape.png',''],['sp_peito','Especialização · Peitoral de Aço','esp-peito.png',''],['sp_bracos','Especialização · Braços Gigantes','esp-bracos.png',''],['sp_ombros','Especialização · Ombros 3D','esp-ombros.png',''],['sp_pernas','Especialização · Pernas de Pilar','esp-pernas.png',''],['sp_posterior','Especialização · Glúteos e Posteriores','esp-posterior.png',''],['sp_panturrilha','Especialização · Panturrilhas Rebeldes','esp-panturrilha.png',''],['sp_abdomen','Especialização · Abdômen Trincado','esp-abdomen.png',''],['sp_antebraco','Especialização · Pegada de Ferro','esp-antebraco.png',''],['sp_trapezio','Especialização · Trapézio de Touro','esp-trapezio.png',''],['sp_basicos','Especialização · Força Bruta','esp-basicos.png','']];
const bimg=k=>okId(BRAND[k])?U(BRAND[k]):null;
const BTX={ban_treino:['Treino de hoje','','dk'],ban_personal:['Personal','','lt'],ban_cardio:['Cardio','','dk'],ban_alim:['Alimentação','','lt'],avatar:['Medidas','','dk']};
const banner=k=>{if(!bimg(k))return '';const t=BTX[k];return `<div class="banner ${t?t[2]:''}"><img src="${bimg(k)}" alt="">${t?`<div class="btx"><b>${t[0]}</b>${t[1]?`<span>${t[1]}</span>`:''}</div>`:''}</div>`};
function paintBrand(){const b=$('#brand');if(!b)return;const cur=b.querySelector('img,svg');if(bimg('logo')){if(cur.tagName!=='IMG'){const i=document.createElement('img');i.alt='';cur.replaceWith(i)}b.querySelector('img').src=bimg('logo');const fi=document.querySelector('link[rel=icon]');if(fi)fi.href=bimg('logo')}}
async function prepBig(f){if(!/^image\/(png|jpeg|webp)$/.test(f.type))return f;try{const b=await createImageBitmap(f);const sc=Math.min(1,1800/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*sc);c.height=Math.round(b.height*sc);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/webp',.88));return o&&o.type==='image/webp'&&o.size<f.size?o:f}catch(e){return f}}
async function upBrand(k,f){if(!ASSETS||!BREF)throw new Error('no');const b=await prepBig(f);const r=await ASSETS.upload(b,{type:b.type});const old=BRAND[k];BRAND=Object.assign({},BRAND,{[k]:r.id});await BREF.set(JSON.parse(JSON.stringify(BRAND)));if(okId(old))ASSETS.delete(old).catch(()=>{});paintBrand()}
function brandPanel(){return `<section class="panel"><h2>Identidade visual</h2><p class="small">Gere as imagens no ChatGPT com o arquivo de prompts visuais e envie aqui. Sem imagem, o app usa o visual padrão.</p>
 ${ASSETS&&BREF?`<div class="brandg">${BRANDK.map(([k,n,fn,cl])=>`<div class="bslot ${cl}"><b>${n}</b><div class="pv">${bimg(k)?`<img src="${bimg(k)}" alt="">`:'sem imagem'}</div><span class="small">arquivo: ${fn}</span><div class="row" style="margin:0"><label class="sec up">Enviar<input type="file" accept="image/png,image/jpeg,image/webp" data-brand="${k}" hidden></label>${bimg(k)?`<button class="mini" data-brdel="${k}">Remover</button>`:''}</div></div>`).join('')}</div>`:'<p class="how">O envio aparece quando você abre o app pela sua conta, como dono.</p>'}</section>`}
/* ---------- roteamento ---------- */
const VIEWS={hoje:vHoje,ficha:vFicha,programas:vProgramas,exercicios:vExercicios,cardio:vCardio,plano:vPlano,medidas:vMedidas,personal:vPersonal,inicio:vInicio,alimentacao:vAlim,evolucao:vEvolucao,dicas:vDicas,tecnicas:vDicas,musica:vMusica,perfil:vPerfil};
function route(keep){const v=(location.hash||'').slice(1);const name=VIEWS[v]?v:'hoje';const y=window.scrollY;
 const el=$('#view');el.innerHTML=VIEWS[name]();wire(el);try{acompBadge()}catch(e){}if(name==='hoje'&&ST.prof.lean!==false)noIcons(el);
 document.body.classList.toggle('obmode',name==='inicio');if(name==='hoje')initAct();const nm=name==='tecnicas'?'dicas':name;document.querySelectorAll('#tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+nm?'page':'false'));ctPaint();
 chartRO.disconnect();document.querySelectorAll('svg[data-chart]').forEach(c=>chartRO.observe(c));drawCharts();
 if(keep)window.scrollTo(0,y)}
addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});

/* ---------- interações ---------- */
let tt=0;function bkWarn(){if(!ST.ses.length)return '';const d=ST.prof.bk?(Date.now()-ST.prof.bk)/864e5:999;if(d<7)return '';return `<a class="bkw" href="#perfil">${ST.prof.bk?`Seu último backup tem ${Math.floor(d)} dias.`:'Você ainda não fez backup.'} Os dados ficam só neste aparelho: toque para exportar.</a>`}
async function exportBk(share){toast('Preparando o backup…');try{const o=await buildBackup(ST,DR);const name='forja-backup-'+today()+'.json',txt=JSON.stringify(o);
 if(share){try{if(await shareFile(name,txt)){ST.prof.bk=Date.now();saveProf();route(true);return}}catch(e){if(e&&e.name==='AbortError')return}}
 downloadFile(name,txt);ST.prof.bk=Date.now();saveProf();route(true);toast(`Backup salvo: ${ST.ses.length} treinos, ${Object.keys(o.photos).length} fotos.`)}catch(e){toast('Não foi possível gerar o backup.')}}
async function importFile(f){toast('Lendo o backup…');try{const r=await readBackup(await f.text());const o=r.st;
 const known=new Set(ST.ses.map(s=>s.id));let n=0;for(const x of o.ses)if(x&&x.id&&Array.isArray(x.ex)&&!known.has(x.id)){ST.ses.push(x);n++}
 const food=o.food||{};for(const k in food)if(!ST.food[k])ST.food[k]=food[k];
 const oldPh=ST.prof.photos||[];const bk=ST.prof.bk;ST.prof=Object.assign(ST.prof,o.prof);ST.prof.photos=oldPh.concat(o.prof.photos||[]);if(bk)ST.prof.bk=bk;
 if(r.drafts&&!Object.keys(DR).length){DR=r.drafts;saveDrafts()}
 try{loadCustom()}catch(e){}if(!PR[ST.prof.prog])ST.prof.prog='fb';saveProf();route(true);toast(`Backup importado: ${n} treinos novos, ${r.nPhotos} fotos.`)}catch(e){toast('Arquivo de backup inválido.')}}
async function offlineAll(){const m=$('#offmsg');if(!('caches' in window)){toast('Este navegador não permite uso offline.');return}
 const urls=Object.values(IMG).flatMap(x=>[x.a,x.b].filter(Boolean));let ok=0;const c=await caches.open('forja-img');
 for(const u of urls){try{if(!(await c.match(u))){const r=await fetch(u);if(r.ok)await c.put(u,r)}ok++}catch(e){}if(m)m.textContent=`Baixando imagens: ${ok} de ${urls.length}…`}
 if(m)m.textContent=ok===urls.length?`Pronto: ${ok} imagens disponíveis offline.`:`Baixadas ${ok} de ${urls.length}. Tente de novo com internet.`}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)}
let ac=null;function beep(){try{if(!ac)return;[0,.25,.5].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g).connect(ac.destination);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.15)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
const R={end:0,tot:1,id:0};
function rt(){const left=Math.max(0,Math.ceil((R.end-Date.now())/1000));$('#rtime').textContent=mmss(left);$('#rbar').style.width=(100*left/R.tot)+'%';if(left<=0){clearInterval(R.id);$('#rlab').textContent='Bora para a próxima série!';beep();setTimeout(()=>{if(Date.now()>=R.end)$('#rest').hidden=true},6000)}}
function startRest(sec){R.end=Date.now()+sec*1000;R.tot=sec;$('#rlab').textContent='Descanso';$('#rest').hidden=false;clearInterval(R.id);R.id=setInterval(rt,250);rt()}
$('#radd').onclick=()=>{R.end+=15000;R.tot+=15;clearInterval(R.id);R.id=setInterval(rt,250);rt()};
$('#rskip').onclick=()=>{clearInterval(R.id);$('#rest').hidden=true};
function openEx(id){const x=EX[id],b=bests()[id],h=hist(id);
 $('#mbody').innerHTML=`<div class="det"><div>${media(id)}${IMG[id]?'':'<p class="small" style="margin-top:6px">Silhueta clara = posição final do movimento.</p>'}</div><div><p class="kick" style="margin-top:4px">${x.g} · ${EQN[x.eq]}</p><h2>${esc(x.n)}</h2>
 <p style="margin:8px 0 0"><b>Principais:</b> ${esc(x.m)}<br><b>Auxiliares:</b> ${esc(x.m2)}</p>${regBlock(id)}
 ${GP||HG?'':`<button class="pri gpsolo" data-gsolo="${id}">▶ Treinar este exercício (guiado)</button>`}<h3 style="font-size:22px;margin-top:14px">Como fazer</h3><ol>${x.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ol>
 <h3 style="font-size:22px;margin-top:10px">Evite</h3><ul>${x.x.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
 <p class="small" style="margin-top:12px">${b?`Seu recorde: ${fmt(b.kg)} kg × ${b.r} (1RM est. ${fmt(b.v,1)} kg) · ${h.length} treino${h.length>1?'s':''} registrado${h.length>1?'s':''}`:'Ainda sem registros deste exercício.'}</p></div></div>`;
 $('#modal').hidden=false;wire($('#mbody'));$('#mclose').focus()}
const closeM=()=>{$('#modal').hidden=true};
const MD=$('#modal');
MD.addEventListener('click',async e=>{if(e.target.closest('#toevo')){closeM();return}const t=e.target.closest('button');if(!t)return;if(t.id==='mclose2'){closeM();return}
 if(t.dataset.copyp){const p=promptFor(t.dataset.copyp);try{await navigator.clipboard.writeText(p);toast('Prompt copiado. Cole no ChatGPT.')}catch(err){const ta=MD.querySelector('details textarea');MD.querySelector('details').open=true;ta.focus();ta.select();toast('Selecione o texto e copie.')}}
 if(t.dataset.rmimg){const id=t.dataset.rmimg,m=IMG[id];if(!t.dataset.arm){t.dataset.arm=1;t.textContent='Confirmar remoção?';return}
  delete IMG[id];try{await saveImgs();for(const k of ['a','b'])if(m&&okId(m[k]))ASSETS.delete(m[k]).catch(()=>{});toast('Imagens removidas.');openEx(id);route(true)}catch(err){IMG[id]=m;toast('Não foi possível remover.')}}
});
MD.addEventListener('change',async e=>{const t=e.target;if(!t.dataset.up||!t.files[0])return;const id=t.dataset.up;toast('Enviando imagem…');
 try{await upImg(id,t.dataset.slot,t.files[0]);toast('Imagem salva!');openEx(id);route(true)}catch(err){upErr(err)}});
$('#mclose').onclick=closeM;$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});

const V=$('#view');
V.addEventListener('focusin',e=>{const c=e.target.closest&&e.target.closest('.ex[data-i]');if(c&&e.target.matches('input,button.chk'))setAct(c)});
V.addEventListener('input',e=>{const t=e.target;
 if(t.id==='avd'){avIdx=+t.value;const b=document.getElementById('avbox');if(b)b.innerHTML=avatarSVG();const ms=measSorted(),l=document.getElementById('avdl');if(l&&ms[avIdx])l.textContent=pdate(ms[avIdx].d).toLocaleDateString('pt-BR');return}
 if(t.id==='cmpR'||t.id==='cmpO'){if(t.id==='cmpR')cmpR=+t.value;else cmpO=+t.value;const x=document.getElementById('cmpx');if(x){x.style.setProperty('--r',t.value+'%');x.style.setProperty('--o',t.value/100)}return}
 if(t.dataset.pmi&&PM){PM[t.dataset.pmi]=t.value;return}
 if(t.dataset.obi&&OB){OB[t.dataset.obi]=t.value;return}
 if(t.dataset.ed&&ED){edSet(t.dataset.ed,t.value);return}
 if(t.dataset.cmin!==undefined){const dr=draft(ST.prof.prog,selDay);const v=parseInt(t.value,10);dr.cardio={p:(dr.cardio&&dr.cardio.p)||t.closest('.cardio').querySelector('[data-cp]').value,min:v>0?v:''};saveDrafts();return}
 if(t.dataset.k){const dr=draft(ST.prof.prog,selDay);const v=t.value.replace(',','.');dr.x[+t.dataset.i][+t.dataset.j][t.dataset.k]=v===''?'':(isNaN(+v)?'':+v);saveDrafts()}
});
V.addEventListener('change',async e=>{const t=e.target;
 if(t.dataset.ed&&ED){edSet(t.dataset.ed,t.value);return}
 if(t.dataset.brand&&t.files&&t.files[0]){toast('Enviando imagem…');try{await upBrand(t.dataset.brand,t.files[0]);toast('Imagem salva!');route(true)}catch(err){upErr(err)}return}
 if(t.dataset.ph&&t.files&&t.files[0]){toast('Salvando foto…');try{const b=await prep(t.files[0]);const a=await savePhotoBlob(b);const d=today();const old=(ST.prof.photos||[]).find(x=>x.d===d&&x.p===t.dataset.ph);ST.prof.photos=(ST.prof.photos||[]).filter(x=>x!==old).concat({d,p:t.dataset.ph,a});saveProf();if(old)delPhoto(old.a);cmpB=d;route(true);toast('Foto salva neste aparelho.')}catch(err){toast('Não foi possível salvar a foto.')}return}
 if(t.id==='bimp'&&t.files&&t.files[0]){importFile(t.files[0]);t.value='';return}
 if(t.id==='avg'){avGhost=t.checked;const b=document.getElementById('avbox');if(b)b.innerHTML=avatarSVG();return}if(t.id==='ava'){avAmp=t.checked;const b=document.getElementById('avbox');if(b)b.innerHTML=avatarSVG();return}if(t.id==='cA'){cmpA=t.value;route(true);return}if(t.id==='cB'){cmpB=t.value;route(true);return}if(t.id==='cP'){cmpP=t.value;route(true);return}
 if(t.id==='bulk'){const fs=[...t.files],bad=[];let ok=0;
  for(const [n,f] of fs.entries()){const m=f.name.toLowerCase().match(/^([a-z0-9]+)(?:[-_ ]?([12]))?(?:\s*\(\d+\))?\.(png|jpe?g|webp|gif)$/);
   const bk=BRANDK.find(x=>x[2].replace('.png','')===f.name.toLowerCase().replace(/\.(png|jpe?g|webp)$/,''));if(bk){try{await upBrand(bk[0],f);ok++}catch(err){bad.push(f.name)}continue}
   if(!m||!EX[m[1]]){bad.push(f.name);continue}toast(`Enviando ${n+1} de ${fs.length}…`);
   try{await upImg(m[1],m[2]==='2'?'b':'a',f);ok++}catch(err){bad.push(f.name)}}
  toast(`${ok} imagem${ok===1?'':'ns'} enviada${ok===1?'':'s'}.${bad.length?' Não reconhecidas: '+bad.slice(0,4).join(', ')+(bad.length>4?'…':''):''}`);route(true);return}
 if(t.dataset.swap!==undefined&&t.value){const i=+t.dataset.swap,pk=ST.prof.prog,D=getDay(pk,selDay),k=pk+':'+selDay;
  if(i<D.base){ST.prof.swaps=Object.assign({},ST.prof.swaps,{[k+':'+i]:t.value})}else{const xt=[...(ST.prof.extra||{})[k]];xt[i-D.base]=[t.value,...xt[i-D.base].slice(1)];ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:xt})}
  const dr=draft(pk,selDay);dr.x[i]=freshSets(getDay(pk,selDay).ex[i]);saveDrafts();saveProf();toast('Exercício trocado. Vale para os próximos treinos também.');route(true);return}
 if(t.dataset.cp!==undefined){const dr=draft(ST.prof.prog,selDay);dr.cardio={p:t.value,min:(dr.cardio&&dr.cardio.min)||''};saveDrafts();if(CT.p&&!CT.run)ctReset();route(true);return}
 if(t.id==='msel'){mSel=t.value;drawCharts();return}
 if(t.id==='cps'){selCardio=t.value;route(true);return}
 if(t.dataset.tech!==undefined&&t.value){ST.prof.techs=Object.assign({},ST.prof.techs,{[ST.prof.prog+':'+selDay+':'+t.dataset.tech]:t.value});saveProf();route(true);toast('Técnica alterada.');return}
 if(t.id==='addx'&&t.value){const pk=ST.prof.prog,k=pk+':'+selDay;const xt=[...(((ST.prof.extra||{})[k])||[]),[t.value,3,8,12,60,'f','1/1']];ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:xt});saveProf();route(true);toast('Exercício adicionado ao treino.');return}
 if(t.dataset.pf){const k=t.dataset.pf;if(k==='pl'&&t.value&&!/^https:\/\/\S+$/.test(t.value.trim())){toast('Cole um link que comece com https://');return}ST.prof[k]=k==='days'?+t.value:t.value.trim();if(k==='age'||k==='h'){const n=parseInt(t.value,10);ST.prof[k]=n>0?n:'';saveProf();return}if(k==='sex'){ST.prof.sex=t.value;saveProf();return}if(k==='kcal'||k==='ptn'){const n=parseInt(t.value,10);ST.prof[k]=n>0?n:'';saveProf();route(true);return}const soft=k==='name'||k==='pl'||k==='maq';if(!soft){DR={};saveDrafts()}saveProf();if(!soft)route(true);else if(k==='pl')toast('Playlist salva.')}
 if(t.id==='chsel'){chEx=t.value;drawChart()}
});
V.addEventListener('submit',e=>{if(e.target.id==='chf'){e.preventDefault();const v=$('#chi').value;chatSend(v);return}
 if(e.target.id==='qkf'){e.preventDefault();const k=parseInt($('#qk_k').value,10),pp=parseInt($('#qk_p').value,10)||0;if(!(k>0&&k<5000)){toast('Informe as calorias.');return}const d=fd();const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);day.items=[...day.items,{m:$('#fm')?$('#fm').value:'almoco',n:($('#qk_n').value.trim()||'Registro rápido').slice(0,40),u:'registro rápido',q:1,kcal:k,p:pp,c:0,g:0}];saveFood(d);route(true);toast(k+' kcal adicionadas.');return}
if(e.target.id==='ckf'){e.preventDefault();const d=pDay||today(),num=id=>{const x=parseFloat($(id).value.replace(',','.'));return isNaN(x)?undefined:x};
 const sono=num('#ck_sono'),passos=num('#ck_passos'),peso=num('#ck_peso'),alc=num('#ck_alc');const patch={};
 if(sono!==undefined){if(sono<0||sono>16){toast('Confira as horas de sono.');return}patch.sono=sono}if(passos!==undefined)patch.passos=Math.round(Math.min(100000,Math.max(0,passos)));if(alc!==undefined)patch.alc=Math.max(0,Math.round(alc));
 setHab(d,patch);if(peso!==undefined){if(peso<20||peso>400){toast('Confira o peso.');return}ST.prof.bw=(ST.prof.bw||[]).filter(b=>b.d!==d).concat({d,kg:peso});saveProf()}route(true);toast('Check-in salvo.');return}
if(e.target.id==='supf'){e.preventDefault();const n=$('#sn').value.trim();if(!n){toast('Dê um nome ao suplemento.');return}ST.prof.supl=[...(ST.prof.supl||[]).filter(x=>x.n!==n),{n:n.slice(0,40),dose:($('#sd').value.trim()||'1 dose').slice(0,30),f:$('#sf').value}];saveProf();route(true);toast(n+' adicionado.');return}
if(e.target.id==='ff'){e.preventDefault();const nm=$('#fn').value.trim(),f=foodList().find(x=>x[0].toLowerCase()===nm.toLowerCase());const q=parseFloat($('#fq').value.replace(',','.'))||1;if(!f){toast('Escolha um alimento da lista ou use "Alimento que não está na lista".');return}
 const d=fd();const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);day.items=[...day.items,{m:$('#fm').value,n:f[0],u:f[1],q,kcal:f[2]*q,p:f[3]*q,c:f[4]*q,g:f[5]*q}];saveFood(d);const m=$('#fm').value;route(true);const fm=$('#fm');if(fm)fm.value=m;toast(f[0]+' adicionado.');return}
 if(e.target.id==='fc'){e.preventDefault();const nm=$('#cn').value.trim(),num=id=>Math.max(0,parseFloat($(id).value.replace(',','.'))||0);if(!nm){toast('Dê um nome ao alimento.');return}const f=[nm.slice(0,60),($('#cp2').value.trim()||'1 porção').slice(0,40),num('#ck'),num('#cpp'),num('#ccc'),num('#cgg')];
 if($('#csave').checked){ST.prof.foods=[f,...(ST.prof.foods||[]).filter(x=>x[0]!==f[0])].slice(0,80);saveProf()}const d=fd();const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);day.items=[...day.items,{m:$('#fm').value,n:f[0],u:f[1],q:1,kcal:f[2],p:f[3],c:f[4],g:f[5]}];saveFood(d);route(true);toast(f[0]+' adicionado.');return}
if(e.target.id==='medf'){e.preventDefault();const v={};let n=0;document.querySelectorAll('[data-mk]').forEach(i=>{const x=parseFloat(i.value.replace(',','.'));if(x>5&&x<300){v[i.dataset.mk]=x;n++}});if(!n){toast('Preencha pelo menos uma medida em cm.');return}const d=today();const old=(ST.prof.meas||[]).find(m=>m.d===d);ST.prof.meas=(ST.prof.meas||[]).filter(m=>m.d!==d).concat({d,v:Object.assign({},old?old.v:{},v)});saveProf();route(true);toast(n+' medida'+(n>1?'s':'')+' salva'+(n>1?'s':'')+'.');return}
if(e.target.id==='planf'){e.preventDefault();const v=$('#pstart').value;if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){toast('Escolha uma data.');return}ST.prof.plan={start:v};saveProf();DR={};saveDrafts();route(true);toast('Plano salvo. Bom ciclo!');return}
if(e.target.id==='cform'){e.preventDefault();const p=$('#cps').value,m=parseInt($('#cmin2').value,10);if(!(m>0&&m<600)){toast('Informe os minutos de cardio.');return}
 const now=Date.now();const ses={id:'s'+now,ts:now,date:today(),prog:'cardio',day:-1,dn:'Cardio · '+CARD[p].n,min:m,ex:[],vol:0,cardio:{p,min:m}};ST.ses.push(ses);saveSes(ses);if(CT.done)ctReset();route(true);toast('Cardio salvo: '+m+' min.');return}
if(e.target.id==='bwf'){e.preventDefault();const v=+$('#bwi').value.replace(',','.');if(!v||v<20||v>400){toast('Digite um peso válido em kg.');return}
 const d=today();ST.prof.bw=(ST.prof.bw||[]).filter(b=>b.d!==d).concat({d,kg:v});saveProf();route(true);toast('Peso registrado.')}});
V.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.avm){avMode=t.dataset.avm;route(true);return}
 if(t.dataset.cmpm){cmpM=t.dataset.cmpm;route(true);return}
 if(t.dataset.show){openEx(t.dataset.show);return}
 if(t.dataset.rd){const [k,v]=t.dataset.rd.split(':');const dr=draft(ST.prof.prog,selDay);dr.ready=Object.assign({},dr.ready,{[k]:+v});saveDrafts();route(true);return}
 if(t.dataset.ck){const [g,k]=t.dataset.ck.split(':');const dr=draft(ST.prof.prog,selDay);const o=Object.assign({},dr[g]);o[k]=o[k]?0:1;dr[g]=o;saveDrafts();t.setAttribute('aria-pressed',!!o[k]);return}
 if(t.dataset.rpe!==undefined){const dr=draft(ST.prof.prog,selDay);dr.rpe=+t.dataset.rpe;saveDrafts();t.parentNode.querySelectorAll('.rb').forEach(b=>b.setAttribute('aria-pressed',b===t));return}
 if(t.id==='light'){const dr=draft(ST.prof.prog,selDay);dr.x.forEach(a=>{if(a.length>2){const j=a.map(q=>q.d).lastIndexOf(0);if(j>=0)a.splice(j,1)}});dr.light=1;saveDrafts();route(true);toast('Dia de recuperação: uma série a menos por exercício.');return}
 if(t.id==='planoff'){if(!t.dataset.arm){t.dataset.arm=1;t.textContent='Confirmar: encerrar plano?';return}ST.prof.plan=null;saveProf();route(true);toast('Plano encerrado.');return}
 if(t.dataset.ct){const p=t.closest('.ctw').dataset.p;ensureAC();if(t.dataset.ct==='reset'){ctReset();return}if(CT.p===p&&CT.run)ctPause();else{if(CT.p&&CT.p!==p&&CT.run)ctPause();ctStart(p)}return}
 if(t.dataset.csel){selCardio=t.dataset.csel;route();window.scrollTo(0,0);return}
 if(t.dataset.day!==undefined){selDay=+t.dataset.day;route(true);return}
 if(t.dataset.prog){ST.prof.prog=t.dataset.prog;selDay=null;saveProf();toast('Programa ativado: '+PR[t.dataset.prog].n);location.hash='#hoje';return}
 if(t.dataset.g){fG=t.dataset.g;route(true);return}
 if(t.dataset.brdel){const k=t.dataset.brdel,old=BRAND[k];const nb=Object.assign({},BRAND);delete nb[k];BRAND=nb;if(BREF)BREF.set(JSON.parse(JSON.stringify(BRAND))).catch(dbErr);if(okId(old)&&ASSETS)ASSETS.delete(old).catch(()=>{});if(k==='logo')location.reload();route(true);return}
 if(t.dataset.hw){selHW=t.dataset.hw;if(CT.p&&String(CT.p).startsWith('hw_')&&!CT.run)ctReset();route(true);return}
 if(t.dataset.qp){chatSend(t.dataset.qp);return}
 if(t.id==='chstop'){if(chatCtl)chatCtl.abort();return}
 if(t.dataset.chclear!==undefined){CHAT=[];saveChat();route(true);return}
 if(t.dataset.pm){const [k,v]=t.dataset.pm.split(':');PM[k]=v;route(true);return}
 if(t.dataset.pmh){const k=t.dataset.pmh;PM.habs=PM.habs.includes(k)?PM.habs.filter(x=>x!==k):[...PM.habs,k];route(true);return}
 if(t.dataset.pmedit!==undefined){pEdit=true;PM=JSON.parse(JSON.stringify(meta()));route();window.scrollTo(0,0);return}
 if(t.dataset.pmcancel!==undefined){pEdit=false;PM=null;route();return}
 if(t.dataset.pmsave!==undefined){const num=v=>{const x=parseFloat(String(v).replace(',','.'));return x>0?x:''};const w0=num(PM.w0)||lastBw()||'';
  const mm={tipo:PM.tipo,w0,alvo:num(PM.alvo),cint:num(PM.cint),passos:Math.min(30000,parseInt(PM.passos,10)||8000),sono:Math.min(11,num(PM.sono)||7.5),dormir:/^\d{2}:\d{2}$/.test(PM.dormir)?PM.dormir:'23:00',habs:PM.habs.slice(0,8),start:(meta()&&meta().start)||today()};
  if(w0&&!bwOn(today())){ST.prof.bw=(ST.prof.bw||[]).concat({d:today(),kg:w0})}
  ST.prof.meta=mm;if(mm.tipo==='emag')ST.prof.goal='def';else if(mm.tipo==='massa')ST.prof.goal='hip';saveProf();pEdit=false;PM=null;route();window.scrollTo(0,0);toast('Plano completo criado. Vamos juntos!');return}
 if(t.dataset.pday!==undefined){const v=+t.dataset.pday;const k=shiftD(pDay||today(),v);pDay=k>=today()?null:k;route(true);return}
 if(t.dataset.msk){const [g,k]=t.dataset.msk.split(':');const d=pDay||today(),h=hab(d);if(g==='h')setHab(d,{h:Object.assign({},h.h,{[k]:h.h&&h.h[k]?0:1})});else setHab(d,{m:Object.assign({},h.m,{[k]:h.m&&h.m[k]?0:1})});route(true);return}
 if(t.dataset.hk){const [k,v]=t.dataset.hk.split(':');setHab(pDay||today(),{[k]:+v});route(true);return}
 if(t.dataset.rvapply!==undefined){const rv=review();if(rv&&rv.act){if(rv.act.passos&&meta()&&(rv.a.passos||0)>=meta().passos*.9&&rv.act.kadj<0&&meta().passos<10000){ST.prof.meta=Object.assign({},meta(),{passos:meta().passos+2000});toast('Ajuste aplicado: meta de passos +2.000.')}else{ST.prof.kadj=(+ST.prof.kadj||0)+rv.act.kadj;toast('Ajuste aplicado: '+(rv.act.kadj>0?'+':'')+rv.act.kadj+' kcal por dia.')}ST.prof.reviews=[...(ST.prof.reviews||[]),{d:today(),r:rv.rate===undefined?null:Math.round(rv.rate*100)/100,a:rv.act.t}].slice(-52);saveProf();route(true)}return}
 if(t.dataset.rvreset!==undefined){ST.prof.kadj=0;saveProf();route(true);toast('Ajustes zerados.');return}
 if(t.dataset.step){const [i,j,k,d]=t.dataset.step.split(':');const dr=draft(ST.prof.prog,selDay),s2=dr.x[+i][+j];const a=adapt(getDay(ST.prof.prog,selDay).ex[+i]);const inc=k==='kg'?(EX[a.id].eq==='db'?1:incOf(EX[a.id].eq)):1;
  const emp=s2[k]===''||s2[k]===undefined;let v=emp?(k==='kg'?(+suggest(a.id,a).kg||0):(+a.min||0)):+s2[k];if(emp&&k==='kg'&&!v&&EX[a.id].eq==='bb')v=20;else v=Math.max(0,Math.round((v+(+d)*inc)*100)/100);s2[k]=v;saveDrafts();t.parentNode.querySelector('input').value=v;return}
 if(t.dataset.cpv){const [i,j]=t.dataset.cpv.split(':').map(Number);const dr=draft(ST.prof.prog,selDay);const a=adapt(getDay(ST.prof.prog,selDay).ex[i]);const pv=suggest(a.id,a).prev[j];if(pv){const s2=dr.x[i][j];s2.kg=pv[0];s2.r=pv[1];saveDrafts();const tr=t.closest('tr');tr.querySelector('[data-k="kg"]').value=pv[0];tr.querySelector('[data-k="r"]').value=pv[1]}return}
 if(t.dataset.fill!==undefined){const i=+t.dataset.fill,dr=draft(ST.prof.prog,selDay),f=dr.x[i][0];if(f.kg===''){toast('Preencha a 1ª série primeiro.');return}dr.x[i].forEach((q,j)=>{if(j&&!q.d){q.kg=f.kg;if(f.r!=='')q.r=f.r}});saveDrafts();route(true);return}
 if(t.dataset.ob){const [k,v]=t.dataset.ob.split(':');OB[k]=k==='days'||k==='time'||k==='pull'?+v:v;route(true);return}
 if(t.dataset.obg){const k=t.dataset.obg;OB.goals=OB.goals||[];OB.goals=OB.goals.includes(k)?OB.goals.filter(x=>x!==k):[...OB.goals,k];OB.goal=OB.goals[0]||'hip';route(true);return}
 if(t.dataset.oblim){const k=t.dataset.oblim;OB.lim=OB.lim.includes(k)?OB.lim.filter(x=>x!==k):[...OB.lim,k];route(true);return}
 if(t.dataset.obnav){if(+t.dataset.obnav>0&&OB.step===2&&!(OB.goals&&OB.goals.length)){toast('Marque pelo menos um objetivo.');return}if(+t.dataset.obnav>0&&OB.step===1){const w=parseFloat(String(OB.bw).replace(',','.'));if(OB.bw!==''&&!(w>20&&w<400)){toast('Confira o peso em kg.');return}}const cb=$('#obplan');if(cb)OB.plan=cb.checked?1:0;OB.step=Math.max(0,Math.min(7,OB.step+(+t.dataset.obnav)));route();window.scrollTo(0,0);return}
 if(t.dataset.obsave!==undefined){obSave();return}
 if(t.dataset.obskip!==undefined){OB=null;ST.prof.onb=1;saveProf();location.hash='#hoje';return}
 if(t.dataset.obstart!==undefined){OB=null;location.hash='#inicio';return}
 if(t.dataset.coach!==undefined){const c=t.closest('.ex');if(c.classList.contains('act'))c.classList.remove('act');else setAct(c);return}
 if(t.dataset.fday!==undefined){const v=+t.dataset.fday;if(!v){fDay=null}else{const x=pdate(fd());x.setDate(x.getDate()+v);const k=ymd(x);fDay=k>=today()?null:k}route(true);return}
 if(t.dataset.agua){const d=fd();const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);const v=+t.dataset.agua;day.agua=day.agua===v?v-1:v;saveFood(d);route(true);return}
 if(t.dataset.fdel!==undefined){const d=fd();const day=ST.food[d];day.items=day.items.filter((_,j)=>j!==+t.dataset.fdel);saveFood(d);route(true);return}
 if(t.id==='fcopy'){const d=fd(),y=ymd(new Date(pdate(d).getTime()-864e5));ST.food[d]=Object.assign({items:[]},ST.food[d],{items:JSON.parse(JSON.stringify(ST.food[y].items||[]))});saveFood(d);route(true);toast('Refeições copiadas.');return}
 if(t.dataset.newprog!==undefined){startEdit(null);return}
 if(t.dataset.editprog){startEdit(t.dataset.editprog);return}
 if(t.dataset.eda){edAct(t.dataset.eda,t);return}
 if(t.dataset.phdel){const [d,p]=t.dataset.phdel.split('|');if(!t.dataset.arm){t.dataset.arm=1;t.textContent='Confirmar?';return}const f=(ST.prof.photos||[]).find(x=>x.d===d&&x.p===p);ST.prof.photos=(ST.prof.photos||[]).filter(x=>x!==f);saveProf();if(f)delPhoto(f.a);route(true);toast('Foto excluída.');return}
 if(t.dataset.sup!==undefined){const d=fd(),s2=(ST.prof.supl||[])[+t.dataset.sup];if(!s2)return;const day=ST.food[d]=Object.assign({items:[]},ST.food[d]);const sp=Object.assign({},day.sup);const on=!sp[s2.n];sp[s2.n]=on?1:0;day.sup=sp;
  if(s2.f){const f=foodList().find(x=>x[0]===s2.f);if(f){if(on){const isT=ST.ses.some(x=>x.date===d&&x.ex.length)||d===today();day.items=[...day.items,{m:isT?'pos':'lanche2',n:f[0],u:f[1],q:1,kcal:f[2],p:f[3],c:f[4],g:f[5],s:s2.n}]}else{const j=day.items.map(x=>x.s).lastIndexOf(s2.n);if(j>=0)day.items=day.items.filter((_,k)=>k!==j)}}}
  saveFood(d);route(true);return}
 if(t.dataset.supdel!==undefined){ST.prof.supl=(ST.prof.supl||[]).filter((_,i)=>i!==+t.dataset.supdel);saveProf();route(true);return}
 if(t.dataset.suppre){ST.prof.supl=[...(ST.prof.supl||[]),Object.assign({},SUPPRE[t.dataset.suppre])];saveProf();route(true);toast(SUPPRE[t.dataset.suppre].n+' adicionado.');return}
 if(t.dataset.exv){exV=t.dataset.exv;route(true);return}
 if(t.dataset.br){bR=t.dataset.br;route(true);return}
 if(t.dataset.addtoday){const pk=ST.prof.prog,di=selDay===null?nextDay(pk):selDay,k=pk+':'+di;const xt=[...(((ST.prof.extra||{})[k])||[]),[t.dataset.addtoday,3,8,12,60,'f','1/1']];ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:xt});saveProf();toast(EX[t.dataset.addtoday].n+' adicionado ao treino de hoje ('+PR[pk].days[di].n+').');return}
 if(t.dataset.mdel){if(!t.dataset.arm){t.dataset.arm=1;t.textContent='Confirmar?';return}ST.prof.meas=(ST.prof.meas||[]).filter(m=>m.d!==t.dataset.mdel);saveProf();route(true);toast('Registro excluído.');return}
 if(t.dataset.pf2){pF=t.dataset.pf2;route(true);return}
 if(t.dataset.goto){const el=document.getElementById('pg-'+t.dataset.goto);if(el)el.scrollIntoView({behavior:RM?'auto':'smooth'});return}
 if(t.dataset.eqf){fE=t.dataset.eqf;route(true);return}
 if(t.classList.contains('chk')){
  try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)()}catch(err){}
  const i=+t.dataset.i,j=+t.dataset.j,dr=draft(ST.prof.prog,selDay),s=dr.x[i][j];const a=adapt(getDay(ST.prof.prog,selDay).ex[i]);
  if(!s.d){const pr=j>0?dr.x[i][j-1]:null,sgx=suggest(a.id,a),pv=sgx.prev[j];if(s.kg===''||s.kg===undefined)s.kg=pr&&pr.kg!==''?pr.kg:pv?pv[0]:sgx.kg;if(s.r===''||s.r===undefined)s.r=pr&&pr.r!==''?pr.r:pv?pv[1]:'';const tr0=t.closest('tr');tr0.querySelector('[data-k="kg"]').value=s.kg;tr0.querySelector('[data-k="r"]').value=s.r}
  if(!s.d&&(s.kg===''||s.kg===undefined)&&EX[a.id]){toast('Informe a carga antes de marcar a série.');return}
  if(!WL&&!wlWant)wlOn(true);
  s.d=s.d?0:1;if(s.d&&s.r==='')s.r=a.min;if(s.d&&!dr.start)dr.start=Date.now();saveDrafts();
  const tr=t.closest('tr');tr.classList.toggle('ok',!!s.d);t.setAttribute('aria-pressed',!!s.d);tr.querySelector('[data-k="r"]').value=s.r;
  t.closest('.ex').classList.toggle('fin',dr.x[i].every(q=>q.d));
  if(s.d){const last=dr.x[i].every(q=>q.d);startRest(last?Math.min(a.rest,120):a.rest);if(last){const nx=[...document.querySelectorAll('#view .ex[data-i]')].find(c=>!c.classList.contains('fin'));if(nx)setAct(nx,true)}}
  return}
 if(t.dataset.rmx!==undefined){const pk=ST.prof.prog,k=pk+':'+selDay,D=getDay(pk,selDay),j=+t.dataset.rmx;const xt=[...ST.prof.extra[k]];xt.splice(j,1);ST.prof.extra=Object.assign({},ST.prof.extra,{[k]:xt});const dr=draft(pk,selDay);dr.x.splice(D.base+j,1);saveDrafts();saveProf();route(true);return}
 if(t.dataset.add!==undefined){const dr=draft(ST.prof.prog,selDay),arr=dr.x[+t.dataset.add];const l=arr[arr.length-1];arr.push({kg:l?l.kg:'',r:'',d:0});saveDrafts();route(true);return}
 if(t.dataset.goex!==undefined){const el=document.getElementById('ex-'+t.dataset.goex);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='gpgo'){gpOpen({pk:ST.prof.prog,di:selDay});return}
 if(t.id==='wl'){if(WL)wlOff();else wlOn();return}
 if(t.id==='reset'){delete DR[ST.prof.prog+':'+selDay];saveDrafts();route(true);toast('Treino recomeçado.');return}
 if(t.id==='finish'){finish();return}
 if(t.dataset.del){if(t.dataset.arm){ST.ses=ST.ses.filter(s=>s.id!==t.dataset.del);delSes(t.dataset.del);route(true);toast('Treino excluído.')}else{t.dataset.arm=1;t.textContent='Confirmar?';setTimeout(()=>{if(t.isConnected){delete t.dataset.arm;t.textContent='Excluir'}},3000)}return}
 if(t.id==='bexp'){exportBk(false);return}
 if(t.id==='bshare'){exportBk(true);return}
 if(t.id==='offall'){offlineAll();return}
 if(t.id==='bcopy'){const txt=JSON.stringify(ST);navigator.clipboard.writeText(txt).then(()=>toast('Backup copiado.'),()=>{$('#btxt').value=txt;toast('Selecione o texto e copie manualmente.')});return}
 if(t.id==='brest'){try{const o=JSON.parse($('#btxt').value);if(!o.prof||!Array.isArray(o.ses))throw 0;const known=new Set(ST.ses.map(s=>s.id));ST.prof=Object.assign(ST.prof,o.prof);loadCustom();if(!PR[ST.prof.prog])ST.prof.prog='fb';
  for(const s of o.ses)if(s&&s.id&&Array.isArray(s.ex)&&!known.has(s.id)){ST.ses.push(s);saveSes(s)}saveProf();route(true);toast('Backup restaurado.')}catch(err){toast('Texto de backup inválido.')}return}
});
function finish(o){o=o||{};const pk=o.pk||ST.prof.prog,di=o.di!=null?o.di:selDay,D=o.D||getDay(pk,di),dr=o.dr||draft(pk,di);
 const before=bests();const ex=[];let vol=0;
 D.ex.forEach((e,i)=>{const fq=dr.x[i].filter(q=>q.d&&q.kg!==''&&q.r!==''),s=fq.map(q=>[+q.kg,+q.r]),rr=fq.map(q=>q.rir==null?null:+q.rir),ri=rr.some(v=>v!=null)?{rir:rr}:{};if(s.length){ex.push(e[5]==='cl'?{id:e[0],s,cl:1,...ri}:{id:e[0],s,...ri});vol+=s.reduce((t,q)=>t+q[0]*q[1],0)}});
 const cm=dr.cardio&&+dr.cardio.min>0&&CARD[dr.cardio.p]?{p:dr.cardio.p,min:+dr.cardio.min}:null;
 if(!ex.length&&!cm){toast('Marque pelo menos uma série feita (✓) ou registre minutos de cardio antes de salvar.');return}
 const prev=ST.ses.filter(x=>x.prog===pk&&x.day===di&&x.ex.length).sort((a,b)=>b.ts-a.ts)[0];let perf=null;
 if(prev&&ex.length){let a=0,b=0;for(const e of ex){const p=prev.ex.find(x=>x.id===e.id&&!!x.cl===!!e.cl);if(p){a+=e.s.reduce((t,q)=>t+q[0]*q[1],0);b+=p.s.reduce((t,q)=>t+q[0]*q[1],0)}}if(b>0)perf={dv:Math.round((a-b)/b*1000)/10}}
 const rs=dr.ready&&dr.ready.s&&dr.ready.e&&dr.ready.d?readyScore(dr.ready):null;
 const now=Date.now();const ses={id:'s'+now,ts:now,date:today(),prog:pk,day:di,dn:D.n,min:dr.start?Math.max(1,Math.round((now-dr.start)/60000)):0,ex,vol:Math.round(vol),kcal:kcalOf(dr.start?Math.max(1,Math.round((now-dr.start)/60000)):Math.round(ex.reduce((t,e)=>t+e.s.length,0)*2.5),5),...(cm?{cardio:cm}:{}),...(perf?{perf}:{}),...(rs!==null?{ready:rs}:{}),...(typeof dr.rpe==='number'?{rpe:dr.rpe}:{})};
 try{const fl=fatCalc(D.ex.map((e,i)=>({id:e[0],tech:e[5]||'',sets:dr.x[i].filter(q=>q.d&&q.kg!==''&&q.r!=='')})));if(fl.length)ses.fat=fl.slice(0,8)}catch(e){}ST.ses.push(ses);saveSes(ses);delete DR[o.key||pk+':'+di];saveDrafts();
 const prs=ex.filter(x=>{const b=Math.max(...x.s.map(q=>e1(q[0],q[1])));return before[x.id]&&b>before[x.id].v+.01}).map(x=>EX[x.id].n);
 selDay=null;$('#rest').hidden=true;clearInterval(R.id);
 if(CT.p==='wu'||CT.p==='cd')ctReset();route(true);window.scrollTo(0,0);summary(ses,prev,prs)}
if(!ST.prof.onb&&!ST.ses.length&&!location.hash)location.hash='#inicio';
route();
}
