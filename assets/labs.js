/* Laboratorios interactivos: cada uno = deslizadores + dibujo SVG que se actualiza + lecturas + pregunta */
(function(){
var C={a:"#3563C9",b:"#F2552C",c:"#0C8C8C",s:"#FFB84D",ink:"#0F1B2D",g:"#C9CFDA"};
function f(x,d){return (Math.round(x*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toString().replace(".",",")}
function rad(d){return d*Math.PI/180}
function grid(w,h,u,ox,oy){var s="";for(var x=ox%u;x<=w;x+=u)s+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+h+'" stroke="#E6E9F0"/>';for(var y=oy%u;y<=h;y+=u)s+='<line x1="0" y1="'+y+'" x2="'+w+'" y2="'+y+'" stroke="#E6E9F0"/>';return s}
function T(x,y,t,col,sz,an){return '<text x="'+x+'" y="'+y+'" fill="'+(col||C.ink)+'" font-size="'+(sz||14)+'" font-weight="700" text-anchor="'+(an||"middle")+'" font-family="Source Sans 3,sans-serif">'+t+'</text>'}
function poly(P,fill,st){return '<polygon points="'+P.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+'" fill="'+fill+'" stroke="'+st+'" stroke-width="3" stroke-linejoin="round"/>'}
function L(a,b,col,w,d){return '<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="'+col+'" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="6 5"':'')+' stroke-linecap="round"/>'}
function dot(p,col,r){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(r||5)+'" fill="'+col+'"/>'}
var LABS=[
{g:6,id:"rect",t:"Perímetro y área del rectángulo",ic:"▭",intro:"Cambia el largo y el ancho. Observa qué pasa con el perímetro (borde) y con el área (cuadritos adentro).",
 P:[{k:"a",l:"Largo (m)",min:1,max:12,step:1,v:8},{k:"b",l:"Ancho (m)",min:1,max:8,step:1,v:5}],
 draw:function(p){var u=28,x0=30,y0=30,s=grid(400,300,u,0,0);s+='<rect x="'+x0+'" y="'+y0+'" width="'+p.a*u+'" height="'+p.b*u+'" fill="#3563C922" stroke="'+C.a+'" stroke-width="4"/>'+T(x0+p.a*u/2,y0+p.b*u+22,p.a+" m",C.b)+T(x0+p.a*u+24,y0+p.b*u/2+5,p.b+" m",C.b);return s},
 out:function(p){return[["Perímetro","2 × ("+p.a+" + "+p.b+") = "+2*(p.a+p.b)+" m"],["Área",p.a+" × "+p.b+" = "+p.a*p.b+" m²"]]},
 q:"Si duplicas el largo y dejas igual el ancho, ¿el perímetro también se duplica? ¿y el área? Compruébalo con los deslizadores."},
{g:6,id:"tri",t:"Los ángulos de un triángulo suman 180°",ic:"△",intro:"Mueve dos ángulos. El tercero se ajusta solo. ¿Siempre da 180°?",
 P:[{k:"a",l:"Ángulo A (°)",min:20,max:100,step:1,v:50},{k:"b",l:"Ángulo B (°)",min:20,max:100,step:1,v:70}],
 draw:function(p){var A=p.a,B=p.b,Cc=180-A-B,w=100,Cx=w*Math.sin(rad(B))*Math.cos(rad(A))/Math.sin(rad(A+B)),Cy=w*Math.sin(rad(A))*Math.sin(rad(B))/Math.sin(rad(A+B)),minx=Math.min(0,Cx),maxx=Math.max(w,Cx),k=Math.min(320/(maxx-minx),190/Cy),ox=200-k*(minx+maxx)/2,oy=250,X=function(x){return ox+k*x},Y=function(y){return oy-k*y},P=[[X(0),Y(0)],[X(w),Y(0)],[X(Cx),Y(Cy)]];return poly(P,"#0C8C8C22",C.c)+T(P[0][0]+(A<90?30:-26),P[0][1]-8,A+"°",C.b)+T(P[1][0]-(B<90?30:-26),P[1][1]-8,B+"°",C.b)+T(P[2][0],P[2][1]+(Cy*k>60?34:-14),f(Cc,0)+"°",C.b)+T(P[0][0]-10,P[0][1]+20,"A")+T(P[1][0]+10,P[1][1]+20,"B")+T(P[2][0],P[2][1]-(Cy*k>60?10:-30),"C")},
 out:function(p){var c=180-p.a-p.b;return[["Ángulo C","180° − "+p.a+"° − "+p.b+"° = "+c+"°"],["Suma",p.a+"° + "+p.b+"° + "+c+"° = 180°"]]},
 q:"¿Puede un triángulo tener dos ángulos de 100°? Súbelos y explica por qué."},
{g:7,id:"poly",t:"Ángulos de un polígono regular",ic:"⬠",intro:"Cambia el número de lados y mira cómo cambian el ángulo interior y el central.",
 P:[{k:"n",l:"Número de lados",min:3,max:12,step:1,v:6}],
 draw:function(p){var n=p.n,cx=200,cy=150,r=120,P=[],s="";for(var i=0;i<n;i++){var a=rad(-90+360*i/n);P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}s+=poly(P,"#3563C922",C.a);for(i=0;i<n;i++)s+=L([cx,cy],P[i],C.b,1.5,1);return s+dot([cx,cy],C.b)+T(cx,cy+r+30,n+" lados")},
 out:function(p){var n=p.n;return[["Suma de ángulos interiores","("+n+" − 2) × 180° = "+(n-2)*180+"°"],["Cada ángulo interior",f((n-2)*180/n)+"°"],["Ángulo central","360° ÷ "+n+" = "+f(360/n)+"°"]]},
 q:"¿Qué le pasa al ángulo interior cuando el polígono tiene muchísimos lados? ¿A qué figura se parece?"},
{g:7,id:"par",t:"Área del paralelogramo y del triángulo",ic:"▱",intro:"La altura no cambia al inclinar la figura. Mueve la inclinación y mira que el área se mantiene.",
 P:[{k:"b",l:"Base (cm)",min:3,max:10,step:1,v:8},{k:"h",l:"Altura (cm)",min:2,max:7,step:1,v:5},{k:"d",l:"Inclinación",min:-4,max:6,step:1,v:3}],
 draw:function(p){var u=30,x0=60,y0=250,P=[[x0,y0],[x0+p.b*u,y0],[x0+p.b*u+p.d*u,y0-p.h*u],[x0+p.d*u,y0-p.h*u]];return grid(400,300,u,0,0)+poly(P,"#0C8C8C22",C.c)+L([x0+p.d*u,y0-p.h*u],[x0+p.d*u,y0],C.b,2.5,1)+T(x0+p.b*u/2,y0+22,"b = "+p.b,C.ink)+T(x0+p.d*u-18,y0-p.h*u/2,"h = "+p.h,C.b)},
 out:function(p){return[["Área del paralelogramo",p.b+" × "+p.h+" = "+p.b*p.h+" cm²"],["Área de un triángulo con la misma base y altura",p.b+" × "+p.h+" ÷ 2 = "+f(p.b*p.h/2)+" cm²"]]},
 q:"¿Por qué el área no depende de la inclinación? ¿Qué parte de la figura sí importa?"},
{g:8,id:"rot",t:"Rotación de una figura",ic:"↻",intro:"Gira el triángulo alrededor del origen. Observa cómo se mueven sus vértices.",
 P:[{k:"t",l:"Ángulo de giro (°)",min:0,max:360,step:15,v:90}],
 draw:function(p){var u=30,cx=200,cy=150,V=[[1,1],[5,1],[2,4]],s=grid(400,300,u,cx,cy)+L([0,cy],[400,cy],C.g,2)+L([cx,0],[cx,300],C.g,2),m=function(v,t){var x=v[0]*Math.cos(rad(t))-v[1]*Math.sin(rad(t)),y=v[0]*Math.sin(rad(t))+v[1]*Math.cos(rad(t));return[cx+x*u,cy-y*u]};s+=poly(V.map(function(v){return m(v,0)}),"#3563C915",C.a)+poly(V.map(function(v){return m(v,p.t)}),"#F2552C33",C.b);return s+dot([cx,cy],C.ink)+T(cx+14,cy+16,"O",C.ink,12)},
 out:function(p){var t=p.t,r=function(v){var x=v[0]*Math.cos(rad(t))-v[1]*Math.sin(rad(t)),y=v[0]*Math.sin(rad(t))+v[1]*Math.cos(rad(t));return"("+f(x)+"; "+f(y)+")"};return[["Giro",t+"° antihorario"],["(1, 1) pasa a",r([1,1])],["(5, 1) pasa a",r([5,1])],["(2, 4) pasa a",r([2,4])]]},
 q:"Con 90° el punto (5, 1) pasa a (−1, 5). ¿Puedes descubrir la regla que cambia (x, y)? Pruébala con 180°."},
{g:8,id:"sem",t:"Semejanza: factor de escala",ic:"⧉",intro:"Cambia el factor k. Los lados se multiplican por k… ¿y el área?",
 P:[{k:"k",l:"Factor de escala k",min:0.5,max:3,step:0.5,v:2}],
 draw:function(p){var u=22,x0=20,y0=270,k=p.k,P1=[[x0,y0],[x0+3*u,y0],[x0,y0-4*u]],P2=[[x0+130,y0],[x0+130+3*u*k,y0],[x0+130,y0-4*u*k]];if(3*u*k+130+x0>390){}return poly(P1,"#3563C922",C.a)+poly(P2,"#F2552C22",C.b)+T(x0+30,y0+18,"3")+T(x0-10,y0-40,"4")+T(x0+130+3*u*k/2,y0+18,f(3*k),C.b)+T(x0+118,y0-2*u*k,f(4*k),C.b)},
 out:function(p){var k=p.k;return[["Lados","3 y 4 → "+f(3*k)+" y "+f(4*k)],["Perímetro","12 → "+f(12*k)+"  (× "+f(k)+")"],["Área","6 → "+f(6*k*k)+"  (× "+f(k*k,2)+")"]]},
 q:"Si k = 3, ¿por cuánto se multiplica el área? ¿Qué relación hay entre el factor de los lados y el de las áreas?"},
{g:9,id:"pit",t:"Teorema de Pitágoras",ic:"a²",intro:"Cambia los catetos. El cuadrado de la hipotenusa siempre es la suma de los otros dos.",
 P:[{k:"a",l:"Cateto a",min:1,max:8,step:1,v:3},{k:"b",l:"Cateto b",min:1,max:8,step:1,v:4}],
 draw:function(p){var u=17,a=p.a*u,b=p.b*u,x0=190,y0=150,c=Math.hypot(a,b),s="";
  s+='<rect x="'+x0+'" y="'+y0+'" width="'+a+'" height="'+a+'" fill="#3563C933" stroke="'+C.a+'" stroke-width="2"/>';
  s+='<rect x="'+(x0-b)+'" y="'+(y0-b)+'" width="'+b+'" height="'+b+'" fill="#F2552C33" stroke="'+C.b+'" stroke-width="2"/>';
  var A=[x0,y0],B=[x0+a,y0],Cc=[x0,y0-b];s+=poly([A,B,Cc],"#FFB84D55",C.ink);
  s+=T(x0+a/2,y0+a/2+5,"a² = "+p.a*p.a,C.a,13)+T(x0-b/2,y0-b/2+5,"b² = "+p.b*p.b,C.b,13)+T((A[0]+B[0])/2+20,(A[1]+Cc[1])/2-4,"c",C.ink,15);return s},
 out:function(p){var s=p.a*p.a+p.b*p.b,c=Math.sqrt(s);return[["a² + b²",p.a*p.a+" + "+p.b*p.b+" = "+s],["Hipotenusa c","√"+s+" = "+f(c,2)],["¿Triple pitagórico?",Number.isInteger(c)?"Sí: "+p.a+", "+p.b+", "+c:"No (c no es entero)"]]},
 q:"Busca otros tríos de números enteros que cumplan a² + b² = c². ¿Cuántos encuentras con catetos hasta 8?"},
{g:9,id:"ang",t:"Ángulo central e inscrito",ic:"◔",intro:"Mueve el punto P sobre la circunferencia. El ángulo inscrito siempre es la mitad del central.",
 P:[{k:"t",l:"Posición del punto P (°)",min:110,max:250,step:5,v:200},{k:"w",l:"Abertura del arco AB (°)",min:30,max:140,step:5,v:80}],
 draw:function(p){var cx=200,cy=150,r=110,pt=function(a){return[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))]},A=pt(90-p.w/2),B=pt(90+p.w/2),Pp=pt(p.t);
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.g+'" stroke-width="3"/>'+L([cx,cy],A,C.b,3)+L([cx,cy],B,C.b,3)+L(Pp,A,C.a,3)+L(Pp,B,C.a,3)+dot(A,C.ink)+dot(B,C.ink)+dot(Pp,C.a,7)+dot([cx,cy],C.b)+T(A[0]+14,A[1]-8,"A")+T(B[0]-14,B[1]-8,"B")+T(Pp[0],Pp[1]+22,"P",C.a)+T(cx,cy+30,p.w+"°",C.b)},
 out:function(p){return[["Ángulo central (rojo)",p.w+"°"],["Ángulo inscrito (azul)",f(p.w/2)+"°"]]},
 q:"Mueve P a distintos lugares del arco. ¿Cambia el ángulo inscrito? ¿Por qué?"},
{g:10,id:"circ",t:"Círculo unitario: seno y coseno",ic:"sen",intro:"Gira el ángulo θ. El coseno es la distancia horizontal y el seno la vertical.",
 P:[{k:"t",l:"Ángulo θ (°)",min:0,max:360,step:5,v:40}],
 draw:function(p){var cx=200,cy=150,r=110,a=rad(p.t),x=cx+r*Math.cos(a),y=cy-r*Math.sin(a);
  return L([20,cy],[380,cy],C.g,2)+L([cx,10],[cx,290],C.g,2)+'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.g+'" stroke-width="3"/>'+L([cx,cy],[x,y],C.ink,3)+L([x,y],[x,cy],C.b,4)+L([cx,cy],[x,cy],C.a,4)+dot([x,y],C.s,7)+T(cx+(x-cx)/2,cy+(y<cy?18:-8),"cos",C.a,13)+T(x+(x>cx?20:-20),(y+cy)/2,"sen",C.b,13)},
 out:function(p){var a=rad(p.t),t=Math.tan(a);return[["cos "+p.t+"°",f(Math.cos(a),3)],["sen "+p.t+"°",f(Math.sin(a),3)],["tan "+p.t+"°",Math.abs(Math.cos(a))<1e-9?"no existe":f(t,3)],["sen² + cos²",f(Math.sin(a)*Math.sin(a)+Math.cos(a)*Math.cos(a),3)]]},
 q:"¿En qué ángulos el seno vale 0? ¿Y el coseno? ¿Qué signo tienen en cada cuadrante?"},
{g:10,id:"elev",t:"Altura con ángulo de elevación",ic:"∡",intro:"Mides el ángulo hacia lo alto de un árbol desde cierta distancia. La tangente te da la altura.",
 P:[{k:"d",l:"Distancia al árbol (m)",min:5,max:40,step:1,v:20},{k:"t",l:"Ángulo de elevación (°)",min:10,max:70,step:1,v:35}],
 draw:function(p){var x0=40,y0=250,w=300,h=Math.min(220,w*Math.tan(rad(p.t))),sx=(p.d>=0?w:w),top=[x0+w,y0-h];return L([20,y0],[380,y0],C.g,3)+L([x0,y0-8],top,C.a,2.5,1)+L([x0+w,y0],top,"#4F7A52",8)+dot([x0,y0-8],C.ink)+T(x0+60,y0-14,p.t+"°",C.b)+T(x0+w/2,y0+22,p.d+" m")+T(x0+w+30,y0-h/2,"h",C.c,16)},
 out:function(p){var h=p.d*Math.tan(rad(p.t));return[["Fórmula","h = d × tan θ"],["Altura","h = "+p.d+" × "+f(Math.tan(rad(p.t)),3)+" = "+f(h)+" m"]]},
 q:"Con la misma distancia, ¿qué pasa con la altura cuando el ángulo pasa de 45° a 60°? ¿Y con 45° exactos?"},
{g:11,id:"cir",t:"Ecuación de la circunferencia",ic:"○",intro:"Mueve el centro y el radio. La ecuación se escribe sola.",
 P:[{k:"h",l:"Centro h",min:-4,max:4,step:1,v:1},{k:"k",l:"Centro k",min:-3,max:3,step:1,v:-1},{k:"r",l:"Radio r",min:1,max:5,step:1,v:3}],
 draw:function(p){var u=26,cx=200,cy=150;return grid(400,300,u,cx,cy)+L([0,cy],[400,cy],C.ink,1.5)+L([cx,0],[cx,300],C.ink,1.5)+'<circle cx="'+(cx+p.h*u)+'" cy="'+(cy-p.k*u)+'" r="'+p.r*u+'" fill="#3563C922" stroke="'+C.a+'" stroke-width="4"/>'+dot([cx+p.h*u,cy-p.k*u],C.b,6)},
 out:function(p){var s=function(v,n){return v==0?n+"²":"("+n+(v>0?" − ":" + ")+Math.abs(v)+")²"};return[["Ecuación",s(p.h,"x")+" + "+s(p.k,"y")+" = "+p.r*p.r],["Centro","("+p.h+", "+p.k+")"],["Radio",p.r]]},
 q:"¿Qué cambia en la ecuación si el centro pasa de (1, −1) a (−1, 1)? ¿Por qué aparece el signo contrario?"},
{g:11,id:"eli",t:"La elipse y su excentricidad",ic:"⬭",intro:"Cambia los semiejes. Cuando a = b la elipse es una circunferencia.",
 P:[{k:"a",l:"Semieje a (horizontal)",min:2,max:7,step:1,v:6},{k:"b",l:"Semieje b (vertical)",min:2,max:5,step:1,v:4}],
 draw:function(p){var u=26,cx=200,cy=150,a=p.a,b=p.b,c=Math.sqrt(Math.abs(a*a-b*b)),h=a>=b;var F1=h?[cx-c*u,cy]:[cx,cy-c*u],F2=h?[cx+c*u,cy]:[cx,cy+c*u];return grid(400,300,u,cx,cy)+L([0,cy],[400,cy],C.ink,1.5)+L([cx,0],[cx,300],C.ink,1.5)+'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+a*u+'" ry="'+b*u+'" fill="#8A4FA322" stroke="#8A4FA3" stroke-width="4"/>'+dot(F1,C.b,6)+dot(F2,C.b,6)+T(F1[0],F1[1]+20,"F₁",C.b,12)+T(F2[0],F2[1]+20,"F₂",C.b,12)},
 out:function(p){var a=Math.max(p.a,p.b),b=Math.min(p.a,p.b),c=Math.sqrt(a*a-b*b);return[["Ecuación","x²/"+p.a*p.a+" + y²/"+p.b*p.b+" = 1"],["Distancia focal c","√("+a*a+" − "+b*b+") = "+f(c,2)],["Excentricidad e","c ÷ a = "+f(c/a,2)]]},
 q:"¿Qué valor tiene la excentricidad cuando a = b? ¿Y qué pasa con e cuando la elipse se aplasta?"}
];

/* ===== Matemáticas y Estadística ===== */
var BAR=function(x,y,w,h,col){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'" rx="4"/>'};
LABS.push(
{a:"mat",g:6,id:"frac",t:"Fracciones equivalentes",ic:"½",intro:"Una fracción se puede escribir de muchas formas. Multiplica numerador y denominador por el mismo número y mira la barra.",
 P:[{k:"n",l:"Numerador",min:1,max:5,step:1,v:1},{k:"d",l:"Denominador",min:2,max:6,step:1,v:2},{k:"m",l:"Multiplicar por",min:1,max:6,step:1,v:3}],
 draw:function(p){var n=Math.min(p.n,p.d),w=340,s="";function bar(y,N,D,col){var i,t="";for(i=0;i<D;i++)t+=BAR(30+i*w/D,y,w/D-3,60,i<N?col:"#E6E9F0");return t}return bar(50,n,p.d,C.a)+bar(170,n*p.m,p.d*p.m,C.b)+T(200,40,n+"/"+p.d,C.a,18)+T(200,160,n*p.m+"/"+p.d*p.m,C.b,18)},
 out:function(p){var n=Math.min(p.n,p.d);return[["Fracción original",n+"/"+p.d],["Fracción equivalente",n+"×"+p.m+" / "+p.d+"×"+p.m+" = "+n*p.m+"/"+p.d*p.m],["¿Valen lo mismo?","Sí: la parte pintada es igual"]]},
 q:"¿Cómo puedes saber si dos fracciones son equivalentes sin dibujar? Prueba con 2/3 y 4/6."},
{a:"mat",g:7,id:"prop",t:"Proporcionalidad directa",ic:"∝",intro:"Si una cantidad se duplica, la otra también. Mira cómo los puntos quedan sobre una recta que pasa por el origen.",
 P:[{k:"k",l:"Precio de 1 unidad ($ mil)",min:1,max:6,step:1,v:3},{k:"n",l:"Unidades compradas",min:1,max:8,step:1,v:5}],
 draw:function(p){var ox=40,oy=260,sx=40,sy=Math.min(30,220/(p.k*8)),s=L([ox,oy],[ox+8.5*sx,oy],C.ink,2)+L([ox,oy],[ox,20],C.ink,2)+L([ox,oy],[ox+8*sx,oy-8*p.k*sy],C.a,3);for(var i=1;i<=8;i++){s+=dot([ox+i*sx,oy-i*p.k*sy],i==p.n?C.b:C.a,i==p.n?8:4);s+=T(ox+i*sx,oy+18,i,C.ink,11)}return s+T(210,oy+40,"unidades",C.ink,12)+T(18,140,"$",C.ink,12)},
 out:function(p){return[["Razón","$"+p.k+" mil por unidad (constante)"],["Costo de "+p.n,p.n+" × "+p.k+" = $"+p.n*p.k+" mil"]]},
 q:"¿Qué le pasa al costo si compras el doble de unidades? ¿Y si el precio por unidad es el doble?"},
{a:"mat",g:8,id:"nota",t:"El cuadrado de un binomio",ic:"(a+b)²",intro:"El área del cuadrado grande es (a + b)². Se descompone en cuatro partes: a², b² y dos rectángulos ab.",
 P:[{k:"a",l:"Lado a",min:1,max:6,step:1,v:4},{k:"b",l:"Lado b",min:1,max:5,step:1,v:2}],
 draw:function(p){var u=Math.min(36,260/(p.a+p.b)),x0=70,y0=20,A=p.a*u,B=p.b*u;return '<rect x="'+x0+'" y="'+y0+'" width="'+A+'" height="'+A+'" fill="#3563C944" stroke="'+C.a+'" stroke-width="2"/><rect x="'+(x0+A)+'" y="'+y0+'" width="'+B+'" height="'+A+'" fill="#FFB84D66" stroke="'+C.ink+'"/><rect x="'+x0+'" y="'+(y0+A)+'" width="'+A+'" height="'+B+'" fill="#FFB84D66" stroke="'+C.ink+'"/><rect x="'+(x0+A)+'" y="'+(y0+A)+'" width="'+B+'" height="'+B+'" fill="#F2552C44" stroke="'+C.b+'" stroke-width="2"/>'+T(x0+A/2,y0+A/2+5,"a² = "+p.a*p.a,C.a,14)+T(x0+A+B/2,y0+A/2,"ab",C.ink,13)+T(x0+A/2,y0+A+B/2+5,"ab",C.ink,13)+T(x0+A+B/2,y0+A+B/2+5,"b²",C.b,12)},
 out:function(p){var a=p.a,b=p.b;return[["(a + b)²","("+a+" + "+b+")² = "+(a+b)*(a+b)],["a² + 2ab + b²",a*a+" + "+2*a*b+" + "+b*b+" = "+(a*a+2*a*b+b*b)],["Error común","a² + b² = "+(a*a+b*b)+" (¡falta 2ab!)"]]},
 q:"¿Qué parte del dibujo se pierde cuando alguien escribe (a + b)² = a² + b²?"},
{a:"mat",g:9,id:"lin",t:"Función lineal: pendiente e intercepto",ic:"y=mx",intro:"Cambia m (qué tan inclinada) y b (dónde corta el eje y).",
 P:[{k:"m",l:"Pendiente m",min:-3,max:3,step:1,v:2},{k:"b",l:"Intercepto b",min:-4,max:4,step:1,v:1}],
 draw:function(p){var u=26,cx=200,cy=150,X=function(x){return cx+x*u},Y=function(y){return cy-y*u};return grid(400,300,u,cx,cy)+L([0,cy],[400,cy],C.ink,1.5)+L([cx,0],[cx,300],C.ink,1.5)+L([X(-7),Y(-7*p.m+p.b)],[X(7),Y(7*p.m+p.b)],C.a,4)+dot([X(0),Y(p.b)],C.b,7)+T(X(0)+26,Y(p.b)-8,"(0, "+p.b+")",C.b,12)},
 out:function(p){var s=function(v){return v<0?"− "+Math.abs(v):"+ "+v};return[["Ecuación","y = "+p.m+"x "+s(p.b)],["Comportamiento",p.m>0?"crece":p.m<0?"decrece":"constante"],["Corte con el eje x",p.m==0?"no corta":"x = "+f(-p.b/p.m,2)]]},
 q:"¿Qué pasa con la recta cuando m = 0? ¿Y cuando m es negativa?"},
{a:"mat",g:10,id:"seno",t:"La función seno: amplitud y periodo",ic:"∿",intro:"Cambia la amplitud A y la frecuencia B en y = A·sen(Bx). Mira cómo se estira la onda.",
 P:[{k:"A",l:"Amplitud A",min:1,max:4,step:1,v:2},{k:"B",l:"Frecuencia B",min:1,max:4,step:1,v:1}],
 draw:function(p){var cx=30,cy=150,sx=330/(2*Math.PI),sy=28,s=L([20,cy],[390,cy],C.ink,1.5)+L([cx,20],[cx,280],C.ink,1.5),d="";for(var i=0;i<=200;i++){var x=2*Math.PI*i/200;d+=(i?"L":"M")+(cx+x*sx).toFixed(1)+" "+(cy-p.A*sy*Math.sin(p.B*x)).toFixed(1)}return s+'<path d="'+d+'" fill="none" stroke="'+C.a+'" stroke-width="4"/>'+T(cx+8,cy-p.A*sy-6,"A = "+p.A,C.b,12,"start")},
 out:function(p){var per=360/p.B;return[["Función","y = "+p.A+"·sen("+(p.B==1?"":p.B)+"x)"],["Valor máximo / mínimo",p.A+" / −"+p.A],["Periodo",f(per,0)+"° (2π/"+p.B+")"],["Ciclos en 360°",p.B]]},
 q:"Si B = 2, ¿cuántas veces se repite la onda entre 0° y 360°? ¿Y cómo cambia el periodo?"},
{a:"mat",g:11,id:"parab",t:"Función cuadrática: el vértice",ic:"x²",intro:"En f(x) = ax² + bx + c, el signo de a abre la parábola hacia arriba o abajo. El vértice está en x = −b/2a.",
 P:[{k:"a",l:"Coeficiente a",min:-3,max:3,step:1,v:1},{k:"b",l:"Coeficiente b",min:-6,max:6,step:1,v:-2},{k:"c",l:"Coeficiente c",min:-4,max:4,step:1,v:-3}],
 draw:function(p){var u=22,cx=200,cy=170,a=p.a,X=function(x){return cx+x*u},Y=function(y){return cy-y*u},d="",pen=0;for(var i=0;i<=200;i++){var x=-9+18*i/200,y=a*x*x+p.b*x+p.c;if(Math.abs(y)>7){pen=0;continue}d+=(pen?"L":"M")+X(x).toFixed(1)+" "+Y(y).toFixed(1);pen=1}var s=grid(400,300,u,cx,cy)+L([0,cy],[400,cy],C.ink,1.5)+L([cx,0],[cx,300],C.ink,1.5)+'<path d="'+d+'" fill="none" stroke="'+C.a+'" stroke-width="4"/>';if(a){var xv=-p.b/(2*a),yv=a*xv*xv+p.b*xv+p.c;if(Math.abs(yv)<7)s+=dot([X(xv),Y(yv)],C.b,7)}return s},
 out:function(p){if(!p.a)return[["Nota","con a = 0 ya no es cuadrática: es una recta"]];var xv=-p.b/(2*p.a),yv=p.a*xv*xv+p.b*xv+p.c,D=p.b*p.b-4*p.a*p.c;return[["Abre hacia",p.a>0?"arriba (mínimo)":"abajo (máximo)"],["Vértice","("+f(xv,2)+", "+f(yv,2)+")"],["Discriminante","b² − 4ac = "+D+(D>0?" → dos raíces":D==0?" → una raíz":" → sin raíces reales")]]},
 q:"¿Qué debe pasar con el discriminante para que la parábola corte el eje x en dos puntos?"},
{a:"est",g:6,id:"media",t:"Media y mediana: mueve un dato",ic:"x̄",intro:"Cambia el último dato y mira qué pasa con la media y con la mediana. ¿Cuál se mueve más?",
 P:[{k:"x",l:"Último dato",min:1,max:60,step:1,v:8}],
 draw:function(p){var d=[4,5,6,7,p.x],mx=Math.max(60,p.x),s="",i;for(i=0;i<5;i++)s+=BAR(40+i*68,260-d[i]*3.6,50,d[i]*3.6,i==4?C.b:C.a)+T(65+i*68,278,d[i],C.ink,12);var m=d.reduce(function(a,b){return a+b},0)/5;return s+L([20,260-m*3.6],[380,260-m*3.6],C.s,3,1)+T(370,254-m*3.6,"media",C.ink,12,"end")},
 out:function(p){var d=[4,5,6,7,p.x],s=d.slice().sort(function(a,b){return a-b}),m=d.reduce(function(a,b){return a+b},0)/5;return[["Datos","4, 5, 6, 7, "+p.x],["Media",f(m,1)],["Mediana",s[2]]]},
 q:"Sube el último dato a 60. ¿Qué medida cambió mucho y cuál casi no? ¿Cuál describe mejor al grupo?"},
{a:"est",g:7,id:"bolsa",t:"Probabilidad con bolas de colores",ic:"P",intro:"Cambia cuántas bolas hay de cada color. La probabilidad es casos favorables ÷ casos posibles.",
 P:[{k:"r",l:"Bolas rojas",min:0,max:10,step:1,v:3},{k:"a",l:"Bolas azules",min:0,max:10,step:1,v:5}],
 draw:function(p){var t=p.r+p.a,s="",i;for(i=0;i<t&&i<20;i++){var cx=50+(i%10)*32,cy=100+Math.floor(i/10)*40;s+=dot([cx,cy],i<p.r?C.b:C.a,13)}var w=320,pr=t?p.r/t:0;return s+BAR(40,200,w,26,"#E6E9F0")+BAR(40,200,w*pr,26,C.b)+T(200,255,"P(roja) = "+Math.round(pr*100)+"%",C.ink,16)},
 out:function(p){var t=p.r+p.a;return t?[["Casos favorables (rojas)",p.r],["Casos posibles",t],["P(roja)",p.r+"/"+t+" = "+f(p.r/t,3)],["P(azul)",p.a+"/"+t+" = "+f(p.a/t,3)]]:[["Nota","no hay bolas en la bolsa"]]},
 q:"¿Cuántas bolas azules debes agregar para que la probabilidad de roja sea 1/4 con 3 rojas?"},
{a:"est",g:8,id:"caja",t:"Cuartiles y diagrama de caja",ic:"▭|",intro:"Mueve los cinco valores del resumen y mira cómo se forma la caja. La caja contiene el 50 % central de los datos.",
 P:[{k:"mn",l:"Mínimo",min:0,max:20,step:1,v:4},{k:"g1",l:"Distancia mín → Q₁",min:1,max:10,step:1,v:4},{k:"g2",l:"Distancia Q₁ → mediana",min:1,max:10,step:1,v:3},{k:"g3",l:"Distancia mediana → Q₃",min:1,max:10,step:1,v:6},{k:"g4",l:"Distancia Q₃ → máximo",min:1,max:10,step:1,v:5}],
 draw:function(p){var v=[p.mn];v.push(v[0]+p.g1);v.push(v[1]+p.g2);v.push(v[2]+p.g3);v.push(v[3]+p.g4);var top=Math.max(50,v[4]+2),sc=330/top,X=function(x){return 35+x*sc},s=L([35,230],[365,230],C.ink,2),i;for(i=0;i<=top;i+=10)s+=T(X(i),250,i,C.ink,11);return s+L([X(v[0]),130],[X(v[1]),130],C.ink,3)+L([X(v[3]),130],[X(v[4]),130],C.ink,3)+'<rect x="'+X(v[1])+'" y="100" width="'+(X(v[3])-X(v[1]))+'" height="60" fill="#8A4FA333" stroke="#8A4FA3" stroke-width="3"/>'+L([X(v[2]),100],[X(v[2]),160],C.b,4)+L([X(v[0]),115],[X(v[0]),145],C.ink,3)+L([X(v[4]),115],[X(v[4]),145],C.ink,3)},
 out:function(p){var v=[p.mn];v.push(v[0]+p.g1);v.push(v[1]+p.g2);v.push(v[2]+p.g3);v.push(v[3]+p.g4);return[["Mín · Q₁ · Me · Q₃ · Máx",v.join(" · ")],["Rango",v[4]-v[0]],["Rango intercuartílico (Q₃ − Q₁)",v[3]-v[1]]]},
 q:"Haz la caja muy angosta y los bigotes largos. ¿Qué dice eso de los datos?"},
{a:"est",g:9,id:"comb",t:"Permutaciones y combinaciones",ic:"C(n,r)",intro:"Elige n objetos y toma r. ¿Importa el orden (permutación) o no (combinación)?",
 P:[{k:"n",l:"Total de objetos n",min:2,max:10,step:1,v:6},{k:"r",l:"Se escogen r",min:1,max:10,step:1,v:2}],
 draw:function(p){var r=Math.min(p.r,p.n),s="",i;for(i=0;i<p.n;i++)s+=dot([40+i*34,90],i<r?C.b:C.a,14);return s+T(200,40,p.n+" objetos, se escogen "+r,C.ink,16)+T(200,180,"Cada grupo de "+r+" se puede ordenar de "+fact(r)+" formas",C.ink,15)+T(200,215,"por eso P = C × "+fact(r),C.b,15)},
 out:function(p){var n=p.n,r=Math.min(p.r,n),P=1,i;for(i=0;i<r;i++)P*=n-i;return[["Permutaciones P(n, r)",P],["Combinaciones C(n, r)",P/fact(r)],["Relación","C = P ÷ r! = "+P+" ÷ "+fact(r)]]},
 q:"¿Por qué C(6,2) es menor que P(6,2)? ¿Cuántas veces menor, y por qué?"},
{a:"est",g:10,id:"corr",t:"Correlación y recta de regresión",ic:"r",intro:"Cambia la pendiente de la nube y el ruido. Observa el coeficiente de correlación r.",
 P:[{k:"m",l:"Pendiente de la relación",min:-3,max:3,step:1,v:2},{k:"s",l:"Ruido (dispersión)",min:0,max:5,step:1,v:2}],
 draw:function(p){var N=16,pts=[],i,sx=0,sy=0;for(i=0;i<N;i++){var x=i-7.5,nz=NOISE[i]*p.s;pts.push([x,p.m*x+nz])}var u=18,cx=200,cy=150,s=L([0,cy],[400,cy],C.g,2)+L([cx,0],[cx,300],C.g,2);var ys=pts.map(function(q){return q[1]}),mx=Math.max.apply(0,ys.map(Math.abs))||1,k=Math.min(1,125/mx);pts.forEach(function(q){s+=dot([cx+q[0]*u,cy-q[1]*u*k],C.a,6)});var L1=lin(pts);s+=L([cx-8*u,cy-(L1.a+L1.b*-8)*u*k],[cx+8*u,cy-(L1.a+L1.b*8)*u*k],C.b,3);return s},
 out:function(p){var pts=[],i;for(i=0;i<16;i++){var x=i-7.5;pts.push([x,p.m*x+NOISE[i]*p.s])}var l=lin(pts),r=l.r;return[["Coeficiente r",isNaN(r)?"no definido (sin variación en y)":f(r,2)],["Interpretación",isNaN(r)?"—":Math.abs(r)>.8?"relación fuerte":Math.abs(r)>.5?"relación moderada":Math.abs(r)>.2?"relación débil":"casi nula"],["Recta","ŷ = "+f(l.a,2)+" + "+f(l.b,2)+"x"]]},
 q:"Con pendiente positiva, sube el ruido al máximo. ¿Qué le pasa a r? ¿Y si la pendiente es 0?"},
{a:"est",g:11,id:"normal",t:"La campana normal y el puntaje z",ic:"N",intro:"Mueve la media y la desviación estándar, y escoge un dato x. El puntaje z dice cuántas desviaciones está x de la media.",
 P:[{k:"mu",l:"Media μ",min:40,max:80,step:5,v:60},{k:"sg",l:"Desviación σ",min:2,max:15,step:1,v:8},{k:"x",l:"Dato x",min:20,max:100,step:1,v:72}],
 draw:function(p){var d="",i,sx=function(x){return 20+(x-20)*4.5},mx=1/(p.sg*Math.sqrt(2*Math.PI));for(i=0;i<=160;i++){var x=20+80*i/160,y=Math.exp(-0.5*Math.pow((x-p.mu)/p.sg,2))/(p.sg*Math.sqrt(2*Math.PI));d+=(i?"L":"M")+sx(x).toFixed(1)+" "+(250-y/mx*190*Math.min(1,mx*15)).toFixed(1)}var h=250-190*Math.min(1,mx*15);var s=L([20,250],[380,250],C.ink,2)+'<path d="'+d+'" fill="none" stroke="#8A4FA3" stroke-width="4"/>'+L([sx(p.mu),250],[sx(p.mu),h],C.g,2,1)+L([sx(p.x),250],[sx(p.x),250-Math.exp(-0.5*Math.pow((p.x-p.mu)/p.sg,2))*190*Math.min(1,mx*15)],C.b,3)+dot([sx(p.x),250],C.b,6);for(var t=20;t<=100;t+=20)s+=T(sx(t),270,t,C.ink,11);return s},
 out:function(p){var z=(p.x-p.mu)/p.sg;return[["z = (x − μ) ÷ σ","("+p.x+" − "+p.mu+") ÷ "+p.sg+" = "+f(z,2)],["Posición",Math.abs(z)<1?"dentro de 1σ (≈68 % de los datos)":Math.abs(z)<2?"entre 1σ y 2σ":"más allá de 2σ: dato poco común"],["Respecto a la media",z>0?"por encima":z<0?"por debajo":"justo en la media"]]},
 q:"Si σ se hace más pequeña, ¿la campana se aplana o se afila? ¿Qué le pasa al z del mismo dato x?"}
);
function fact(n){return n<2?1:n*fact(n-1)}
var NOISE=[.8,-1.1,.3,1.4,-.7,.2,-1.3,.9,-.4,1.2,-.9,.5,1.1,-.6,-1,.7];
function lin(pts){var n=pts.length,mx=0,my=0,i;pts.forEach(function(q){mx+=q[0];my+=q[1]});mx/=n;my/=n;var sxy=0,sxx=0,syy=0;pts.forEach(function(q){sxy+=(q[0]-mx)*(q[1]-my);sxx+=Math.pow(q[0]-mx,2);syy+=Math.pow(q[1]-my,2)});var b=sxy/sxx;return{b:b,a:my-b*mx,r:sxy/Math.sqrt(sxx*syy)}}

window.LABS=LABS;
})();
