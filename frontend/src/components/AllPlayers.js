import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const AllPlayers = () => {
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        const socket = io('http://192.168.0.35:3001');
    
        socket.on('gameUpdated', updatedGame => {
            setPlayers(updatedGame.players);
        });
    
        // No olvides limpiar al desmontar el componente
        return () => {
            socket.off('gameUpdated');
            socket.disconnect();
        };
    }, []);

    return (
        <div>
            <h1>Jugadores</h1>
            {players.map(player => (
                <div key={player.id}>
                    <h2>{player.name}</h2>
                    <ul>
                        {player.pokemons && player.pokemons.map(pokemon => (
                            <li key={pokemon.id}>
                                {pokemon.name} - Tipo: {pokemon.type} - Nivel: {pokemon.level}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default AllPlayers;
