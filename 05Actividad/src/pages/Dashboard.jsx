import { useAuth } from "../security/authContext"
import Button from "../components/Button"
import { useNavigate } from "react-router-dom"

function Dashboard(){
    const {logout} = useAuth()
    const navigate = useNavigate()

    return(
        <div>
            <h1>Dashboard</h1>
            <Button
            text="Ver Usuarios"
            action={()=>navigate("/users")}
            />
            <Button
            text="Cerrar sesión"
            action={logout}
            />
        </div>
    )
}

export default Dashboard