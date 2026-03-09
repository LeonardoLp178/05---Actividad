import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Table({ users, refresh }) {
  const navigate = useNavigate();
  const handleView = (id) => {
    navigate(`/users/${id}`);
  };
  const handleDelete = async (id) => {
    await fetch(`https://fakestoreapi.com/users/${id}`, {
      method: "DELETE"
    });
    alert("Usuario eliminado");
    refresh();
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Usuario</th>
          <th>Email</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.username}</td>
            <td>{user.email}</td>
            <td>
              <Button
                text="Ver"
                action={() => handleView(user.id)}
              />
              <Button
                text="Borrar"
                action={() => handleDelete(user.id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;