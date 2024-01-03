import React from 'react';


const ModalMonedas = ({ show, onClose,currentPlayer,onUpdateCoins}) => {
const coins_3 = currentPlayer.coins - (currentPlayer.coins/3);
  

    

    if (!show) {
        return null;
    }

    const updateMonedas = (monedas) => {
        onUpdateCoins(currentPlayer.id,monedas);
        console.log("updateMonedas" + monedas);
    }

    return (
        <div className="modal-backdrop">
            <div className="modal">
               <div>Monedas</div>
               <button onClick={() => updateMonedas(currentPlayer.coins+1)}>+1</button>
               <button onClick={() => updateMonedas(currentPlayer.coins+5)}>+5</button>
               <button onClick={() => updateMonedas(currentPlayer.coins-5)}>-5</button>
               <button onClick={() => updateMonedas(currentPlayer.coins-1)}>-1</button>
               <button onClick={() => updateMonedas(coins_3)}>1/3</button>
               <button onClick={() => updateMonedas(currentPlayer.coins/2)}>1/2</button>
                <button onClick={onClose}>Cerrar</button>
            </div>
        </div>
    );
};

export default ModalMonedas;