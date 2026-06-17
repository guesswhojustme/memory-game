import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { PokemonCard } from './components/Card.jsx';

function App() {
  const arrOfPokemon = 
  ['klink', 'klang', 'nidoran-m', 'nidoran-f', 
  'volbeat', 'illumise', 'remoraid', 'finneon',
  'plusle', 'minun', 'tauros', 'bouffalant'
  ]

  return (
    <div className='game-container'>
      <h1 className='game-title'>Memory Game</h1>
      <div className='scores-container'>
        <span className='best-score'>{`Best Score: ${0}`}</span>
        <span className='current-score'>{`Score: ${0} / 12`}</span>
      </div>
      <div className="card-container">
        {arrOfPokemon.map(item => <PokemonCard key={item} prop={item}/>)}
      </div>
    </div>
  )
}

export default App
