import { useState } from "react";
//Createinitial state for form inputs 
function ToyForm({ addToy }) {
  const [formData, setFormData] = useState({
    name:"",
    image:"",
    likes: 0
  })
//Define onSubmit handler
 const handleSubmit = event => {
        event.preventDefault() 
        const newToy = {
          ...formData 
        }
      

//Fetch request. to POST new toy to the server
  fetch("http://localhost:3001/toys", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(newToy)
  }) 
  .then(r => {
    if (!r.ok) {throw new Error("failed to add toy")}
    return r.json()
  })
  .then(newToy => {
    addToy(newToy)
    setFormData({
      name: "",
      image: "",
      likes: 0
    })
  })
  .catch(error => console.log(error))
}

//Define onChange handler
const handleChange = event => {
        setFormData(previousData => ({
            ...previousData, 
            [event.target.name]: event.target.value
        }))
    }

  return (
    <div className="container">
      <form className="add-toy-form" onSubmit={handleSubmit} >
        <h3>Create a toy!</h3>
        <input
          type="text"
          name="name"
          placeholder="Enter a toy's name..."
          className="input-text"
          value={formData.name}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="image"
          placeholder="Enter a toy's image URL..."
          className="input-text"
          value={formData.image}
          onChange={handleChange}
        />
        <br />
        <input
          type="submit"
          name="submit"
          value="Create New Toy"
          className="submit"
        />
      </form>
    </div>
  );
}

export default ToyForm;
