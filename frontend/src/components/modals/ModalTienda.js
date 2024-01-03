import React from 'react';


const ModalTienda = ({ show, onClose,currentPlayer,onUpdateCoins}) => {

  

    

    if (!show) {
        return null;
    }

    const buyItem = (precio) => {
        if (currentPlayer.coins >=  precio){
        onUpdateCoins(currentPlayer.id, currentPlayer.coins-precio);
        console.log("item comprado" );
        onClose();
        }
        else{
            console.log("not enough money" );  
        }
    }

    return (
        <div className="modal-backdrop">
            <div className="modal">
               <div>Tienda</div>
               <button onClick={() => buyItem(2)}>Escape Rope</button>
               <button onClick={() => buyItem(6)}>+1</button>
               <button onClick={() => buyItem(8)}>+2</button>
               <button onClick={() => buyItem(14)}>+3</button>
              
        
                <button onClick={onClose}>Cerrar</button>
            </div>
        </div>
    );
};

export default ModalTienda;