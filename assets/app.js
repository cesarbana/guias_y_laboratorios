(function(){
"use strict";
var AREAS={
  mat:{n:"Matemáticas",d:"Aritmética, álgebra, funciones y trigonometría, con guías y laboratorios por unidad.",c:"#0C8C8C"},
  est:{n:"Estadística",d:"Datos, gráficos, medidas, conteo y probabilidad, con laboratorios prácticos.",c:"#8A4FA3"},
  geo:{n:"Geometría",d:"Figuras, medida, transformaciones y cónicas, con banco de ejercicios y simulacro.",c:"#3563C9"}
};
var KEYS=Object.keys(AREAS);
var GR=Object.keys(DATA).sort(function(a,b){return a-b});
var main=document.getElementById("main"),gnav=document.getElementById("gnav");
var view=function(id){return"https://drive.google.com/file/d/"+id+"/view"};
var down=function(id){return"https://drive.google.com/uc?export=download&id="+id};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function unitsOf(g,a){var e=DATA[g][a];return e.units.concat(e.sims)}
function countFiles(g,a){var n=0;unitsOf(g,a).forEach(function(u){n+=u.files.length});return n+DATA[g][a].tomos.length}
var key=function(g,a,u){return"mat:"+g+":"+a+":"+u};
var uid=function(g,a,u){return key(g,a,(u.sim?"s":"u")+u.n+u.title)};

/* Símbolo de cada tema, según las palabras del título */
var SYM=[["irracional","π"],["real","ℝ"],["natural","ℕ"],["entero","ℤ"],["fraccion","½"],["decimal","0,5"],["racional","ℚ"],["conjunt","∪"],["logica","∧"],["numeracion","№"],["potenc","x²"],["radic","√"],["divisib|primo|teoria de numeros","÷"],["polinom|algebr","x³"],["ecuac|del problema","x="],["sistema","{ }"],["funci","f(x)"],["sucesion|progres","aₙ"],["limite","lím"],["deriv","f′"],["integr","∫"],["trigon|seno|coseno|radian|razones","sen"],["pitagoras","a²+b²"],["angulo|recta","∠"],["triangulo|cuadrilat|poligon","△"],["circunf|circulo|conica","◯"],["perimetro|area","▭"],["prisma|cilindro|piramide|cono|esfera|vistas|volumen","⬡"],["transformac|simetr","⇄"],["semejanza|tales|congruen","≅"],["geometria analitica","(x,y)"],["probab|azar","P"],["combinat|conteo","n!"],["cuantil|caja","Q"],["dispers|desviac","σ"],["correl|regres|bivariad","r"],["tendencia|media|moda|mediana","x̄"],["frecuenc|tabla","▤"],["grafic|diagrama","▮▮"],["variable|concepto|recolec|muestr","?"],["simulacro|saber","★"],["porcentaje|proporc|razon","%"]];
function sym(u){if(u.sim)return"★";var t=norm(u.title);for(var i=0;i<SYM.length;i++){if(new RegExp(SYM[i][0]).test(t))return SYM[i][1]}return(u.n<10?"0":"")+u.n}

function nav(cur){gnav.innerHTML=GR.map(function(g){return'<a href="#/grado-'+g+'/mat"'+(cur===g?' aria-current="page"':'')+'>'+g+'.°</a>'}).join("")}
function btns(f){var o="";if(f.pdf)o+='<a class="btn m" target="_blank" rel="noopener" href="'+view(f.pdf)+'">Abrir</a><a class="btn" target="_blank" rel="noopener" href="'+down(f.pdf)+'" title="Descargar PDF">PDF ↓</a>';if(f.docx)o+='<a class="btn" target="_blank" rel="noopener" href="'+down(f.docx)+'" title="Descargar en Word">Word</a>';return o}
function reveal(root){var els=(root||document).querySelectorAll(".rv");if(!("IntersectionObserver"in window)){els.forEach(function(e){e.classList.add("in")});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e,i){e.style.transitionDelay=Math.min(i%6,5)*60+"ms";io.observe(e)})}

/* Ilustraciones */
var HERO='<svg class="art" viewBox="0 0 460 420" role="img" aria-label="Plano cartesiano con una parábola, un triángulo y barras de datos">'+
'<defs><linearGradient id="gp" x1="0" x2="1"><stop offset="0" stop-color="#FFB84D"/><stop offset="1" stop-color="#F2552C"/></linearGradient></defs>'+
'<g stroke="rgba(255,255,255,.14)" stroke-width="1">'+[60,120,180,240,300,360].map(function(v){return'<path d="M'+v+' 30V390M30 '+v+'H430"/>'}).join("")+'</g>'+
'<g stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"><path d="M30 300H435M240 25V395"/><path d="M428 294l8 6-8 6M234 32l6-8 6 8" fill="none"/></g>'+
'<path class="dash" d="M70 60Q240 480 410 60" fill="none" stroke="url(#gp)" stroke-width="5" stroke-linecap="round"/>'+
'<g fill="#F2552C"><circle cx="240" cy="270" r="7"/><circle cx="155" cy="209" r="6"/><circle cx="325" cy="209" r="6"/></g>'+
'<path d="M155 209H325" stroke="#F2552C" stroke-width="2" stroke-dasharray="5 5"/>'+
'<g class="fl"><path d="M300 120l70 100H300z" fill="rgba(76,124,232,.35)" stroke="#9DB8FF" stroke-width="3" stroke-linejoin="round"/><path d="M300 200a20 20 0 0 1 20 20" fill="none" stroke="#FFB84D" stroke-width="3"/><text x="266" y="208" fill="#FFB84D" font-size="15" font-family="serif">90°</text></g>'+
'<g class="fl fl2" fill="rgba(166,101,194,.55)" stroke="#D9B4EA" stroke-width="2"><rect x="50" y="330" width="22" height="40" rx="3"/><rect x="78" y="305" width="22" height="65" rx="3"/><rect x="106" y="285" width="22" height="85" rx="3"/><rect x="134" y="320" width="22" height="50" rx="3"/></g>'+
'<g class="fl fl3"><circle cx="395" cy="340" r="34" fill="none" stroke="#5FE0C8" stroke-width="3"/><path d="M395 340l24-24" stroke="#5FE0C8" stroke-width="3"/><circle cx="395" cy="340" r="4" fill="#5FE0C8"/></g>'+
'<g font-family="Georgia,serif" font-style="italic" fill="#fff" opacity=".85"><text x="40" y="80" font-size="40">π</text><text x="395" y="70" font-size="34">Σ</text><text x="200" y="395" font-size="30">√x</text><text x="345" y="268" font-size="22" fill="#FFB84D">f(x)=x²</text></g></svg>';
var IL={
 mat:'<svg class="il" viewBox="0 0 220 160" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M20 130H200M40 20V140" opacity=".5"/><path d="M40 120C80 120 90 40 120 60S170 30 200 20" stroke="#FFB84D" stroke-width="5"/></g><g fill="#fff"><circle cx="120" cy="60" r="6"/><circle cx="80" cy="95" r="5" opacity=".7"/></g><text x="112" y="110" fill="#fff" font-size="26" font-family="Georgia,serif" font-style="italic" opacity=".9">x² + 2x</text></svg>',
 est:'<svg class="il" viewBox="0 0 220 160" aria-hidden="true"><g fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="2.5"><rect x="40" y="90" width="26" height="50" rx="4"/><rect x="74" y="55" width="26" height="85" rx="4"/><rect x="108" y="30" width="26" height="110" rx="4" fill="#FFB84D" stroke="#FFB84D"/><rect x="142" y="70" width="26" height="70" rx="4"/></g><path d="M30 140H190" stroke="#fff" stroke-width="3"/><path d="M40 70l34-28 34-14 34 30" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="108" cy="28" r="5" fill="#F2552C"/></svg>',
 geo:'<svg class="il" viewBox="0 0 220 160" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"><path d="M30 130L100 30l60 100z" fill="rgba(255,255,255,.22)"/><circle cx="160" cy="70" r="38" stroke="#FFB84D" stroke-width="4"/><path d="M100 30L160 70" stroke-dasharray="5 5" opacity=".7"/></g><path d="M48 106a26 26 0 0 0 10 24" fill="none" stroke="#FFB84D" stroke-width="3"/><circle cx="100" cy="30" r="5" fill="#F2552C"/></svg>'
};
var BOOK='<svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true"><rect x="8" y="6" width="34" height="42" rx="5" fill="#FFB84D"/><rect x="14" y="6" width="28" height="42" rx="3" fill="#fff" opacity=".92"/><path d="M20 16h16M20 23h16M20 30h10" stroke="#0F1B2D" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="42" r="9" fill="#F2552C"/><path d="M36 42l3 3 5-6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
var SEARCH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
var ARROW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function home(){
  nav(null);document.title="Guías y laboratorios · Matemáticas, Estadística y Geometría · 6.° a 11.°";
  var tot=0,units=0;GR.forEach(function(g){KEYS.forEach(function(a){tot+=countFiles(g,a);units+=unitsOf(g,a).length})});
  var h='<section class="hero"><div class="wrap hero-in"><div>'+
   '<span class="kicker">Material de estudio · 6.° a 11.°</span>'+
   '<h1>Aprende <em>matemáticas</em>, estadística y geometría paso a paso</h1>'+
   '<p class="lead">Guías con ejemplos, laboratorios prácticos, bancos de ejercicios y simulacros. Elige tu grado, estudia por unidades y marca lo que ya terminaste.</p>'+
   '<div class="sbox">'+SEARCH+'<input class="search" id="q" type="search" placeholder="¿Qué tema buscas? Fracciones, Pitágoras, probabilidad…" aria-label="Buscar un tema" autocomplete="off"></div><div id="res" class="res" aria-live="polite"></div>'+
   '<div class="stats"><div class="stat"><b>'+GR.length+'</b><span>grados</span></div><div class="stat"><b>'+units+'</b><span>unidades y guías</span></div><div class="stat"><b>'+tot+'</b><span>archivos para estudiar</span></div></div>'+
   '</div><div>'+HERO+'</div></div></section>'+
  '<div class="wrap">'+repasoCard()+'<section class="sec"><div class="sec-h rv"><h2>Tres áreas, un mismo camino</h2><p>Cada área tiene su propio color y su ruta por grado.</p></div><div class="areas">'+
   KEYS.map(function(a){var n=0;GR.forEach(function(g){n+=unitsOf(g,a).length});return'<a class="area rv" data-a="'+a+'" href="#/grado-6/'+a+'">'+IL[a]+'<h3>'+AREAS[a].n+'</h3><p>'+AREAS[a].d+'</p><div class="go"><span><b>'+n+'</b> unidades</span><span>Entrar '+ARROW+'</span></div></a>'}).join("")+'</div></section>'+
  '<section class="sec"><div class="sec-h rv"><h2>Elige tu grado</h2><p>Dentro de cada grado encontrarás las tres áreas.</p></div><div class="grades">'+
   GR.map(function(g){var n=0;KEYS.forEach(function(a){n+=unitsOf(g,a).length});var d=KEYS.map(function(a){return'<i style="--c:'+AREAS[a].c+'"></i>'}).join("");return'<a class="gcard rv" href="#/grado-'+g+'/mat"><span class="n">'+g+'<sup>.°</sup></span><small>'+n+' unidades</small><div class="dots">'+d+'</div></a>'}).join("")+'</div></section>'+
  '<section class="sec"><div class="sec-h rv"><h2>Cómo estudiar con este material</h2><p>Un método sencillo que funciona.</p></div><ol class="steps">'+
   ['<b>Lee la guía</b> de la unidad y sigue los ejemplos resueltos.','<b>Practica</b> con el laboratorio o el banco de ejercicios.','<b>Marca la unidad</b> como terminada y pasa a la siguiente.','<b>Haz el simulacro</b> y repasa los temas donde fallaste.'].map(function(s){return'<li class="rv">'+s+'</li>'}).join("")+'</ol></section></div>';
  main.innerHTML=h;reveal(main);
  var q=document.getElementById("q"),res=document.getElementById("res");
  q.oninput=function(){var t=norm(q.value.trim());res.innerHTML="";if(t.length<2)return;var out=[];
    GR.forEach(function(g){KEYS.forEach(function(a){unitsOf(g,a).forEach(function(u){if(norm(u.title).indexOf(t)>-1)out.push({g:g,a:a,u:u})})})});
    if(!out.length){res.innerHTML='<div class="empty">No encontré temas con «'+esc(q.value)+'».</div>';return}
    res.innerHTML=out.slice(0,30).map(function(o){return'<div class="hit"><b>'+esc(o.u.title)+'</b><small>'+AREAS[o.a].n+' · '+o.g+'.°</small><a href="#/grado-'+o.g+'/'+o.a+'">Ir al tema</a></div>'}).join("")};
}

function grade(g,a){
  if(!DATA[g]){location.hash="#/";return}
  if(!AREAS[a])a="mat";
  nav(g);document.title=g+".° · "+AREAS[a].n+" · Guías y laboratorios";
  var h='<section class="gb" data-a="'+a+'"><div class="wrap gb-in"><div><div class="crumb"><a href="#/">Inicio</a> / Grado '+g+'.°</div><h1><small>'+AREAS[a].n+'</small>Grado '+g+'.°</h1></div><div class="ring" id="ring"></div></div><div class="bignum" aria-hidden="true">'+g+'</div></section>'+
   '<div class="wrap"><div class="tabs" role="tablist">'+KEYS.map(function(k){return'<button class="tab" role="tab" data-go="'+k+'" aria-selected="'+(k===a)+'" type="button"><i style="--c:'+AREAS[k].c+'"></i>'+AREAS[k].n+'</button>'}).join("")+'</div><div class="panel" data-a="'+a+'" id="panel"></div></div>';
  main.innerHTML=h;
  main.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){location.hash="#/grado-"+g+"/"+b.dataset.go}});
  panel(g,a);
}
function fich(g,a,u){var F=window.FICHAS&&FICHAS[g+"|"+a+"|"+u.title],E=window.ERRORES&&ERRORES[g+"|"+a+"|"+u.title],PS=window.PASOS&&PASOS[g+"|"+a+"|"+u.title];var P2=window.PASOS2&&PASOS2[g+"|"+a+"|"+u.title];if(!F)return"";return'<details class="ficha"><summary>Ficha de repaso</summary><p><b>Idea clave.</b> '+esc(F[0])+'</p><p class="fe"><b>Ejemplo.</b> '+esc(F[1])+'</p>'+(PS?'<details class="ps"><summary>Ejemplo resuelto paso a paso</summary><p><b>Problema.</b> '+esc(PS.p)+'</p><ol>'+PS.s.map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ol><p class="pr"><b>Respuesta:</b> '+esc(PS.r)+'</p></details>':'')+(P2?'<details class="ps"><summary>Otro ejemplo resuelto</summary><p><b>Problema.</b> '+esc(P2.p)+'</p><ol>'+P2.s.map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ol><p class="pr"><b>Respuesta:</b> '+esc(P2.r)+'</p></details>':'')+(E?'<p class="fx"><b>Error común.</b> '+esc(E[0])+'<br><b>Cómo evitarlo:</b> '+esc(E[1])+'</p>':'')+'</details>'}
function panel(g,a){
  var e=DATA[g][a],el=document.getElementById("panel");
  e.sims.forEach(function(s){s.sim=1});
  var all=e.units.concat(e.sims);
  var h='<div class="tool"><span class="info">'+e.units.length+' unidades'+(e.sims.length?' · '+e.sims.length+' simulacro'+(e.sims.length>1?'s':''):'')+'</span><button class="linkb" id="rs" type="button">Reiniciar avance</button></div>';
  if(e.tomos.length)h+=e.tomos.map(function(t){return'<div class="tomo rv" style="--c:'+AREAS[a].c+'">'+BOOK+'<div><h3>'+esc(t.n)+'</h3><small>Todo el grado en un solo documento</small></div><div class="btns">'+btns(t)+'</div></div>'}).join("");
  function ul(list,title){if(!list.length)return"";return'<div class="grp">'+title+'</div><div class="units">'+list.map(function(u){var id=uid(g,a,u),d=ls(id)==="1";
    return'<article class="unit rv'+(d?" done":"")+'" data-id="'+esc(id)+'"><div class="uh"><span class="sym" aria-hidden="true">'+esc(sym(u))+'</span><div><h3>'+esc(u.title)+'</h3><small>'+(u.sim?"Simulacro":"Unidad "+u.n)+' · '+u.files.length+' archivo'+(u.files.length>1?"s":"")+'</small></div><label class="chk"><input type="checkbox" aria-label="Marcar como terminada: '+esc(u.title)+'"'+(d?" checked":"")+'>Lista</label></div>'+fich(g,a,u)+'<div class="files">'+u.files.map(function(f){return'<div class="frow"><span>'+esc(f.l)+'</span>'+btns(f)+'</div>'}).join("")+'</div></article>'}).join("")+'</div>'}
  h+=ul(e.units,a==="geo"?"Guías y banco de ejercicios":"Unidades");
  if(a==="geo"&&window.SIMS&&window.SIMS[g])h+='<a class="simban rv" href="#/simulacro/'+g+'"><span class="sb-i">★</span><div><b>Simulacro del banco de la guía</b><small>20 preguntas fijas con corrección inmediata, explicación de cada error y resultado por competencia.</small></div><span class="cta sm">Empezar</span></a>';
  if(window.PRACT_OK&&PRACT_OK(g,a))h+='<a class="simban rv" data-a="'+a+'" href="#/practica/'+g+'/'+a+'"><span class="sb-i">✎</span><div><b>Práctica rápida en pantalla</b><small>8, 15 o 20 ejercicios nuevos cada vez, con corrección inmediata y explicación de cada error.</small></div><span class="cta sm">Practicar</span></a><a class="simban rv" data-a="'+a+'" href="#/simulacro/'+g+'/'+a+'"><span class="sb-i">★</span><div><b>Simulacro en pantalla · 20 problemas</b><small>Dificultad creciente, contexto real y varios pasos. Resultado por competencia y nivel.</small></div><span class="cta sm">Empezar</span></a><a class="simban rv" data-a="'+a+'" href="#/simulacro/'+g+'/'+a+'/fijo"><span class="sb-i">⚖</span><div><b>Simulacro de versión fija</b><small>Siempre las mismas 20 preguntas: ideal para que todo el curso presente lo mismo y comparar resultados.</small></div><span class="cta sm">Empezar</span></a>';
  var lbs=(window.LABS||[]).filter(function(x){return x.g==g&&(x.a||"geo")===a});
  if(lbs.length)h+='<h3 class="gt pad">Laboratorios interactivos</h3><div class="labcards">'+lbs.map(function(x){return'<a class="labcard rv" href="#/lab/'+g+'/'+x.id+'"><span class="li">'+x.ic+'</span><b>'+esc(x.t)+'</b><small>Mueve los deslizadores y descubre</small></a>'}).join("")+'</div>';
  h+=ul(e.sims,"Simulacros en PDF");
  if(!all.length&&!e.tomos.length)h+='<div class="empty2">Aún no hay materiales para este grado.</div>';
  el.innerHTML=h;reveal(el);
  function prog(){var n=0;all.forEach(function(u){if(ls(uid(g,a,u))==="1")n++});var p=all.length?n/all.length:0,C=2*Math.PI*28;
    document.getElementById("ring").innerHTML='<svg viewBox="0 0 70 70" aria-hidden="true"><circle class="bg" cx="35" cy="35" r="28"/><circle class="fg" cx="35" cy="35" r="28" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-p))+'"/></svg><div><b>'+Math.round(p*100)+'%</b><span>'+n+' de '+all.length+' listas</span></div>'}
  prog();
  el.querySelectorAll(".unit").forEach(function(u){u.querySelector("input").onchange=function(ev){ls(u.dataset.id,ev.target.checked?"1":null);u.classList.toggle("done",ev.target.checked);prog()}});
  (function(){var rs=document.getElementById("rs"),t;rs.onclick=function(){if(!rs.dataset.ok){rs.dataset.ok="1";rs.textContent="¿Seguro? Pulsa otra vez para borrar tu avance";t=setTimeout(function(){delete rs.dataset.ok;rs.textContent="Reiniciar avance"},4000);return}clearTimeout(t);all.forEach(function(u){ls(uid(g,a,u),null)});panel(g,a)}})();
}

/* ===== Simulacro en pantalla ===== */
var HINT={"Planteamiento y resolución de problemas":"Lee de nuevo y subraya los datos. ¿Qué te piden y qué operación conecta los datos con eso?","Comunicación, representación y modelación":"Dibuja o escribe una tabla o una expresión con los datos. Ponerlo en otra forma suele aclarar el camino.","Razonamiento y argumentación":"Prueba cada opción: ¿cuál puedes justificar? Descarta primero las que contradicen algún dato."};
function hintsOf(it){var h=[HINT[it.comp]||"Lee con calma y organiza los datos."],ex=String(it.ex||""),c=ex.length;
  [/ Respuesta/,/ luego/,/ →/,/=[^=]*=/,/\. /].forEach(function(r){var x=ex.search(r);if(x>8&&x<c)c=x});
  var p=ex.slice(0,c).replace(/[\s,:;=]+$/,"");
  if(c<ex.length&&p.length>=8){var nums=function(s){return String(s).replace(/(\d)\.(\d{3})/g,"$1$2").match(/\d+(?:,\d+)?/g)||[]},qn=nums(it.t+" "+JSON.stringify(it.tb||"")),pn=nums(p),good=true;
    it.o.forEach(function(o){if(o.l===it.ok)nums(o.t).forEach(function(x){if(qn.indexOf(x)<0&&pn.indexOf(x)>-1)good=false})});
    if(good)h.push("Piensa en este paso: "+p+" …")}
  return h}
var AN={mat:"Matemáticas",est:"Estadística",geo:"Geometría"};
var LV=["","Básico","Medio","Alto","Reto"];
function tabl(tb){if(!tb)return"";return'<div class="qtbl"><table><thead><tr>'+tb[0].map(function(c){return'<th>'+esc(String(c))+'</th>'}).join("")+'</tr></thead><tbody>'+tb.slice(1).map(function(r){return'<tr>'+r.map(function(c){return'<td>'+esc(String(c))+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
var OUT={
  q:function(){try{return JSON.parse(ls("mat:out")||"[]")}catch(e){return[]}},
  add:function(p){var l=OUT.q();l.push(p);ls("mat:out",JSON.stringify(l.slice(-40)));OUT.flush()},
  busy:false,
  flush:function(){if(OUT.busy||!window.CFG||!CFG.sb||!navigator.onLine)return;var l=OUT.q();if(!l.length)return;OUT.busy=true;
    fetch(CFG.sb.url+"/rest/v1/rpc/gl_enviar",{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.sb.key,Authorization:"Bearer "+CFG.sb.key},body:JSON.stringify(l[0])}).then(function(r){OUT.busy=false;if(r.ok||r.status===400){var q=OUT.q();q.shift();ls("mat:out",JSON.stringify(q));if(q.length)OUT.flush()}}).catch(function(){OUT.busy=false})}
};
window.addEventListener("online",function(){OUT.flush()});
function sendRes(area,g,titulo,ok,N,byC,items,ans){
  try{if(window.CFG&&CFG.sb&&ls("mat:alumno")){var c={};Object.keys(byC).forEach(function(k){c[k]=[byC[k].a,byC[k].t]});
    OUT.add({p_alumno:ls("mat:alumno"),p_grado:+g,p_area:area,p_actividad:titulo,p_aciertos:ok,p_total:N,p_comp:c,p_preguntas:(items||[]).map(function(it,k){return{t:String(it.t||"").slice(0,110),ok:ans[k]===it.ok}})})}}catch(e){}
  try{if(!window.CFG||!CFG.endpoint)return;var nm=ls("mat:alumno");if(!nm)return;
    fetch(CFG.endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({alumno:nm,area:area,grado:g,actividad:titulo,aciertos:ok,total:N,porcentaje:Math.round(100*ok/N),competencias:Object.keys(byC).map(function(k){return k+": "+byC[k].a+"/"+byC[k].t}).join(" | ")})})}catch(e){}
}
function simulacro(g,area,kind,fijo,custom){
  var leg=!area;area=area||"geo";var isSim=(kind==="simulacro"||!!custom)&&!leg;var S=custom?{titulo:custom.titulo,items:custom.items,sim:true,intro:custom.intro||" preguntas escogidas por tu profesor. Usa lápiz y papel."}:leg?(window.SIMS&&window.SIMS[g]):{titulo:(isSim?"Simulacro"+(fijo?" (versión fija)":""):"Práctica")+" · "+AN[area]+" "+g+".°",gen:function(n){return isSim?(fijo?window.PRACT_SIM_FIX(g,area):window.PRACT_SIM(g,area,20)):window.PRACT(g,area,n||8)},sim:isSim};if(!S||(!leg&&!(window.PRACT_OK&&PRACT_OK(g,area)))){location.hash="#/";return}
  nav(g);document.title="Simulacro "+g+".° · Guías y laboratorios";
  var hn=[],cnt=8,t0=0,items=S.items||S.gen(cnt),N=items.length,ans=[],mode="practica",i=0,checked=[],bk="mat:sim:"+(leg?"legacy":area)+g+":best";
  var back="#/grado-"+g+"/"+area;
  function shell(inner){main.innerHTML='<section class="gb" data-a="'+area+'"><div class="wrap gb-in"><div><div class="crumb"><a href="#/">Inicio</a> / <a href="'+back+'">Grado '+g+'.°</a> / '+(leg||isSim?"Simulacro":"Práctica")+'</div><h1><small>'+AN[area]+'</small>'+(leg||isSim?"Simulacro ":"Práctica ")+g+'.°</h1></div></div><div class="bignum" aria-hidden="true">?</div></section><div class="wrap"><div class="qwrap" id="qw" data-ar="'+area+'">'+inner+'</div></div>';window.scrollTo(0,0)}
  function intro(){
    if(S.gen){items=S.gen(cnt);N=items.length}
    var best=ls(bk);
    shell('<div class="qcard"><h2>'+esc(S.titulo)+'</h2><p class="qlead">'+N+(S.intro?S.intro:S.sim?' problemas de dificultad creciente, con contexto y varios pasos. '+(fijo?'Es siempre el mismo simulacro, para comparar resultados entre estudiantes o cursos.':'Son nuevos cada vez.')+' Usa lápiz y papel; tiempo sugerido: 60 minutos.':S.gen?' ejercicios nuevos cada vez, con números al azar. Usa lápiz y papel.':' preguntas tipo Saber, con una sola respuesta correcta. Puedes usar lápiz y papel.')+(best?' <b>Tu mejor resultado: '+best+' de '+N+'.</b>':'')+'</p>'+
    '<div class="modes"><label class="mode"><input type="radio" name="m" value="practica" checked><span><b>Práctica</b>Te digo si acertaste y por qué, pregunta por pregunta.</span></label>'+
    '<label class="mode"><input type="radio" name="m" value="examen"><span><b>Examen</b>Ves el resultado completo al final, como en la prueba real.</span></label></div>'+
    (S.gen&&!S.sim?'<label class="fld">Cantidad de ejercicios <select id="cnt"><option>8</option><option>15</option><option>20</option></select></label>':'')+(window.CFG&&(CFG.endpoint||CFG.sb)?'<label class="fld">Tu nombre y curso (para que tu profesor vea tu resultado) <input id="nm" type="text" maxlength="60" placeholder="Ej.: Ana P. · 9A" value="'+esc(ls("mat:alumno")||"")+'"></label>':'')+'<button class="cta" id="go" type="button">Empezar '+ARROW+'</button></div>');
    var sc=document.getElementById("cnt");if(sc){sc.value=String(cnt);sc.onchange=function(){cnt=+sc.value;items=S.gen(cnt);N=items.length}}
    document.getElementById("go").onclick=function(){t0=Date.now();var nm=document.getElementById("nm");if(nm){ls("mat:alumno",nm.value.trim())}mode=document.querySelector('input[name=m]:checked').value;ans=[];checked=[];hn=[];i=0;ask()};
  }
  function ask(){
    var it=items[i],locked=mode==="practica"&&checked[i];
    var h='<div class="qtop"><span>Pregunta <b>'+(i+1)+'</b> de '+N+'</span><div class="qbar"><i style="width:'+(100*(i+(locked?1:0))/N)+'%"></i></div><span class="chips"><em>'+LV[it.lv]+'</em></span></div>'+
     '<div class="qcard"><div class="qcomp">'+esc(it.comp)+'</div><h2 class="qt">'+esc(it.t)+'</h2>'+tabl(it.tb)+(it.fig?'<img class="qfig" src="'+it.fig+'" alt="Figura de la pregunta '+(i+1)+'">':'')+'<div class="opts" role="radiogroup">'+
     it.o.map(function(o){var cls="opt";if(ans[i]===o.l)cls+=" sel";if(locked){if(o.l===it.ok)cls+=" ok";else if(ans[i]===o.l)cls+=" bad"}
       return'<button type="button" role="radio" aria-checked="'+(ans[i]===o.l)+'" class="'+cls+'" data-l="'+o.l+'"'+(locked?" disabled":"")+'><b>'+o.l+'</b><span>'+esc(o.t)+'</span></button>'}).join("")+'</div>';
    if(locked){var okk=ans[i]===it.ok,chosen=it.o.filter(function(o){return o.l===ans[i]})[0];
      h+='<div class="fb '+(okk?"good":"nope")+'"><b>'+(okk?"¡Correcto!":"No es esa.")+'</b> '+(okk?"":'Elegiste <b>'+ans[i]+'</b>'+(chosen&&chosen.w?': '+esc(chosen.w)+'.':'.')+' La correcta es <b>'+it.ok+'</b>. ')+esc(it.ex)+'</div>'}
    if(mode==="practica"&&!locked){var hs=hintsOf(it),sh=hn[i]||0;h+='<div class="hintbox">'+hs.slice(0,sh).map(function(x,k){return'<p><b>Pista '+(k+1)+':</b> '+esc(x)+'</p>'}).join("")+(sh<hs.length?'<button class="linkb" id="hb" type="button" style="margin:0">💡 '+(sh?'Otra pista':'Necesito una pista')+'</button>':'')+'</div>'}
    h+='<div class="qnav">'+(mode==="examen"&&i>0?'<button class="ghost" id="pv" type="button">← Anterior</button>':'<span></span>');
    if(mode==="practica"&&!locked)h+='<button class="cta" id="ck" type="button"'+(ans[i]?'':' disabled')+'>Comprobar</button>';
    else h+='<button class="cta" id="nx" type="button"'+(mode==="examen"&&!ans[i]&&false?' disabled':'')+'>'+(i===N-1?'Ver resultado':'Siguiente')+' '+ARROW+'</button>';
    h+='</div></div>';
    document.getElementById("qw")?document.getElementById("qw").innerHTML=h:shell(h);
    document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){ans[i]=b.dataset.l;ask()}});
    var hb=document.getElementById("hb");if(hb)hb.onclick=function(){hn[i]=(hn[i]||0)+1;ask()};
    var ck=document.getElementById("ck");if(ck)ck.onclick=function(){checked[i]=1;ask()};
    var nx=document.getElementById("nx");if(nx)nx.onclick=function(){if(i<N-1){i++;ask()}else{var miss=0;for(var k=0;k<N;k++)if(!ans[k])miss++;if(miss&&!confirm("Te faltan "+miss+" preguntas sin responder. ¿Ver el resultado de todas formas?"))return;result()}};
    var pv=document.getElementById("pv");if(pv)pv.onclick=function(){i--;ask()};
  }
  function result(){
    var ok=0,byC={},byL={};items.forEach(function(it,k){var r=ans[k]===it.ok;if(r)ok++;[[byC,it.comp],[byL,LV[it.lv]]].forEach(function(p){var o=p[0][p[1]]=p[0][p[1]]||{a:0,t:0};o.t++;if(r)o.a++})});
    var pct=Math.round(100*ok/N),C=2*Math.PI*52,best=+(ls(bk)||0);sendRes(area,g,S.titulo,ok,N,byC,items,ans);SR.after(items,ans,g,leg?"legacy":area,custom,byC);BG.quiz(items,ans,ok,N,area,custom,best);if(ok>best)ls(bk,String(ok));
    var msg=pct>=80?"¡Excelente! Dominas muy bien estos temas.":pct>=60?"Vas bien. Repasa las preguntas que fallaste.":pct>=40?"Hay temas por reforzar. Vuelve a las guías y practica.":"Necesitas repasar. Empieza por las guías y vuelve a intentarlo.";
    function bars(o){return Object.keys(o).map(function(k){var v=o[k],p=Math.round(100*v.a/v.t);return'<div class="brow"><span>'+esc(k)+'</span><div class="bt"><i style="width:'+p+'%"></i></div><b>'+v.a+'/'+v.t+'</b></div>'}).join("")}
    var rev=items.map(function(it,k){var r=ans[k]===it.ok,ch=it.o.filter(function(o){return o.l===ans[k]})[0];
      return'<details class="rv2 '+(r?"g":"b")+'"><summary><span>'+(r?"✓":"✗")+'</span>Pregunta '+(k+1)+' · '+esc(it.t.length>70?it.t.slice(0,70)+"…":it.t)+'</summary><div>'+tabl(it.tb)+(it.fig?'<img class="qfig" src="'+it.fig+'" alt="">':'')+''+tabl(it.tb)+'<p>'+esc(it.t)+'</p><p>Tu respuesta: <b>'+(ans[k]||"sin responder")+'</b>'+(ch?' · '+esc(ch.t):'')+'</p>'+(r?'':'<p>Correcta: <b>'+it.ok+'</b> · '+esc(it.o.filter(function(o){return o.l===it.ok})[0].t)+(ch&&ch.w?'<br><i>Error frecuente: '+esc(ch.w)+'.</i>':'')+'</p>')+'<p class="ex">'+esc(it.ex)+'</p></div></details>'}).join("");
    var h='<div class="qcard res"><div class="score"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="'+C+'" stroke-dashoffset="'+C*(1-ok/N)+'"/></svg><div><b>'+ok+'<small>/'+N+'</small></b><span>'+pct+'%</span></div></div><div><h2>'+msg+'</h2><p class="qlead">Mejor resultado: '+Math.max(ok,best)+' de '+N+'.'+(t0?' Tiempo: '+Math.floor((Date.now()-t0)/60000)+' min '+Math.floor(((Date.now()-t0)%60000)/1000)+' s.':'')+'</p><div class="qnav" style="justify-content:flex-start;gap:10px"><button class="cta" id="re" type="button">Intentar de nuevo</button><a class="ghost" href="'+back+'">Volver a las guías</a></div></div></div>'+
      '<div class="qcard"><h3 class="gt">Por competencia</h3>'+bars(byC)+'<h3 class="gt">Por nivel de dificultad</h3>'+bars(byL)+'</div><h3 class="gt pad">Revisa tus respuestas</h3>'+rev;
    document.getElementById("qw").innerHTML=h;window.scrollTo(0,0);document.getElementById("re").onclick=intro;
  }
  intro();
}

/* ===== Laboratorios interactivos ===== */
/* Texto de los dibujos: mínimo ~10.5 px en pantalla (en celular el SVG se reduce) */
function fixText(sv){var w=sv.getBoundingClientRect().width;if(!w)return;var k=w/400;if(k>=.95)return;sv.querySelectorAll("text").forEach(function(t){var fs=parseFloat(t.getAttribute("font-size"))||11;if(fs*k<10.5)t.style.fontSize=(10.5/k)+"px"})}
function labPage(g,id){BG.lab(g,id);
  var Lb=(window.LABS||[]).filter(function(x){return x.g==g&&x.id==id})[0];if(!Lb){location.hash="#/";return}var ar=Lb.a||"geo";
  nav(g);document.title=Lb.t+" · Guías y laboratorios";
  var back="#/grado-"+g+"/"+ar,p={};Lb.P.forEach(function(q){p[q.k]=q.v});
  main.innerHTML='<section class="gb" data-a="'+ar+'"><div class="wrap gb-in"><div><div class="crumb"><a href="#/">Inicio</a> / <a href="'+back+'">Grado '+g+'.°</a> / Laboratorio</div><h1><small>Laboratorio interactivo</small>'+esc(Lb.t)+'</h1></div></div><div class="bignum" aria-hidden="true">'+Lb.ic+'</div></section>'+
  '<div class="wrap"><div class="qwrap" data-ar="'+ar+'"><div class="qcard"><p class="qlead" style="margin-top:0">'+esc(Lb.intro)+'</p><div class="labgrid"><div class="labsvg"><svg id="lsv" viewBox="0 0 400 300" role="img" aria-label="Dibujo interactivo: '+esc(Lb.t)+'"></svg></div><div class="labctl">'+
  Lb.P.map(function(q){return'<label class="sl"><span>'+esc(q.l)+' <b id="v_'+q.k+'"></b></span><input type="range" id="r_'+q.k+'" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.v+'"></label>'}).join("")+
  '<div id="lout" class="lout" aria-live="polite"></div></div></div><div class="fb good" style="margin-top:18px"><b>Piensa:</b> '+esc(Lb.q)+'</div><div class="qnav"><a class="ghost" href="'+back+'">← Volver a las guías</a>'+(ar==="geo"?(window.SIMS&&window.SIMS[g]?'<a class="cta" href="#/simulacro/'+g+'">Probar el simulacro '+ARROW+'</a>':'<span></span>'):'<a class="cta" href="#/practica/'+g+'/'+ar+'">Practicar este tema '+ARROW+'</a>')+'</div></div></div></div>';
  function upd(){Lb.P.forEach(function(q){p[q.k]=+document.getElementById("r_"+q.k).value;document.getElementById("v_"+q.k).textContent=String(p[q.k]).replace(".",",")});
    var sv=document.getElementById("lsv");sv.innerHTML=Lb.draw(p);fixText(sv);
    document.getElementById("lout").innerHTML=Lb.out(p).map(function(o){return'<div><small>'+esc(o[0])+'</small><b>'+esc(String(o[1]))+'</b></div>'}).join("")}
  Lb.P.forEach(function(q){document.getElementById("r_"+q.k).oninput=upd});upd();window.scrollTo(0,0);
}

/* ===== Repaso espaciado y ruta adaptativa (todo en el navegador) ===== */
var SR={
  DAY:86400000,STEP:[1,2,5,10],
  load:function(){try{return JSON.parse(ls("mat:rep")||"[]")}catch(e){return[]}},
  save:function(l){ls("mat:rep",JSON.stringify(l.slice(0,80)))},
  key:function(g,a,it){return g+a+"|"+String(it.t).slice(0,80)},
  after:function(items,ans,g,area,custom,byC){
    if(area==="legacy")return;var l=SR.load(),now=Date.now();
    items.forEach(function(it,k){var ky=(it.g||g)+(it.a||area)+"|"+String(it.t).slice(0,80),ix=-1,j;for(j=0;j<l.length;j++)if(l[j].k===ky)ix=j;var ok=ans[k]===it.ok;
      if(ix<0){if(!ok)l.push({k:ky,g:it.g||g,a:it.a||area,s:0,d:now+SR.DAY,q:{t:it.t,o:it.o,ok:it.ok,ex:it.ex,lv:it.lv,comp:it.comp,tb:it.tb}})}
      else if(ok){l[ix].s++;if(l[ix].s>=SR.STEP.length)l.splice(ix,1);else l[ix].d=now+SR.STEP[l[ix].s]*SR.DAY}
      else{l[ix].s=0;l[ix].d=now+SR.DAY}});
    SR.save(l);
    var st={};try{st=JSON.parse(ls("mat:stats")||"{}")}catch(e){}
    Object.keys(byC).forEach(function(c){var o=st[c]=st[c]||{a:0,t:0};o.a+=byC[c].a;o.t+=byC[c].t;if(o.t>60){o.a*=.6;o.t*=.6}});
    st._g=g;st._area=area;ls("mat:stats",JSON.stringify(st))
  },
  due:function(){var n=Date.now();return SR.load().filter(function(r){return r.d<=n})},
  ruta:function(){var st={};try{st=JSON.parse(ls("mat:stats")||"{}")}catch(e){}var w=null,wp=2;
    Object.keys(st).forEach(function(c){if(c[0]==="_"||st[c].t<4)return;var p=st[c].a/st[c].t;if(p<wp){wp=p;w=c}});
    return w?{comp:w,pct:Math.round(100*wp),g:st._g,area:st._area}:null}
};
function repasoCard(){
  var d=SR.due().length,r=SR.ruta(),pend=SR.load().length;
  return'<section class="sec"><div class="sec-h rv"><h2>Tu ruta de hoy</h2><p>Se arma sola con lo que has practicado en este navegador.</p></div><div class="ruta">'+
   (d?'<a class="rcard" href="#/repaso"><b>Repaso del día</b><span>'+d+' pregunta'+(d>1?'s':'')+' que fallaste y toca volver a ver</span></a>':(pend?'<div class="rcard off"><b>Repaso al día</b><span>Tus preguntas falladas volverán a aparecer en 1, 2, 5 y 10 días.</span></div>':''))+
   '<a class="rcard" href="#/reto"><b>Reto del día</b><span>3 preguntas nuevas hoy · racha de '+BG.racha(BG.st().days)+' día(s)</span></a><a class="rcard" href="#/logros"><b>Mis insignias</b><span>Mira lo que has logrado</span></a>'+(r?'<a class="rcard" href="#/practica/'+r.g+'/'+r.area+'"><b>Refuerza: '+esc(r.comp)+'</b><span>Vas en '+r.pct+' % en esta competencia. Haz una práctica rápida de '+r.g+'.° ('+AN[r.area]+')</span></a>':'')+
  '</div></section>'}
function repaso(){
  nav(null);var due=SR.due();
  if(!due.length){main.innerHTML='<div class="wrap"><div class="qcard" style="margin:30px auto;max-width:640px"><h2>Repaso del día</h2><p class="qlead">No tienes preguntas pendientes. Cuando falles alguna en una práctica o simulacro, volverá aquí a los 1, 2, 5 y 10 días.</p><a class="cta" href="#/">Volver al inicio</a></div></div>';return}
  var by=due[0],its=due.slice(0,10).map(function(r,i){var q=JSON.parse(JSON.stringify(r.q));q.n=i+1;q.g=r.g;q.a=r.a;return q});
  simulacro(by.g,by.a,"practica",false,{titulo:"Repaso del día",items:its,intro:" preguntas que fallaste antes. Si ahora aciertas, tardarán más en volver."})
}

/* ===== Insignias, rachas y reto del día (en el navegador) ===== */
var BADGES=[
 {id:"inicio",n:"Primer paso",d:"Termina tu primera práctica o simulacro.",i:"①",f:function(s){return s.quiz>=1}},
 {id:"perfecto",n:"Cien por ciento",d:"Saca todas bien en una actividad de 5 preguntas o más.",i:"★",f:function(s){return s.perf>=1}},
 {id:"racha3",n:"Constante",d:"Estudia 3 días seguidos.",i:"🔥",f:function(s){return s.best>=3}},
 {id:"racha7",n:"Imparable",d:"Estudia 7 días seguidos.",i:"⚡",f:function(s){return s.best>=7}},
 {id:"p100",n:"Cien problemas",d:"Responde 100 preguntas.",i:"💯",f:function(s){return s.q>=100}},
 {id:"p500",n:"Maratón",d:"Responde 500 preguntas.",i:"🏅",f:function(s){return s.q>=500}},
 {id:"areas",n:"Tres áreas",d:"Practica Matemáticas, Estadística y Geometría.",i:"△",f:function(s){return s.areas.length>=3}},
 {id:"lab5",n:"Explorador",d:"Abre 5 laboratorios distintos.",i:"🔬",f:function(s){return s.labs.length>=5}},
 {id:"lab20",n:"Científico",d:"Abre 20 laboratorios distintos.",i:"🧪",f:function(s){return s.labs.length>=20}},
 {id:"reto",n:"Cazador de retos",d:"Acierta 5 preguntas de nivel Reto.",i:"🎯",f:function(s){return s.retos>=5}},
 {id:"rep10",n:"Memoria de hierro",d:"Acierta 10 preguntas en el repaso.",i:"🧠",f:function(s){return s.rep>=10}},
 {id:"dia3",n:"Reto del día ×3",d:"Completa 3 retos del día.",i:"📅",f:function(s){return s.dias>=3}},
 {id:"remonta",n:"Remontada",d:"Mejora tu mejor resultado en 3 respuestas o más.",i:"📈",f:function(s){return s.rem>=1}}
];
var BG={
  hoy:function(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()},
  st:function(){var s={};try{s=JSON.parse(ls("mat:bg")||"{}")}catch(e){}
    s.quiz=s.quiz||0;s.perf=s.perf||0;s.q=s.q||0;s.areas=s.areas||[];s.labs=s.labs||[];s.retos=s.retos||0;s.rep=s.rep||0;s.dias=s.dias||0;s.rem=s.rem||0;s.days=s.days||[];s.best=s.best||0;s.got=s.got||{};s.retoDia=s.retoDia||"";return s},
  racha:function(days){var n=0,d=new Date();for(;;){var k=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();if(days.indexOf(k)<0){if(n===0){d.setDate(d.getDate()-1);k=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();if(days.indexOf(k)<0)break}else break}n++;d.setDate(d.getDate()-1)}return n},
  save:function(s){var h=BG.hoy();if(s.days.indexOf(h)<0)s.days.push(h);s.days=s.days.slice(-120);var r=BG.racha(s.days);s.cur=r;if(r>s.best)s.best=r;
    var nw=[];BADGES.forEach(function(b){if(!s.got[b.id]&&b.f(s)){s.got[b.id]=h;nw.push(b)}});ls("mat:bg",JSON.stringify(s));nw.forEach(function(b){BG.toast(b);BG.send(b.id)})},
  quiz:function(items,ans,ok,N,area,custom,prevBest){var s=BG.st();s.quiz++;s.q+=N;if(N>=5&&ok===N)s.perf++;if(s.areas.indexOf(area)<0)s.areas.push(area);
    items.forEach(function(it,k){if(ans[k]===it.ok){if(it.lv===4)s.retos++;if(custom&&custom.rep)s.rep++}});
    if(prevBest>0&&ok-prevBest>=3)s.rem++;
    if(custom&&custom.reto&&s.retoDia!==BG.hoy()&&ok>=Math.ceil(N/2)){s.retoDia=BG.hoy();s.dias++}
    BG.save(s)},
  lab:function(g,id){var s=BG.st(),k=g+id;if(s.labs.indexOf(k)<0){s.labs.push(k);BG.save(s)}},
  send:function(id){try{var nm=ls("mat:alumno");if(!nm||!window.CFG||!CFG.sb||!navigator.onLine)return;fetch(CFG.sb.url+"/rest/v1/rpc/gl_logro",{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.sb.key,Authorization:"Bearer "+CFG.sb.key},body:JSON.stringify({p_alumno:nm,p_insignia:id})}).catch(function(){})}catch(e){}},
  toast:function(b){var t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.innerHTML='<span>'+b.i+'</span><div><b>¡Nueva insignia!</b><br>'+esc(b.n)+'</div>';document.body.appendChild(t);setTimeout(function(){t.classList.add("out")},3800);setTimeout(function(){t.remove()},4400)}
};
function logros(){
  nav(null);document.title="Mis logros · Guías y laboratorios";var s=BG.st(),n=0;BADGES.forEach(function(b){if(s.got[b.id])n++});
  main.innerHTML='<div class="wrap"><div class="qwrap" style="margin-top:24px"><div class="qcard"><h2>Mis logros</h2><p class="qlead">Racha actual: <b>'+BG.racha(s.days)+'</b> día'+(BG.racha(s.days)===1?"":"s")+' · mejor racha: <b>'+s.best+'</b> · insignias: <b>'+n+'</b> de '+BADGES.length+'. Se guardan solo en este navegador.</p><a class="cta" href="#/reto">Reto del día</a></div><div class="bgrid">'+
   BADGES.map(function(b){var on=s.got[b.id];return'<div class="badge'+(on?" on":"")+'"><span class="bi">'+b.i+'</span><b>'+esc(b.n)+'</b><small>'+esc(b.d)+'</small>'+(on?'<em>Lograda</em>':'')+'</div>'}).join("")+'</div></div></div>'
}
function reto(){
  nav(null);var st={};try{st=JSON.parse(ls("mat:stats")||"{}")}catch(e){}var g=+(ls("mat:retog")||st._g||9),a=ls("mat:retoa")||(st._area&&st._area!=="geo"?st._area:"mat"),s=BG.st(),hecho=s.retoDia===BG.hoy();
  main.innerHTML='<div class="wrap"><div class="qwrap" style="margin-top:24px"><div class="qcard"><h2>Reto del día</h2><p class="qlead">Tres preguntas nuevas cada día, iguales para todos los de tu grado. '+(hecho?'<b>Hoy ya lo completaste. ¡Vuelve mañana!</b>':'Acierta al menos 2 para sumar al logro.')+'</p><div class="cgrid"><label class="fld">Grado <select id="rg">'+[6,7,8,9,10,11].map(function(x){return'<option'+(x===g?" selected":"")+'>'+x+'</option>'}).join("")+'</select></label><label class="fld">Área <select id="ra"><option value="mat"'+(a==="mat"?" selected":"")+'>Matemáticas</option><option value="est"'+(a==="est"?" selected":"")+'>Estadística</option></select></label></div><button class="cta" id="rgo" type="button">'+(hecho?"Jugar otra vez":"Empezar")+'</button></div></div></div>';
  document.getElementById("rgo").onclick=function(){g=+document.getElementById("rg").value;a=document.getElementById("ra").value;ls("mat:retog",String(g));ls("mat:retoa",a);
    var day=Math.floor(Date.now()/864e5),nt=PRACT_NT(g,a),its=[],k=0,tries=0;while(its.length<3&&tries++<60){var q=PRACT_ITEM(g,a,(day*5+k*3+tries)%nt,day*977+g*13+k*101+tries);k++;if(q&&!its.some(function(x){return x.t===q.t})){q.n=its.length+1;its.push(q)}}
    its.sort(function(x,y){return x.lv-y.lv});its.forEach(function(q,i){q.n=i+1});simulacro(g,a,"practica",false,{titulo:"Reto del día",items:its,reto:true,intro:" preguntas del día. Sin prisa: lo importante es razonar."})}
}

/* ===== Constructor de simulacros para docentes ===== */
var LVN=["","Básico","Medio","Alto","Reto"];
function buildFrom(g,area,code){var out=[];code.split("-").forEach(function(c){var p=c.split(".");var q=window.PRACT_ITEM&&PRACT_ITEM(g,area,+p[0],parseInt(p[1],36));if(q){q.n=out.length+1;out.push(q)}});return out}
function constructor(){
  nav(null);document.title="Constructor de simulacros · Guías y laboratorios";
  var st={g:9,a:"mat",cands:[],sel:[]};
  main.innerHTML='<section class="gb" data-a="mat"><div class="wrap gb-in"><div><div class="crumb"><a href="#/">Inicio</a> / Docentes</div><h1><small>Herramienta para docentes</small>Constructor de simulacros</h1></div></div><div class="bignum" aria-hidden="true">✎</div></section><div class="wrap"><div class="qwrap" data-ar="mat" id="cw"></div></div>';
  var cw=document.getElementById("cw");
  function draw(){
    var h='<div class="qcard"><p class="qlead" style="margin-top:0">Escoge grado y área, genera propuestas, marca las preguntas que quieres y crea un <b>enlace único</b>. Todos tus estudiantes verán exactamente las mismas preguntas.</p><div class="cgrid"><label class="fld">Grado <select id="cg">'+[6,7,8,9,10,11].map(function(x){return'<option'+(x==st.g?" selected":"")+'>'+x+'</option>'}).join("")+'</select></label><label class="fld">Área <select id="ca"><option value="mat"'+(st.a=="mat"?" selected":"")+'>Matemáticas</option><option value="est'+'"'+(st.a=="est"?" selected":"")+'>Estadística</option><option value="geo"'+(st.a=="geo"?" selected":"")+'>Geometría</option></select></label><label class="fld">Nombre del simulacro <input id="cn" type="text" maxlength="50" placeholder="Ej.: Parcial 3 · 9.° A" value="'+esc(st.name||"")+'"></label></div><button class="cta" id="cgen" type="button">'+(st.cands.length?"Generar otras propuestas":"Generar propuestas")+'</button></div>';
    if(st.cands.length){
      h+='<div class="csticky"><b>Seleccionadas: '+st.sel.length+'</b><button class="cta sm" id="clink" type="button"'+(st.sel.length?"":" disabled")+'>Crear enlace</button></div><div id="clinkbox"></div>';
      h+=st.cands.map(function(c,i){var on=st.sel.indexOf(i)>=0,ok=c.q.o.filter(function(o){return o.w===null})[0];
        return'<div class="qcard ccand'+(on?" on":"")+'"><div class="chead"><label class="chk"><input type="checkbox" data-i="'+i+'"'+(on?" checked":"")+'> '+(on?"Incluida #"+(st.sel.indexOf(i)+1):"Incluir")+'</label><span class="chips"><em>'+LVN[c.q.lv]+'</em></span><button class="linkb" data-r="'+i+'" type="button">↻ Cambiar</button></div><p class="ct">'+esc(c.q.t)+'</p>'+tabl(c.q.tb)+'<ul class="copts">'+c.q.o.map(function(o){return'<li class="'+(o.w===null?"cok":"")+'"><b>'+o.l+'</b> '+esc(o.t)+(o.w===null?" ✓":"")+'</li>'}).join("")+'</ul><p class="cex"><b>Solución:</b> '+esc(c.q.ex)+'</p></div>'}).join("")}
    cw.innerHTML=h;
    document.getElementById("cg").onchange=function(){st.g=+this.value;st.cands=[];st.sel=[];draw()};
    document.getElementById("ca").onchange=function(){st.a=this.value;st.cands=[];st.sel=[];draw()};
    document.getElementById("cn").oninput=function(){st.name=this.value};
    document.getElementById("cgen").onclick=function(){gen()};
    cw.querySelectorAll("input[data-i]").forEach(function(b){b.onchange=function(){var i=+b.dataset.i,k=st.sel.indexOf(i);if(k>=0)st.sel.splice(k,1);else st.sel.push(i);var y=window.scrollY;draw();window.scrollTo(0,y)}});
    cw.querySelectorAll("button[data-r]").forEach(function(b){b.onclick=function(){var i=+b.dataset.r;st.cands[i]=one(i);var y=window.scrollY;draw();window.scrollTo(0,y)}});
    var cl=document.getElementById("clink");if(cl)cl.onclick=link;
  }
  function one(avoid){var nt=PRACT_NT(st.g,st.a),tries=0,c;while(tries++<60){var ti=Math.floor(Math.random()*nt),sd=1+Math.floor(Math.random()*2000000000),q=PRACT_ITEM(st.g,st.a,ti,sd);if(!q)continue;if(st.cands.some(function(x,j){return j!==avoid&&x.q.t===q.t}))continue;return{ti:ti,sd:sd,q:q}}return st.cands[avoid]}
  function gen(){st.cands=[];st.sel=[];var i;for(i=0;i<24;i++){var c=one(-1);st.cands.push(c)}st.cands.sort(function(a,b){return a.q.lv-b.q.lv});draw();window.scrollTo(0,300)}
  function link(){var code=st.sel.map(function(i){return st.cands[i].ti+"."+st.cands[i].sd.toString(36)}).join("-");var nm=(st.name||"").trim()||"Simulacro de "+st.g+".° "+AN[st.a];var base=location.href.split("#")[0],url=base+"#/examen/"+st.g+"/"+st.a+"/"+code+"/"+encodeURIComponent(nm);
    document.getElementById("clinkbox").innerHTML='<div class="qcard"><b>Enlace para tus estudiantes ('+st.sel.length+' preguntas)</b><input id="lurl" class="lurl" type="text" readonly value="'+esc(url)+'"><div class="qnav" style="justify-content:flex-start;gap:10px"><button class="cta sm" id="lcp" type="button">Copiar enlace</button><a class="ghost" href="'+esc(url)+'" target="_blank" rel="noopener">Probar</a></div><p class="qlead" style="margin:10px 0 0">Guarda este enlace: es la única forma de recuperar este simulacro. Si cambias las preguntas, el enlace es otro.</p></div>';
    document.getElementById("lcp").onclick=function(){var i=document.getElementById("lurl");i.select();try{navigator.clipboard.writeText(url)}catch(e){document.execCommand("copy")}this.textContent="¡Copiado!"};document.getElementById("clinkbox").scrollIntoView({behavior:"smooth",block:"center"})}
  draw();
}

function docPanel(){
  nav(null);document.title="Panel del docente · Guías y laboratorios";
  main.innerHTML='<div class="wrap"><div class="qwrap" id="pw" style="margin-top:24px"></div></div>';var pw=document.getElementById("pw");
  if(!(window.CFG&&CFG.sb)){pw.innerHTML='<div class="qcard"><h2>Panel del docente</h2><p class="qlead">Aún no está conectada la base de datos.</p></div>';return}
  var clave=ls("mat:clave")||"";
  function ask(){pw.innerHTML='<div class="qcard"><h2>Panel del docente</h2><p class="qlead">Escribe tu clave de docente para ver los resultados de tus estudiantes.</p><label class="fld">Clave <input id="pk" type="password" autocomplete="off"></label><button class="cta" id="pg" type="button" style="margin-top:12px">Entrar</button><p id="pe" class="qlead"></p></div>';
    document.getElementById("pg").onclick=function(){clave=document.getElementById("pk").value.trim();load()}}
  function load(){fetch(CFG.sb.url+"/rest/v1/rpc/gl_panel",{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.sb.key,Authorization:"Bearer "+CFG.sb.key},body:JSON.stringify({p_clave:clave})}).then(function(r){return r.json()}).then(function(d){
      if(!d||d.message){ls("mat:clave",null);ask();var e=document.getElementById("pe");if(e)e.textContent="Clave incorrecta.";return}
      ls("mat:clave",clave);show(d)}).catch(function(){pw.innerHTML='<div class="qcard"><p class="qlead">No se pudo conectar. Revisa tu internet.</p></div>'})}
  function tb(h,rows){return'<div class="qtbl"><table><thead><tr>'+h.map(function(c){return'<th>'+c+'</th>'}).join("")+'</tr></thead><tbody>'+(rows.length?rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+esc(String(c))+'</td>'}).join("")+'</tr>'}).join(""):'<tr><td colspan="'+h.length+'">Sin datos todavía</td></tr>')+'</tbody></table></div>'}
  function show(d){var f=function(s){return s?new Date(s).toLocaleDateString("es-CO"):""};
    pw.innerHTML='<div class="qcard"><h2>Panel del docente</h2><p class="qlead"><b>'+d.total+'</b> intentos · <b>'+d.alumnos+'</b> estudiantes. <a href="#/constructor">Crear simulacro</a> · <button class="linkb" id="pbk" type="button" style="margin:0">Descargar copia (CSV)</button> · <button class="linkb" id="pout" type="button" style="margin:0">Salir</button></p><p class="qlead" id="pbm" role="status"></p></div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Preguntas más falladas</h3><p class="qlead">Úsalo para decidir qué reforzar en clase (mínimo 2 respuestas).</p>'+tb(["Pregunta","Respuestas","% de fallo"],d.fallos.map(function(x){return[x.t,x.veces,Math.round(100*x.fallos/x.veces)+" %"]}))+'</div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Por grado y área</h3>'+tb(["Grado","Área","Intentos","% acierto"],d.porGrado.map(function(x){return[x.grado+".°",AN[x.area],x.intentos,x.pct+" %"]}))+'</div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Estudiantes (de menor a mayor %)</h3>'+tb(["Estudiante","Intentos","% acierto","Insignias","Último"],d.porAlumno.map(function(x){return[x.alumno,x.intentos,x.pct+" %",x.insignias,f(x.ultimo)]}))+'</div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Insignias ganadas</h3>'+tb(["Insignia","Estudiantes"],(d.insignias||[]).map(function(x){var b=BADGES.filter(function(y){return y.id===x.insignia})[0];return[b?b.n:x.insignia,x.alumnos]}))+'</div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Últimos intentos</h3>'+tb(["Estudiante","Actividad","Resultado","Fecha"],d.recientes.map(function(x){return[x.alumno,x.actividad,x.aciertos+"/"+x.total,f(x.creado)]}))+'</div>'+
    '<div class="qcard" style="margin-top:12px"><h3>Borrar los datos de un estudiante</h3><p class="qlead">Elimina todos sus resultados e insignias. No se puede deshacer: descarga antes la copia de seguridad.</p><label class="fld">Estudiante <select id="pdsel">'+d.porAlumno.map(function(x){return'<option>'+esc(x.alumno)+'</option>'}).join("")+'</select></label><button class="cta" id="pdel" type="button" style="margin-top:12px">Borrar datos</button><p id="pdm" class="qlead" role="status"></p></div>';
    document.getElementById("pout").onclick=function(){ls("mat:clave",null);clave="";ask()};
    document.getElementById("pbk").onclick=backup;
    var pd=document.getElementById("pdel"),armed=false,tm=0;pd.onclick=function(){var sel=document.getElementById("pdsel"),m=document.getElementById("pdm");if(!sel.value){m.textContent="No hay estudiantes para borrar.";return}
      if(!armed){armed=true;pd.textContent="¿Seguro? Pulsa otra vez";m.textContent="Se borrarán todos los datos de «"+sel.value+"».";tm=setTimeout(function(){armed=false;pd.textContent="Borrar datos";m.textContent=""},6000);return}
      clearTimeout(tm);armed=false;pd.textContent="Borrar datos";
      fetch(CFG.sb.url+"/rest/v1/rpc/gl_borrar",{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.sb.key,Authorization:"Bearer "+CFG.sb.key},body:JSON.stringify({p_clave:clave,p_alumno:sel.value})}).then(function(r){return r.json()}).then(function(d2){
        if(!d2||d2.message){m.textContent="No se pudo borrar. Vuelve a entrar con tu clave.";return}
        load();setTimeout(function(){var mm=document.getElementById("pbm");if(mm)mm.textContent="Datos borrados: "+d2.resultados+" resultados y "+d2.insignias+" insignias."},700)}).catch(function(){m.textContent="No se pudo conectar. Revisa tu internet."})}}
  function csvCell(v){v=v==null?"":String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'}
  function csvFile(name,cols,rows){var txt="\ufeff"+cols.map(function(c){return csvCell(c[1])}).join(";")+"\r\n"+rows.map(function(r){return cols.map(function(c){return csvCell(c[2]?c[2](r[c[0]]):r[c[0]])}).join(";")}).join("\r\n"),u=URL.createObjectURL(new Blob([txt],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},1500)}
  function backup(){var m=document.getElementById("pbm"),hoy=new Date().toISOString().slice(0,10),fd=function(s){return s?new Date(s).toLocaleString("es-CO"):""};m.textContent="Preparando copia…";
    fetch(CFG.sb.url+"/rest/v1/rpc/gl_exportar",{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.sb.key,Authorization:"Bearer "+CFG.sb.key},body:JSON.stringify({p_clave:clave})}).then(function(r){return r.json()}).then(function(d){
      if(!d||d.message||!d.resultados){m.textContent="No se pudo descargar. Vuelve a entrar con tu clave.";return}
      csvFile("guias_resultados_"+hoy+".csv",[["alumno","Estudiante"],["grado","Grado"],["area","Área",function(a){return AN[a]||a}],["actividad","Actividad"],["aciertos","Aciertos"],["total","Total"],["creado","Fecha",fd]],d.resultados);
      setTimeout(function(){csvFile("guias_insignias_"+hoy+".csv",[["alumno","Estudiante"],["insignia","Insignia",function(i){var b=BADGES.filter(function(y){return y.id===i})[0];return b?b.n:i}],["creado","Fecha",fd]],d.insignias||[])},500);
      m.textContent="Listo: se descargaron "+d.resultados.length+" resultados y "+(d.insignias||[]).length+" insignias (abre los archivos con Excel o Google Sheets)."}).catch(function(){m.textContent="No se pudo conectar. Revisa tu internet."})}
  if(clave)load();else ask()
}

