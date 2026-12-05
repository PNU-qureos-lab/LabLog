(()=>{
const gallery=document.querySelector('.hero-gallery');if(!gallery)return;
const track=gallery.querySelector('.gallery-track'),slides=Array.from(track.children),total=slides.length,counter=gallery.querySelector('.gallery-counter b'),pause=gallery.querySelector('[data-gallery="pause"]');
const caption=gallery.querySelector('.gallery-caption');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let index=0,timer=null,paused=reduced.matches,moving=false;
track.append(slides[0].cloneNode(true));track.lastElementChild.setAttribute('aria-hidden','true');
function sync(){counter.textContent=index+1;if(caption)caption.textContent=slides[index].dataset.caption||'';slides.forEach((s,i)=>s.setAttribute('aria-hidden',String(i!==index)));pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');pause.innerHTML=paused?'&#9654;':'&#10074;&#10074;';}
function schedule(){clearTimeout(timer);if(!paused&&!document.hidden)timer=setTimeout(()=>go(1),4000);}
function go(step){if(moving)return;clearTimeout(timer);moving=true;const dest=index+step;let visual=dest;
if(dest<0){track.style.transition='none';track.style.transform='translateX(-'+total*100+'%)';track.getBoundingClientRect();visual=total-1;}
track.style.transition=reduced.matches?'none':'transform 550ms cubic-bezier(.22,.7,.2,1)';track.style.transform='translateX(-'+visual*100+'%)';index=(dest+total)%total;sync();
setTimeout(()=>{if(dest>=total){track.style.transition='none';track.style.transform='translateX(0)';}moving=false;schedule();},reduced.matches?0:560);}
gallery.querySelector('[data-gallery="prev"]').addEventListener('click',()=>go(-1));gallery.querySelector('[data-gallery="next"]').addEventListener('click',()=>go(1));pause.addEventListener('click',()=>{paused=!paused;sync();schedule();});document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',()=>{paused=reduced.matches;sync();schedule();});sync();schedule();
})();
