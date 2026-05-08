import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Car from "./Car";
const Welcome=()=>{

     let nav=useNavigate()
    let uname = localStorage.getItem("username");
    let [cars, setCars] = useState([])
    let [search,setsearch]=useState("")
    let [ncars, setnCars] = useState([])

    let [id,setid]=useState("")
    let [car, setCar] = useState("");
    let [model, setModel] = useState("");
    let [color, setColor] = useState("");
    let [price, setPrice] = useState("");

    const addCar=()=>{

        let data={id,car,model,color,price}
        setCars([data,...cars])
    }


    useEffect(() => {

  let storedCars =
    JSON.parse(localStorage.getItem("cars")) || [];

  if(storedCars.length > 0){

    setCars(storedCars);
  }
  else{

    fetch("https://myfakeapi.com/api/cars/")
      .then((res)=>res.json())
      .then((res)=>{
        setCars(res.cars);
        localStorage.setItem(
          "cars",
          JSON.stringify(res.cars)
        );
      })
      .catch((err)=>console.log(err));
  }

}, []);


    useEffect(()=>{
        setnCars(cars.filter((i)=>i.car_model.toLowerCase().includes(search.toLowerCase())))


    },[search])
    const remove=(id)=>{
         let user = localStorage.getItem("username");

        if(!user){

            nav("/");

            return;
        }

        setCars(cars.filter((i)=>i.id!==id))

    }

    useEffect(() => {

        let user = localStorage.getItem("username");

        if(!user){

            nav("/");
        }

        }, []);
    const update=(id,nprice)=>{
         let user = localStorage.getItem("username");

        if(!user){

            nav("/");

            return;
        }
        setCars(cars.map((i)=>{
            if(i.id===id){
                i.price=nprice
                return i

            }
            return i
        }))
        
    }
   

    return(<>
    <h1>Welcome, {uname}</h1>
    <h1>Car Display</h1>

    <input type="text" placeholder="search model" onChange={(e)=>setsearch(e.target.value)}></input>
    <div className="form-box">

      <h1>Add Car</h1>
        <input
        type="text"
        placeholder="Enter id"
        value={id}
        onChange={(e) => setid(e.target.value)}
      />

      <br /><br />
      <input
        type="text"
        placeholder="Enter Car Name"
        value={car}
        onChange={(e) => setCar(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br /><br />

      <button onClick={addCar}>
        Add Car
      </button>
      </div>
        { 
            search.length>0?
            ncars.map((i)=><Car id={i.id} car={i.car} car_model={i.car_model} car_color={i.car_color} price={i.price} remove={remove} update={update}/>):
            cars.map((i)=><Car id={i.id} car={i.car} car_model={i.car_model} car_color={i.car_color} price={i.price} remove={remove} update={update}/>)
        }


    </>)
}

export default Welcome