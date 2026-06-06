import { Route, Routes } from "react-router-dom";
// Dashboard
import Dashborad from "./Pages/Dashboard/Dashboard";
// Users
import Users from "./Pages/Dashboard/Users/Users";
import CreateUser from "./Pages/Dashboard/Users/CreateUser";
import UpdateUser from "./Pages/Dashboard/Users/UpdateUser";
// Website
import Home from "./Pages/Website/Home";
// Auth
import Login from "./Pages/Website/Auth/Login";
import SignUp from "./Pages/Website/Auth/SignUp";
import RequireAuth from "./Pages/Website/Auth/RequireAuth";
import PersistLogin from "./Pages/Website/Auth/persistlogin";
import Prouducts from "./Pages/Dashboard/Products/Prouducts";
import NewProuduct from "./Pages/Dashboard/Products/NewProuduct";
import UpdateProuduct from "./Pages/Dashboard/Products/UpdateProduct";

export default function App() {
  return (
    <div>
      <Routes> 
        <Route path="/" element={<Home />}></Route>
        <Route path="/register" element={<SignUp />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route element={<PersistLogin />}>
          <Route element={<RequireAuth />}>
            <Route path="/dashborad" element={<Dashborad />}>
              <Route path="users" element={<Users />}></Route>
              <Route path="user/create" element={<CreateUser />}></Route>
              <Route path="users/:id" element={<UpdateUser />}></Route>
              <Route path="products" element={<Prouducts />}></Route>
              <Route path="products/create" element={<NewProuduct />}></Route>
              <Route path="products/:id" element={<UpdateProuduct />}></Route>
            </Route>
        </Route>
        </Route>
      </Routes>
    </div>
  );
};

