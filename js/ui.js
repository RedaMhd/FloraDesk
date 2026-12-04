import { getPlants, updatePlant, deletePlant } from './crudPlant.js';
import {getWeatherBycity} from './apiWeather.js'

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

export async function affichePlants(plns) {
    let plants = [];
    if(!plns || plns == []){
        plants = JSON.parse(localStorage.getItem('plants'));
        if (!plants || plants == []) {
            const data = await getPlants();
            plants = data.plants;
            localStorage.setItem('plants', JSON.stringify(plants));
        }
        // alert('rd')
    }else {
        // alert('rsdd')
        plants = plns;
    }

    
    const carts = document.querySelector('.carts');
    // console.log(plants[98]);
    if(plants == []){
        // alert("hi");
    }else{
        carts.replaceChildren('');
        // alert("hij")
        
        // carts.replaceChildren('no planst for now !!!');

    }


    plants.forEach(ele => {
        carts.append(creatCartPlant(ele))
    });

    addKpiElement(plants);

    carts.addEventListener('click', (e) => {
        if (e.target.textContent === 'Modifier' || e.target.textContent === 'Supprimer') {
            if (e.target.textContent === 'Modifier') {
                // console.log(e.target.closest('div').id)
                updatePlant(e.target.closest('div').id);
            } else {
                deletePlant(e.target.closest('div').id);
            }
        }
    })

}

function creatCartPlant(element) {
    const cart = document.createElement('div');

    cart.innerHTML = `
        <div
            class="relative cart row-span-1 grid grid-cols-3 sm:grid-cols-2 grid-rows-1 bg-white rounded-md border-1 border-gray-300 p-2 lg:p-1 h-full">
            <img src="${element.image}" alt="" class="p-1 col-span-1 sm:col-span-2 sm:w-[20vh] sm:m-auto ">
            <p class="absolute bg-red-200 border-1 border-red-600 text-[16px] text-red-500 rounded-2xl right-[1%] p-1 top-[6px] ${element.quantity > 5 ? 'hidden' : ''}">stock critique</p>
            <div class="col-span-2 gap-1">
                <h1 class="font-[700]">${element.name}</h1>
                <h2 class="font-[200] text-base">${element.scientificName} </h2>
                <p class="text-2xl lg:text-base"><span>${element.category}</span> · <span>${element.exposition}</span></p>
                <p class="flex justify-between lg:px-5 font-[500]"><span>${element.quantity} unités</span> <span>${element.price} DH</span></p>
                <div class="flex justify-between sm:justify-evenly sm:m-2 lg:w-full" id="${element.id}">
                    <button class="border-2 hover:bg-green-500 hover:text-white rounded-md px-2 text-green-500 border-green-500 sm:w-[40%]  lg:w-auto"><a href="#novPlant">Modifier</a></button>
                    <button class="border-2 hover:bg-red-500 hover:text-white rounded-md px-2 text-red-500 border-red-500 sm:w-[40%] lg:w-auto">Supprimer</button>
                </div>
            </div>
        </div>
    `;
    return cart;

}

function addKpiElement(plants) {
    let section = document.querySelector('.kpi');
    const refElement = section.querySelector('.ref > p ');
    const quantElement = section.querySelector('.quant > p ');
    const inventElement = section.querySelector('.invent > p ');
    const criticElement = section.querySelector('.critic > p ');

    let ref = plants.length;
    let quant = plants.reduce((cont, el) => { return cont + el.quantity }, 0);
    let invent = plants.reduce((cont, el) => { return cont + el.price }, 0);
    let critic = plants.reduce((cont, el) => { return el.quantity <= 5 ? cont += 1 : cont }, 0);

    refElement.textContent = ref;
    quantElement.textContent = quant;
    inventElement.textContent = invent + ' DH';
    criticElement.textContent = critic;
}

export function showWeather() {
    // renderWeather(data);
    const weatherSection = document.querySelector('.weather');
    const inputVill = weatherSection.querySelector('input');
    const charg = weatherSection.querySelector('.charg');

    let timer = null;

    inputVill.addEventListener('input', (e) => {
        let ville = e.target.value.trim();
        clearTimeout(timer);
        if (ville === '') {
            renderWeather(weatherSection, []);
            charg.classList.add('hidden');
            return;
        }
        charg.classList.remove('hidden');
        timer = setTimeout(() => {
            getWeatherBycity(ville)
                .then(renderWeather);
            charg.classList.add('hidden');
        }, 400)
    })

}

function renderWeather(data) {
    const sectionElement = document.querySelector('.weather');
    // console.log(data)
    const temp =  sectionElement.querySelector('.temp');
    const wind = sectionElement.querySelector('.wind');
    const infos = sectionElement.querySelector('.infos');
    
    if(data.length === 1){
        console.log(data)
        const charg = sectionElement.querySelector('.charg');
        charg.textContent = data[0].status;
        console.log(charg)
        charg.classList.remove('hidden');
        
        temp.textContent = ` -- °C`;
        wind.textContent = `Vent -- km/h · Précipitations -- mm`;
        infos.textContent = `${data[0].message}`;

        return ;
    }

    // console.log('-->' + data)
    temp.textContent = ` ${data[0].temp}°C`;
    wind.textContent = `Vent ${data[0].wind} km/h · Précipitations ${data[0].rain} mm`;
    infos.textContent = `${data[1].infos}`;

}