// @ts-nocheck: manipulação direta do DOM, portada do protótipo aprovado.
/* eslint-disable */
"use client";

import { useEffect } from "react";

/** Transições ao rolar. Sem JavaScript ou com movimento reduzido, a página fica em fluxo normal. */
export default function Movimento() {
  useEffect(() => {
    var controle = new AbortController(), sinal = controle.signal, io;
    var d = document, root = d.documentElement;
    var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
    (function () {
var topo=$('.topo');
function cabecalho(){topo.classList.toggle("solido",window.scrollY>window.innerHeight*.4)}
window.addEventListener('scroll',cabecalho,{passive:true,signal:sinal});cabecalho();

var mq=window.matchMedia('(prefers-reduced-motion: reduce)');
if(mq.matches||!('IntersectionObserver' in window))return;
mq.addEventListener&&mq.addEventListener('change',function(){location.reload()},{signal:sinal});

var clamp=function(v){return v<0?0:v>1?1:v},ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},mix=function(a,b,t){return a+(b-a)*t};

$$('[data-rise]').forEach(function(el){
  var ws=el.textContent.trim().split(/\s+/);
  el.innerHTML=ws.map(function(w,i){return '<span class="w"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
});

var corte=$('.corte'),palco=$('.palco',corte),heroi=$('.heroi',corte),fresta=$('.fresta',corte),fundo=$$('.fundo h2,.fundo>p,.fundo li',corte);
var rolo=$('.rolo'),cenas=$$('.cena'),veio=$('.veio i');
var entrega=$('.entrega'),folhas=$$('.folha'),pilha=$('.pilha');
var parte=$('.sua-parte'),fig=$('figure',parte),ptxt=$('.parte-txt');
var uS=null,tAnt=0,q0,H=0,topo=$('.topo');

function prog(el){var r=el.getBoundingClientRect(),len=el.offsetHeight-H;return len>0?clamp(-r.top/len):0}

function medir(){
  H=palco.offsetHeight||window.innerHeight;
  /* quadro inicial da foto: metade direita no computador; acima do texto no celular */
  var topoH=topo.offsetHeight;
  if(window.innerWidth>860)q0={t:topoH,l:window.innerWidth*.5,b:0};
  else q0={t:topoH,l:0,b:Math.max(0,H-Math.max(topoH+180,heroi.offsetTop+24))};
}
function desenhar(){
  /* 1. foto que abre até a tela inteira */
  var p=prog(corte),o=ease(clamp(p/.42));
  fresta.style.top=mix(q0.t,0,o)+'px';fresta.style.left=mix(q0.l,0,o)+'px';fresta.style.bottom=mix(q0.b,0,o)+'px';
  fresta.style.setProperty('--zoom',mix(1.06,1,o).toFixed(3));
  fresta.style.setProperty('--borda',(1-o).toFixed(3));
  fresta.style.setProperty('--sombra',(clamp((p-.36)/.2)*.8).toFixed(3));
  var sai=clamp(p/.2);
  heroi.style.opacity=1-sai;heroi.style.transform='translateY('+(-sai*90)+'px)';
  heroi.style.visibility=sai>=1?'hidden':'visible';
  [.44,.52,.6,.66,.72,.78].forEach(function(v,i){fundo[i]&&fundo[i].classList.toggle('on',p>v)});

  /* 2. cenas em cortina */
  /* a passagem segue a rolagem com inércia, para não saltar num gesto rápido */
  var q=prog(rolo),alvoU=Math.max(0,Math.min(3,q*3.7-.35));
  var agora=performance.now(),dt=Math.min(64,agora-(tAnt||agora));tAnt=agora;
  if(uS===null)uS=alvoU;else uS+=(alvoU-uS)*(1-Math.exp(-dt/240));
  if(Math.abs(alvoU-uS)>.002)pedir();else{uS=alvoU;tAnt=0}
  var u=uS,ativa=Math.round(u),macio=function(t){t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
  cenas.forEach(function(c,i){
    var r=i?macio((u-(i-1)-.05)/.9):1,prox=i<3?macio((u-i-.05)/.9):0;
    if(i)c.style.opacity=r.toFixed(3);
    var im=c.firstElementChild;
    im.style.transform='translate3d(0,'+(-prox*2).toFixed(2)+'%,0) scale('+(1+(1-r)*.07).toFixed(4)+')';
    var on=i===ativa&&rolo.getBoundingClientRect().top<H*.55;
    c.classList.toggle('on',on);
  });
  veio.style.transform='scaleX('+q.toFixed(4)+')';

  /* 3. folhas sobrepostas */
  var s=Math.max(0,Math.min(2,prog(entrega)*2.6-.25)),passo=window.innerWidth>860?34:18;
  var r1=ease(clamp(s)),r2=ease(clamp(s-1)),rs=[1,r1,r2],alt=pilha.offsetHeight+80;
  folhas.forEach(function(f,i){
    var cobre=(i<1?r1:0)+(i<2?r2:0);
    f.style.transform='translate3d(0,'+(i*passo+(1-rs[i])*(alt+H*.4))+'px,0) scale('+(1-cobre*.045)+')';
  });

  /* 4. imagem que expande */
  var e=ease(clamp(prog(parte)/.6)),iv=window.innerWidth>860?22:26,ih=window.innerWidth>860?30:12;
  fig.style.clipPath='inset('+mix(iv,0,e)+'% '+mix(ih,0,e)+'%)';
  fig.style.setProperty('--veu',clamp((e-.5)*2).toFixed(2));
  ptxt.classList.toggle('on',e>.8);
}

root.classList.add('motion');
try{medir();desenhar()}catch(err){root.classList.remove('motion');return}

var pend=false;
function pedir(){if(pend)return;pend=true;requestAnimationFrame(function(){pend=false;desenhar()})}
window.addEventListener('scroll',pedir,{passive:true,signal:sinal});
window.addEventListener('resize',function(){medir();pedir()},{signal:sinal});
d.fonts&&d.fonts.ready.then(function(){medir();pedir()});

io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{rootMargin:'0px 0px -12% 0px'});
$$('[data-rise],[data-chips],.seam').forEach(function(el){io.observe(el)});

/* rolagem suave: só mouse/trackpad, só dentro do protótipo */
if(window.matchMedia('(pointer: fine)').matches){
  var alvo=scrollY,atual=scrollY,rodando=false,ultimo=0;
  function passoScroll(){
    if(Math.abs(scrollY-ultimo)>3){rodando=false;return} /* barra, teclado ou link assumiram */
    atual+=(alvo-atual)*.11;
    if(Math.abs(alvo-atual)<.6){atual=alvo;rodando=false}
    window.scrollTo({top:atual,behavior:'instant'});ultimo=scrollY;
    if(rodando)requestAnimationFrame(passoScroll);
  }
  window.addEventListener('wheel',function(ev){
    if(ev.ctrlKey||ev.defaultPrevented||document.body.style.overflow==='hidden'||(ev.target as Element).closest?.('[role=dialog]')||Math.abs(ev.deltaX)>Math.abs(ev.deltaY))return;
    ev.preventDefault();
    var k=ev.deltaMode===1?32:ev.deltaMode===2?window.innerHeight:1;
    if(!rodando){alvo=atual=ultimo=scrollY}
    alvo=Math.max(0,Math.min(root.scrollHeight-window.innerHeight,alvo+ev.deltaY*k));
    if(!rodando){rodando=true;requestAnimationFrame(passoScroll)}
  },{passive:false,signal:sinal});
}
    })();
    return () => {
      controle.abort();
      io && io.disconnect();
      root.classList.remove("motion");
    };
  }, []);
  return null;
}
