function produceRandomOrderArray(){
    const producedNumber = [];
    while(producedNumber.length < 12){
      const randomNumber = Math.floor(Math.random() * 12)
        let match = false;
        for(let i = 0; i < producedNumber.length; i++){
            if(producedNumber[i] === randomNumber){
                match = true;
                break;
            }
        }
        if(!match){
            producedNumber.push(randomNumber);
        }
      }
    return producedNumber;
  }


const arrOfPokemon = 
  ['klink', 'klang', 'nidoran-m', 'nidoran-f', 
  'volbeat', 'illumise', 'remoraid', 'finneon',
  'plusle', 'minun', 'tauros', 'bouffalant'
  ]



function randomized(){
    const pokemonOrder = [];
    const randomIndexes = produceRandomOrderArray();

    for(let i = 0; i < randomIndexes.length; i++){
        pokemonOrder.push(arrOfPokemon[randomIndexes[i]])
    }

    return pokemonOrder;
}

console.log(randomized());