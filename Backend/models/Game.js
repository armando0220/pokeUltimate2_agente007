class Game {
    constructor(id) {
        this.id = id;
        this.round = 0;
        this.players = [];
        this.time = 0;
        this.currentTurn = 0;

    }

    addPlayer(player) {
        this.players.push(player);
        // Lógica adicional para agregar Pokémon
    }

    nextTurn() {
        this.currentTurn = (this.currentTurn + 1) % this.players.length;
    }


    // Otros métodos...
}

export default Game;