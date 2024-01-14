import React from 'react';


const ModalAttach = ({ show, onClose,currentPlayer,pokemonId,onAttach}) => {

  

    

    if (!show) {
        return null;
    }

    const attachItemHandle = (currentPlayer,pokemonId,item) => {
        console.log('onAttach');
        console.log(currentPlayer.id +  ' pkmID '+  pokemonId + ' Item: ' + item);
        onAttach(currentPlayer.id, pokemonId,item);
        onClose();
    }

    return (
        <div className="modal-backdrop">
            <div className="modal">
               <div>Items to Attach</div>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"MT")}>MT</button>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"Protein")}>Protein</button>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"Potion")}>Potion</button>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"Claw")}>Claw</button>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"Mega")}>Mega Stone</button>
               <button onClick={() => attachItemHandle(currentPlayer,pokemonId,"None")}>None</button>
                <button onClick={onClose}>close</button>
            </div>
        </div>
    );
};

export default ModalAttach;