"use client"

import React, { useEffect, useState } from "react";
import { pokemon } from "@/app/definition/pokedex";

export default function Home() {

  const [Pokedex, setPokedex] = useState<pokemon[]>([]);
  const [namePokemon,setNamePokemon] = useState("");

  const HandleNamePokemon : React.ChangeEventHandler<HTMLInputElement> = (event) => {
    setNamePokemon(event.target.value);
  }

  const GetPokemon = async (name : string) => {

    let params = null;

    if(name){
      params = `/?name${name}`;
    }
   
    try {
      const response = await fetch(
        `https://nestjs-pokedex-api.vercel.app/pokemons${params}`
      );

      const pokemons: pokemon[] = await response.json();

      return pokemons;
    } catch (error) {
      console.log(error);
      return [];
    }
  }

  const GetPokedex = async (): Promise<pokemon[]> => {
    try {
      const response = await fetch(
        "https://nestjs-pokedex-api.vercel.app/pokemons"
      );

      const pokemons: pokemon[] = await response.json();

      return pokemons;
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const pokemons = await GetPokedex();
      setPokedex(pokemons);
    };

    fetchData();
  }, []);

  console.log(namePokemon)

  return (
    <>
      <div className="bg-white h-screen text-black">
        <div className="">
          <h1>Pokedex</h1>
          <input type="text" name="NomPokemon" placeholder="Précisez le nom du pokémon" value={namePokemon} onChange={HandleNamePokemon} />
        </div>
      </div>
      
    </>
  );
}
