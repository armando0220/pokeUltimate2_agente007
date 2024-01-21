import React from 'react';


const SelectPokemonRival2 = ({ show, onClose,Rival,pokemonSelected}) => {



    if (!show) {
        return null;
    }


    return (
        <div className="modal-backdrop">
            <div className="modal">
               <div>Battle </div>

                       <div>
            {Rival.pokemons.map((pokemon) => {
               // Verificar que no sea el jugador en turno
                    return <button key={pokemon.id}>{pokemon.name}</button>;
                
               // No renderizar nada para el jugador en turno
            })}
        </div>

                <button onClick={onClose}>close</button>
            </div>
        </div>
    );
};

export default SelectPokemonRival2;