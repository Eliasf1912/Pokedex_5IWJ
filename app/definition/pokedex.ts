export interface pokemon {
    id : number,
    name : string,
    image : string,
    sprite : string,
    stats : stat,
    generation : number,
    evolutions : evoultion[] | [],
    types : type[]
}

export interface evoultion { 
    name : string,
    pokedexId : number
}

export interface type {
    id : number,
    name : string,
    image : string,
}

export interface stat {
    HP : number,
    speed : number,
    attack : number,
    defense : number,
    specialAttack : number,
    specialDefense : number,
    special_attack : number,
    special_defense : number
}