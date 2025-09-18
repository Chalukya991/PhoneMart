function ProductUpperCard({count}){
    return(
        <div style={{display:"flex", justifyContent:"space-around",alignItems:"center", backgroundColor:"black", color:"white", height:"100px"}}>
            <div><h1>Phone Mart</h1></div>
            <h1>Cart Items:{count}</h1>
        </div>
    )
}
export default ProductUpperCard