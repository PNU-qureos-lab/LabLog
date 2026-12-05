const fs=require('node:fs');
const nav='<nav class="lab-nav" aria-label="주 메뉴"><a class="lab-word" href="lab.html">QureosLab<span> / PNU</span></a><div><a href="lab.html#research">Research</a><a href="lab-papers.html">Papers</a><a href="lab-service.html">Service</a><a href="lab.html#people">People</a><a class="workspace" href="2027.html" target="_blank" rel="noopener">과제관리 2027</a></div></nav>';
for(const name of ['papers','service']){
 let s=fs.readFileSync(name+'.html','utf8');
 s=s.replace(/<nav class="nav"[\s\S]*?<\/nav>/,nav).replace('</head>','<link rel="stylesheet" href="lab.css"></head>');
 s=s.replaceAll('href="papers.html"','href="lab-papers.html"').replaceAll('href="service.html"','href="lab-service.html"').replaceAll('href="index.html"','href="lab.html"');
 s=s.replace(/<footer>[\s\S]*?<\/footer>/,'<footer class="lab-footer"><strong>QureosLab</strong><span>부산대학교 · 정량적 원격탐사 연구실</span><a href="lab.html">연구실 홈</a></footer>');
 fs.writeFileSync('lab-'+name+'.html',s);
}
const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QureosLab | 부산대학교 정량적 원격탐사 연구실</title><meta name="description" content="위성, 항공기, 드론으로 지구를 관측하고 정량적으로 이해하는 부산대학교 정량적 원격탐사 연구실. 연구, 논문, 학술활동과 구성원을 만나보세요."><link rel="stylesheet" href="lab.css"></head><body class="lab-home"><a class="skip" href="#main">본문으로 이동</a><div class="lab-shell">'+nav+`
<main id="main">
<header class="lab-hero">
 <div class="hero-copy"><p class="eyebrow">PUSAN NATIONAL UNIVERSITY</p><h1>지구를 관측하고,<br><mark>정량적으로 이해합니다.</mark></h1><p class="lab-en">Lab for Quantitative Remote Sensing</p><p class="lab-intro">위성·항공기·드론에서 얻은 관측 자료로<br>지표와 바다의 물리·화학·생물학적 변수를 연구합니다.</p><div class="lab-actions"><a class="lab-button yellow" href="#research">연구 분야 살펴보기</a><a class="lab-button" href="lab-papers.html">Papers</a></div></div>
 <figure class="hero-image"><img src="lab-home.jpg" alt="위성과 한반도를 표현한 기존 연구실 홈페이지의 소개 이미지"><figcaption>QUREOS LAB <span>SATELLITE · AIRBORNE · UAV</span></figcaption></figure>
