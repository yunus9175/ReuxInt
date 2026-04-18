import React from "react";
import pokeballLoader from "../assets/pokeball-loader.gif";
function Loader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="loader">
      <img src={pokeballLoader} alt="Loading" />
      <p>{label}</p>
    </div>
  );
}

export default Loader;
