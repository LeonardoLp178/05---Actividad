import { useNavigate } from "react-router-dom"
import Button from "../components/Button"

function Home(){
    const navigate = useNavigate()

    return(
        <div>
            <h1>Home</h1>
            <Button
            text="Ir a Login"
            action={()=>navigate("/login")}
            />
        </div>
    )
}

export default Home