/* ===== Navegación global, estado de conexión e instalación ===== */
var toolsEl=document.getElementById("tools"),netEl=document.getElementById("net"),instEv=null;
function toolsNav(){
  if(!toolsEl)return;var h=location.hash||"#/",d=SR.due().length;
  var L=[["#/","Inicio",/^#\/?$|^#\/grado|^#\/simulacro|^#\/practica|^#\/lab/],["#/reto","Reto del día",/^#\/reto/],["#/repaso","Repaso"+(d?" ("+d+")":""),/^#\/repaso/],["#/logros","Logros",/^#\/logros/],["#/glosario","Glosario",/^#\/glosario/],["#/ayuda","Ayuda",/^#\/ayuda/],["#/constructor","Docentes",/^#\/(constructor|panel|examen)/]];
  toolsEl.innerHTML=L.map(function(x){return'<a href="'+x[0]+'"'+(x[2].test(h)?' aria-current="page"':'')+'>'+x[1]+'</a>'}).join("")+(instEv?'<button type="button" id="inst" class="instb">Instalar app</button>':'');
  var b=document.getElementById("inst");if(b)b.onclick=function(){instEv.prompt();instEv=null;toolsNav()}}
function netState(){if(!netEl)return;var off=!navigator.onLine;netEl.hidden=!off;netEl.textContent=off?"Sin conexión: puedes seguir practicando. Los archivos de Drive necesitan internet y tus resultados se enviarán al volver.":""}
window.addEventListener("online",netState);window.addEventListener("offline",netState);
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();instEv=e;toolsNav()});
document.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("a[href*='drive.google.com']");if(l&&!navigator.onLine){e.preventDefault();alert("Este archivo está en Google Drive y necesita internet. Ábrelo cuando tengas conexión.")}});

