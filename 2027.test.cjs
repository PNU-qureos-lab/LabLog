const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['2027.html',...fs.readdirSync('projects').filter(x=>x.endsWith('_2027.html')).map(x=>'projects/'+x)];
assert.equal(files.length,10);
for(const f of files){
 const s=fs.readFileSync(f,'utf8');
 for(const m of s.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1],{filename:f});
 const db=s.match(/var DB_PATH = "([^"]+)"/)[1];
 assert(db==='labManagement/researchPlan2027'||db.startsWith('labManagement/projectPages2027/'));
 assert(/var LOCAL_KEY = "[^"]*2027/.test(s));
 if(f.startsWith('projects/'))assert(s.includes('href="../2027.html"'));
}
const s=fs.readFileSync('2027.html','utf8');
for(const id of ['sec-papers','sec-service'])assert(!s.includes('id="'+id+'"'));
for(const id of ['projects','conferences','papers-done','papers-doing','papers-plan','extras'])assert(s.includes('id="sec-'+id+'"'));
const seed=JSON.parse(s.match(/var SEED_DATA = ([\s\S]*?);\s*var state/)[1]);
assert.equal(seed.yearTitle,'2027년도');
let links=0;
for(const p of seed.projects)if(p.pageLink){assert(p.pageLink.endsWith('_2027.html'));assert(fs.existsSync(p.pageLink));links++;}
assert.equal(links,9);
const fn=s.match(/function normalizePageName\(input\) \{[\s\S]*?\n      \}/)[0];
vm.runInThisContext(fn);
assert.equal(normalizePageName('agro_brdf'),'projects/agro_brdf_2027.html');
assert.equal(normalizePageName('projects/agro_brdf_2027.html'),'projects/agro_brdf_2027.html');
assert.equal(normalizePageName('../index.html'),'');
console.log('PASS: ten pages syntax; 2027 storage isolation; six sections; nine existing detail pages; safe year-specific links.');
