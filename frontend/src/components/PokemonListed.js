
const PokemonListed = ({pokemon, index}) => {
    const imageUrl = require(`../images/POKEMON/0${pokemon.pokedex}.png`);


    return (
        <div className="PokemonListed" >
                <div className= "img_pokemon_listed" style={{ backgroundImage: `url(${imageUrl})`}}> </div>
                <div className="level_pokekon_listed">{pokemon.totalLevel}</div>
      
        </div>
    );
};

export default  PokemonListed;
