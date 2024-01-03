
import React, { useState ,useEffect} from 'react';
import Game from './components/Game.js';
import Player from './components/Player.js';
import AllPlayers from './components/AllPlayers.js';
import { io } from 'socket.io-client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import "./styles/app.scss";


function App() {
  const [game, setGame] = useState({ players: [], currentTurn: 0 });
  const [isGameStarted, setIsGameStarted] = useState(false);

  useEffect(() => {
    // Establecer la conexión con el servidor de Socket.io
    const socket = io('http://192.168.0.35:3001');

    // Escuchar el evento 'gameUpdated'
    socket.on('gameUpdated', (updatedGameData) => {
        setGame(updatedGameData);
        setIsGameStarted(true); // Asumiendo que quieres empezar el juego cuando recibes datos
    });

    // Limpieza al desmontar el componente
    return () => {
        socket.off('gameUpdated');
        socket.disconnect();
    };
}, []);

  const startGame = async () => {
    try {
      const response = await fetch('http://192.168.0.35:3001/start-game', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
      });
      const data = await response.json();
      setGame(data);
      setIsGameStarted(true);
  } catch (error) {
      console.error('Error al iniciar el juego:', error);
  }
      
  };

  const nextTurn = async () => {
    try {
        const response = await fetch('http://192.168.0.35:3001/next-turn', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Error en la respuesta del servidor: ${response.status}`);
        }

        // Procesar la respuesta si es necesario
    } catch (error) {
        console.error('Error al avanzar al siguiente jugador:', error);
    }
};

const addPokemonToPlayer = async (playerId, pokemonId) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/add-pokemon', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, pokemonId }),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar Pokémon:', error);
    }
};

const removePokemonToPlayer = async (playerId, pokemonId) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/remove-pokemon', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, pokemonId }),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar Pokémon:', error);
    }
};

const updateCoins = async (playerId, coins) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/update-coins', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, coins }),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar monedas:', error);
    }
};



const increaseLevel = async (playerId ,pokemonId) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/increase-level', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, pokemonId}),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar monedas:', error);
    }
};


const badgeWon = async (playerId ,numBadge) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/badge-won', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, numBadge}),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar monedas:', error);
    }
};

const badgeLost = async (playerId ,numBadge) => {
    try {
        const response = await fetch('http://192.168.0.35:3001/badge-lost', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ playerId, numBadge}),
        });

        if (response.ok) {
            const updatedPlayer = await response.json();
            console.log(updatedPlayer);
            // Actualiza el estado del juego con el jugador actualizado
        } else {
            console.error('Error en la respuesta del servidor:', response.status);
        }
    } catch (error) {
        console.error('Error al agregar monedas:', error);
    }
};




  
return (
    <Router>
        <Routes>
            <Route path="/" element={<Game onStartGame={startGame} isGameStarted={isGameStarted} />} />
            <Route path="/game" element={<Player currentPlayer={game.players[game.currentTurn]} onNextTurn={nextTurn} onAddPokemon={addPokemonToPlayer} onDeletePokemon={removePokemonToPlayer} onUpdateCoins={updateCoins} increaseLevel={increaseLevel} badgeWon={badgeWon} badgeLost={badgeLost}/>} />
            <Route path="/players" element={<AllPlayers />} />
        </Routes>
    </Router>
);
                }

export default App;
