const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('#site-nav');

menuBtn?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',String(open));
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const lightbox=document.querySelector('#lightbox');
const lightboxImg=document.querySelector('#lightbox-img');

document.querySelectorAll('.gallery-item').forEach(item=>{
  item.addEventListener('click',()=>{
    lightboxImg.src=item.dataset.full;
    lightboxImg.alt=item.querySelector('img')?.alt||'Shree Ramdev Steel product';
    lightbox.hidden=false;
    document.body.style.overflow='hidden';
  });
});

function closeLightbox(){
  lightbox.hidden=true;
  lightboxImg.src='';
  document.body.style.overflow='';
}
document.querySelector('#lightbox-close')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});

document.querySelector('#year').textContent=new Date().getFullYear();

document.querySelector('#lead-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const form=new FormData(e.currentTarget);
  const name=(form.get('name')||'').toString().trim();
  const mobile=(form.get('mobile')||'').toString().trim();
  const requirement=(form.get('requirement')||'').toString().trim();
  const message=`Hello Shree Ramdev Steel,

Name: ${name}
Mobile: ${mobile}
Requirement: ${requirement}

I found your website and would like to enquire about your products.`;
  window.open(`https://wa.me/919920776840?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
