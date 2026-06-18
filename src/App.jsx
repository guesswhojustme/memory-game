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
  const [clicked2x, setClick] = useState(false); 
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [newGame, setNewGame] = useState(true);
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


  function handleChange(params){
    console.log('handleChange function ran');
    if(params === 1){
      setScore(0);
      setNewGame(false);  
    }else{
      setScore(score => score + 1);
      setCount(count => count + 1);
      if(newGame){
        setBestScore(bestScore => bestScore + 1);
      }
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
