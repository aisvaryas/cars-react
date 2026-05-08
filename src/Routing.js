
import { Routes,Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import Welcome from "./Welcome";
import DeleteCar from "./DeleteCar";
import UpdatePrice from "./UpdatePrice";
import ProtectedRoute from "./ProtectedRoute";
const Routing=()=>{


    return(<>
    <Routes>
    <Route path="/" element={<Login/>} />
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/welcome"  element={<ProtectedRoute>  <Welcome />    </ProtectedRoute>     }  />

        <Route
          path="/delete/:id"
          element={
            <ProtectedRoute>
              <DeleteCar />
            </ProtectedRoute>
          }
        />

        <Route

          path="/update/:id"

          element={
            <ProtectedRoute>
              <UpdatePrice />
            </ProtectedRoute>
          }
        />
  </Routes>
    
    
    </>)
}


export default Routing