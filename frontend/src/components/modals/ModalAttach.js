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
            <div className="modal-attach">
               <div className='Title-modal'>Items to Attach</div>
               <div className="Attach_all_options" >
               
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"MT")} className='Attach-item-option attach-MT'></div>
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"Protein")} className='Attach-item-option attach-Protein'></div>
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"Potion")} className='Attach-item-option attach-Potion'></div>
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"Claw")} className='Attach-item-option attach-Claw'></div>
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"Mega")} className='Attach-item-option attach-Mega'></div>
               <div onClick={() => attachItemHandle(currentPlayer,pokemonId,"None")} className='Attach-item-option attach-Remove'></div>
               </div>
                <button onClick={onClose} className='close-modal'>close</button>
            </div>
        </div>
    );
};

export default ModalAttach;