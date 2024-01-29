import React,{useState} from 'react';
import SelectPokemonBattle1 from './SelectPokemonBattle1';
import SelectPokemonRival2 from './SelectPokemonRival2';
import ModalStadium from './ModalStadium';

const ModalBattle = ({ show, onClose, game,setShowModalBattle }) => {
    const [activeModal, setActiveModal] = useState('main');
    const [Rival, setRival] = useState();
    const [myPokemon, setMyPokemon] = useState();
    const [rivalPokemon, setRivalPokemon] = useState();
    const CurrentPlayer = game.players[game.currentTurn];

    const handleOpenSelectMyPokemon = (rival) => {
        setRival(rival);
        setActiveModal('selectMyPokemon');
    };

    const handleCloseSelectMyPokemon = () => {
        setActiveModal('main');
    };

    const handleCloseSelectRivalPokemon = () => {
        setActiveModal('main');
    };

    const handleCloseStadium = () => {
        setActiveModal('main');
        setShowModalBattle(false)
    };

    if (!show) {
        return null;
    }


    return (
        <div className="modal-backdrop">
            {activeModal === 'main' && (
                <div className="modal2">
                    <div>Battle</div>
                    <div>
                        {game.players.map((player, index) => {
                            if (index !== game.currentTurn) {
                                return <button key={player.id} onClick={() => handleOpenSelectMyPokemon(player)}>{player.name}</button>;
                            }
                            return null;
                        })}
                    </div>
                    <button onClick={onClose}>Close</button>
                </div>
            )}

            {activeModal === 'selectMyPokemon' && (
                <SelectPokemonBattle1 show={true} onClose={handleCloseSelectMyPokemon} CurrentPlayer={CurrentPlayer} setActiveModal={setActiveModal} setMyPokemon={setMyPokemon}/>
            )}

            {activeModal === 'selectPokemonRival' && (
                <SelectPokemonRival2 show={true} onClose={handleCloseSelectRivalPokemon} setActiveModal={setActiveModal}  setRivalPokemon={setRivalPokemon} Rival={Rival}/>
            )}

            {activeModal === 'battle' && (
               <ModalStadium show={true} onClose={handleCloseStadium} myPokemon={myPokemon} rivalPokemon={rivalPokemon}  />
              
            )}
        </div>
    );
};


export default ModalBattle;