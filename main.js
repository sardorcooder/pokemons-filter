const form = document.querySelector('.form')
const input1 = document.querySelector('.input1')
const input2 = document.querySelector('.input2')
const mainDiv = document.querySelector('.main')

const displayFunction = data => {
    mainDiv.innerHTML = data.map(pok => {
        return `<article class="box">
            <span class="num">${pok.id}</span>
            <img src=${pok.img} alt=${pok.name} class="pic">
            <h2 class="name">${pok.name}</h2>
            <p class="candy">${pok.candy_count}</p>
            <ul class="list">
                ${pok.weaknesses.map(w => `<li class="item">${w}</li>`).join('')}
            </ul>
        </article>`
    }).join('')
}

displayFunction(pokemons)

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let val1 = input1.value.toLowerCase()
    let val2 = Number(input2.value)

    const searched = pokemons.filter((p) => {
        return p.name.toLowerCase().includes(val1) && p.candy_count >= val2
    })

    displayFunction(searched)
})