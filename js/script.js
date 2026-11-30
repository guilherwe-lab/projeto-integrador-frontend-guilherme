const $=s=>document.querySelector(s);

const cards=[
{c:"Lugares",t:"Castelo de Hogwarts",s:"Escadarias que mudam de lugar, salas secretas e uma torre para cada casa.",d:"<p>Erguido há mais de mil anos nas Terras Altas da Escócia por Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw e Salazar Slytherin, o castelo aparece aos trouxas como ruínas perigosas, protegido por feitiços de repulsão.</p><ul><li><b>142 escadarias:</b> algumas desaparecem nas sextas-feiras ou levam a lugares inesperados.</li><li><b>Sala Precisa:</b> no sétimo andar, surge com o formato exato do que alguém precisa de verdade.</li><li><b>Câmara Secreta:</b> escondida sob o castelo, construída por Slytherin e aberta por quem fala ofidioglota.</li><li><b>Retratos e fantasmas:</b> mudam de moldura, conversam e guardam segredos.</li></ul>",icon:"🏰"},
{c:"Magia",t:"Feitiços & Encantamentos",s:"De Lumos a Expecto Patronum: os encantamentos que moldaram a história bruxa.",d:"<p>Feitiços se lançam com varinha, pronúncia correta e intenção firme. Alguns dos mais lembrados:</p><ul><li><b>Expecto Patronum:</b> invoca um guardião prateado que afasta Dementadores; só funciona com uma lembrança feliz muito forte.</li><li><b>Wingardium Leviosa:</b> faz objetos flutuarem; Hermione ensina a Rony a pronúncia certa.</li><li><b>Expelliarmus:</b> desarma o oponente, marca registrada de Harry Potter.</li><li><b>Lumos e Nox:</b> acendem e apagam a luz da ponta da varinha.</li><li><b>Alohomora:</b> abre fechaduras comuns.</li></ul>",icon:"🪄"},
{c:"Aulas",t:"Poções & Herbologia",s:"Caldeirões, ervas perigosas e a ciência que exige paciência e precisão.",d:"<p>Poções exigem medidas exatas; Herbologia cuida das plantas mágicas, ensinada na estufa pela Professora Sprout.</p><ul><li><b>Felix Felicis:</b> a chamada sorte líquida, dourada e raríssima; um gole faz tudo dar certo por algumas horas.</li><li><b>Polissuco:</b> transforma quem bebe em outra pessoa por cerca de uma hora, mas leva um mês para ficar pronta.</li><li><b>Veritaserum:</b> soro da verdade, controlado pelo Ministério.</li><li><b>Mandrágora:</b> o choro de uma planta madura é fatal; os alunos usam protetores de ouvido.</li></ul>",icon:"⚗️"},
{c:"Bestiário",t:"Criaturas Mágicas",s:"Hipogrifos, fênixes, elfos domésticos e dragões: respeito é a regra número um.",d:"<p>Cuidar de criaturas mágicas exige respeito e conhecimento, como ensina o bestiário bruxo.</p><ul><li><b>Hipogrifos:</b> metade águia, metade cavalo; orgulhosos, exigem uma reverência antes da aproximação. O mais famoso é Bicuço.</li><li><b>Fênix:</b> renasce das próprias cinzas, tem lágrimas curativas e canto que dá coragem; Fawkes acompanha Dumbledore.</li><li><b>Elfos domésticos:</b> servem famílias bruxas e têm magia própria; Dobby conquistou a liberdade.</li><li><b>Dragões:</b> como o Rabo-Córneo Húngaro do Torneio Tribruxo, são criaturas de risco máximo.</li></ul>",icon:"🦅"}
];

$("#cards").innerHTML=cards.map((c,n)=>`<article class="card rv"><div class="art" aria-hidden="true">${c.icon}</div><div class="body"><span class="eyebrow">${c.c}</span><h3>${c.t}</h3><p>${c.s}</p><button class="more" data-n="${n}">Ler mais</button></div></article>`).join("");

const modal=$("#modal");
function open(n){const c=cards[n];$("#mc").textContent=c.c;$("#mt").textContent=c.t;$("#mb").innerHTML=c.d;modal.classList.add("open");$("#mx").focus()}
function close(){modal.classList.remove("open")}
$("#cards").addEventListener("click",e=>{const b=e.target.closest(".more");if(b)open(b.dataset.n)});
$("#mx").onclick=close;modal.onclick=e=>{if(e.target===modal)close()};
addEventListener("keydown",e=>{if(e.key==="Escape")close()});
document.querySelectorAll(".card").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));

