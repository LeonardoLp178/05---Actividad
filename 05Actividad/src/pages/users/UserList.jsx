import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Table from "../../components/Table"
import Button from "../../components/Button"

function UserList(){
    const [users,setUsers] = useState([])
    const navigate = useNavigate()
    const getUsers = async ()=>{
        const response = await fetch("https://fakestoreapi.com/users")
        const data = await response.json()
        setUsers(data)
    }

    useEffect(()=>{
        getUsers()
    },[])

    const deleteUser = async(id)=>{
        await fetch(`https://fakestoreapi.com/users/${id}`,{
            method:"DELETE"
        })
        alert("Usuario eliminado")
        getUsers()
    }

    return(
        <div>
            <Button
            text="Crear Usuario"
            action={()=>navigate("/users/create")}
            />
            <Table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {users.map(user=>(
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>
                        {user.name.firstname} {user.name.lastname}
                        </td>
                        <td>{user.email}</td>
                        <td>
                            <Button
                            text="Ver"
                            action={()=>navigate(`/users/${user.id}`)}
                            />
                            <Button
                            text="Borrar"
                            action={()=>deleteUser(user.id)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>
        </div>
    )
}

export default UserList