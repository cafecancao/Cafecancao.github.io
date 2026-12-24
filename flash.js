var C=[],D,F;
P.forEach(function(p){p.f.forEach(function(x){C.push(x);});});
function novo(){D=C.map(function(x,k){return k;});F={};}
function salvar(){try{localStorage.setItem("deck",JSON.stringify({d:D,f:F}));}catch(e){}}
function frente(){
var n=Object.keys(F).length;
if(n==C.length){el("c").innerHTML='<h2>✅ Deck concluído!</h2><button onclick="novo();salvar();frente()">Recomeçar</button>';return;}
el("c").innerHTML='<small>Memorizadas: '+n+' de '+C.length+'</small><div class="carta"><h3>'+C[D[0]][1]+'</h3></div><button onclick="verso()">Virar cartão</button>';
}
function verso(){
var x=C[D[0]];
el("c").innerHTML='<div class="carta"><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div><button class="meio" style="background:#f99" onclick="marca(2)">Difícil</button><button class="meio" style="background:#ffe566" onclick="marca(5)">Médio</button><button class="meio" style="background:#9e9" onclick="marca(0)">Fácil</button>';
}
function marca(pos){
var k=D.shift();
if(pos){D.splice(pos,0,k);delete F[k];}else{D.push(k);F[k]=1;}
salvar();frente();
}
novo();
try{var g=JSON.parse(localStorage.getItem("deck"));if(g&&g.d.length==C.length){D=g.d;F=g.f;}}catch(e){}
frente();
