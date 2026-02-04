import pokemons from "./pokemons.js";
console.log(pokemons);

let kartochki = document.querySelector('.kartochki')
let btn = document.querySelector('.btn')
let inpuSearch = document.querySelector('.inpuSearch')
let sortSelect = document.querySelector('.sortSelect')

function generator(massiv) {
    kartochki.textContent = ''

    massiv.forEach(element => {
        let newDiv = document.createElement('div')
        newDiv.classList.add('card')
        newDiv.innerHTML = `
            <h2>${element.name}</h2>
            <img src=${element.img} alt="">
            <span class="type">${element.type}</span>
            <span class="ves">${element.weight}</span>
        `
        kartochki.appendChild(newDiv)
    })
}

generator(pokemons)

inpuSearch.addEventListener('input', ()=>{
    let inputSearchValue = inpuSearch.value.toLowerCase().trim()

    let filteredPokemons = pokemons.filter(element => 
        element.name.toLowerCase().trim().includes(inputSearchValue)
    )
    generator(filteredPokemons)
})


let sortedPokemons = pokemons 

sortSelect.addEventListener("change", ()=>{
    console.log(sortSelect.value);
    if (sortSelect.value == 'ABC'){
        sortedPokemons.sort((a,b) => a.name.localeCompare(b.name))
    }else if (sortSelect.value == 'CBA'){
        sortedPokemons.sort((a,b) => b.name.localeCompare(a.name))
    }else if (sortSelect.value == 'BIG'){
        sortedPokemons.sort((a,b) => parseFloat(b.weight) - parseFloat(a.weight))
    }else if (sortSelect.value == 'SMALL'){
        sortedPokemons.sort((a,b) => parseFloat(a.weight) - parseFloat(b.weight))
    }
    generator(sortedPokemons)
})

sortSelect.addEventListener("change", ()=>{
    console.log(sortSelect.value);

    if (selectCatagory.value == 'all'){
        generator(pokemons)
    }else{
        let cotegoryFilter = pokemons.filter(element =>
            element.type.includes(selectCatagory.value)
        )
        generator(cotegoryFilter)
    }
})