import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { PokemonCard } from './components/Card.jsx';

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

const arrOfPokemon = [
  "pikachu",
  "pichu",
  "plusle",
  "minun",
  "pachirisu",
  "emolga",
  "dedenne",
  "togedemaru",
  "raichu",
  "pawmi",
  "pawmo",
  "pawmot"
];

function App() {
  const [pokemonCount, setPokemonCount] = useState([
    { name: "pikachu", count: 0 },
    { name: "pichu", count: 0 },
    { name: "plusle", count: 0 },
    { name: "minun", count: 0 },
    { name: "pachirisu", count: 0 },
    { name: "emolga", count: 0 },
    { name: "dedenne", count: 0 },
    { name: "togedemaru", count: 0 },
    { name: "raichu", count: 0 },
    { name: "pawmi", count: 0 },
    { name: "pawmo", count: 0 },
    { name: "pawmot", count: 0 }
  ])
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [freshGame, setFreshGame] = useState(true);
  const [count, setCount] = useState(0)

  const cards = arrOfPokemon.map(item => <PokemonCard key={item} prop={item} handleChange={handleChange}/>);

  function randomized(){
    const pokemonOrder = [];
    const randomIndexes = produceRandomOrderArray();

    for(let i = 0; i < randomIndexes.length; i++){
        pokemonOrder.push(cards[randomIndexes[i]])
    }

    return pokemonOrder;
  }

  function handleChange(pokemon){
    console.log(pokemon);
    console.log(pokemonCount);
    const newArr = [];
    for(let i = 0; i < pokemonCount.length; i++){
        if(pokemonCount[i].name === pokemon){
          console.log(pokemonCount[i].name);
          if(pokemonCount[i].count === 0){
            pokemonCount[i].count = 1
            setScore(score + 1);
            if(freshGame){
               setBestScore(bestScore + 1)
            }
          }else{
            setScore(0);
            setFreshGame(false);
            break;
          }
        }
        newArr.push(pokemonCount[i])
      }
    setCount(count + 1);
    if(newArr.length !== 12){
        setPokemonCount([
        { name: "pikachu", count: 0 },
        { name: "pichu", count: 0 },
        { name: "plusle", count: 0 },
        { name: "minun", count: 0 },
        { name: "pachirisu", count: 0 },
        { name: "emolga", count: 0 },
        { name: "dedenne", count: 0 },
        { name: "togedemaru", count: 0 },
        { name: "raichu", count: 0 },
        { name: "pawmi", count: 0 },
        { name: "pawmo", count: 0 },
        { name: "pawmot", count: 0 }
      ])
    }else{
      setPokemonCount(newArr)
    }
    }

  function setBScore(){
    if(score > bestScore){
      setBestScore(score);
      return score;
    }else{
      return bestScore;
    }
  }

  return (
    <div className='game-container'>
      <h1 className='game-title'>Memory Game</h1>
      <div className='scores-container'>
        <span className='best-score'>{`Best Score: ${setBScore()}`}</span>
        <span className='current-score'>{`Score: ${score} / 12`}</span>
      </div>
      <div className="card-container">
        {count % 2 === 0 ? randomized().map(item => item) : randomized().map(item => item)}
      </div>
    </div>
  )
}

export default App
