import React from 'react';
import Pokemon from './Pokemon';
import AddPokemon from './AddPokemon';

const Player = ({ currentPlayer, onNextTurn, onAddPokemon, onDeletePokemon }) => {
   

    

    return (
        <div className="CurrentPlayerView">
            <h1>Poke App </h1>
            <div className="Title_pokeApp">
            <h3>Jugador Actual: {currentPlayer.name}</h3>
                
            </div>
            
            <div className="All_Pokemons"> 
               
                    {currentPlayer.pokemons.map(pokemon => (
                         <Pokemon 
                         key={pokemon.id}
                         id={pokemon.id}
                         name={pokemon.name} 
                         level={pokemon.level} 
                         extra={pokemon.extra}
                         type1={pokemon.type1}
                         type2={pokemon.type2}  
                         pokedex={pokemon.pokedex}
                         onDelete={onDeletePokemon}
                         currentPlayer={currentPlayer} 
                        
                         />
                       
                    ))}
            {currentPlayer.pokemons.length < 6 && <AddPokemon onAdd={onAddPokemon} currentPlayer={currentPlayer} />}
        </div>  
            
           
            <button onClick={onNextTurn}>Siguiente Jugador</button>
            {/* Renderiza la lista de Pokémon del jugador aquí si es necesario */}
        </div>
    );
};


export default Player;
