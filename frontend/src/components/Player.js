import React, { useState } from 'react';

const Player = ({ currentPlayer, onNextTurn, onAddPokemon }) => {
    const [pokemonId, setPokemonId] = useState('');

    const handleAddPokemon = () => {
        onAddPokemon(currentPlayer.id, pokemonId);
        setPokemonId(''); // Limpia el campo de entrada después de agregar
    };

    return (
        <div>
            <h3>Jugador Actual: {currentPlayer.name}</h3>
            <div>
                <h4>Pokémons:</h4>
                <ul>
                    {currentPlayer.pokemons.map(pokemon => (
                        <li key={pokemon.id}>
                            {pokemon.name} - Tipo: {pokemon.type1} - Nivel: {pokemon.level}
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <input
                    type="number"
                    value={pokemonId}
                    onChange={(e) => setPokemonId(e.target.value)}
                    placeholder="Número de Pokédex"
                />
                <button onClick={handleAddPokemon}>Agregar Pokémon</button>
            </div>
            <button onClick={onNextTurn}>Siguiente Jugador</button>
            {/* Renderiza la lista de Pokémon del jugador aquí si es necesario */}
        </div>
    );
};


export default Player;
