import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const UpdatePrice = () => {

  let loc = useLocation();

  let nav = useNavigate();

  let [price, setPrice] = useState(
    loc?.state?.price || ""
  );

  const update = () => {

    let cars =
      JSON.parse(localStorage.getItem("cars")) || [];

    let ncars = cars.map((i) => {

      if(i.id == loc.state.id){

        return {

          ...i,

          price: price
        };
      }

      return i;
    });

    localStorage.setItem(
      "cars",
      JSON.stringify(ncars)
    );

    alert("Price Updated");

    nav("/welcome");
  };

  return (

    <div className="form-box">

      <h1>Update Price</h1>

      <h2>{loc?.state?.car}</h2>

      <input
        type="text"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
      />

      <br /><br />

      <button onClick={update}>
        Update
      </button>

    </div>
  );
};

export default UpdatePrice;