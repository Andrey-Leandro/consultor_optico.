const greeting=document.querySelector('#dynamic-greeting');
const hour=new Date().getHours();
if(greeting) greeting.innerHTML='<span>“Isso é viver bem”</span> • '+(hour>=5&&hour<12?'Bom dia! Pronto para cuidar da sua visão?':hour>=12&&hour<18?'Boa tarde! Como posso te ajudar hoje?':'Boa noite! Conte comigo para escolher seus óculos.');
const toggle=document.querySelector('#catalog-toggle');
if(toggle) toggle.addEventListener('click',()=>{const open=document.querySelector('#catalog-content').classList.toggle('active');toggle.setAttribute('aria-expanded',String(open));document.querySelector('#chevron-icon').className='fa-solid fa-chevron-'+(open?'up':'down');});
const share=document.querySelector('#btn-share');
if(share) share.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:location.href});return;}await navigator.clipboard.writeText(location.href);const toast=document.querySelector('#toast');toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000);}catch(e){if(e.name!=='AbortError') window.prompt('Copie o link:',location.href);}});
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