const houses=[
{n:"Grifinória",c:"#d4413a",sigla:"G",animal:"Leão",lema:"Coragem & Ousadia",img:"",p:"Coragem · Ousadia",t:"A casa dos corajosos",d:"Onde habitam os que agem por princípios, mesmo diante do medo. Seu salão comunal fica em uma torre, protegido pelo retrato da Mulher Gorda.",f:[["Fundador","Godric Gryffindor"],["Animal","Leão"],["Cores","Escarlate e dourado"],["Fantasma","Nick Quase Sem Cabeça"],["Elemento","Fogo"]],g:["Coragem","Cavalheirismo","Determinação"],w:"Harry Potter, Hermione Granger, Rony Weasley, Minerva McGonagall, Alvo Dumbledore"},
{n:"Sonserina",c:"#2fa56a",sigla:"S",animal:"Serpente",lema:"Ambição & Astúcia",img:"",p:"Ambição · Astúcia",t:"A casa dos ambiciosos",d:"Valoriza a astúcia, o prestígio e a liderança. Seu salão comunal fica nas masmorras, sob o lago, com janelas que mostram a vida aquática.",f:[["Fundador","Salazar Slytherin"],["Animal","Serpente"],["Cores","Verde e prata"],["Fantasma","Barão Sangrento"],["Elemento","Água"]],g:["Ambição","Astúcia","Recursos"],w:"Severo Snape, Draco Malfoy, Horácio Slughorn, Merlin, Tom Riddle"},
{n:"Corvinal",c:"#4a7fe0",sigla:"C",animal:"Águia",lema:"Sabedoria & Engenho",img:"",p:"Sabedoria · Criatividade",t:"A casa dos eruditos",d:"Reúne mentes curiosas que valorizam o aprendizado. Para entrar na sala comunal, na torre oeste, é preciso resolver um enigma da aldrava de bronze.",f:[["Fundadora","Rowena Ravenclaw"],["Animal","Águia"],["Cores","Azul e bronze"],["Fantasma","Dama Cinzenta"],["Elemento","Ar"]],g:["Inteligência","Originalidade","Erudição"],w:"Luna Lovegood, Filius Flitwick, Cho Chang, Gilderoy Lockhart, Padma Patil"},
{n:"Lufa-Lufa",c:"#e0b94b",sigla:"L",animal:"Texugo",lema:"Lealdade & Justiça",img:"",p:"Lealdade · Justiça",t:"A casa dos leais",d:"Acolhe quem preza o trabalho duro, a paciência e a justiça. O salão fica perto das cozinhas, e a entrada é um toque em um barril específico.",f:[["Fundadora","Helga Hufflepuff"],["Animal","Texugo"],["Cores","Amarelo e preto"],["Fantasma","Frei Gorducho"],["Elemento","Terra"]],g:["Lealdade","Paciência","Justiça"],w:"Cedrico Diggory, Nymphadora Tonks, Newt Scamander, Pomona Sprout"}
];

$("#tabs").innerHTML=houses.map((h,i)=>`<button class="tab" role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${i==0}" style="--c:${h.c}"><span class="dot"></span>${h.n}</button>`).join("");
$("#panels").innerHTML=houses.map((h,i)=>{
  const crestContent=h.img
    ? `<img class="shield-img" src="${h.img}" alt="Brasão de ${h.n}">`
    : `<span class="shield-initial">${h.sigla}</span><span class="shield-animal">${h.animal}</span><span class="shield-motto">${h.lema}</span>`;
  return `<div class="panel${i==0?" active":""}" role="tabpanel" id="p${i}" aria-labelledby="t${i}" style="--accent:${h.c}"><div class="crest-wrap"><div class="shield" style="--accent:${h.c}">${crestContent}</div></div><div><p class="eyebrow" style="color:${h.c}">${h.p}</p><h3>${h.n}: ${h.t}</h3><p>${h.d}</p><div class="ficha">${h.f.map(x=>`<div><small>${x[0]}</small><span>${x[1]}</span></div>`).join("")}</div><div class="tags">${h.g.map(x=>`<span>${x}</span>`).join("")}</div><p style="margin-top:1rem"><b style="color:var(--ice)">Personagens famosos:</b> ${h.w}.</p></div></div>`;
}).join("");

const tabs=[...document.querySelectorAll(".tab")],panels=[...document.querySelectorAll(".panel")],sec=$(".houses");
function pick(i){tabs.forEach((t,k)=>{t.setAttribute("aria-selected",k==i);t.tabIndex=k==i?0:-1});panels.forEach((p,k)=>p.classList.toggle("active",k==i));sec.style.setProperty("--accent",houses[i].c);tabs[i].focus({preventScroll:true})}
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{if(e.key==="ArrowRight")pick((i+1)%4);if(e.key==="ArrowLeft")pick((i+3)%4)}});
sec.style.setProperty("--accent",houses[0].c);

const btnReveal=$("#btn-reveal"),btnHide=$("#btn-hide"),mapLocked=$("#map-locked"),mapBoard=$("#map-board"),walkersLayer=$("#walkers-layer"),roomStatus=$("#room-status");
const characters=[
  {name:"Harry Potter",x:20,y:22},
  {name:"Hermione Granger",x:22,y:54},
  {name:"Severo Snape",x:22,y:80},
  {name:"Argo Filch & Mme. Nor-r-ra",x:52,y:20},
  {name:"Pirraça, o Poltergeist",x:55,y:52},
  {name:"Alvo Dumbledore",x:78,y:22}
];
let mapTimer=null;

