import React from "react";
import "./App.css";
import Header from "./components/Header";
import RecipeList from "./components/RecipeList";
import RecipeRoulette from "./components/RecipeRoulette";
import LoginForm from './components/LoginForm';

function App() {
  return (
    <div className="App">
      <Header />
      <div className="main-content">
        <RecipeList />
        <RecipeRoulette />
      </div>
    </div>
  );
}

export default App;
