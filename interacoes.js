const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('open')}));
const guide=document.querySelector('#guide-dialog'),institution=document.querySelector('#institution-dialog');
document.querySelector('#open-guide').addEventListener('click',()=>guide.showModal());
document.querySelector('#institution-button').addEventListener('click',()=>institution.showModal());
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
document.querySelectorAll('[data-program]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('[name=turma]').value=a.dataset.program;document.querySelector('.visit-form h3').textContent='Vamos conversar sobre '+a.dataset.program+'?'}));
document.querySelector('.visit-form').addEventListener('submit',function(e){e.preventDefault();if(!this.reportValidity())return;const d=new FormData(this),v=n=>String(d.get(n)||'').trim();const text=['Olá! Gostaria de conhecer a Flecha e agendar uma visita.','Responsável: '+v('responsavel'),'Idade da criança: '+v('idade'),v('turma')?'Turma de interesse: '+v('turma'):'',v('periodo')?'Período: '+v('periodo'):'',v('mensagem')?'Mensagem: '+v('mensagem'):''].filter(Boolean).join('\n');window.open('https://wa.me/5521982845610?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
let scrollFrame=false;
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';scrollFrame=false}
addEventListener('scroll',()=>{if(!scrollFrame){scrollFrame=true;requestAnimationFrame(updateProgress)}},{passive:true});addEventListener('resize',updateProgress);updateProgress();
if(!reduceMotion.matches){
 const targets=document.querySelectorAll('.essence .section-intro,.essence-grid article,.section-heading,.class-card,.space-images,.space-copy,.team-grid article,.quote-grid figure,.review-row,.connect-copy,.phone-scene,.faq>div,.visit-grid>div,.visit-form');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -20px 0px'});
 targets.forEach((el,i)=>{el.classList.add('reveal-item');el.style.setProperty('--reveal-delay',((el.matches('.class-card,.team-grid article,.essence-grid article')?i%3:0)*65)+'ms');observer.observe(el)});
 const motionButton=document.createElement('button');motionButton.className='motion-control';motionButton.type='button';motionButton.textContent='Pausar animações';motionButton.setAttribute('aria-pressed','false');motionButton.setAttribute('aria-label','Pausar animações do site');
 motionButton.addEventListener('click',()=>{const paused=document.documentElement.classList.toggle('motion-paused');motionButton.textContent=paused?'Retomar animações':'Pausar animações';motionButton.setAttribute('aria-label',motionButton.textContent+' do site');motionButton.setAttribute('aria-pressed',String(paused))});document.body.append(motionButton);
 reduceMotion.addEventListener('change',e=>{if(e.matches){document.documentElement.classList.add('motion-paused');targets.forEach(el=>el.classList.add('is-visible'));motionButton.hidden=true}});
}

function followExistingLink(){
 const aliases={'#programas':'#turmas','#contato':'#visita','#aplicativo':'#conecta','#depoimentos':'#familias','#duvidas':'.faq','#equipe':'.team-section'};
 if(location.hash==='#guia-aplicativo'){if(!guide.open)guide.showModal();return;}
 const target=aliases[location.hash];if(target)document.querySelector(target)?.scrollIntoView({behavior:'auto'});
}
followExistingLink();addEventListener('hashchange',followExistingLink);
