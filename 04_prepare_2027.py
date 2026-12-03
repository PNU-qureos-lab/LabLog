"""Create the 2027 board once from live 2026 data; never modify the 2026 files or DB.
Run: python 04_prepare_2027.py. Refuses to replace existing output.
The generated pages initialize only their own 2027 Firebase paths on first open.
"""
import json, re, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parent
BASE='https://labmanagement-be6d2-default-rtdb.firebaseio.com/'
def read(path):
    with urllib.request.urlopen(BASE+path+'.json',timeout=30) as r:
        return json.load(r)
def js(value):
    return json.dumps(value,ensure_ascii=False,indent=2).replace('</','<\\/')
def theme(html, prefix=''):
    html=re.sub(r'  <link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]+>\s*','',html)
    return html.replace('</head>',f'  <link rel="stylesheet" href="{prefix}2027.css" />\n</head>')
def write(path,text):
    with path.open('x',encoding='utf-8',newline='\n') as f:f.write(text)

source=ROOT/'index.html'
assert not (ROOT/'2027.html').exists(), '2027.html already exists; edit it directly.'
data=read('labManagement/researchPlan2026')
assert data and not read('labManagement/researchPlan2027'), '2027 data already exists.'
data.pop('updatedAt',None)
data['yearTitle']='2027년도'
for row in data.get('projects',[]):
    link=row.get('pageLink','')
    if not link: continue
    assert re.fullmatch(r'projects/[a-z0-9_]+\.html',link),link
    src=ROOT/link
    slug=src.stem
    dst=src.with_name(slug+'_2027.html')
    if not dst.exists():
        detail=theme(src.read_text(encoding='utf-8'),'../')
        detail=detail.replace('labManagement/projectPages/','labManagement/projectPages2027/')
        detail=detail.replace(f'lab_project_{slug}_v1',f'lab_project_{slug}_2027_v1')
        detail=detail.replace('../index.html','../2027.html')
        detail=detail.replace('&larr; Back to Lab Research Plan','2027 과제관리')
        detail=detail.replace('Project page with goals and hierarchy graph','2027 · 과제별 목표와 진행 현황')
        detail=detail.replace('</title>',' · 2027</title>')
        snapshot=read('labManagement/projectPages/'+slug)
        if snapshot:
            snapshot.pop('updatedAt',None)
            detail=detail.replace('function makeSeed() {','function makeSeed() {\n        return '+js(snapshot)+';\n      }\n\n      function unusedOriginalSeed() {',1)
        write(dst,detail)
    row['pageLink']='projects/'+dst.name
html=theme(source.read_text(encoding='utf-8'))
html=re.sub(r'    <div class="profile-links">.*?(?=    <section class="panel" id="sec-projects">)','',html,flags=re.S)
html=html.replace('Lab Research Plan 2026','2027 과제관리')
html=html.replace('lab_research_plan_2026_v1','lab_research_plan_2027_v1')
html=html.replace('labManagement/researchPlan2026','labManagement/researchPlan2027')
html=html.replace('"2026년도"','"2027년도"')
start=html.index('var SEED_DATA = ')+len('var SEED_DATA = ')
end=html.index(';\n\n      var state',start)
html=html[:start]+js(data)+html[end:]
html=html.replace('<h1>2027 과제관리</h1>','<p class="eyebrow">QUREOS LAB · RESEARCH WORKSPACE</p>\n        <h1>우리의 연구, <mark>2027</mark></h1>')
html=html.replace('Editable research plan board with Firebase Realtime Database sync','과제부터 논문까지, 한 해의 연구를 함께 기록합니다.')
html=html.replace('Reset to seed</button>','복제 시점으로 초기화</button>')
html=html.replace('Reset all fields to embedded seed data?','2027년 페이지의 모든 내용을 최초 복제 상태로 되돌릴까요?')
nav="""  <nav class="year-nav" aria-label="연도 및 섹션">
    <a class="wordmark" href="2027.html">QureosLab<span> / LabLog</span></a>
    <div class="section-links"><a href="#sec-projects">과제</a><a href="#sec-conferences">학회</a><a href="#sec-papers-done">논문</a><a href="#sec-extras">Extras</a></div>
    <div class="year-links"><a href="index.html">2026</a><a href="2027.html" aria-current="page">2027</a></div>
  </nav>
"""
html=html.replace('<body>','<body>\n'+nav)
html=re.sub(r'<footer class="note">.*?</footer>','<footer class="note"><strong>QureosLab</strong> · 2027 Research Workspace <a href="index.html">2026년 페이지</a></footer>',html)
html=html.replace('if (name.indexOf("/") >= 0) return "";','if (name.indexOf("/") >= 0) return "";\n        if (!/_2027\\.html?$/i.test(name)) name = name.replace(/\\.html?$/i, "_2027.html");')
write(ROOT/'2027.html',html)
print('Created 2027.html and 9 independent project pages. 2026 files and database unchanged.')
