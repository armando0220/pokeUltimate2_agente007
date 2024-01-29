import React from 'react';

const Attack = ({ attack,bonus }) => {
   let className = `Attack_${attack.type}`;

    return (
        <div className="Attack"  >
            <div className={`attack_type ${className}`}></div>
            <div className='attack_name'>{attack.name}</div>
            <div className='attack_strenght'>{attack.strength}</div>
            <div className='attack_bonus'>{bonus}</div>
        </div>
    )
};

export default Attack;