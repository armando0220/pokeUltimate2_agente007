import React, {useState} from 'react';
import Pokemon from './Pokemon';
import AddPokemon from './AddPokemon';
import ModalMonedas from './modals/ModalMonedas.js';
import ModalTienda from './modals/ModalTienda.js';


const Player = ({ currentPlayer, onNextTurn, onAddPokemon, onDeletePokemon ,onUpdateCoins ,increaseLevel ,badgeWon,badgeLost}) => {
   
    const [showModalCoins, setShowModalCoins] = useState(false);
    const [showModalStore, setShowModalStore] = useState(false);

    const handleOpenModalCoins = () => {
        setShowModalCoins(true);
    };

    const handleCloseModalCoins = () => {
        setShowModalCoins(false);
    };
    const handleOpenModalStore = () => {
        setShowModalStore(true);
    };

    const handleCloseModalStore = () => {
        setShowModalStore(false);
    };

    const handleBadge = (num) => {
        const badgeNumber = `badge${num}`;
        console.log(badgeNumber);
        console.log(currentPlayer[badgeNumber]);
    
        if (currentPlayer[badgeNumber] === false) {
            console.log("Enviar badge WIN");
            badgeWon(currentPlayer.id, num);
        } else {
            console.log("Enviar badge Lost");
            badgeLost(currentPlayer.id, num);
        }
    };
    

    return (
        <div className="CurrentPlayerView">
            <h1>Poke App </h1>
            <div className="Title_pokeApp">
            <h3>Jugador Actual: {currentPlayer.name}</h3>
            <h4> ${currentPlayer.coins}</h4>
                
            </div>
            <div className='allBadges'>
                <div className={`${currentPlayer.badge1 ? 'Bagde_win' : 'Badge'}`} id='Badge1' onClick={()=> handleBadge(1)}> </div>
                <div className={`${currentPlayer.badge2 ? 'Bagde_win' : 'Badge'}`} id='Badge2' onClick={()=> handleBadge(2)}> </div>
                <div className={`${currentPlayer.badge3 ? 'Bagde_win' : 'Badge'}`} id='Badge3' onClick={()=> handleBadge(3)}> </div>
                <div className={`${currentPlayer.badge4 ? 'Bagde_win' : 'Badge'}`} id='Badge4' onClick={()=> handleBadge(4)}> </div>
                <div className={`${currentPlayer.badge5 ? 'Bagde_win' : 'Badge'}`} id='Badge5' onClick={()=> handleBadge(5)}> </div>
                <div className={`${currentPlayer.badge6 ? 'Bagde_win' : 'Badge'}`} id='Badge6' onClick={()=> handleBadge(6)}> </div>
                <div className={`${currentPlayer.badge7 ? 'Bagde_win' : 'Badge'}`} id='Badge7' onClick={()=> handleBadge(7)}> </div>
                <div className={`${currentPlayer.badge8 ? 'Bagde_win' : 'Badge'}`} id='Badge8' onClick={()=> handleBadge(8)}> </div>
            </div>
            
            <div className="All_Pokemons"> 
               
                    {currentPlayer.pokemons.map(pokemon => (
                         <Pokemon 
                         key={pokemon.id}
                         id={pokemon.id}
                         name={pokemon.name} 
                         level={pokemon.level} 
                         extra={pokemon.extra}
                         type1={pokemon.type1}
                         type2={pokemon.type2}  
                         pokedex={pokemon.pokedex}
                         onDelete={onDeletePokemon}
                         currentPlayer={currentPlayer} 
                         onIncreaseLevel={increaseLevel}
                        
                         />
                       
                    ))}
            {currentPlayer.pokemons.length < 6 && <AddPokemon onAdd={onAddPokemon} currentPlayer={currentPlayer} />}
        </div>  
            
           
            <button onClick={onNextTurn}>Siguiente Jugador</button>
   
            <button onClick={handleOpenModalCoins}>COINS</button>
            <ModalMonedas show={showModalCoins} onClose={handleCloseModalCoins} currentPlayer={currentPlayer} onUpdateCoins={onUpdateCoins}/>
            <button onClick={handleOpenModalStore}>Tienda</button>
            <ModalTienda show={showModalStore} onClose={handleCloseModalStore} currentPlayer={currentPlayer} onUpdateCoins={onUpdateCoins}/>
        </div>
    );
};


export default Player;