</header>
<section class="research-section" id="research"><div class="section-heading"><div><p class="eyebrow">OUR RESEARCH</p><h2>관측에서, 이해로.</h2></div><p>지표와 해양을 잇는 정량적 원격탐사</p></div>
<div class="research-grid"><article><span class="topic">LAND &amp; FORESTS</span><h3>농림위성과 영상 보정</h3><p>다중분광 자료와 드론 관측을 이용한 BRDF 모델링, 산림 지형 효과 보정과 위성영상 전처리를 연구합니다.</p><div class="tags"><span>BRDF</span><span>Topographic correction</span></div></article>
<article><span class="topic">OCEAN &amp; COASTS</span><h3>해양·연안 환경</h3><p>생광학 모델과 복사전달 모의를 활용한 적조 탐지부터 갯벌 미세조류, 산호초와 연안 서식지 관측까지 연구합니다.</p><div class="tags"><span>Ocean color</span><span>Coastal habitats</span></div></article>
<article><span class="topic">CITIES &amp; INFRASTRUCTURE</span><h3>환경과 기반시설 모니터링</h3><p>원격탐사 자료를 이용해 항만과 도시 환경의 변화를 관측하고, 수체와 도시 열환경을 분석합니다.</p><div class="tags"><span>Change detection</span><span>UAV mapping</span></div></article></div>
</section>
<section class="lab-records" aria-label="연구실적과 학술활동"><a class="record-card paper-card" href="lab-papers.html"><div><p class="eyebrow">PUBLICATIONS</p><h2>Papers</h2><p>논문, 학회 발표, 보고서.<br>연구의 질문과 결과를 기록합니다.</p></div><span class="card-action">연구실적 검색하기</span></a><a class="record-card service-card" href="lab-service.html"><div><p class="eyebrow">ACADEMIC &amp; PROFESSIONAL</p><h2>Service</h2><p>학회와 위원회, 국제협력.<br>학문과 사회를 연결하는 활동입니다.</p></div><span class="card-action">학술활동 살펴보기</span></a></section>
<section id="people"><div class="section-heading"><div><p class="eyebrow">PEOPLE</p><h2>함께 연구하는 사람들</h2></div></div>
<article class="professor"><img src="lab-professor.jpg" alt="김원국 교수"><div><p class="eyebrow">PRINCIPAL INVESTIGATOR</p><h3>김원국 <span>Wonkook Kim</span></h3><p>부산대학교 사회환경시스템공학과<br>정량적 원격탐사 연구실</p><ul><li>서울대학교 토목공학 학사</li><li>Purdue University · Civil Engineering / Geomatics 석사·박사</li><li>University of Maryland · NOAA/NESDIS 연구 경력</li><li>한국해양과학기술원 해양위성센터 선임연구원 경력</li></ul><div class="lab-actions"><a href="mailto:wonkook@pusan.ac.kr">wonkook@pusan.ac.kr</a><a href="https://orcid.org/0000-0002-3237-9794" target="_blank" rel="noopener">ORCID</a></div></div></article>
<div class="members"><h3>Research team</h3><p class="member-names">Seungil Baek · Sooyoon Koh · Hanif Diastomo · Ni Putu Praja Chintya · Yujin Jeong · Jong-Hyuk Lee · Kyoung-seok Kwak · Philip Kim · Minsu Kim · Aran Lee</p><details><summary>학생 및 졸업생 소개 더 보기</summary><p><strong>Part-time</strong><br>이미희 · 박종수 · 김희수 · 조광래 · 김성수 · 최종문 · 박형구 · 박수호</p><p><strong>Undergraduate</strong><br>Jiwon Lee · Jongbeom Jeon · Jihwan Hwang</p><p><strong>Alumni</strong><br>옥재혁 · Gi-seong Jeon</p></details><p class="source-note">기존 연구실 홈페이지에 공개된 구성원 소개 기준입니다.</p></div>
</section>
<section class="field-section"><img src="lab-activity.jpg" alt="기존 홈페이지에 소개된 연구실 현장조사 활동" loading="lazy"><div><p class="eyebrow">IN THE FIELD</p><h2>현장에서 시작하는 연구</h2><p>갯벌과 연안, 산림과 농경지에서 얻은 현장 관측을 위성·항공·드론 자료와 연결합니다.</p><p class="field-list">갯벌 현장조사 · 울릉도와 독도 · 항공 적조 모니터링<br>농림위성 알고리즘 개발 · 적조 선박조사 · 인도네시아 연안조사</p></div></section>
<section class="lab-contact" id="contact"><div><p class="eyebrow">CONTACT</p><h2>연구실을 만나보세요.</h2><p>부산대학교 사회환경시스템공학과<br>교수연구실 · 건설관(401동) 505호</p></div><div><a class="contact-mail" href="mailto:wonkook@pusan.ac.kr">wonkook@pusan.ac.kr</a><p><a href="tel:+82515102353">051-510-2353</a></p><a class="lab-button yellow" href="2027.html" target="_blank" rel="noopener">2027 과제관리 페이지</a></div></section>
</main><footer class="lab-footer"><strong>QureosLab</strong><span>부산대학교 정량적 원격탐사 연구실</span><a href="2027.html" target="_blank" rel="noopener">과제관리</a></footer></div></body></html>`;
fs.writeFileSync('lab.html',html);
console.log('Created lab home and Papers/Service pages.');
