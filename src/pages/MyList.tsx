import React, { useEffect } from "react";
import Wrapper from "../sections/Wrapper";
import Login from "../components/Login";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { getUserPokemons } from "../app/reducers/getUserPokemons";
import PokemonCardGrid from "../components/PokemonCardGrid";
import Loader from "../components/Loader";

function MyList() {
  const { userInfo } = useAppSelector(({ app }) => app);
  const { userPokemons, isUserPokemonsLoading } = useAppSelector(
    ({ pokemon }) => pokemon
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (!userInfo?.email) {
      return;
    }
    dispatch(getUserPokemons());
  }, [userInfo, dispatch]);
  return (
    <div className="list">
      {!userInfo ? (
        <Login />
      ) : isUserPokemonsLoading ? (
        <Loader label="Loading your collection..." />
      ) : (
        <PokemonCardGrid pokemons={userPokemons} />
      )}
    </div>
  );
}

export default Wrapper(MyList);