function ayuda(){
  nav(null);document.title="Cómo usar el sitio · Guías y laboratorios";
  var S=function(t,items){return'<div class="qcard" style="margin-top:12px"><h3>'+t+'</h3><ul class="qlead" style="padding-left:20px;margin:6px 0">'+items.map(function(x){return'<li style="margin:6px 0">'+x+'</li>'}).join("")+'</ul></div>'};
  main.innerHTML='<div class="wrap"><div class="qwrap" style="margin-top:24px"><div class="qcard"><h2>Cómo usar el sitio</h2><p class="qlead">Guías, laboratorios y ejercicios de Matemáticas, Estadística y Geometría para 6.° a 11.°. Funciona en el celular y también sin internet.</p></div>'+
  S("Para estudiantes",["Elige tu grado y la materia. En cada unidad hay guías en PDF, una <b>ficha de repaso</b> con ejemplos resueltos y los <b>laboratorios</b> interactivos.","La <b>práctica rápida</b> te dice al instante si acertaste y explica cada error. Es la mejor forma de aprender.","El <b>simulacro</b> tiene 20 problemas de dificultad creciente. Tu resultado se muestra por competencia.","El <b>reto del día</b> y las <b>insignias</b> premian la constancia. En <b>Repaso</b> vuelven las preguntas que fallaste, 1, 2, 5 y 10 días después.","El <b>glosario</b> explica los términos de tu grado con un buscador.","Si escribes tu nombre y curso (sin apellidos completos), tu profesor ve tus resultados. Tu avance se guarda en este navegador."])+
  S("Para docentes",["En <a href=\"#/constructor\">Docentes</a> armas un simulacro con las preguntas que elijas y obtienes un enlace único para todo el curso.","El <a href=\"#/panel\">panel</a> (con tu clave) muestra las preguntas más falladas, el avance por estudiante y por grado, y permite descargar una copia en CSV o borrar los datos de un estudiante.","Usa el <b>simulacro de versión fija</b> cuando todos deban presentar las mismas 20 preguntas.","Los laboratorios sirven para proyectar en clase: cambia los deslizadores y pide a los estudiantes que predigan el resultado."])+
  S("Sin internet y en el celular",["Abre el sitio una vez con internet; después funciona sin conexión y puedes instalarlo como aplicación con el botón «Instalar app».","Si no hay red al terminar un simulacro, el resultado se envía solo cuando vuelva la conexión."])+
  '<div class="qnav" style="margin-top:14px"><a class="ghost" href="#/">← Volver al inicio</a></div></div></div>';window.scrollTo(0,0)}
