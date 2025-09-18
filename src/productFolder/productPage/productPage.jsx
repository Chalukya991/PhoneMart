import { useNavigate } from "react-router"
import ProductUpperCard from "../productUpperCard/productUpperCard"
import ProductBody from "../productBody/productBody"
import { useState } from "react"

function ProductPage(){

    let navigate = useNavigate()

    function handleLogout(){
        localStorage.removeItem("logged-user")
        navigate("/")
    }

    let [count, setCount] = useState(0)



    return(
        <div>
            <ProductUpperCard count = {count}/>
            <ProductBody count={count} setCount={setCount}/>
            <div style={{width:"100vw", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
                <button style={{width:"100px", marginBottom:"100px"}} onClick={handleLogout}>Logout</button>
            </div>

        </div>
    )
}
export default ProductPage