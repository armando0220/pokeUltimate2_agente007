import React,{useState} from 'react';
import SelectPokemonBattle1 from './SelectPokemonBattle1';

const ModalBattle = ({ show, onClose, game }) => {
    const [activeModal, setActiveModal] = useState('main');
    const [Rival, setRival] = useState();
    const CurrentPlayer = game.players[game.currentTurn];

    const handleOpenSelectPokemonBattle1 = (rival) => {
        setRival(rival);
        setActiveModal('selectPokemon1');
    };

    const handleCloseSelectPokemonBattle1 = () => {
        setActiveModal('None');
    };

    if (!show) {
        return null;
    }

    return (
        <div className="modal-backdrop">
            {activeModal === 'main' && (
                <div className="modal">
                    <div>Battle</div>
                    <div>
                        {game.players.map((player, index) => {
                            if (index !== game.currentTurn) {
                                return <button key={index} onClick={() => handleOpenSelectPokemonBattle1(player)}>{player.name}</button>;
                            }
                            return null;
                        })}
                    </div>
                    <button onClick={onClose}>Close</button>
                </div>
            )}

            {activeModal === 'selectPokemon1' && (
                <SelectPokemonBattle1 show={true} onClose={handleCloseSelectPokemonBattle1} CurrentPlayer={CurrentPlayer} setActiveModal={setActiveModal} />
            )}
        </div>
    );
};


export default ModalBattle;