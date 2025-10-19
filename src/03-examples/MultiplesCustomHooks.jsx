import React from 'react';

import { useCounter, useFetch } from "../hooks";

// import { useFetch } from "../hooks/useFetch"

const { counter, increment, decrement } = useCounter;
export const MultiplesCustomHooks = () => {

    const { data, hasError, isLoading } = useFetch(`https://pokeapi.co/api/v2/pokemon/1`);


  return (
    <>
       <h1> Informacion de Pokemon </h1>
       <hr/>

         { isLoading && <p>Cargando...</p> } 

       <h2> { data?.name } </h2>

     <button 
     className="btn btn-primary mt-2"
     onClick={ decrement }>
      Anterior
     </button>

      <button 
      className="btn btn-primary mt-2"
      onClick={ increment }>
      Siguiente
     </button>



    </>
  )
}
