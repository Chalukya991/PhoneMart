import { useState } from "react"
import ProductData from "../../productData/productData"

function ProductBody({count , setCount}){
    
    let [userInput, setUserInput] = useState("")

    let [data, setData] = useState([...ProductData])

   // let [count, setCount] = useState(0)

    function handleSearch(){
        
        if(userInput ==""){
            setData([...ProductData])
        }
        
        let temp = []
        
        for (let item of ProductData){
            if (item.name.toLowerCase().includes(userInput.toLowerCase())){
                temp.push(item)
            }
        }
        
        if (temp.length == 0){
            setData([...ProductData])
        }
        else{
            setData([...temp])
        }
    
    }

    function addItem(){
        setCount(count+1)
        
    }

    return(
        <div style={{marginTop:"30px"}}>
            <div style={{display:"flex", gap:"25px", justifyContent:"center", alignItems:"center"}}>
                <input type="text" placeholder="Product Name" value={userInput} onChange={event => setUserInput(event.target.value)}/>
                <button onClick={handleSearch}>Search</button>
            </div>
            <div style={{display:"flex", flexWrap: "wrap",gap:"30px", justifyContent:"space-around",alignItems:"center", margin: "30px"}}>
                {data.map((item)=>{
                    return(
                        <div>
                            <div><img src={item.url} style={{width:200}} alt="" /></div>
                            <div>{item.name}</div>
                            <button onClick={addItem}>Add to Cart</button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default ProductBody