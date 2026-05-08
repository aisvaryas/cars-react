import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DeleteCar = () => {

  const p = useParams();
  const nav = useNavigate();
  useEffect(() => {
    let cars =
      JSON.parse(localStorage.getItem("cars")) || [];

    let ncars = cars.filter(

      (i) => i.id != p.id
    );

    localStorage.setItem(
      "cars",
      JSON.stringify(ncars)
    );

    alert("Deleted");

    nav("/welcome");

  }, []);

  return (
    <>
      <h1>Deleting...</h1>
    </>
  );
};

export default DeleteCar;