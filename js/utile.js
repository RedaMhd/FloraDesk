import { addNewPlant, savePlant } from './crudPlant.js';
import { affichePlants } from './ui.js';

export function sandFormValid(idp) {
    const form = document.querySelector('.novPlant');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log(e.target.querySelector('button').textContent)
        if (e.target.querySelector('button').textContent === 'Enregistrer') {
            // console.log(idp + 'djfoish');
            if(idp) return ;
            const plant = validateForm(e.currentTarget);
            if (plant) {
                let stat = addNewPlant(plant);
                if (stat) {
                    affichePlants()
                    // return true;
                }
                form.reset();
                alert('Produit ajouter avec successe .');
                // form.reset();
            }
        }
        else {
            console.log(idp)
            if (!idp) {
                // console.log('ho')
                // e.target.reset();
                // form.querySelector('h1').textContent = 'Nouvelle palante';
                // form.querySelector('button').textContent = 'Enregistrer';
                return ;
            }
            // console.log('E 2');
            const plant = validateForm(e.currentTarget, idp);
            // console.log(plant)
            if (plant) {
                savePlant(plant);
                form.reset();
                alert('Produit Modifier avec successe .')
                
            }
        }


    })
}


function validateForm(form, idp) {
    const nom = form.querySelector('#nom').value;
    const quantite = form.querySelector('#quantite').value;
    const prix = form.querySelector('#prix').value;
    const categorie = form.querySelector('#categorie').value;
    const exposition = form.querySelector('#exposition').value;
    const urlImg = form.querySelector('#urlImg').value;

    const nomRegex = /^[a-zA-Z1-9\s'-]{3,}$/;
    const quantiteRegex = /^[0-9]*$/;
    const prixRegex = /^[1-9]+[0-9]*.?[0-9]*$/;
    const categorieRegex = /^(Aromatique|Plante d'intérieur|Arbre fruitier|Plein soleil|Succulente|Plante ornementale)$/;
    const expositionRegex = /^(Mi-ombre|Plein soleil)$/;
    const urlImgRegex = /^https?:\/\/.+$/;

    let validateur = 1;

    const pErnom = document.querySelector('.nomError');
    if (!nomRegex.test(nom)) {
        pErnom.textContent = 'Non Valide : le nom doi contien ou moins 3 chars';
        pErnom.classList.remove('hidden');
    } else {
        pErnom.classList.add('hidden');
        validateur += 1;
    }

    const pErquantite = document.querySelector('.quantiteError');
    if (!quantiteRegex.test(quantite)) {
        pErquantite.textContent = 'Non Valide : 0<quanti<999^';
        pErquantite.classList.remove('hidden');
    } else {
        validateur += 1;
        pErquantite.classList.add('hidden')
    }

    const pErprix = document.querySelector('.prixError');
    if (!prixRegex.test(prix)) {
        pErprix.textContent = 'Non Valide : prix non valid';
        pErprix.classList.remove('hidden');
    } else {
        validateur += 1;
        pErprix.classList.add('hidden')
    }

    const pErcategorie = document.querySelector('.categorieError');
    if (!categorieRegex.test(categorie)) {
        pErcategorie.textContent = 'Non Valide ';
        pErcategorie.classList.remove('hidden');
    } else {
        validateur += 1;
        pErcategorie.classList.add('hidden')
    }

    const pErexposition = document.querySelector('.expositionError');
    if (!expositionRegex.test(exposition)) {
        pErexposition.textContent = 'Non Valide ';
        pErexposition.classList.remove('hidden');
    } else {
        validateur += 1;
        pErexposition.classList.add('hidden')
    }

    const pErurlImg = document.querySelector('.urlImgError');
    if (!urlImgRegex.test(urlImg)) {
        pErurlImg.textContent = 'Non Valide : url non valid';
        pErurlImg.classList.remove('hidden');
    } else {
        validateur += 1;
        pErurlImg.classList.add('hidden')
    }

    if (validateur === 7) {

        let idn;

        idn = idp || `plt-${Date.now()}`;
        console.log(idn);
        const obj = {
            "id": idn,
            "name": nom,
            "scientificName": nom + '_Scientific',
            "category": categorie,
            "exposition": exposition,
            "watering": "Fréquent",
            "quantity": Number(quantite),
            "price": Number(prix),
            "image": urlImg
        };
        return obj;
    }
    else return false;


}

export function generateFormat(data){
    const newData = [
        {
            'temp': data.main.temp,
            'wind': data.wind.speed,
            'rain': (data.weather[0].main === 'Rain' || data.weather[0].main === 'Drizzle')? data.rain["1h"] : 0,
            'status': data.weather[0].main,
            'description': data.weather[0].description
        },
        {
            'infos' : ""
        }
    ];

    switch (data.weather[0].main){
        case 'Rain':
            newData[1].infos = "Pluie : profitez de l'eau naturelle et évitez d'arroser les plantes.";
            break ;
        
        case 'Drizzle':
            newData[1].infos = "Bruine : un léger apport d'eau est possible, vérifiez l'humidité du sol avant d'arroser.";
            break ;

        case 'Clouds':
            newData[1].infos = "Ciel nuageux : surveillez l'humidité du sol et arrosez uniquement si nécessaire.";
            break ;
        
        case 'Clear':
            newData[1].infos = "Temps ensoleillé : pensez à arroser les plantes en extérieur si le sol est sec.";
            break ;
        
        case 'Snow':
            newData[1].infos = "Neige : protégez les plantes sensibles au froid et évitez l'arrosage si le sol est gelé.";
            break ;

        default :
            newData[1].infos = ' -- '
    }
        //   (Rain, Drizzle, Clouds, Clear, Snow)  
    // console.log(newData)

    return newData;
}

export function rechercheName(){
    const inputElm = document.querySelector('#recherche');

    inputElm.addEventListener('input', (e)=>{
        const text = e.target.value.trim().toLowerCase();
        // console.log(text)
        const plantes = JSON.parse(localStorage.getItem('plants'));
        
        const fletredPlans = plantes.filter(e=> {
            const name = e.name.toLowerCase();
            // console.log(name)
            const sname = e.scientificName.toLowerCase();
            
            return (name.includes(text) || sname.includes(text)) 
        
        });
        // console.log(fletredPlans)
        affichePlants(fletredPlans);

    })
}