function glosario(){
  nav(null);document.title="Glosario · Guías y laboratorios";var gsel=+(ls("mat:glg")||0),G=window.GLOSARIO||{};
  main.innerHTML='<div class="wrap"><div class="qwrap" style="margin-top:24px"><div class="qcard"><h2>Glosario</h2><p class="qlead">Palabras clave de cada grado. Escribe para buscar o filtra por grado.</p><label class="fld">Buscar <input id="gq" type="search" placeholder="Ej.: pendiente, razón, derivada" autocomplete="off"></label><div class="gchips" role="group" aria-label="Filtrar por grado"></div></div><div id="gl"></div></div></div>';
  var chips=main.querySelector(".gchips"),gq=document.getElementById("gq"),gl=document.getElementById("gl");
  function draw(){var t=norm(gq.value.trim());chips.innerHTML=[0,6,7,8,9,10,11].map(function(g){return'<button type="button" class="gchip'+(g===gsel?" on":"")+'" data-g="'+g+'" aria-pressed="'+(g===gsel)+'">'+(g?g+".°":"Todos")+'</button>'}).join("");
    var out="",n=0;Object.keys(G).sort(function(a,b){return a-b}).forEach(function(g){if(gsel&&+g!==gsel)return;var it=G[g].filter(function(x){return!t||norm(x[0]).indexOf(t)>-1||norm(x[1]).indexOf(t)>-1}).sort(function(a,b){return a[0].localeCompare(b[0],"es")});if(!it.length)return;n+=it.length;
      out+='<div class="qcard" style="margin-top:12px"><h3>Grado '+g+'.°</h3><dl class="gdl">'+it.map(function(x){return'<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>'}).join("")+'</dl></div>'});
    gl.innerHTML=n?out:'<div class="qcard" style="margin-top:12px"><p class="qlead">No encontré términos con esa búsqueda.</p></div>';
    chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){gsel=+b.dataset.g;ls("mat:glg",String(gsel));draw()}})}
  gq.oninput=draw;draw()
}

