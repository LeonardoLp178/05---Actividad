import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../components/Table";
import Button from "../../components/Button";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const getUsers = async () => {
    const response = await fetch(
      "https://fakestoreapi.com/users"
    );
    const data = await response.json();
    setUsers(data);
  };

  useEffect(() => {
    getUsers();
  }, []);
  const handleCreate = () => {
    navigate("/create-user");
  };
  return (
    <div>
      <h2>Usuarios</h2>
      <Button
        text="Crear usuario"
        action={handleCreate}
      />
      <Table
        users={users}
        refresh={getUsers}
      />
    </div>
    
  );
}

export default Users;