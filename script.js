const menu = document.querySelector('.bx-menu').addEventListener('click',()=>{
    const nav = document.querySelector('nav');
    const menu = document.querySelector('.bx-menu');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    menu.style.color = menu.style.color === 'rgb(255, 255, 255)' ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)';
})