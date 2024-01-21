import React, {useState} from 'react';


const PokemonListed = ({pokemon, index}) => {
    const imageUrl = require(`../images/POKEMON/0${pokemon.pokedex}.png`);
    const [currentStatus, setCurrentStatus] = useState(pokemon.status);


    return (
        <div className="PokemonListed" >
                <div className= {pokemon.state === "Alive" ? "img_pokemon_listed"  : "img_pokemon_listed_dead" }style={{ backgroundImage: `url(${imageUrl})`}}> </div>
                <div className={`status ${currentStatus}`}>status</div>
                <div className="level_pokekon_listed">{pokemon.totalLevel}</div>
      
        </div>
    );
};

export default  PokemonListed;
