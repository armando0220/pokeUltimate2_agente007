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
        this.players[this.currentTurn].coins +=1;
    }

   

    calculatePoints() {
        this.players.forEach(player => {
            player.points = player.coins;
    
            if (player.badge1 === true) {
                player.points += 10;
            }
            if (player.badge2 === true) {
                player.points += 20;
            }
            if (player.badge3 === true) {
                player.points += 30;
            }
            if (player.badge4 === true) {
                player.points += 40;
            }
            if (player.badge5 === true) {
                player.points += 50;
            }
            if (player.badge6 === true) {
                player.points += 60;
            }
            if (player.badge7 === true) {
                player.points += 70;
            }
            if (player.badge8 === true) {
                player.points += 80;
            }
    
            player.pokemons.forEach(pokemon => {
                player.points += pokemon.totalLevel * 2;
            });
        });
    }

    updatePlayerPositions() {
        // Crear una copia del arreglo de jugadores y ordenarla por puntos
        const sortedPlayers = [...this.players].sort((a, b) => b.points - a.points);

        // Iterar sobre los jugadores ordenados y actualizar su posición
        sortedPlayers.forEach((player, index) => {
            // El índice comienza en 0, por lo que sumamos 1 para empezar las posiciones en 1
            const position = index + 1;

            // Encuentra al jugador en el arreglo original y actualiza su posición
            const originalPlayer = this.players.find(p => p.id === player.id);
            if (originalPlayer) {
                originalPlayer.position = position;
            }
        });
    }

    // Otros métodos...
}

export default Game;