function atividade1(){
let numeros=[];
for(let i=0;i<5;i++) numeros.push(prompt(`Digite o ${i+1}º número:`));
document.getElementById("res1").innerHTML=numeros.join("<br>");
}

function atividade2(){
let numeros=[], maiores=[];
for(let i=0;i<5;i++) numeros.push(Number(prompt("Digite um número:")));
for(let num of numeros) if(num>10) maiores.push(num);
document.getElementById("res2").innerHTML=maiores.join(", ");
}

function atividade3(){
let soma=0;
for(let i=0;i<5;i++) soma+=Number(prompt("Digite um número:"));
document.getElementById("res3").innerHTML=`Soma = ${soma}`;
}

function atividade4(){
let soma=0;
for(let i=0;i<5;i++) soma+=Number(prompt("Digite um número:"));
document.getElementById("res4").innerHTML=`Média = ${(soma/5).toFixed(2)}`;
}

function atividade5(){
let numeros=[], dobrados=[];
for(let i=0;i<5;i++) numeros.push(Number(prompt("Digite um número:")));
for(let num of numeros) dobrados.push(num*2);
document.getElementById("res5").innerHTML=dobrados.join(", ");
}

function atividade6(){
let pares=0;
for(let i=0;i<5;i++){
let n=Number(prompt("Digite um número:"));
if(n%2===0) pares++;
}
document.getElementById("res6").innerHTML=`Pares: ${pares}`;
}

function atividade7(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
document.getElementById("res7").innerHTML=`Maior: ${Math.max(...v)}`;
}

function atividade8(){
let v=[], resultado=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
for(let i=0;i<v.length;i++){
if(v[i]<0) resultado.push(i);
}
document.getElementById("res8").innerHTML=`Posições: ${resultado.join(", ")}`;
}

function atividade9(){
let v=[];
for(let i=0;i<5;i++) v[i]=i*2;
document.getElementById("res9").innerHTML=v.join(", ");
}

function atividade10(){
let nomes=[];
for(let i=0;i<5;i++) nomes.push(prompt("Digite um nome:"));
document.getElementById("res10").innerHTML=nomes.join("<br>");
}

function atividade11(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
document.getElementById("res11").innerHTML=v.reverse().join(", ");
}

function atividade12(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
let busca=Number(prompt("Número para procurar"));
document.getElementById("res12").innerHTML=
v.includes(busca) ? "Encontrado" : "Não encontrado";
}

function atividade13(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
let n=Number(prompt("Número para contar"));
let cont=0;
for(let num of v) if(num===n) cont++;
document.getElementById("res13").innerHTML=`Quantidade: ${cont}`;
}

function atividade14(){
let v=[], pares=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
for(let num of v){
if(num%2===0) pares.push(num);
}
document.getElementById("res14").innerHTML=pares.join(", ");
}

function atividade15(){
let produto=1;
for(let i=0;i<5;i++){
produto*=Number(prompt("Digite um número:"));
}
document.getElementById("res15").innerHTML=`Produto: ${produto}`;
}

function atividade16(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));
for(let i=0;i<v.length;i++){
if(v[i]<0) v[i]=0;
}
document.getElementById("res16").innerHTML=v.join(", ");
}

function atividade17(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));

let crescente=true;

for(let i=0;i<4;i++){
if(v[i]>v[i+1]){
crescente=false;
}
}

document.getElementById("res17").innerHTML=
crescente ? "Está em ordem crescente" : "Não está em ordem crescente";
}

function atividade18(){
let v=[], soma=0;

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
soma+=v[i];
}

let media=soma/5;
let acima=[];

for(let num of v){
if(num>media) acima.push(num);
}

document.getElementById("res18").innerHTML=
`Média: ${media.toFixed(2)}<br>Acima da média: ${acima.join(", ")}`;
}
function atividade19(){
let a=[], b=[], c=[];
for(let i=0;i<5;i++) a.push(Number(prompt("Vetor A:")));
for(let i=0;i<5;i++) b.push(Number(prompt("Vetor B:")));

for(let i=0;i<5;i++){
c.push(a[i]+b[i]);
}

document.getElementById("res19").innerHTML=c.join(", ");
}

