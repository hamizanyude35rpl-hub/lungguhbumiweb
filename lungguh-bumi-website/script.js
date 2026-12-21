const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Smooth reveal, with an accessible fallback for browsers without IntersectionObserver.
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
  revealItems.forEach(el=>observer.observe(el));
}else revealItems.forEach(el=>el.classList.add('visible'));

// Active navigation state based on the section currently in view.
const navLinks=[...document.querySelectorAll('.nav-link')];
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){
  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}}),{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>sectionObserver.observe(section));
}

// Project category filter.
const filterButtons=document.querySelectorAll('.filter-btn');
const projectCards=document.querySelectorAll('.project-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(item=>item.classList.remove('active'));button.classList.add('active');
  const filter=button.dataset.filter;
  projectCards.forEach(card=>card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter));
}));

// Project detail modal.
const modal=document.getElementById('projectModal');
const modalImage=document.getElementById('modalImage');
const modalTitle=document.getElementById('modalTitle');
const modalLocation=document.getElementById('modalLocation');
const modalDescription=document.getElementById('modalDescription');
const closeModal=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';};
document.querySelectorAll('.project-card').forEach(card=>{
  card.querySelector('.project-image').addEventListener('click',()=>{
    modalImage.src=card.dataset.image;modalImage.alt=card.dataset.title;
    modalTitle.textContent=card.dataset.title;modalLocation.textContent=card.dataset.location;
    modalDescription.textContent=card.dataset.description;
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    document.getElementById('modalClose').focus();
  });
});
document.getElementById('modalClose').addEventListener('click',closeModal);
modal.querySelector('[data-close-modal]').addEventListener('click',closeModal);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))closeModal();});
document.getElementById('modalContact').addEventListener('click',closeModal);

// Inquiry form: validate locally, then open WhatsApp with a prefilled message.
document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const phone=String(data.get('phone')||'').trim();
  if(!/^[+0-9()\-\s]{8,20}$/.test(phone)){
    document.getElementById('formStatus').textContent='Periksa kembali nomor WhatsApp Anda.';
    document.getElementById('phone').focus();return;
  }
  const message=[
    'Halo PT Lungguh Bumi Kontraktor, saya ingin konsultasi proyek.',
    '',
    `Nama: ${data.get('name')}`,
    `Nomor WhatsApp: ${phone}`,
    `Kebutuhan: ${data.get('service')}`,
    `Lokasi: ${data.get('location')||'-'}`,
    `Detail proyek: ${data.get('message')}`
  ].join('\n');
  document.getElementById('formStatus').textContent='Membuka WhatsApp dengan ringkasan pesan...';
  window.open(`https://wa.me/6285755268370?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
const backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>backTop.classList.toggle('show',window.scrollY>500),{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.getElementById('year').textContent=new Date().getFullYear();


// Proyek tambahan dari panel pengelola lokal (localStorage browser).
const extraProjectKey = 'lb_extra_projects_v1';
try {
  const extraProjects = JSON.parse(localStorage.getItem(extraProjectKey) || '[]');
  const grid = document.querySelector('.project-grid');
  extraProjects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card reveal';
    card.dataset.category = project.category;
    card.dataset.title = project.name;
    card.dataset.location = project.location;
    card.dataset.image = project.image || 'assets/project-buduran.jpg';
    card.dataset.description = project.description;
    const button = document.createElement('button');
    button.className = 'project-image';
    button.setAttribute('aria-label', `Lihat detail ${project.name}`);
    const img = document.createElement('img');
    img.src = project.image || 'assets/project-buduran.jpg';
    img.alt = project.name;
    img.loading = 'lazy';
    const overlay = document.createElement('span');
    overlay.className = 'image-overlay';
    overlay.textContent = 'Lihat proyek ↗';
    button.append(img, overlay);
    const meta = document.createElement('div');
    meta.className = 'project-meta';
    const category = document.createElement('span');
    category.textContent = project.category === 'residential' ? 'HUNIAN' : 'KOMERSIAL';
    const location = document.createElement('span');
    location.textContent = project.location.toUpperCase();
    meta.append(category, location);
    const title = document.createElement('h3'); title.textContent = project.name;
    const place = document.createElement('p'); place.textContent = project.location;
    card.append(button, meta, title, place); grid.append(card);
    button.addEventListener('click', () => {
      modalImage.src = card.dataset.image; modalImage.alt = card.dataset.title;
      modalTitle.textContent = card.dataset.title; modalLocation.textContent = card.dataset.location;
      modalDescription.textContent = card.dataset.description;
      modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
    });
  });
} catch (error) { console.warn('Data proyek tambahan tidak dapat dibaca.', error); }
