
class Player {
    constructor(id,name,turn) {
        this.id = id;
        this.name = name;
        this.turn = turn;
        this.pokemons = [];
        this.coins = 0;
        this.myTurn = false;
        this.badge1 = false;
        this.badge2 = false;
        this.badge3 = false;
        this.badge4 = false;
        this.badge5 = false;
        this.badge6 = false;
        this.badge7 = false;
        this.badge8 = false;
        this.frontierPink = false;
        this.frontierGreen = false;
        this.frontierBlue = false;
        this.frontierYellow = false;
        this.frontierRed = false;
        this.frontierGolden = false;
        this.teamRocket = false;
        this.elite = false;
        this.champion = false;
        this.hours = 0;
        this.minutes = 0;
        this.seconds = 0;
        this.points = 0;
        this.position= 1;
        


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
    addPoints(points) {
        this.points += points;
    }
    winBadge(badge){
        if(badge === 1){
            this.badge1 = true;
            this.addPoints(10);
            this.addCoins(5);}
        if(badge === 2){
            this.badge2 = true;
            this.addPoints(20);
            this.addCoins(5);}
        if(badge === 3){
            this.badge3 = true;
            this.addPoints(30);
            this.addCoins(5);}
        if(badge === 4){
            this.badge4 = true;
            this.addPoints(40);
            this.addCoins(5);}
        if(badge === 5){
            this.badge5 = true;
            this.addPoints(50);
            this.addCoins(5);}
        if(badge === 6){
            this.badge6 = true;
            this.addPoints(60);
            this.addCoins(5);}
        if(badge === 7){
            this.badge7 = true;
            this.addPoints(70);
            this.addCoins(5);}
        if(badge === 8){
            this.badge8 = true;
            this.addPoints(80);
            this.addCoins(5);}
    }
    
    battleFrontier (color, win){
        if (color === 'pink'){
            this.frontierPink = true;
        }
        else if (color === 'green'){
            this.frontierGreen = true;
        }
        else if (color === 'blue'){
            this.frontierBlue = true;
        }
        else if (color === 'yellow'){
            this.frontierPink = true;
        }
        else if (color === 'red'){
            this.frontierRed = true;
        }
        else if (color === 'golden'){
            this.frontierGolden= true;
        }
        if(win === true){
            this.coins += 5;
        }
        if (win === false){
            this.coins = Math.floor(this.coins/3);
        }
    }

    newPosition(position){
        this.position = position;
    }


}

export default Player;