import { affichePlants } from "./ui.js";
import { sandFormValid } from "./utile.js";


export async function getPlants() {

    return await fetch('../data/plants.json')
        .then(res => {
            if (!res.ok) throw new Error('json data is not ok!!');
            return res.json();
        })
        .then(data => {
            // console.log(data);
            return data;
        })
        .catch(error => console.error('Error:', error));
}

export function addNewPlant(plant) {
    const plants = JSON.parse(localStorage.getItem('plants'));
    plants.push(plant);
    localStorage.setItem('plants', JSON.stringify(plants));
    return plant.id;
}

export function updatePlant(idp) {
    // console.log(idp)
    const form = document.querySelector('.novPlant');
    const nom = form.querySelector('#nom');
    const quantite = form.querySelector('#quantite');
    const prix = form.querySelector('#prix');
    const categorie = form.querySelector('#categorie');
    const exposition = form.querySelector('#exposition');
    const urlImg = form.querySelector('#urlImg');

    const plants = JSON.parse(localStorage.getItem('plants'));
    // console.log(plants);
    const plantToUpdat = plants.find((e) => e.id === idp);

    form.querySelector('h1').textContent = 'Update Plant';
    form.querySelector('button').textContent = 'Update';

    nom.value = plantToUpdat.name;
    quantite.value = plantToUpdat.quantity;
    prix.value = plantToUpdat.price;
    categorie.value = plantToUpdat.category;
    exposition.value = plantToUpdat.exposition;
    urlImg.value = plantToUpdat.image;
    sandFormValid(idp);
    // console.log(res);
    // form.querySelector('h1').textContent = 'Nouvelle palante';
    // form.querySelector('button').textContent = 'Enregistrer';
}

export function savePlant(plant) {

    // console.log(plant)
    const plants = JSON.parse(localStorage.getItem('plants'));
    let indx = plants.findIndex(e => e.id === plant.id);
    // console.log(JSON.stringify(plants[indx]));
    plants[indx] = plant;
    console.log(JSON.stringify(plants[indx]));
    localStorage.setItem('plants', JSON.stringify(plants));
    affichePlants();

}

export function deletePlant(idp) {
    let conf = confirm('do you really wan to delet ?')
    if (conf) {
        const plants = JSON.parse(localStorage.getItem('plants'));
        let indx = plants.findIndex(e => e.id === idp);

        // alert(indx)
        plants.splice(indx, 1);
        localStorage.setItem('plants', JSON.stringify(plants));
        affichePlants();
    } else {
        return;
    }
}