function atividade20(){
let a=[], b=[], c=[];

for(let i=0;i<5;i++) a.push(Number(prompt("Vetor A:")));
for(let i=0;i<5;i++) b.push(Number(prompt("Vetor B:")));

for(let i=0;i<5;i++){
c.push(a[i]);
c.push(b[i]);
}

document.getElementById("res20").innerHTML=c.join(", ");
}

function atividade21(){
let v=[];
for(let i=0;i<5;i++) v.push(Number(prompt("Digite um número:")));

document.getElementById("res21").innerHTML=
`Menor número: ${Math.min(...v)}`;
}

function atividade22(){
let impares=0;

for(let i=0;i<5;i++){
let n=Number(prompt("Digite um número:"));
if(n%2!==0) impares++;
}

document.getElementById("res22").innerHTML=
`Ímpares: ${impares}`;
}

function atividade23(){
let v=[], positivos=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

for(let num of v){
if(num>0) positivos.push(num);
}

document.getElementById("res23").innerHTML=
positivos.join(", ");
}

function atividade24(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

let diferenca=Math.max(...v)-Math.min(...v);

document.getElementById("res24").innerHTML=
`Diferença: ${diferenca}`;
}

function atividade25(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

let mult=Number(prompt("Multiplicador"));

for(let i=0;i<v.length;i++){
v[i]*=mult;
}

document.getElementById("res25").innerHTML=
v.join(", ");
}

function atividade26(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

let maior=Math.max(...v);

document.getElementById("res26").innerHTML=
`Posição: ${v.indexOf(maior)}`;
}

function atividade27(){
let v=[], quad=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

for(let num of v){
quad.push(num**2);
}

document.getElementById("res27").innerHTML=
`Original: ${v.join(", ")}<br>Quadrados: ${quad.join(", ")}`;
}

function atividade28(){
let v=[];
let repetido=false;

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

for(let i=0;i<v.length;i++){
for(let j=i+1;j<v.length;j++){
if(v[i]===v[j]){
repetido=true;
}
}
}

document.getElementById("res28").innerHTML=
repetido ? "Existem números repetidos" : "Não existem repetidos";
}

function atividade29(){
let soma=0;

for(let i=0;i<5;i++){
let n=Number(prompt("Digite um número:"));

if(n%2===0){
soma+=n;
}
}

document.getElementById("res29").innerHTML=
`Soma dos pares: ${soma}`;
}

function atividade30(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

let maior=Math.max(...v);
let menor=Math.min(...v);

let pMaior=v.indexOf(maior);
let pMenor=v.indexOf(menor);

[v[pMaior],v[pMenor]]=[v[pMenor],v[pMaior]];

document.getElementById("res30").innerHTML=
v.join(", ");
}

function atividade31(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

v.unshift(v.pop());

document.getElementById("res31").innerHTML=
v.join(", ");
}

function atividade32(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

v.push(v.shift());

document.getElementById("res32").innerHTML=
v.join(", ");
}

function atividade33(){
let v=[];
let soma=0;

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

for(let i=0;i<v.length;i+=2){
soma+=v[i];
}

document.getElementById("res33").innerHTML=
`Soma posições pares: ${soma}`;
}

function atividade34(){
let v=[];
let soma=0;

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

for(let i=1;i<v.length;i+=2){
soma+=v[i];
}

document.getElementById("res34").innerHTML=
`Soma posições ímpares: ${soma}`;
}

function atividade35(){
let v=[];

for(let i=0;i<5;i++){
v.push(Number(prompt("Digite um número:")));
}

let ordenado=[...v].sort((a,b)=>b-a);

document.getElementById("res35").innerHTML=
`Segundo maior valor: ${ordenado[1]}`;
}