const fs=require('node:fs');
module.exports=()=>{
const photos=JSON.parse(fs.readFileSync('lab-gallery.json','utf8')).filter(p=>p.enabled!==false);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
return '<figure class="hero-image hero-gallery" aria-label="Field photography"><div class="gallery-window"><div class="gallery-track">'+photos.map((p,i)=>'<img class="gallery-slide" data-photo-id="'+p.id+'" src="'+esc(p.src)+'" '+(p.fit==='contain'?'style="object-fit:contain" ':'')+'alt="'+esc(p.alt)+'" '+(i?'loading="eager" fetchpriority="low"':'fetchpriority="high"')+'>').join('')+'</div><span class="gallery-counter" aria-label="Photo number"><b>1</b><span>/</span><span>'+photos.length+'</span></span><div class="gallery-controls"><button type="button" data-gallery="prev" aria-label="Previous photo">&#8592;</button><button type="button" data-gallery="pause" aria-label="Pause slideshow">&#10074;&#10074;</button><button type="button" data-gallery="next" aria-label="Next photo">&#8594;</button></div></div><figcaption>FIELD NOTES <span>OUR PEOPLE · OUR PLANET</span></figcaption></figure>';
};
