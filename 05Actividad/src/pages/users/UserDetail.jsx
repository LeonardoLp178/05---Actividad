import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {

    const getUser = async () => {
      const response = await fetch(
        `https://fakestoreapi.com/users/${id}`
      );

      const data = await response.json();
      setUser(data);
    };
    
    getUser();
  }, [id]);

  if (!user) return <p>Cargando...</p>;
  return (
    <div className="container">
      <h2>Detalle del Usuario</h2>
      <p><b>ID:</b> {user.id}</p>
      <p><b>Usuario:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Nombre:</b> {user.name.firstname} {user.name.lastname}</p>
    </div>
  );
}

export default UserDetail;