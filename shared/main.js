(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('.nav'),burger=$('.burger');
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));

// Reveal on scroll. threshold 0 so very tall sections (projects grid on phones) still appear.
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -40px 0px'});
  $$('.rv').forEach(el=>io.observe(el));
}

const slides=$$('.slides>*');
if(slides.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let i=0;setInterval(()=>{slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on')},4500);
}

$$('.filters button').forEach(b=>b.onclick=()=>{
  $$('.filters button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.proj').forEach(p=>p.hidden=b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f);
});

$$('.proj>button').forEach(btn=>btn.onclick=()=>{
  const list=btn.dataset.imgs.split(','),title=btn.dataset.title;let i=0;
  const d=document.createElement('div');d.className='lb';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML='<button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous photo">‹</button><img alt=""><p></p><button class="n" aria-label="Next photo">›</button>';
  const show=k=>{i=(k+list.length)%list.length;$('img',d).src='assets/img/'+list[i]+'.jpg';$('img',d).alt=title;$('p',d).textContent=title+' ('+(i+1)+' of '+list.length+')'};
  const key=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};
  const close=()=>{d.remove();document.removeEventListener('keydown',key);document.body.style.overflow='';btn.focus()};
  $('.x',d).onclick=close;$('.p',d).onclick=()=>show(i-1);$('.n',d).onclick=()=>show(i+1);
  d.onclick=e=>{if(e.target===d)close()};
  if(list.length<2)$('.p',d).hidden=$('.n',d).hidden=true;
  document.addEventListener('keydown',key);document.body.append(d);document.body.style.overflow='hidden';show(0);$('.x',d).focus();
});

const form=$('#enquiry');
if(form){
  const q=new URLSearchParams(location.search).get('service');
  if(q)form.elements.service.value=q;
  form.onsubmit=e=>{
    e.preventDefault();
    const f=new FormData(form);
    const body=`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nCompany: ${f.get('company')}\nService: ${f.get('service')}\n\n${f.get('message')}`;
    location.href=`mailto:${form.dataset.to}?subject=${encodeURIComponent('Website enquiry: '+f.get('service'))}&body=${encodeURIComponent(body)}`;
    $('#sent').textContent='Your email app should open with the enquiry filled in. Press Send there. If nothing opens, please call or WhatsApp us.';
  };
}

const career=$('#career');
if(career){
  career.onsubmit=e=>{
    e.preventDefault();
    const f=new FormData(career),file=f.get('cv').name;
    const body=`Name: ${f.get('name')}
Mobile: ${f.get('mobile')}
Email: ${f.get('email')}
CV file: ${file}

(Please attach your CV to this email before sending.)`;
    location.href=`mailto:${career.dataset.to}?subject=${encodeURIComponent('Job application: '+f.get('name'))}&body=${encodeURIComponent(body)}`;
    $('#sent').textContent='Your email app should open. Attach "'+file+'" there, then press Send. If nothing opens, email your CV to '+career.dataset.to+'.';
  };
}
})();
