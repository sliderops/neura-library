const fs=require('fs');const s=fs.readFileSync('index.html','utf8');
const f=n=>s.split('\n').find(l=>l.startsWith('function '+n+'('));
eval(f('teileLang')+'\n'+f('absaetze')+'\nglobalThis.A=absaetze');
const b=JSON.parse(fs.readFileSync('buecher/'+process.argv[2]+'.json'));
fs.writeFileSync(process.argv[3],JSON.stringify(b.chapters.map(c=>[c[0],A(c[1])])));
