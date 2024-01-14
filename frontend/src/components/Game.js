import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Game = ({ onStartGame, isGameStarted , onContinueGame}) => {
    console.log(isGameStarted);
    const navigate = useNavigate();

    useEffect(() => {
        if (isGameStarted) {
            navigate("/game"); // Redirige a la ruta del jugador
        }
    }, [isGameStarted, navigate]);

    const handleContinueGame = () => {
        onContinueGame();
        navigate("/game");
    };
    return (
        <div>
            <button onClick={onStartGame}>Start Game</button>
          {  <button onClick={handleContinueGame}>Continue Game</button>}
            {/* Resto del componente */}
        </div>
    );
};

export default Game;
