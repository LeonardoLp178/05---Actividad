import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";
import Input from "../components/Input";
import Button from "../components/Button";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await fetch("https://fakestoreapi.com/auth/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        username,
        password
      })
    });

    const data = await response.json();

    if(data.token){
      login(data);
      navigate("/users");
    }else{
      alert("Credenciales incorrectas");
    }

  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <Input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
        <Button text="Entrar" />
      </form>
      <p>Usuario: mor_2314</p>
      <p>Contraseña: 83r5^_</p>
    </div>
  );
}

export default Login;