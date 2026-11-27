(function(G){
'use strict';
// Cada perfil possui oito escolhas morfológicas explícitas. A ausência também é herdável.
const rows={
ant:'chain insect compound mandible insect none none plates',
spider:'round insect cluster fangs spider none none plates',
dragonfly:'ribbon insect compound mandible insect membrane none rings',
octopus:'bulb bulb camera beak tentacle none none smooth',
beetle:'dome insect compound mandible insect shell none plates',
cat:'oval feline slit teeth paw none whip fur',
eagle:'oval bird camera beak talon feather fan feather',
robot:'tower visor laser grille piston none none metal',
turtle:'dome reptile camera beak stub none whip shell',
butterfly:'chain insect compound tube insect butterfly none smooth',
bee:'chain insect compound tube insect membrane sting fur',
mantis:'tower insect compound mandible claw membrane none plates',
grasshopper:'chain insect compound mandible spring membrane none plates',
scorpion:'chain insect cluster claw spider none sting plates',
dog:'oval canine camera teeth paw none whip fur',
wolf:'oval canine slit teeth paw none whip fur',
lion:'oval feline slit teeth paw none whip fur',
horse:'oval equine camera teeth hoof none whip fur',
elephant:'oval equine camera trunk column none whip smooth',
rhino:'oval reptile camera horn column none whip plates',
snake:'ribbon reptile slit fangs none none whip scales',
crocodile:'ribbon reptile slit teeth stub none whip scales',
frog:'bulb bulb camera tongue spring none none smooth',
chameleon:'oval reptile turret tongue claw none coil scales',
shark:'stream reptile camera teeth none fin fork smooth',
dolphin:'stream canine camera teeth none fin fork smooth',
jellyfish:'bell none ring none tentacle none none glass',
crab:'dome insect stalk claw spider none none shell',
bat:'oval feline camera fangs talon membrane whip fur',
owl:'round bird camera beak talon feather fan feather',
penguin:'tower bird camera beak stub fin fan feather',
hummingbird:'oval bird camera tube talon feather fan feather',
dragon:'ribbon reptile slit fangs claw membrane sting scales',
phoenix:'oval bird laser beak talon feather fan feather',
crystal:'crystal crystal ring none none none none crystal',
fungus:'bell bulb cluster none tentacle none none smooth',
slime:'bulb none cluster none none none none glass',
drone:'disc visor laser grille none rotor none metal',
centipede:'ribbon insect compound mandible insect none sting plates',
seahorse:'tower reptile turret tube none fin coil scales'};
const names={core:'Tronco',head:'Cabeça',eyes:'Sensores',mouth:'Boca',limbs:'Membros',wings:'Asas / propulsão',tail:'Cauda',skin:'Revestimento'};
const slots=Object.keys(names);
const types=slots.map((k,i)=>[...new Set(Object.values(rows).map(v=>v.split(' ')[i]))]);
function profile(s){if(s.modules)return s.modules;const d=G.DNA.profile(s),row=(rows[s.id]||((s.form==='spire'?'tower':s.form==='mantle'?'bell':s.form==='radial'?'disc':s.form==='ribbon'?'ribbon':'oval')+' bulb camera teeth '+(d.legs?'paw':d.tentacles?'tentacle':'none')+' '+(d.wings?'membrane':d.fins?'fin':'none')+' '+(d.tail?'whip':'none')+' '+(d.shell>.5?'plates':'smooth'))).split(' ');
const count=[d.segments,1,s.eyes||2,1,row[4]==='tentacle'?d.tentacles:d.legs,row[5]==='fin'?d.fins:d.wings,d.tail>.1?1:0,1];
const size=[d.length,d.width*.65+.2,.12,.18+d.snout*.35,.45+d.height*.4,.65+d.length*.25,d.tail||.5,.25+d.shell*.55];
return Object.fromEntries(slots.map((k,i)=>[k,{type:row[i],count:row[i]==='none'?0:count[i],size:+size[i].toFixed(3),width:+d.width.toFixed(3),flex:+d.curve.toFixed(3),color:s.color>>>0}]))}
const old=G.craft,upgrade=G.upgrade;
G.craft=function(ids,m,seed){const c=old(ids,m,seed),p=ids.map(id=>G.species.find(s=>s.id===id)),a=p.map(profile);let state=(seed^0x98f423)>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);c.modules={};c.moduleAudit={};c.parentModules=p.map((s,i)=>({id:s.id,name:s.name,modules:JSON.parse(JSON.stringify(a[i])),approx:!!s.generation&&!s.modules}));slots.forEach((k,i)=>{let u=rand(),source=u<.4?0:u<.75?1:2;let base=a[source][k],weights=[.2,.2,.2];weights[source]=.6;const avg=key=>a.reduce((sum,x,j)=>sum+x[k][key]*weights[j],0);let value={...base,size:+Math.max(.08,avg('size')*(1+(rand()-.5)*m/200)).toFixed(3),width:+avg('width').toFixed(3),flex:+avg('flex').toFixed(3)};let changes=[];if(rand()<m/400){let opts=types[i].filter(t=>t!==value.type&&t!=='none');if(value.type!=='none'&&opts.length){let previous=value.type;value.type=opts[Math.floor(rand()*opts.length)];changes.push(previous+' → '+value.type)}}if(value.type==='none')value.count=0;else if(k==='limbs'||k==='wings'){value.count=Math.min(k==='limbs'?12:6,Math.max(1,value.count||2));}else if(k==='tail')value.count=Math.max(1,value.count);else if(k==='eyes')value.count=Math.min(8,Math.max(1,value.count));c.modules[k]=value;c.moduleAudit[k]={source:ids[source],sourceName:p[source].name,weights,changes,base:{...base},result:{...value}}});
c.version='WCDL-0.5';c.form='modular';c.formLabel='DNA modular · '+c.modules.core.type;c.legs=['none','tentacle'].includes(c.modules.limbs.type)?0:c.modules.limbs.count;c.wings=['none','fin'].includes(c.modules.wings.type)?0:c.modules.wings.count;c.flight=c.wings>0;c.locomotion=c.flight?'hover':c.legs?'walk':c.modules.wings.type==='fin'?'swim':'undulate';return c};
G.upgrade=c=>c.version==='WCDL-0.5'?c:upgrade(c);G.Modules={slots,names,profile,types};
})(Genesis);