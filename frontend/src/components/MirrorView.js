import { useState, useEffect } from "react";
import socket from "../socket";
import Types from "./Types";

const MirrorView = ({ onClose }) => {
    const [battleState, setBattleState] = useState(null);

    useEffect(() => {
        socket.on('battleStateUpdated', (state) => {
            setBattleState(state);
        });
        return () => {
            socket.off('battleStateUpdated');
        };
    }, []);

    const getStatusClass = (status, activeStatus) => {
        return `mirror-status_battle ${status} ${activeStatus === status ? 'statusActive' : ''}`;
    };

    const renderNoBattle = () => (
        <div className="mirror-no-battle">
            <div className="mirror-no-battle-text">No hay batalla en curso</div>
        </div>
    );

    const renderSelectingPhase = () => (
        <div className="mirror-selecting">
            <div className="mirror-selecting-text">Seleccionando Pokémon...</div>
            {battleState.myPlayerName && (
                <div className="mirror-player-names">
                    <span className="mirror-my-name">{battleState.myPlayerName}</span>
                    <span className="mirror-vs">VS</span>
                    <span className="mirror-rival-name">{battleState.rivalName}</span>
                </div>
            )}
        </div>
    );

    const renderAttackSelectingPhase = () => {
        let myImg = null;
        let rivalImg = null;
        try { myImg = require(`../images/POKEMON/0${battleState.myPokemonPokedex}.png`); } catch(e) {}
        try { rivalImg = require(`../images/POKEMON/0${battleState.rivalPokemonPokedex}.png`); } catch(e) {}

        return (
            <div className="mirror-attack-select">
                <div className="mirror-pokemon-side">
                    {myImg && <div className="mirror-pokemon-img" style={{ backgroundImage: `url(${myImg})` }}></div>}
                    <div className="mirror-pokemon-name">{battleState.myPokemonName}</div>
                    <div className="mirror-pokemon-level">Lv: {battleState.myPokemonLevel}</div>
                    <div className="mirror-types">
                        {battleState.myPokemonType1 && <Types Type={battleState.myPokemonType1} Clase={`type_${battleState.myPokemonType1}`} type_id="mirror_my_t1" />}
                        {battleState.myPokemonType2 && battleState.myPokemonType2 !== 'NONE' && <Types Type={battleState.myPokemonType2} Clase={`type_${battleState.myPokemonType2}`} type_id="mirror_my_t2" />}
                    </div>
                    <div className="mirror-selecting-attack">Seleccionando ataque...</div>
                </div>
                <div className="mirror-pokemon-side">
                    {rivalImg && <div className="mirror-pokemon-img" style={{ backgroundImage: `url(${rivalImg})` }}></div>}
                    <div className="mirror-pokemon-name">{battleState.rivalPokemonName}</div>
                    <div className="mirror-pokemon-level">Lv: {battleState.rivalPokemonLevel}</div>
                    <div className="mirror-types">
                        {battleState.rivalPokemonType1 && <Types Type={battleState.rivalPokemonType1} Clase={`type_${battleState.rivalPokemonType1}`} type_id="mirror_rival_t1" />}
                        {battleState.rivalPokemonType2 && battleState.rivalPokemonType2 !== 'NONE' && <Types Type={battleState.rivalPokemonType2} Clase={`type_${battleState.rivalPokemonType2}`} type_id="mirror_rival_t2" />}
                    </div>
                    <div className="mirror-selecting-attack">Seleccionando ataque...</div>
                </div>
            </div>
        );
    };

    const renderBattlePhase = () => {
        let myImg = null;
        let rivalImg = null;
        try { myImg = require(`../images/POKEMON/0${battleState.myPokemonPokedex}.png`); } catch(e) {}
        try { rivalImg = require(`../images/POKEMON/0${battleState.rivalPokemonPokedex}.png`); } catch(e) {}

        return (
            <div className="mirror-battle-phase">
                <div className="mirror-total-final mirror-my-total-final">{battleState.myTotal}</div>
                <div className="mirror-total-final mirror-rival-total-final">{battleState.rivalTotal}</div>

                <div className="mirror-status-row mirror-my-status-row">
                    <div className={getStatusClass('Paralized', battleState.myStatus)}></div>
                    <div className={getStatusClass('Asleep', battleState.myStatus)}></div>
                    <div className={getStatusClass('Frozen', battleState.myStatus)}></div>
                    <div className={getStatusClass('Burned', battleState.myStatus)}></div>
                    <div className={getStatusClass('Confused', battleState.myStatus)}></div>
                    <div className={getStatusClass('Normal', battleState.myStatus)}></div>
                </div>

                <div className="mirror-side mirror-my-side">
                    {myImg && <div className="mirror-pokemon-img-battle" style={{ backgroundImage: `url(${myImg})` }}></div>}
                    <div className="mirror-pokemon-name">{battleState.myPokemonName}</div>
                    <div className="mirror-pokemon-level">Lv: {battleState.myPokemonLevel}</div>
                    <div className="mirror-types">
                        {battleState.myPokemonType1 && <Types Type={battleState.myPokemonType1} Clase={`type_${battleState.myPokemonType1}`} type_id="mirror_b_my_t1" />}
                        {battleState.myPokemonType2 && battleState.myPokemonType2 !== 'NONE' && <Types Type={battleState.myPokemonType2} Clase={`type_${battleState.myPokemonType2}`} type_id="mirror_b_my_t2" />}
                    </div>
                    <div className="mirror-attack-name">{battleState.myAttackName} ({battleState.myAttackPower})</div>
                    <div className="mirror-total-label">
                        <span>Nivel</span>+<span>Atk</span>+<span>Bonus</span>+<span>Dado</span>=<span>Total</span>
                    </div>
                    <div className="mirror-total-row">
                        <span>{battleState.myPokemonLevel}</span>+
                        <span>{battleState.myAttackPower}</span>+
                        <span>{battleState.myBonusFinal}</span>+
                        <span>{battleState.myDice}</span>=
                        <span>{battleState.myTotal}</span>
                    </div>
                    <div className="mirror-dice-value">Dado: {battleState.myDice}</div>
                </div>

                <div className="mirror-side mirror-rival-side">
                    {rivalImg && <div className="mirror-pokemon-img-battle" style={{ backgroundImage: `url(${rivalImg})` }}></div>}
                    <div className="mirror-pokemon-name">{battleState.rivalPokemonName}</div>
                    <div className="mirror-pokemon-level">Lv: {battleState.rivalPokemonLevel}</div>
                    <div className="mirror-types">
                        {battleState.rivalPokemonType1 && <Types Type={battleState.rivalPokemonType1} Clase={`type_${battleState.rivalPokemonType1}`} type_id="mirror_b_rival_t1" />}
                        {battleState.rivalPokemonType2 && battleState.rivalPokemonType2 !== 'NONE' && <Types Type={battleState.rivalPokemonType2} Clase={`type_${battleState.rivalPokemonType2}`} type_id="mirror_b_rival_t2" />}
                    </div>
                    <div className="mirror-attack-name">{battleState.rivalAttackName} ({battleState.rivalAttackPower})</div>
                    <div className="mirror-total-label">
                        <span>Nivel</span>+<span>Atk</span>+<span>Bonus</span>+<span>Dado</span>=<span>Total</span>
                    </div>
                    <div className="mirror-total-row">
                        <span>{battleState.rivalPokemonLevel}</span>+
                        <span>{battleState.rivalAttackPower}</span>+
                        <span>{battleState.rivalBonusFinal}</span>+
                        <span>{battleState.rivalDice}</span>=
                        <span>{battleState.rivalTotal}</span>
                    </div>
                    <div className="mirror-dice-value">Dado: {battleState.rivalDice}</div>
                </div>

                <div className="mirror-status-row mirror-rival-status-row">
                    <div className={getStatusClass('Paralized', battleState.rivalStatus)}></div>
                    <div className={getStatusClass('Asleep', battleState.rivalStatus)}></div>
                    <div className={getStatusClass('Frozen', battleState.rivalStatus)}></div>
                    <div className={getStatusClass('Burned', battleState.rivalStatus)}></div>
                    <div className={getStatusClass('Confused', battleState.rivalStatus)}></div>
                    <div className={getStatusClass('Normal', battleState.rivalStatus)}></div>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        if (!battleState || battleState.myPokemonSelected === 'false' || battleState.rivalPokemonSelected === 'false') {
            if (!battleState) return renderNoBattle();
            return renderSelectingPhase();
        }
        if (battleState.myAttackSelected === 'false' || battleState.rivalAttackSelected === 'false') {
            return renderAttackSelectingPhase();
        }
        return renderBattlePhase();
    };

    return (
        <div className="mirror-overlay">
            <div className="mirror-header">
                <span className="mirror-title">Modo Espejo</span>
                {battleState && (
                    <span className="mirror-names">
                        {battleState.myPlayerName} vs {battleState.rivalName}
                    </span>
                )}
                <button className="mirror-close-btn" onClick={onClose}>X</button>
            </div>
            <div className="mirror-content">
                {renderContent()}
            </div>
        </div>
    );
};

export default MirrorView;
