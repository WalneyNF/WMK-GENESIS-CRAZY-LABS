// WMK Full Body Forge — testes de motor puro, Node.js sem dependências.
// Walney Moreira Klein — walneyk@hotmail.com · MIT
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../labs/WMK-Animal-DNA-Lab.html'),'utf8');
const js=html.split('<script>')[1].split('</script>')[0];
new Function(js);const pure=js.slice(0,js.indexOf('function portrait'));
const report=new Function(pure+'return batch(2400)')();
const extra=new Function(pure+`let count=0;for(let i=0;i<500;i++){let seed=(i+7000).toString(16).padStart(32,'0'),p=shuffle(library.slice(),rng(seed)).slice(0,3),a=generate(p,seed,true,'auto',100),b=generate([a,p[0],p[1]],seed.slice(8)+seed.slice(0,8),true,'auto',80);validate(a);validate(b);count+=2}return count`)();
console.log(JSON.stringify({...report,additionalGraphChecks:extra},null,2));
