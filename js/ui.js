export function menu(){
    const hum = document.querySelector('#hum');
    const menu = document.querySelector('nav');

    hum.addEventListener('click', ()=>{
        hum.classList.toggle('hidden');
        menu.classList.toggle('hidden');
    })
    menu.addEventListener('click', ()=>{
        hum.classList.toggle('hidden');
        menu.classList.toggle('hidden');
    })
}