import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import PlayerListed from './PlayerListed';

import SERVER_IP from '../config';

const AllPlayers = () => {
    const [players, setPlayers] = useState([]);
    const totalPLayers = players.length;

    let playersOrdered = [...players].sort((a, b) => a.position - b.position);
    useEffect(() => {
        const socket = io(SERVER_IP);
    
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
        <div className='AllPlayers_class'>
         
            {playersOrdered.map(player => (
        
            <PlayerListed key={player.id} player={player} totalPLayers={totalPLayers}/>
                    
            
            ))}
        </div>
    );
};

export default AllPlayers;
