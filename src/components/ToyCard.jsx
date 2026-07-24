import React from "react";

function ToyCard( { id, name, image, likes, deleteToy, updateToy }) {
  //Define handleLike 
  const handleLike = () => {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ likes: likes + 1 })
    })
    .then(r => {
      if (!r.ok) {throw new Error("failed to like toy")}
      return r.json()
    })
    .then(updateToy)
    .catch(error => console.log(error))
  }
  //Create onClick event handler
  const handleDelete = () => {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE"
    })
    .then(r => {
      if (!r.ok) {throw new Error("failed to donate toy")}
      deleteToy(id)
    })
    .catch(error => console.log(error))
  }
  return (
    <div className="card" data-testid="toy-card">
      <h2>{name}</h2>
      <img
        src={image}
        alt={name}
        className="toy-avatar"
      />
      <p>{likes} Likes </p>
      <button onClick={handleLike} className="like-btn">Like {"<3"}</button>
      <button onClick={handleDelete} className="del-btn">Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
