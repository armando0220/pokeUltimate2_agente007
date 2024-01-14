class Pokemons {
    constructor(id,pokedex,name,type1,type2,level,attack1,attack2,nextLevel,evolution,mega) {
        this.id = id;
        this.pokedex = pokedex;
        this.name = name;
        this.type1 = type1;
        this.type2 = type2
        this.level = level;
        this.attack1 = attack1;
        this.attack2 = attack2;
        this.attack3 = {};
        this.extra = 0;
        this.nextLevel = nextLevel;
        this.totalLevel = level;
        this.attacth = "None";
        this.state = "Normal";
        this.evolution = evolution;
        this.mega= mega;
    }

    addAttack1(attack1) {
        this.attack1 = attack1;
    }
    addAttack2(attack2) {
        this.attack2 = attack2;
    }
    addAttack3(attack3) {
        this.attack3 = attack3;
    }
    addAttach(itemAttached) {
        this.attach = itemAttached;
    }
    addExtra(){
        if(this.extra > 5){
            this.extra =0
            this.totalLevel = this.level +this.extra;
        }
        else{ 
            this.extra += 1;
            this.totalLevel = this.level +this.extra;
        }
    }
    changeState(state){
        this.state = state;
    }

    




    // Otros métodos...
}

export default Pokemons;