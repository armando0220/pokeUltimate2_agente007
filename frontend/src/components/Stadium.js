import { useState } from "react";
import Types from "./Types";
import Attack from "./Attacks";

const Stadium = ({player,rival}) => {
    

    const [myPokemon, setMyPokemon] = useState();
    const [myPokemonSelected, setMyPokemonSelected] = useState('false');
    const [rivalPokemonSelected, setRivalPokemonSelected] = useState('false');
    const [rivalPokemon, setRivalPokemon] = useState();
   

    //Attack Section
    const [myAttack, setMyAttack] = useState();
    const [myBonus, setMyBonus] = useState();
    const [rivalAttack, setRivalAttack] = useState(0);
    const [rivalBonus, setRivalBonus] = useState(0);
    const [myAttackSelected, setMyAttackSelected]=useState('false')
    const [rivalAttackSelected, setRivalAttackSelected]=useState('false')

    //varibables para componente Type 
    const [myPokemonImg, setMyPokemonImg] = useState();
    const [rivalPokemonImg, setRivalPokemonImg] = useState();
    const [MyPokemonType1_class, setMyPokemonType1_class] = useState();
    const [MyPokemonType2_class, setMyPokemonType2_class] = useState();
    const [MyPkm_type_id1, setMyPkm_type_id1] = useState();
    const [MyPkm_type_id2, setMyPkm_type_id2] = useState();
    const [RivalPokemonType1_class, setRivalPokemonType1_class] = useState();
    const [RivalPokemonType2_class, setRivalPokemonType2_class] = useState();
    const [RivalPkm_type_id1, setRivalPkm_type_id1] = useState();
    const [RivalPkm_type_id2, setRivalPkm_type_id2] = useState();

    const [MyBonusAttack1,setMyBonusAttack1] = useState();
    const [MyBonusAttack2,setMyBonusAttack2] = useState();
    const [MyBonusAttack3,setMyBonusAttack3] = useState();
    const [RivalBonusAttack1,setRivalBonusAttack1] = useState();
    const [RivalBonusAttack2,setRivalBonusAttack2] = useState();
    const [RivalBonusAttack3,setRivalBonusAttack3] = useState();


    //Battle
    const [myDice, setMyDice] = useState(0);
    const [myTotal, setMyTotal] = useState(0);
    const [rivalDice, setRivalDice] = useState(0);
    const [rivalTotal, setRivalTotal] = useState(0);
    const [addMyDice, setAddMyDice] = useState(false);
    const [addRivalDice, setAddRivalDice] = useState(false);
    const [myAttackPower, setMyAttackPower] = useState();
    const [rivalAttackPower, setRivalAttackPower] = useState();
    const [myBonusFinal, setMyBonusFinal] = useState();
    const [rivalBonusFinal, setRivalBonusFinal] = useState();
    const [myStatus, setMyStatus] = useState();
    const [rivalStatus, setRivalStatus] = useState();

    
    
  

    function checkBonusType(Attack_type,PkmRival_type){
        if (Attack_type === "NORMAL" && (PkmRival_type === "STEEL" || PkmRival_type === "GHOST" || PkmRival_type === "ROCK")) 
            return -2;
        if (Attack_type === "GRASS"){
            if (PkmRival_type === "GROUND" || PkmRival_type === "WATER" || PkmRival_type === "ROCK")
                return 2;
            if(PkmRival_type === "POISON" || PkmRival_type === "BUG" || PkmRival_type === "GRASS" || PkmRival_type === "FIRE" || PkmRival_type === "DRAGON" || PkmRival_type === "FLYING" || PkmRival_type === "STEEL")
                return -2;}
        if (Attack_type === "FIRE"){
            if (PkmRival_type === "ICE" || PkmRival_type === "GRASS" || PkmRival_type === "BUG" || PkmRival_type === "STEEL")
                return 2;
            if (PkmRival_type === "ROCK" || PkmRival_type === "FIRE" || PkmRival_type === "WATER" || PkmRival_type === "DRAGON")
                return -2;}
        if (Attack_type === "WATER"){
            if (PkmRival_type === "GROUND" ||  PkmRival_type === "ROCK" ||  PkmRival_type === "FIRE")
                return 2;
            if (PkmRival_type === "WATER"  || PkmRival_type === "GRASS"  || PkmRival_type === "DRAGON")
                return -2;}
        if (Attack_type === "FIGHTING"){
            if (PkmRival_type === "NORMAL"  || PkmRival_type === "ROCK"  || PkmRival_type === "ICE"  || PkmRival_type === "DARK"  || PkmRival_type === "STEEL")
                return 2;
            if (PkmRival_type === "FLYING"  || PkmRival_type === "POISON"  || PkmRival_type === "BUG"  || PkmRival_type === "PSYCHIC"  || PkmRival_type === "GHOST"  || PkmRival_type === "FAIRY")
                return -2;}
        if (Attack_type === "FLYING"){
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "BUG" || PkmRival_type === "GRASS")
                return 2;
            if (PkmRival_type === "ELECTRIC" || PkmRival_type === "ROCK" || PkmRival_type === "STEEL")
                return -2;}
        if (Attack_type === "POISON"){
            if (PkmRival_type === "GRASS" || PkmRival_type === "FAIRY")
                return 2;
            if (PkmRival_type === "POISON" || PkmRival_type === "GROUND" || PkmRival_type === "ROCK" || PkmRival_type === "GHOST" || PkmRival_type === "STEEL")
                return -2;}
        if (Attack_type === "GROUND"){
            if (PkmRival_type === "POISON" || PkmRival_type === "ROCK" || PkmRival_type === "FIRE" || PkmRival_type === "ELECTRIC" || PkmRival_type === "STEEL")
                return 2;
            if (PkmRival_type === "FLYING" || PkmRival_type === "BUG" || PkmRival_type === "GRASS")
                return -2;}
        if (Attack_type === "ROCK"){
            if (PkmRival_type === "FLYING" || PkmRival_type === "BUG" || PkmRival_type === "FIRE" || PkmRival_type === "ICE")
            return 2;
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "GROUND" || PkmRival_type === "STEEL")
            return -2;}
    
        if (Attack_type === "BUG"){
            if (PkmRival_type === "GRASS" || PkmRival_type === "PSYCHIC" || PkmRival_type === "DARK")
                return 2;
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "FLYING" || PkmRival_type === "GHOST" || PkmRival_type === "STEEL" || PkmRival_type === "POISON" || PkmRival_type === "FIRE" || PkmRival_type === "FAIRY")
                return -2;}
        if (Attack_type === "GHOST"){
            if (PkmRival_type === "GHOST" || PkmRival_type === "PSYCHIC")
                return 2;
            if (PkmRival_type === "NORMAL" || PkmRival_type === "DARK")
                return -2;}
    
        if (Attack_type === "ELECTRIC"){
            if (PkmRival_type === "FLYING" || PkmRival_type === "WATER")
                return 2;
            if (PkmRival_type === "GROUND" || PkmRival_type === "GRASS" || PkmRival_type === "ELECTRIC" || PkmRival_type === "DRAGON")
                return -2;}
    
        if (Attack_type === "PSYCHIC"){
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "POISON")
                return 2;
            if (PkmRival_type === "PSYCHIC" || PkmRival_type === "STEEL" || PkmRival_type === "DARK")
                return -2;}
    
        if (Attack_type === "ICE"){
            if (PkmRival_type === "FLYING" || PkmRival_type === "GROUND" || PkmRival_type === "GRASS" || PkmRival_type === "DRAGON")
                return 2;
            if (PkmRival_type === "FIRE" || PkmRival_type === "WATER" || PkmRival_type === "ICE" || PkmRival_type === "STEEL")
                return -2;}
    
        if (Attack_type === "DRAGON"){
            if (PkmRival_type === "DRAGON")
                return 2;
            if (PkmRival_type === "STEEL" || PkmRival_type === "FAIRY")
                return -2;}
    
        if (Attack_type === "DARK"){
            if (PkmRival_type === "GHOST" || PkmRival_type === "PSYCHIC")
                return 2;
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "DARK" || PkmRival_type === "FAIRY")
                return -2;}
    
        if (Attack_type === "STEEL"){
            if (PkmRival_type === "ROCK" || PkmRival_type === "ICE" || PkmRival_type === "FAIRY")
                return 2;
            if (PkmRival_type === "FIRE" || PkmRival_type === "WATER" || PkmRival_type === "ELECTRIC" || PkmRival_type === "STEEL")
                return -2;}
    
        if (Attack_type === "FAIRY"){
            if (PkmRival_type === "FIGHTING" || PkmRival_type === "DRAGON" || PkmRival_type === "DARK")
                return 2;
            if (PkmRival_type === "FIRE" || PkmRival_type === "POSION" || PkmRival_type === "STEEL")
                return -2;}
        else{
            return 0;
        }
    
    }
    function calculateBonus(myPokemon,rivalPokemon){
        let aux =0
        let aux2 =0
        aux= checkBonusType(myPokemon.attack1.type, rivalPokemon.type1);
        aux2= checkBonusType(myPokemon.attack1.type, rivalPokemon.type2)
        console.log ('Atk1 aux1: ' + aux);
        console.log ('Atk1 aux2: ' + aux2);
        setMyBonusAttack1(aux+ aux2);
        console.log (' MyBonusAttack1: ' +  MyBonusAttack1);
        aux= checkBonusType(myPokemon.attack2.type, rivalPokemon.type1);
        aux2= checkBonusType(myPokemon.attack2.type, rivalPokemon.type2);
        console.log ('Atk2 aux1: ' + aux);
        console.log ('Atk2 aux2: ' + aux2);
        setMyBonusAttack2(aux + aux2);
        console.log (' MyBonusAttack2: ' +  MyBonusAttack2);
        aux= checkBonusType(myPokemon.attack3.type, rivalPokemon.type1);
        aux2= checkBonusType(myPokemon.attack3.type, rivalPokemon.type2);
        console.log ('Atk2 aux1: ' + aux);
        console.log ('Atk2 aux2: ' + aux2);
        setMyBonusAttack3(aux + aux2);
        console.log (' MyBonusAttack3: ' +  MyBonusAttack3);


        aux= checkBonusType(rivalPokemon.attack1.type, myPokemon.type1);
        aux2= checkBonusType(rivalPokemon.attack1.type, myPokemon.type2);
        console.log ('Atk3 aux1: ' + aux);
        console.log ('Atk3 aux2: ' + aux2);
        setRivalBonusAttack1(aux+ aux2);
        console.log (' RivalBonusAttack1: ' +  RivalBonusAttack1);
        aux= checkBonusType(rivalPokemon.attack2.type, myPokemon.type1);
        aux2= checkBonusType(rivalPokemon.attack2.type, myPokemon.type2);
        console.log ('Atk4 aux1: ' + aux);
        console.log ('Atk4 aux2: ' + aux2);
        setRivalBonusAttack2(aux+ aux2);
        console.log (' RivalBonusAttack2: ' +  RivalBonusAttack2);
        aux= checkBonusType(rivalPokemon.attack3.type, myPokemon.type1);
        aux2= checkBonusType(rivalPokemon.attack3.type, myPokemon.type2);
        console.log ('Atk6 aux1: ' + aux);
        console.log ('Atk6 aux2: ' + aux2);
        setRivalBonusAttack3(aux+ aux2);
        console.log (' RivalBonusAttack2: ' +  RivalBonusAttack3);

    }
    //Select my Pokemon
    const handleSelectMyPokemon = (pokemon) => {
        setMyPokemon(pokemon);
        console.log(pokemon.name);
        setMyStatus(pokemon.status);
        setMyPokemonImg(require(`../images/POKEMON/0${pokemon.pokedex}.png`));
        //Clase Type
        setMyPokemonType1_class(`type_${pokemon.type1}`);
        setMyPokemonType2_class(`type_${pokemon.type2}`);
        setMyPkm_type_id1(`types_${pokemon.id}_1`);
        setMyPkm_type_id2(`types_${pokemon.id}_2`);
        setMyPokemonSelected('true'); 
    };

    const handleSelectRivalPokemon = (pokemon) => {
        setRivalPokemon(pokemon);
        console.log(pokemon.name);
        setRivalStatus(pokemon.status);
        setRivalPokemonImg(require(`../images/POKEMON/0${pokemon.pokedex}.png`));
        //Clase Type
        setRivalPokemonType1_class(`type_${pokemon.type1}`);
        setRivalPokemonType2_class(`type_${pokemon.type2}`);
        setRivalPkm_type_id1(`types_${pokemon.id}_1`);
        setRivalPkm_type_id2(`types_${pokemon.id}_2`);
        calculateBonus(myPokemon,pokemon);
        setRivalPokemonSelected('true');

      
       
    
    };

   
   
    //Select Attacks
    const handleSelectMyAttack =(attack,bonus) =>{
        setMyAttack(attack);
        setMyAttackPower(attack.strength);
        setMyBonus(bonus);
        setMyBonusFinal(bonus);
        console.log(myAttack);
        setMyTotal(attack.strength + bonus + myPokemon.totalLevel );
        setMyAttackSelected('true')
        
        }

    const handleSelectRivalAttack =(attack,bonus) =>{
        setRivalAttack(attack);
        setRivalAttackPower(attack.strength);
        setRivalBonus(bonus);
        setRivalBonusFinal(bonus);
        console.log(rivalAttack);
        setRivalTotal(attack.strength + bonus + rivalPokemon.totalLevel );
        setRivalAttackSelected('true');
    }

     //Battle  functions
    function sumTotal (PokemonLevel,AttackStrenght,Bonus,Dice, player){
        return PokemonLevel + AttackStrenght + Bonus + Dice;
   }
 
     const handleSelectMyDice =(Dice) =>{
       if (addMyDice === true){
           setMyDice(myDice+Dice);
           setMyTotal(myTotal+Dice);
           setAddMyDice(false);
        }
        else{
           setMyDice(Dice);
           setMyTotal(sumTotal(myPokemon.totalLevel,myAttackPower,myBonusFinal,Dice));
       }
       }

   const handleSelectRivalDice =(Dice) =>{
       if (addRivalDice === true){
           setRivalDice(rivalDice + Dice);
           setRivalTotal(rivalTotal+Dice);
           setAddRivalDice(false);
        }
        else{
           setRivalDice(Dice);
           setRivalTotal(sumTotal(rivalPokemon.totalLevel,rivalAttackPower,rivalBonusFinal,Dice));
        }
           
       }

       const handleMyStatus =(myNewStatus) =>{
           
           if(myNewStatus === "Asleep" || myNewStatus === "Paralized" || myNewStatus === "Frozen"){
               setMyStatus(myNewStatus);
               setMyAttackPower(0);
               setMyBonusFinal(0);
               setMyTotal(sumTotal(myPokemon.totalLevel,myAttackPower,myBonusFinal,myDice));
               
           }
           else if(myNewStatus === "Burned"){
               setMyStatus(myNewStatus);
               setMyAttackPower(myAttack.strength -1);
               setMyBonusFinal(myBonus);
               setMyTotal(sumTotal(myPokemon.totalLevel,myAttackPower,myBonusFinal,myDice));
           }

           else if(myNewStatus === "Confused" || myNewStatus === "Normal"){
               setMyStatus(myNewStatus);
               setMyAttackPower(myAttack.strength);
               setMyBonusFinal(myBonus);
               setMyTotal(sumTotal(myPokemon.totalLevel,myAttackPower,myBonusFinal,myDice));
           }
       }

       const handleRivalStatus =(myNewStatus) =>{
           
           if(myNewStatus === "Asleep" || myNewStatus === "Paralized" || myNewStatus === "Frozen"){
               setRivalStatus(myNewStatus);
               setRivalAttackPower(0);
               setRivalBonusFinal(0);
               setRivalTotal(sumTotal(rivalPokemon.totalLevel,rivalAttackPower,rivalBonusFinal,rivalDice));
           }
           else if(myNewStatus === "Burned"){
               setRivalStatus(myNewStatus);
               setRivalAttackPower(rivalAttack.strength -1);
               setRivalBonusFinal(rivalBonus);
               setRivalTotal(sumTotal(rivalPokemon.totalLevel,rivalAttackPower,rivalBonusFinal,rivalDice));
           }

           else if(myNewStatus === "Confused" || myNewStatus === "Normal"){
               setRivalStatus(myNewStatus);
               setRivalAttackPower(rivalAttack.strength);
               setRivalBonusFinal(rivalBonus);
               setRivalTotal(sumTotal(rivalPokemon.totalLevel,rivalAttackPower,rivalBonusFinal,rivalDice));
           }
       }

       const getStatusClass = (status) => {
        return `status_battle ${status} ${myStatus === status ? 'statusActive' : ''}`;
    };

    const getStatusClass2 = (status) => {
        return `status_battle rotate-x ${status} ${rivalStatus === status ? 'statusActive' : ''}`;
    };

    const handleRematch = () => {
        setMyAttackSelected('false');
        setRivalAttackSelected('false');
        setMyDice(0);
        setRivalDice(0);
    };

    const ChangePokemon = () => {
        setMyPokemonSelected('false');
        setRivalPokemonSelected('false');
        setMyAttackSelected('false');
        setRivalAttackSelected('false');
        setMyDice(0);
        setRivalDice(0);
      
    };
    const EndBattle = () => {
      console.log('EndBattle');
    };

    return (
        <div className="Stadium"  >
            {player && myPokemonSelected === 'false'  && (
            <div className="player-stadium-main">
                <div>{player.name}</div>
                <div className="player_team">
                {player.pokemons.map((pokemon) => (
                <button key={pokemon.id} onClick={() => handleSelectMyPokemon(pokemon)}>
                {pokemon.name}
                </button>
                 ))}
                </div>
            </div>
            )}

            {rival && rivalPokemonSelected === 'false'  && (
            <div  className="rival-stadium-main">
                <div>{rival.name}</div>
                <div  className="rival_team">
                {rival.pokemons.map((pokemon) => (
                <button key={pokemon.id} onClick={() => handleSelectRivalPokemon(pokemon)}>
                {pokemon.name}
                </button>
                 ))}
                </div>
            </div>
            )}

            {rivalPokemonSelected === 'true' && myPokemonSelected === 'true' && (
            <div className="attack-select-main">
                    <div className='MyPokemon-main'>
                        <div className='MyPokemon_img' style={{ backgroundImage: `url(${myPokemonImg})`}}></div>
                        <div className='MyPokemon_name'>{myPokemon.name}</div>
                        <div className='MyPokemon_level'>Lv: {myPokemon.totalLevel}</div>
                        <div className="types_div"> 
                            <Types Type={myPokemon.type1}  Clase={MyPokemonType1_class} type_id={MyPkm_type_id1}/>
                            { myPokemon.type2 !== null && <Types Type={myPokemon.type2}  Clase={MyPokemonType2_class} type_id={MyPkm_type_id2}/>}
                        </div>
                       { myAttackSelected === 'false' && (<div className='MyPokemon_attacks' >
                            <div className='MyAttack1'  onClick={()=>handleSelectMyAttack (myPokemon.attack1, MyBonusAttack1)}> <Attack attack={myPokemon.attack1} bonus ={MyBonusAttack1}/> </div>
                            {myPokemon.attack2.name !== 'NONE' && <div className='MyAttack2'  onClick={()=>handleSelectMyAttack (myPokemon.attack2 ,MyBonusAttack2)}>  <Attack attack={myPokemon.attack2} bonus ={MyBonusAttack2}/> </div>}
                            {myPokemon.attack3.name !== 'NONE' && <div className='MyAttack3'  onClick={()=>handleSelectMyAttack (myPokemon.attack3 ,MyBonusAttack3)}>  <Attack attack={myPokemon.attack3} bonus ={MyBonusAttack3}/> </div>}
                        </div> ) }                      
                    </div>

                    <div className='RivalPokemon-main'>
                        <div className='RivalPokemon_img' style={{ backgroundImage: `url(${rivalPokemonImg})`}}></div>
                        <div className='RivalPokemon_name'>{rivalPokemon.name}</div>
                        <div className='RivalPokemon_level'>Lv: {rivalPokemon.totalLevel}</div>
                        <div className="types_div"> 
                            <Types Type={rivalPokemon.type1}  Clase={RivalPokemonType1_class} type_id={RivalPkm_type_id1}/>
                            { rivalPokemon.type2 !== null && <Types Type={rivalPokemon.type2}  Clase={RivalPokemonType2_class} type_id={RivalPkm_type_id2}/>}
                        </div>
                        { rivalAttackSelected === 'false' &&( <div className='RivalPokemon_attacks' >
                            <div className='RivalAttack1'  onClick={()=>handleSelectRivalAttack (rivalPokemon.attack1,RivalBonusAttack1)}><Attack attack={rivalPokemon.attack1} bonus ={RivalBonusAttack1}/></div>
                            {rivalPokemon.attack2.name !== 'NONE' && <div className='RivalAttack2'  onClick={()=>handleSelectRivalAttack (rivalPokemon.attack2,RivalBonusAttack2)}><Attack attack={rivalPokemon.attack2} bonus ={RivalBonusAttack2}/></div>}
                            {rivalPokemon.attack3.name !== 'NONE' && <div className='RivalAttack3'  onClick={()=>handleSelectRivalAttack (rivalPokemon.attack3,RivalBonusAttack3)}><Attack attack={rivalPokemon.attack3} bonus ={RivalBonusAttack3}/></div>}
                        </div>)}
                   </div>


            

            </div>
            )}


        {myAttackSelected === 'true' && rivalAttackSelected === 'true' && (
            <div className='Pokemon-stadium2'>
                <div className="myTotalFinal">{myTotal}</div>
                <div className="rivalTotalFinal">{rivalTotal}</div>
            <div className='MyPokemon_status'>
                <div className={getStatusClass('Paralized')} onClick={()=> handleMyStatus('Paralized')}></div>
                <div className={getStatusClass('Asleep')} onClick={()=> handleMyStatus('Asleep')}></div>
                <div className={getStatusClass('Frozen')} onClick={()=> handleMyStatus('Frozen')}></div>
                <div className={getStatusClass('Burned')} onClick={()=> handleMyStatus('Burned')}></div>
                <div className={getStatusClass('Confused')} onClick={()=> handleMyStatus('Confused')}></div>
                <div className={getStatusClass('Normal')} onClick={()=> handleMyStatus('Normal')}></div>
            </div>

            <div className='MyPokemon'>
            <div className='Attack-selected-mypoke'>{myAttack.name} {myAttack.strength}  </div>
                    <div className='MyTotal_label'>
                        <div>Level </div>+
                        <div>Attack  </div>+
                        <div>Bonus  </div>+
                        <div>Dice  </div>=
                        <div> Total </div>
                    </div>

                    <div className='MyTotal'>
                        <div>{myPokemon.totalLevel}  </div>+
                        <div>{myAttackPower}  </div>+
                        <div>{myBonusFinal}  </div>+
                        <div>{myDice}  </div>=
                        <div> {myTotal} </div>
                    </div>

                    <div className='MyDices'>
                        
                        <div className='MyDice mydice1' onClick={()=> handleSelectMyDice(1)}></div>
                        <div className='MyDice mydice2' onClick={()=> handleSelectMyDice(2)}></div>
                        <div className='MyDice mydice3' onClick={()=> handleSelectMyDice(3)}></div>
                        <div className='MyDice mydice4' onClick={()=> handleSelectMyDice(4)}></div>
                        <div className='MyDice mydice5' onClick={()=> handleSelectMyDice(5)}></div>
                        <div className='MyDice mydice6' onClick={()=> handleSelectMyDice(6)}></div>
                        <div className='mydicePlus' onClick={()=> setAddMyDice(true)}></div>
                    </div>

                   
                </div>
              <div className='RivalPokemon'>
                    <div className='Attack-selected-rival'>{rivalAttack.name} {rivalAttack.strength}  </div>
                    <div className='RivalTotal_label'>
                        <div>Level </div>+
                        <div>Attack  </div>+
                        <div>Bonus  </div>+
                        <div>Dice  </div>=
                        <div> Total </div>
                    </div>
                    <div className='RivalTotal'>
                        <div>{rivalPokemon.totalLevel}  </div>+
                        <div>{rivalAttackPower}  </div>+
                        <div>{rivalBonusFinal}  </div>+
                        <div>{rivalDice} </div>=
                        <div> {rivalTotal} </div>
                    </div>
                    <div className='RivalDices'>
                        <div className='rivalDicePlus' onClick={()=> setAddRivalDice(true)} ></div>
                        <div className='RivalDice mydice1' onClick={()=> handleSelectRivalDice(1)}></div>
                        <div className='RivalDice mydice2' onClick={()=> handleSelectRivalDice(2)}></div>
                        <div className='RivalDice mydice3' onClick={()=> handleSelectRivalDice(3)}></div>
                        <div className='RivalDice mydice4' onClick={()=> handleSelectRivalDice(4)}></div>
                        <div className='RivalDice mydice5' onClick={()=> handleSelectRivalDice(5)}></div>
                        <div className='RivalDice mydice6' onClick={()=> handleSelectRivalDice(6)}></div>
                        
                </div>
               
            </div>

            <div className='RivalPokemon_status'>
                <div  className={getStatusClass2('Paralized')} onClick={()=> handleRivalStatus('Paralized')} ></div>
                <div className={getStatusClass2('Asleep')} onClick={()=> handleRivalStatus('Asleep')}></div>
                <div className={getStatusClass2('Frozen')} onClick={()=> handleRivalStatus('Frozen')}></div>
                <div className={getStatusClass2('Burned')} onClick={()=> handleRivalStatus('Burned')}></div>
                <div className={getStatusClass2('Confused')} onClick={()=> handleRivalStatus('Confused')}></div>
                <div className={getStatusClass2('Normal')} onClick={()=> handleRivalStatus('Normal')}></div>
            </div>
            <div className="rematchButton" onClick={()=> handleRematch()}>Re-Match</div>
            <div className="change-pokemon"onClick={()=> ChangePokemon()} >Change-Pokemon</div>
            <div className="End-Battle"onClick={()=> EndBattle()} >Finish</div>
            </div>
            

        )}   
          
        </div>
    )
};

export default Stadium;