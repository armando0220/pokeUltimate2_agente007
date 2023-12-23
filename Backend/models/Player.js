class Player {
    constructor(id,name,turn) {
        this.id = id;
        this.name = name;
        this.turn = turn;
        this.pokemons = [];
        this.coins = 0;

    }

    addPokemon(pokemon) {
        this.pokemons.push(pokemon);
        // Lógica adicional para agregar Pokémon
    }

    removePokemonById(pokemonId) {
        this.pokemons = this.pokemons.filter(pokemon => pokemon.id !== pokemonId);
    }

    addCoins(coins) {
        this.coins += coins;
    }
    removeCoins(coins) {
        this.coins -= coins;
    }


    // Otros métodos...
}

export default Player;