function renderWalkers(){
  walkersLayer.innerHTML=characters.map((ch,idx)=>`<div class="walker" id="w-${idx}" style="left:${ch.x}%;top:${ch.y}%"><span class="footprints">👣</span><span class="nametag">${ch.name}</span></div>`).join("");
}
function moveWalkers(){
  characters.forEach((ch,idx)=>{
    ch.x=Math.max(10,Math.min(88,ch.x+(Math.random()*26-13)));
    ch.y=Math.max(12,Math.min(86,ch.y+(Math.random()*24-12)));
    const el=document.getElementById(`w-${idx}`);
    if(el){el.style.left=ch.x+"%";el.style.top=ch.y+"%"}
  });
}
btnReveal.onclick=()=>{
  mapLocked.style.display="none";
  mapBoard.classList.add("revealed");
  btnReveal.hidden=true;
  btnHide.hidden=false;
  roomStatus.textContent="Status: Mapa ativo — rastreando passos em Hogwarts.";
  renderWalkers();
  clearInterval(mapTimer);
  mapTimer=setInterval(moveWalkers,2700);
};
btnHide.onclick=()=>{
  mapBoard.classList.remove("revealed");
  mapLocked.style.display="block";
  btnReveal.hidden=false;
  btnHide.hidden=true;
  roomStatus.textContent="Status: Malfeito feito. Pergaminho oculto novamente.";
  clearInterval(mapTimer);
};
document.querySelectorAll(".room").forEach(r=>r.addEventListener("click",()=>{roomStatus.textContent=r.dataset.info}));

// Registrar Aluno de Hogwarts
const formAluno=$("#form-aluno"),listaAlunos=$("#lista-alunos"),totalAlunos=$("#total-alunos"),msgAluno=$("#msg-aluno"),btnLimparAlunos=$("#btn-limpar-alunos");
const alunos=[];

function escapeHtml(txt){
  return String(txt||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
}

function renderAlunos(){
  totalAlunos.textContent=alunos.length;
  if(!alunos.length){
    listaAlunos.innerHTML='<li class="vazio">Nenhum aluno registrado ainda.</li>';
    return;
  }
  listaAlunos.innerHTML=alunos.map((a,i)=>`<li><div><strong>${escapeHtml(a.nome)}</strong> · ${escapeHtml(a.ano)}<small>Varinha: ${escapeHtml(a.varinha || "A definir")} · Patrono: ${escapeHtml(a.patrono || "Não revelado")}</small></div><div style="display:flex;align-items:center;gap:.5rem"><span class="badge-casa">${escapeHtml(a.casa)}</span><button type="button" class="btn-remover" data-rm="${i}" aria-label="Remover ${escapeHtml(a.nome)}">✕</button></div></li>`).join("");
}

formAluno.addEventListener("submit",e=>{
  e.preventDefault();
  const nome=$("#aluno-nome").value.trim();
  const ano=$("#aluno-ano").value;
  const casa=$("#aluno-casa").value;
  const varinha=$("#aluno-varinha").value.trim();
  const patrono=$("#aluno-patrono").value.trim();

  if(nome.length<2){
    msgAluno.textContent="Informe o nome completo do aluno.";
    $("#aluno-nome").focus();
    return;
  }

  alunos.push({nome,ano,casa,varinha,patrono});
  renderAlunos();
  msgAluno.textContent=`${nome} (${ano}) foi registrado na casa ${casa}.`;
  formAluno.reset();
  $("#aluno-nome").focus();
});

listaAlunos.addEventListener("click",e=>{
  const b=e.target.closest("[data-rm]");
  if(!b)return;
  const idx=Number(b.dataset.rm);
  const removido=alunos.splice(idx,1)[0];
  renderAlunos();
  if(removido)msgAluno.textContent=`Registro de ${removido.nome} removido.`;
});

btnLimparAlunos.onclick=()=>{
  alunos.length=0;
  renderAlunos();
  msgAluno.textContent="Lista de alunos limpa.";
};

const burger=$("#burger"),links=$("#links");
burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.textContent=o?"✕":"☰"};
links.addEventListener("click",e=>{if(e.target.closest("a")){links.classList.remove("open");burger.textContent="☰"}});
const nav=$("#nav");const sc=()=>nav.classList.toggle("solid",scrollY>40);addEventListener("scroll",sc,{passive:true});sc();

document.querySelectorAll(".sec-title,.divider,.facts,.tabs,.parchment-shell,.registro-grid").forEach(e=>e.classList.add("rv"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));

const cv=$("#stars"),cx=cv.getContext("2d");let S=[],W,H;
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;S=Array.from({length:Math.min(140,W/8)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,a:Math.random()*6.28,v:Math.random()*.02+.005}))}
function draw(){cx.clearRect(0,0,W,H);S.forEach(s=>{s.a+=s.v;s.y-=.08;if(s.y<0)s.y=H;cx.globalAlpha=.35+Math.sin(s.a)*.35;cx.fillStyle="#e0b94b";cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.28);cx.fill()});requestAnimationFrame(draw)}
size();addEventListener("resize",size);draw();