function route(){var ex=location.hash.match(/^#\/examen\/(\d+)\/(\w+)\/([\w.\-]+)(?:\/(.+))?/);if(ex){var its=buildFrom(ex[1],ex[2],ex[3]);if(!its.length){location.hash="#/";return}simulacro(ex[1],ex[2],"simulacro",false,{titulo:ex[4]?decodeURIComponent(ex[4]):"Simulacro",items:its});return}if(/^#\/constructor/.test(location.hash)){constructor();return}if(/^#\/panel/.test(location.hash)){docPanel();return}if(/^#\/logros/.test(location.hash)){logros();return}if(/^#\/glosario/.test(location.hash)){glosario();return}if(/^#\/ayuda/.test(location.hash)){ayuda();return}if(/^#\/reto/.test(location.hash)){reto();return}if(/^#\/repaso/.test(location.hash)){repaso();return}var lm=location.hash.match(/^#\/lab\/(\d+)\/(\w+)/);if(lm){labPage(lm[1],lm[2]);return}var s=location.hash.match(/^#\/(simulacro|practica)\/(\d+)(?:\/(\w+))?(?:\/(fijo))?/);if(s){simulacro(s[2],s[3],s[1],s[4]);return}var m=location.hash.match(/^#\/grado-(\d+)(?:\/(\w+))?/);if(m)grade(m[1],m[2]||"mat");else home();window.scrollTo(0,0)}
window.addEventListener("hashchange",function(){route();toolsNav();window.scrollTo(0,0);try{main.setAttribute("tabindex","-1");main.focus({preventScroll:true})}catch(e){}});
var th=document.getElementById("theme");
var cur=ls("mat:theme");if(cur)document.documentElement.setAttribute("data-theme",cur);
th.onclick=function(){var d=document.documentElement,dark=d.getAttribute("data-theme")?d.getAttribute("data-theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;var n=dark?"light":"dark";d.setAttribute("data-theme",n);ls("mat:theme",n)};
route();toolsNav();netState();OUT.flush();
})();
