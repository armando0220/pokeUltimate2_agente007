import Game from "./models/Game.js";
import Player from "./models/Player.js";

import { getIo } from "./socketIo.js"



let game = new Game("xxx1");



export const initializeGame = () =>{
    const players = [
        new Player("P1","Kennys", 1), 
        new Player("P2","Wuicho", 2),
        new Player("P3","Doc", 3),
        new Player("P4","Mila", 4),
        
 
    ];

    players.forEach(player => game.addPlayer(player)); 
    return game;   
};



export const getGame = () => game;

export const getPlayerById = (playerId) => {
    return game.players.find(player => player.id === playerId);
};

/*export const updateGameAndNotify = (newState) => {
    // Actualiza solo las propiedades del juego
    for (const key in newState) {
        if (newState.hasOwnProperty(key)) {
            game[key] = newState[key];
        }
    }

    const io = getIo();
    io.emit('gameUpdated', game); // Notifica a los clientes
};*/

export const updateGameAndNotify = () => {
    const io = getIo();
    io.emit('gameUpdated', game); // Notifica a los clientes con el estado actualizado
};