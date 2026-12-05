const fs=require('node:fs');
module.exports=function(html){
 let en=html.replace('lang="ko"','lang="en"').replace('<h3>김원국 <span>Wonkook Kim</span></h3>','<h3>Wonkook Kim</h3>');
 const translations=JSON.parse(fs.readFileSync('lab-translations-en.json','utf8'));
 for(const [ko,text] of Object.entries(translations).sort((a,b)=>b[0].length-a[0].length)) en=en.split(ko).join(text);
 en=en.replace(/aria-label="([^"]+)의 AI 카툰 초상"/g,'aria-label="AI-illustrated portrait of $1"').replace(/: 등록된 사진 없음/g,': no portrait available');
 en=en.replace('href="lab.html" lang="ko" hreflang="ko" aria-current="page"','href="lab.html" lang="ko" hreflang="ko"').replace('href="lab-en.html" lang="en" hreflang="en"','href="lab-en.html" lang="en" hreflang="en" aria-current="page"');
 en=en.replace(/href="lab.html#/g,'href="lab-en.html#').replace('class="lab-word" href="lab.html"','class="lab-word" href="lab-en.html"');
 if(/[\uac00-\ud7af]/.test(en)) throw new Error('Untranslated Korean remains in English homepage');
 fs.writeFileSync('lab-en.html',en);
};
