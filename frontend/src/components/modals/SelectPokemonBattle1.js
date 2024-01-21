import React , { useState } from 'react';
import SelectPokemonRival2 from './SelectPokemonRival2';

const SelectPokemonBattle1 = ({ show, onClose, CurrentPlayer,setActiveModal}) => {

    const [showSelectRivalPokemon, setShowSelectRivalPokemon] = useState(false);
    const [selectedPokemon, setSelectedPokemon] = useState(null);
  

    const handleOpenSelectRivalPokemon = (pokemon) => {
        setSelectedPokemon(pokemon);
        setShowSelectRivalPokemon(true);
        setActiveModal();
    };

    const handleCloseSelectRivalPokemon = () => {
        setShowSelectRivalPokemon(false);
    };

    if (!show) {
        return null;
    }


    return (
        <div className="modal-backdrop">
            <div className="modal">
                <div>Battle </div>
                <div>
                    {CurrentPlayer.pokemons.map((pokemon) => {
                        return (
                            <button key={pokemon.id} onClick={() => handleOpenSelectRivalPokemon(pokemon)}>
                                {pokemon.name}
                            </button>
                        );
                    })}
                </div>
                <button onClick={onClose}>Close</button>
            </div>
    
            {showSelectRivalPokemon && (
                <SelectPokemonRival2 
                    show={true} 
                    onClose={handleCloseSelectRivalPokemon} 
                    Rival={Rival} 
                    pokemonSelected={selectedPokemon} 
                />
            )}
        </div>
    );
            }

export default SelectPokemonBattle1;