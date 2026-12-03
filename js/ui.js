import { getPlants, updatePlant, deletePlant } from './crudPlant.js';

export function menu() {
    const hum = document.querySelector('#hum');
    const menu = document.querySelector('nav');

    hum.addEventListener('click', () => {
        hum.classList.toggle('hidden');
        menu.classList.toggle('hidden');
    })
    menu.addEventListener('click', () => {
        hum.classList.toggle('hidden');
        menu.classList.toggle('hidden');
    })
}

export async function affichePlants() {
    let plants = JSON.parse(localStorage.getItem('plants'));
    if (!plants || plants == []) {
        const data = await getPlants();
        plants = data.plants;
        localStorage.setItem('plants', JSON.stringify(plants));
    }
    const carts = document.querySelector('.carts');
    // console.log(plants[98]);
    carts.replaceChildren('');
    plants.forEach(ele => {
        carts.append(creatCartPlant(ele))
    });

    carts.addEventListener('click', (e)=>{
        if(e.target.textContent === 'Modifier' || e.target.textContent === 'Supprimer'){
            if(e.target.textContent === 'Modifier'){
                // console.log(e.target.closest('div').id)
                updatePlant(e.target.closest('div').id);
            }else{
                deletePlant(e.target.closest('div').id);
            }
        }
    })

}

function creatCartPlant(element) {
    const cart = document.createElement('div');

    cart.innerHTML = `
        <div
            class="cart row-span-1 grid grid-cols-3 sm:grid-cols-2 grid-rows-1 bg-white rounded-md border-1 border-gray-300 p-2 lg:p-1 h-full">
            <img src="${element.image}" alt="" class="p-1 col-span-1 sm:col-span-2 sm:w-[20vh] sm:m-auto">

            <div class="col-span-2 gap-1">
                <h1 class="font-[500]">${element.name}</h1>
                <p class="text-2xl"><span>${element.category}</span> · <span>${element.exposition}</span></p>
                <p class="flex justify-between font-[500]"><span>${element.quantity} unités</span> <span>${element.price} DH</span></p>
                <div class="flex justify-between sm:justify-evenly sm:m-2 lg:w-full" id="${element.id}">
                    <button class="border-2 rounded-md px-2 text-green-500 border-green-500 sm:w-[40%]  lg:w-auto"><a href="#novPlant">Modifier</a></button>
                    <button class="border-2 rounded-md px-2 text-red-500 border-red-500 sm:w-[40%] lg:w-auto">Supprimer</button>
                </div>
            </div>
        </div>
    `;
    return cart;

}