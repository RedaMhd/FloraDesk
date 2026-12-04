import { generateFormat } from "./utile.js";

export async function getWeatherBycity(ville){
    // let api = "";
    const API_KEY = "d9fa228d3ccdc34aa16d0ae7eb607d40";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${API_KEY}&units=metric`;

    try {
        return await fetch(url)
        .then(res =>{
            if(!res.ok){
                throw new Error(res.status)
            }
            return res.json();
        })
        .then((data )=>{
            console.log(data);
            const newData = generateFormat(data)
            // console.log(newData)
            return newData;
        })
        
    } catch (error) {
        console.log(error.message)
        console.log(typeof(error))
        console.log(error.keys())
        return [{'status' : error , 'massage' : (error.message === 404)? 'ville not found !!!': 'ErRor ..'}];
    }
}