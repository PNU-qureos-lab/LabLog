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


// Conference deadlines must survive load/edit/save and legacy four-field rows.
const research=JSON.parse(fs.readFileSync('data/2026_1210_conferences_2027.json','utf8').replace(/^\uFEFF/,''));
assert.equal(seed.conferences.length,research.events.length);
assert.equal(research.events.length,51);
assert.equal(new Set(research.events.map(e=>e.name)).size,research.events.length);
assert.deepEqual(research.events.map(e=>e.start),research.events.map(e=>e.start).sort());
research.events.forEach((e,i)=>{
 assert(e.start.startsWith('2027-')&&e.end>=e.start);
 assert(e.sources.length&&e.sources.every(u=>new URL(u).protocol==='https:'));
 assert.equal(seed.conferences[i].role,'');
 assert(seed.conferences[i].deadline.includes('href="https://'));
});
const table=s.match(/<table class="data" id="tbl-conferences">([\s\S]*?)<\/table>/)[1];
assert.equal((table.match(/<th(?:>| )/g)||[]).length,6);
assert(table.includes('<th>신청 마감일</th>'));
assert.equal((s.match(/bindSimpleTable\("tbl-conferences", "conferences", \["name", "period", "place", "deadline", "role"\]/g)||[]).length,2);
const context={TABLE_IDS:['tbl-conferences'],state:seed};
vm.createContext(context);
for(const name of ['asArray','emptyConf','normPaper','normalizePageName','normalizePayload','payloadFromState','coreJson']){
 const source=s.match(new RegExp('function '+name+'\\([^]*?\\n      \\}'))[0];
 vm.runInContext(source,context);
}
assert.equal(context.emptyConf().deadline,'');
const legacy=context.normalizePayload({conferences:[{name:'Old',role:'Keep role'}],colWidths:{'tbl-conferences':['301px','171px','172px','173px','42px']}});
assert.equal(legacy.conferences[0].deadline,'');
assert.equal(legacy.conferences[0].role,'Keep role');
assert.deepEqual(Array.from(legacy.colWidths['tbl-conferences']),['301px','171px','172px','340px','173px','42px']);
const normalized=context.normalizePayload(seed);
assert.deepEqual(JSON.parse(JSON.stringify(normalized.conferences)),seed.conferences);
assert.deepEqual(Array.from(normalized.colWidths['tbl-conferences']),seed.colWidths['tbl-conferences']);
context.state=normalized;
context.state.conferences[0].deadline='초록: 2027-01-01<br>등록: 미확인';
const saved=context.payloadFromState();
assert.equal(saved.conferences[0].deadline,context.state.conferences[0].deadline);
assert.equal(JSON.parse(context.coreJson(saved)).conferences[0].deadline,context.state.conferences[0].deadline);
assert.equal(context.normalizePayload({}).colWidths['tbl-conferences'].length,6);
console.log('PASS: 51 sourced events, six columns, legacy widths/rows, deadline edit/save round trip, blank roles.');

// Execute both renderers: shared-cell changes must not break project rendering.
function fakeElement(){
 return {children:[],dataset:{},classList:{add(){}},appendChild(el){this.children.push(el);},addEventListener(){},querySelectorAll(){return this.anchors||[];}};
}
const bodies={};
context.document={createElement:fakeElement,querySelector(sel){return bodies[sel]||(bodies[sel]=fakeElement());}};
context.cell=(value)=>{const el=fakeElement();el.value=value;el.anchors=String(value).includes('<a ')?[{}]:[];return el;};
context.projectRowCtrl=fakeElement;
context.removeBtn=fakeElement;
for(const name of ['computeRowspans','renderProjects','formatConferencePeriod','bindSimpleTable']){
 vm.runInContext(s.match(new RegExp('function '+name+'\\([^]*?\\n      \\}'))[0],context);
}
context.renderProjects();
assert.equal(bodies['#tbl-projects tbody'].children.length,seed.projects.length);
context.bindSimpleTable('tbl-conferences','conferences',['name','period','place','deadline','role'],context.emptyConf);
const rendered=bodies['#tbl-conferences tbody'].children;
assert.equal(rendered.length,51);
assert(rendered.every(row=>row.children.length===6));
assert.equal(rendered[0].children[0].anchors[0].contentEditable,'false');
assert.equal(rendered[0].children[3].value,context.state.conferences[0].deadline);
console.log('PASS: project and conference renderer execution; six cells and clickable source links.');
assert.equal(context.formatConferencePeriod('2027-01-12 ~ 2027-01-15'),'2027-01-12\n~ 2027-01-15');
assert.equal(context.formatConferencePeriod('미정'),'미정');
