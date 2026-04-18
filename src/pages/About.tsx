import React from "react";
import Wrapper from "../sections/Wrapper";
import avatarImage from "../assets/Yunus.jpeg";

function About() {
  return (
    <div className="profile">
      <img src={avatarImage} alt="Yunus" className="profile-image" />
      <h1 className="profile-text">Hi I am Yunus</h1>
      <h2 className="profile-text">The creator of this awesome pokedex</h2>
      <h4 className="profile-text">
        This project is a personal pokedex built with React, Redux Toolkit,
        Firebase, and PokeAPI.
      </h4>
    </div>
  );
}

export default Wrapper(About);
