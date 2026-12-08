const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(links){const current=location.pathname.split('/').pop()||'index.html';links.querySelectorAll('a').forEach(link=>{if(link.getAttribute('href')===current)link.setAttribute('aria-current','page')})}
if(toggle&&links){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));toggle.setAttribute('aria-label',open?'Open menu':'Close menu');links.classList.toggle('is-open',!open)});links.addEventListener('click',event=>{if(event.target.closest('a')){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');links.classList.remove('is-open')}})}

document.body.insertAdjacentHTML('beforeend',`<aside class="cookie-banner" aria-labelledby="cookie-title" hidden><div><strong id="cookie-title">A quick cookie note</strong><p>Allow a small cookie so we can remember your choice.</p></div><button class="cookie-allow" type="button">Allow cookies</button></aside><div class="site-utilities"><button class="music-control" type="button" aria-label="Turn music on" aria-pressed="false" title="Toggle Clair de Lune by Claude Debussy"><span class="music-note" aria-hidden="true">♪</span></button><a class="whatsapp-float" href="https://wa.me/27823527059" aria-label="WhatsApp Yassien on 082 352 7059" title="WhatsApp Yassien"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20l.9-4.7a8.5 8.5 0 1 1 16.6-3.6Z"/><path d="M8.6 8.1c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.3 2.3.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.5-1.1-.2-2.5-.9-3.8-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.9.1-1.8.4-2.3Z"/></svg></a></div>`);

const musicButton=document.querySelector('.music-control');
const music=new Audio('https://upload.wikimedia.org/wikipedia/commons/6/67/Clair_de_Lune_by_Claude_Debussy_%281905%2C_piano_solo%29.opus');
music.preload='none';music.autoplay=true;music.loop=true;music.volume=.32;
function setMusicState(playing){musicButton.setAttribute('aria-pressed',String(playing));musicButton.setAttribute('aria-label',playing?'Turn music off':'Turn music on')}
async function startMusic(){try{await music.play();setMusicState(true)}catch{setMusicState(false)}}
if(musicButton){musicButton.addEventListener('click',()=>{if(music.paused)startMusic();else music.pause()});music.addEventListener('play',()=>setMusicState(true));music.addEventListener('pause',()=>setMusicState(false));music.addEventListener('error',()=>musicButton.setAttribute('title','Music could not be loaded'))}

const cookieBanner=document.querySelector('.cookie-banner');
const cookieAllow=document.querySelector('.cookie-allow');
const consentKey='venue-catering-cookie-consent';
let hasConsent=false;
try{hasConsent=localStorage.getItem(consentKey)==='allowed'}catch{}
if(cookieBanner&&!hasConsent)cookieBanner.hidden=false;
if(cookieAllow){cookieAllow.addEventListener('click',()=>{try{localStorage.setItem(consentKey,'allowed')}catch{};try{document.cookie='venue_catering_consent=allowed; Max-Age=31536000; Path=/; SameSite=Lax'}catch{};cookieBanner.hidden=true;startMusic()})}

document.querySelectorAll('[data-whatsapp-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const message=[`Hello The Venue Catering,`,`My name is ${data.get('name')}.`,`I'm enquiring about ${data.get('event')}.`,`Event date: ${data.get('date')||'to be confirmed'}.`,`Guest count: ${data.get('guests')||'to be confirmed'}.`,`Details: ${data.get('message')||'Please get in touch.'}`,`Email: ${data.get('email')||'not provided'}`].join('\n');window.open(`https://wa.me/27823527059?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')}));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=String(new Date().getFullYear()));
startMusic();
