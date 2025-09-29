document.querySelector('#btn').addEventListener('click', async() => {
    let div = document.querySelector('#results');
    let query = document.querySelector('#query');
    div.innerHTML = "";
    let cardDiv = document.querySelector('.pokemon-card');
    cardDiv.innerHTML = "";  
    const nameTag = document.createElement('h2');

    //img declation
    const imgTag = document.createElement('img');

    //poke type declation
    const pokeType = document.createElement('p');

    //pokemon stats declation
    const pokeStats = document.createElement('ul');

    let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.value}/`);
    // console.log(response);
    let parsedResponse = await response.json();
    // console.log(parsedResponse);
    nameTag.innerHTML = parsedResponse.name;
    nameTag.classList.add('pokemon-name');
    nameTag.style.textAlign = "center";
    nameTag.style.textTransform = "uppercase";
    cardDiv.appendChild(nameTag);

    //pokemon img
    imgTag.src = parsedResponse.sprites.other['official-artwork'].front_default;
    imgTag.alt = "Pokemon Image";
    
    cardDiv.appendChild(imgTag);

    //pokemon type
    pokeType.innerHTML = `Type: ${parsedResponse.types[0].type.name}`;
    console.log( `Type: ${parsedResponse.types[0].type.name}`);
    pokeType.classList.add('pokemon-type');
    cardDiv.appendChild(pokeType);

    //pokemon stats
    pokeStats.classList.add('pokemon-stats');
    for(let i = 0;i<parsedResponse.stats.length;i++){
        let statItem = document.createElement('li');
        statItem.innerHTML = `${parsedResponse.stats[i].stat.name}: ${parsedResponse.stats[i].base_stat}`;
        pokeStats.appendChild(statItem);
    }
    cardDiv.appendChild(pokeStats);
});