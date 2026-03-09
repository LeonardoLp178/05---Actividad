import { useState } from "react";

function CreateUser() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(
      "https://fakestoreapi.com/users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          email
        })
      }
    );

    alert("Usuario creado");

  };

  return (
     <div className="container">
      <h2>Crear Usuario</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Usuario"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}

export default CreateUser;