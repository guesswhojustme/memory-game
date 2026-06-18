import { useEffect, useState } from 'react'
import './cardStyle.css'

export function PokemonCard({prop, handleChange}){
    const [pokemon, setPokemon] = useState('https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png');
    const [pokemonName, setPokemonName] = useState('ditto');
   
    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${prop}`);
            const pokemonObj = await response.json();

            setPokemon(pokemonObj.sprites.other["official-artwork"].front_default);
            setPokemonName(pokemonObj.name);
        }

        fetchData();
    }, [prop])

    return (
        <div className='pokemon-card' onClick={() => handleChange(prop)}>
            <img src={pokemon} alt="" />
            <span>{pokemonName}</span>
        </div>    
    )
}