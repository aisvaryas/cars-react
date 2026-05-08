import { Link } from "react-router-dom"

const Car=({id,car,car_model,car_color,price,remove,update})=>{
    
    return(<div className="car-card">
            <h2>ID :{id}</h2>
            <h2>Car : {car}</h2>
            <h3>Model : {car_model}</h3>
            <h3>Color : {car_color}</h3>
            <h3>Price : {price}</h3>
            <Link to={`/delete/${id}`}><button>Delete</button></Link><br/>
            <Link to={`/update/${id}`} state={{ id, car, price}} ><button>Update Price</button></Link>

           
    </div>)
}


export default Car