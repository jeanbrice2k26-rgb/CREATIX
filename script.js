const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.header nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    menuButton.textContent=isOpen?'×':'☰';
    menuButton.setAttribute('aria-expanded',String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.textContent='☰';
    menuButton.setAttribute('aria-expanded','false');
  }));
}
document.querySelectorAll('[data-year]').forEach(element=>element.textContent=new Date().getFullYear());