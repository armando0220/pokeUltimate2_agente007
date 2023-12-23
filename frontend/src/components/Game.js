import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Game = ({ onStartGame, isGameStarted }) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (isGameStarted) {
            navigate("/game"); // Redirige a la ruta del jugador
        }
    }, [isGameStarted, navigate]);

    return (
        <div>
            <button onClick={onStartGame}>Iniciar Juego</button>
            {/* Resto del componente */}
        </div>
    );
};

export default Game;
