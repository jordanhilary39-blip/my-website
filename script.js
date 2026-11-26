const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));

document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.checkValidity()){form.reportValidity();return}const status=form.querySelector('.form-status');status.textContent='Thank you. Your message has been received. Please call the office if you need an urgent response.';form.reset();}));

document.querySelectorAll('.gallery-grid button').forEach(button=>button.addEventListener('click',()=>{const dialog=document.querySelector('.lightbox');const image=dialog.querySelector('img');image.src=button.dataset.full;image.alt=button.querySelector('img').alt;dialog.showModal();}));
document.querySelector('.lightbox button')?.addEventListener('click',()=>document.querySelector('.lightbox').close());
document.querySelector('.lightbox')?.addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.close()});
document.querySelector('#year').textContent=new Date().getFullYear();

const sections=[...document.querySelectorAll('main section[id]')];const navItems=[...document.querySelectorAll('.nav-links a')];
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navItems.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));}})},{rootMargin:'-35% 0px -60%'});sections.forEach(section=>observer.observe(section));
