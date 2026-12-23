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
window.LABS=LABS;
})();
