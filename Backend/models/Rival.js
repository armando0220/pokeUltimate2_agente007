
class Rival {
    constructor(id,name) {
        this.id = id;
        this.name = name;
        this.pokemons = [];
        this.award= '';
    }

    addPokemon(pokemon) {
        this.pokemons.push(pokemon);
   
    }
}

export default Rival;