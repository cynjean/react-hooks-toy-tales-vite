import React, { useEffect, useState } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  //implement state for toys
  const [toys, setToys] = useState([]);
  //Add useEffect to app
  useEffect(() => {
    fetch("http://localhost:3001/toys")
    .then (r => {
      if (!r.ok) {throw new Error("failed to display toys")}
      return r.json()
    })
    .then(setToys)
    .catch(error => console.log(error))  }, []);
  function handleClick() {
    setShowForm((showForm) => !showForm);
  }
//Define function to add new toy
const addToy = newToy => 
  setToys(previousToys => [...previousToys, newToy])
//Define function to donate/delete toy
const deleteToy =deletedToyId => 
  setToys(previousToys => 
    previousToys.filter(toy => toy.id !== deletedToyId))
//Define function to update likes of a toy 
const updateToy = updatedToy => {
  setToys(previousToys => previousToys.map(toy =>
    toy.id === updatedToy.id ? updatedToy : toy))
}

  return (
    <>
      <Header />
      {showForm ? <ToyForm addToy={addToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} deleteToy={deleteToy} updateToy={updateToy} />
    </>
  );
}

export default App;
