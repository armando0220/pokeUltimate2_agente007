import React, { useState, useEffect } from 'react';

const AllPlayers = () => {
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        fetch('/ruta-para-obtener-jugadores')
            .then(response => response.json())
            .then(data => setPlayers(data))
            .catch(error => console.error('Error:', error));
    }, []);

    return (
        <div>
            <h1>Jugadores</h1>
            {players.map(player => (
                <div key={player.id}>
                    <h2>{player.name}</h2>
                    {/* Mostrar detalles del jugador, como sus Pokémon */}
                </div>
            ))}
        </div>
    );
};

export default AllPlayers;
