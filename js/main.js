import {menu, affichePlants, showWeather, filterSearchTri, saveParameter} from './ui.js';
import {sandFormValid, rechercheName} from './utile.js';
menu();
affichePlants();

const filtersSection = document.querySelector('.filters');
    let plants = JSON.parse(localStorage.getItem('plants'));
    filtersSection.addEventListener('change', e => {
        let rechrchWord = filtersSection.querySelector('#recherche').value.trim();
        let selectedcategory = filtersSection.querySelector('#categorie').value;
        saveParameter('categorie', selectedcategory);
        let trie = filtersSection.querySelector('#trie').value;
        saveParameter('trie', trie);

        filterSearchTri(plants, rechrchWord, selectedcategory, trie);

    })

    filtersSection.addEventListener('input', e => {
        let rechrchWord = filtersSection.querySelector('#recherche').value.trim();
        let selectedcategory = filtersSection.querySelector('#categorie').value;
        saveParameter('categorie', selectedcategory);
        let trie = filtersSection.querySelector('#trie').value;
        saveParameter('trie', trie);

        filterSearchTri(plants, rechrchWord, selectedcategory, trie);

    })

sandFormValid();
showWeather();
// rechercheName();
