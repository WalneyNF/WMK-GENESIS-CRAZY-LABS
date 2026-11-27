(function(G){
'use strict';
// Perfis fictícios: comprimento, largura, altura, segmentos, curvatura, pernas, braços flexíveis, asas, cauda, nadadeiras, focinho, chifres, antenas, carapaça, bico.
const profiles={
ant:[1.4,.42,.5,3,.1,6,0,0,0,0,.25,0,2,.8,0],
spider:[.9,.9,.5,2,.1,8,0,0,0,0,.15,0,0,.6,0],
dragonfly:[2.4,.25,.3,7,.1,6,0,4,0,0,.1,0,2,.3,0],
octopus:[.7,.9,.8,1,.5,0,8,0,0,0,0,0,0,.05,0],
beetle:[1,.75,.6,2,.1,6,0,2,0,0,.15,1,2,.95,0],
cat:[1.5,.55,.7,2,.1,4,0,0,1,0,.3,0,0,.1,0],
eagle:[1,.65,.8,2,.1,2,0,2,.5,0,.15,0,0,.1,.8],
robot:[.65,.65,1.4,3,0,2,2,0,0,0,0,0,1,.95,0],
turtle:[1,.85,.45,1,0,4,0,0,.2,0,.3,0,0,1,0],
butterfly:[.9,.25,.4,3,.1,6,0,4,0,0,.1,0,2,.15,0],
bee:[.85,.55,.6,3,.1,6,0,4,.2,0,.1,0,2,.4,0],
mantis:[1.2,.3,1,4,.3,6,0,2,0,0,.2,0,2,.4,0],
grasshopper:[1.6,.4,.5,4,.1,6,0,4,0,0,.2,0,2,.4,0],
scorpion:[1.3,.65,.4,5,.5,8,2,0,1.4,0,.1,0,0,.9,0],
dog:[1.5,.55,.8,2,.1,4,0,0,.8,0,.55,0,0,.1,0],
wolf:[1.8,.55,.9,2,.1,4,0,0,.9,0,.7,0,0,.1,0],
lion:[1.7,.7,.9,2,.1,4,0,0,1,0,.45,0,0,.1,0],
horse:[2,.55,1.1,2,.1,4,0,0,.9,0,.8,0,0,.1,0],
elephant:[1.8,.95,1.2,2,.1,4,1,0,.4,0,.2,2,0,.35,0],
rhino:[1.7,.9,.85,2,.1,4,0,0,.25,0,.55,2,0,.7,0],
snake:[3,.3,.3,12,.8,0,0,0,1,0,.35,0,0,.35,0],
crocodile:[2.5,.65,.35,5,.15,4,0,0,1.4,0,1.1,0,0,.85,0],
frog:[.65,.7,.55,1,.1,4,0,0,0,0,.15,0,0,.05,0],
chameleon:[1.2,.4,.65,2,.3,4,0,0,1.2,0,.35,0,0,.25,0],
shark:[2.6,.65,.65,3,.15,0,0,0,1,5,.65,0,0,.25,0],
dolphin:[2.4,.65,.65,3,.2,0,0,0,1,4,.65,0,0,.05,0],
jellyfish:[.55,1.1,.65,1,.4,0,8,0,0,0,0,0,0,0,0],
crab:[.65,1.1,.35,1,.1,8,2,0,0,0,.1,0,2,.95,0],
bat:[.85,.4,.65,2,.1,2,0,2,.2,0,.2,0,0,.05,0],
owl:[.8,.75,.9,2,.1,2,0,2,.3,0,.1,0,0,.15,.5],
penguin:[.65,.6,1.15,2,.1,2,0,0,.2,2,.15,0,0,.1,.5],
hummingbird:[.8,.35,.55,2,.1,2,0,2,.3,0,.1,0,0,.05,1],
dragon:[2,.65,.8,5,.4,4,0,2,1.5,0,.7,2,0,.85,.1],
phoenix:[1.15,.5,.9,3,.2,2,0,2,1.3,0,.1,0,0,.2,.6],
crystal:[.65,.9,1.2,4,.1,0,0,0,0,0,0,3,0,1,0],
fungus:[.7,1.15,1,3,.25,0,4,0,0,0,0,0,0,.15,0],
slime:[.8,1,.5,1,.5,0,0,0,0,0,0,0,0,0,0],
drone:[.8,.7,.25,2,0,0,0,4,0,0,0,0,2,.9,0],
centipede:[2.8,.35,.3,12,.4,12,0,0,.2,0,.1,0,2,.65,0],
seahorse:[1,.35,1.1,7,.8,0,0,0,1.2,2,.5,0,0,.45,0]};
const keys=['length','width','height','segments','curve','legs','tentacles','wings','tail','fins','snout','horns','antennae','shell','beak'];
const labels=['Comprimento','Largura','Altura','Segmentos','Curvatura','Pernas','Tentáculos / braços','Asas','Cauda','Nadadeiras','Focinho','Chifres','Antenas','Carapaça','Bico'];
const discrete=new Set(['segments','legs','tentacles','wings','fins','horns','antennae']);
const bounds=[[.45,3.2],[.2,1.3],[.25,1.5],[1,12],[0,1],[0,12],[0,8],[0,4],[0,1.6],[0,5],[0,1.2],[0,3],[0,2],[0,1],[0,1]];
function profile(s){if(s.dna)return s.dna;const row=profiles[s.id];if(row)return Object.fromEntries(keys.map((k,i)=>[k,row[i]]));return {length:s.proportions?.[2]||1,width:(s.proportions?.[0]||1)*.6,height:(s.proportions?.[1]||1)*.7,segments:s.segments||2,curve:s.form==='ribbon'?.7:.1,legs:s.legs||0,tentacles:s.form==='mantle'?8:0,wings:s.wings||0,tail:s.tail?.6:0,fins:0,snout:.2,horns:0,antennae:0,shell:s.shell?.8:.2,beak:0};}
const original=G.craft;
G.craft=function(ids,mutation,seed){const c=original(ids,mutation,seed),parents=ids.map(id=>G.species.find(s=>s.id===id)),p=parents.map(profile);let state=(seed^0x4a9271)>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);c.dna={};c.dnaAudit={};c.parentDNA=parents.map((s,i)=>({id:s.id,name:s.name,dna:{...p[i]},legacy:!!s.generation&&!s.dna}));keys.forEach((k,i)=>{const values=p.map(v=>v[k]),[lo,hi]=bounds[i];let source=null,base;if(discrete.has(k)){let u=rand();source=u<.4?0:u<.75?1:2;base=values[source]}else base=values[0]*.4+values[1]*.35+values[2]*.25;const delta=discrete.has(k)?(rand()<mutation/400?(rand()<.5?-1:1):0):(rand()-.5)*mutation/100*(hi-lo)*.25;let value=Math.min(hi,Math.max(lo,base+delta));if(discrete.has(k))value=Math.round(value);else value=+value.toFixed(3);c.dna[k]=value;c.dnaAudit[k]={values,source,base,delta,result:value};});
c.version='WCDL-0.4';c.form='genomic';c.formLabel='Anatomia genética';c.legs=c.dna.legs;c.wings=c.dna.wings;c.segments=c.dna.segments;c.flight=c.wings>0;c.locomotion=c.legs?'walk':c.flight?'hover':c.dna.fins?'swim':'undulate';c.color=parents[0].color;c.accent=parents[1].color;c.thirdColor=parents[2].color;c.abilities=(c.abilities||[]).filter(a=>a!=='Blindagem aérea'||c.flight);return c};
const upgrade=G.upgrade;G.upgrade=c=>c.version==='WCDL-0.4'?c:upgrade(c);
G.DNA={keys,labels,profile};
})(Genesis);